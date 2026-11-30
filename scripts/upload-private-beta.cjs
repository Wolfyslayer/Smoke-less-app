'use strict';

const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { createReadStream } = require('node:fs');
const { mkdtemp, rm, readFile, stat } = require('node:fs/promises');

const bucket = 'smoke-less-beta';
const project = 'https://twbwxvtazortlxzxdvtt.supabase.co';
const apkType = 'application/vnd.android.package-archive';
const hashPattern = /^[a-f0-9]{64}$/;
const maxBytes = 600 * 1024 * 1024;
const checksum = bytes => createHash('sha256').update(bytes).digest('hex');

async function main() {
  const [evidenceFile, apkFile] = process.argv.slice(2);
  const key = process.env.SUPABASE_BETA_KEY;
  const endpoint = process.env.R2_ENDPOINT;
  if (!/^https:\/\/[a-f0-9]{32}(?:\.eu|\.fedramp)?\.r2\.cloudflarestorage\.com$/.test(endpoint || '') ||
      !process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
    throw Error('Configure the R2 endpoint and uploader credentials');
  }
  const notes = process.env.RELEASE_NOTES?.trim();
  if (!key?.startsWith('sb_secret_') || !notes || notes.length > 4000) {
    throw Error('Configure the Supabase beta secret key and release notes');
  }

  const { metadata, sha256, certificateSha256 } = JSON.parse(await readFile(evidenceFile, 'utf8'));
  if (metadata?.applicationId !== 'com.smokeless.app.preview' ||
      !Number.isSafeInteger(metadata.build) || metadata.build < 1 ||
      !/^\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?$/.test(metadata.version) ||
      !hashPattern.test(sha256) || !hashPattern.test(certificateSha256)) {
    throw Error('Verified Preview evidence is invalid');
  }

  const size = (await stat(apkFile)).size;
  if (size < 1000 || size > maxBytes) throw Error('APK exceeds the supported size range');
  const bytes = await readFile(apkFile);
  if (checksum(bytes) !== sha256) throw Error('APK checksum changed after verification');

  const path = `preview/${metadata.build}/${sha256}.apk`;
  const request = (endpoint, options = {}) => fetch(project + endpoint, {
    ...options,
    headers: { apikey: key, ...options.headers },
    redirect: 'error',
    signal: AbortSignal.timeout(600_000),
  });

  const dir = await mkdtemp(join(tmpdir(), 'smoke-less-r2-'));
  const downloaded = join(dir, 'preview.apk');
  const s3 = (...args) => execFileSync('aws', ['--endpoint-url', endpoint, 's3api', ...args], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  const object = ['--bucket', bucket, '--key', path];
  try {
    try {
      s3('put-object', ...object, '--body', apkFile, '--content-type', apkType, '--if-none-match', '*');
    } catch (error) {
      if (!/PreconditionFailed/.test(String(error.stderr))) throw Error('Private R2 upload failed');
    }
    try {
      s3('get-object', ...object, downloaded);
    } catch {
      throw Error('Private R2 read-back failed');
    }
    if ((await stat(downloaded)).size !== size) throw Error('Uploaded APK size mismatch');
    const digest = createHash('sha256');
    for await (const chunk of createReadStream(downloaded)) digest.update(chunk);
    if (digest.digest('hex') !== sha256) throw Error('Uploaded APK checksum mismatch');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }

  const activate = await request('/rest/v1/rpc/activate_smoke_less_beta_r2', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      object_path: path,
      app_version: metadata.version,
      build_number: metadata.build,
      apk_sha256: sha256,
      certificate_sha256: certificateSha256,
      notes,
    }),
  });
  if (!activate.ok) throw Error(`Beta activation failed (HTTP ${activate.status}); previous version remains active`);
  console.log(`Verified private beta ${metadata.version} (build ${metadata.build}, SHA-256 ${sha256})`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

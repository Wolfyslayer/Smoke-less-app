'use strict';

const { createHash } = require('node:crypto');
const { readFile, stat } = require('node:fs/promises');

const bucket = 'smoke-less-beta';
const project = 'https://twbwxvtazortlxzxdvtt.supabase.co';
const apkType = 'application/vnd.android.package-archive';
const hashPattern = /^[a-f0-9]{64}$/;
const maxBytes = 600 * 1024 * 1024;
const checksum = bytes => createHash('sha256').update(bytes).digest('hex');

async function main() {
  const [evidenceFile, apkFile] = process.argv.slice(2);
  const key = process.env.SUPABASE_BETA_KEY;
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

  const upload = await request(`/storage/v1/object/${bucket}/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': apkType, 'x-upsert': 'false' },
    body: bytes,
  });
  // A previous attempt may have uploaded the exact object before activation.
  if (!upload.ok && ![400, 409].includes(upload.status)) {
    throw Error(`Private Storage upload failed (HTTP ${upload.status})`);
  }
  const download = await request(`/storage/v1/object/authenticated/${bucket}/${path}`);
  if (!download.ok || !download.body) {
    throw Error(`Private Storage verification failed (upload HTTP ${upload.status}, download HTTP ${download.status})`);
  }
  const digest = createHash('sha256');
  let length = 0;
  for await (const chunk of download.body) {
    length += chunk.length;
    if (length > size) throw Error('Uploaded APK size mismatch');
    digest.update(chunk);
  }
  if (length !== size || digest.digest('hex') !== sha256) throw Error('Uploaded APK checksum mismatch');

  const activate = await request('/rest/v1/rpc/activate_smoke_less_beta', {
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

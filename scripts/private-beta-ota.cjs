'use strict';

const { execFileSync } = require('node:child_process');
const { readFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

const project = 'https://twbwxvtazortlxzxdvtt.supabase.co';
const bucket = 'smoke-less-beta';
const packageName = 'com.smokeless.app.preview';
const sha256 = /^[a-f0-9]{64}$/;
const fingerprint = /^[a-f0-9]{40,64}$/;
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

function parseEasOutput(output, shape) {
  // EAS can print environment information to stdout before its JSON response.
  const start = output.search(shape === 'array' ? /^\s*\[/m : /^\s*\{/m);
  if (start < 0) throw Error('EAS did not return JSON output');
  let value;
  try {
    value = JSON.parse(output.slice(start));
  } catch {
    throw Error('EAS output contains an invalid JSON payload');
  }
  if (!value || typeof value !== 'object' || Array.isArray(value) !== (shape === 'array')) {
    throw Error('EAS output has an unexpected JSON shape');
  }
  return value;
}

function verifyRuntime(active, apk, hash, identity, certificate) {
  if (!fingerprint.test(hash ?? '') || !sha256.test(certificate) ||
      !Number.isSafeInteger(active.version_code) || active.version_code < 1 ||
      apk.package !== packageName || apk.package !== identity.package ||
      apk.projectId !== identity.projectId || apk.channel !== 'preview' ||
      !apk.standalone || apk.debuggable || apk.build !== active.version_code ||
      apk.version !== active.version || apk.sha256 !== active.sha256 ||
      active.signing_certificate_sha256 !== certificate ||
      apk.certificates.length !== 1 || apk.certificates[0] !== certificate) {
    throw Error('Active APK identity, signature or checksum does not match');
  }
  if (apk.runtime !== hash) {
    throw Error('Runtime mismatch: OTA blocked. Build a new private beta APK for this commit.');
  }
}

function publicationRecord(updates, checked) {
  const update = Array.isArray(updates) && updates.length === 1 ? updates[0] : null;
  if (!update || update.platform !== 'android' || update.runtimeVersion !== checked.runtime ||
      update.gitCommitHash !== checked.source_commit || !uuid.test(update.group ?? '') || !uuid.test(update.id ?? '') ||
      !Number.isFinite(Date.parse(update.createdAt))) {
    throw Error('EAS returned unexpected publication metadata');
  }
  return { ...checked, eas_group_id: update.group, android_update_id: update.id, published_at: update.createdAt };
}

async function supabase(path, options = {}) {
  const key = process.env.SUPABASE_BETA_KEY;
  if (!key?.startsWith('sb_secret_')) throw Error('SUPABASE_BETA_KEY is missing');
  const response = await fetch(project + '/rest/v1/' + path, {
    ...options,
    headers: { apikey: key, 'Content-Type': 'application/json', ...options.headers },
    redirect: 'error',
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw Error(`Supabase OTA request failed (HTTP ${response.status})`);
  if (options.method !== 'POST') return response.json();
}

function resolveNotes(input, commitMessage) {
  const [subject, ...body] = commitMessage.trim().split(/\r?\n/);
  const description = body.join('\n').trim();
  const fallback = /^Merge pull request #\d+ from /.test(subject) && description
    ? description : commitMessage.trim();
  const notes = input?.trim() || fallback;
  if (!notes || notes.length > 4000) {
    throw Error('Provide public release notes of 1–4000 characters');
  }
  return notes;
}

async function verify(fingerprintFile, stateFile, apkFile) {
  const hash = parseEasOutput(readFileSync(fingerprintFile, 'utf8'), 'object').hash;
  const [settings] = await supabase('beta_settings?singleton=eq.true&select=active_artifact_id');
  const id = settings?.active_artifact_id;
  if (!uuid.test(id ?? '')) throw Error('No active private beta APK');

  const [active] = await supabase('beta_artifacts?id=eq.' + id +
    '&status=eq.verified&storage_provider=eq.r2&package_name=eq.' + packageName +
    '&select=storage_path,sha256,signing_certificate_sha256,version,version_code');
  if (!active || !sha256.test(active.sha256 ?? '') ||
      !Number.isSafeInteger(active.version_code) || active.version_code < 1 ||
      active.storage_path !== `preview/${active.version_code}/${active.sha256}.apk`) {
    throw Error('No verified R2 APK for the active beta');
  }
  const endpoint = (process.env.R2_ENDPOINT ?? '').replace(/\/$/, '').replace(/\/smoke-less-beta$/, '');
  if (!/^https:\/\/[a-f0-9]{32}(?:\.eu|\.fedramp)?\.r2\.cloudflarestorage\.com$/.test(endpoint)) {
    throw Error('Invalid Cloudflare R2 endpoint');
  }
  execFileSync('aws', ['--endpoint-url', endpoint, 's3api', 'get-object',
    '--bucket', bucket, '--key', active.storage_path, apkFile], { stdio: ['ignore', 'ignore', 'inherit'] });

  const { inspectApk } = require(resolve('scripts/verify-preview-apk.cjs'));
  const { preview } = require(resolve('config/projectIdentity.json'));
  const certificate = (process.env.PREVIEW_CERTIFICATE_SHA256 ?? '').replace(/:/g, '').toLowerCase();
  verifyRuntime(active, inspectApk(apkFile), hash, preview, certificate);
  const source_commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const commitMessage = execFileSync('git', ['log', '-1', '--format=%B', source_commit], { encoding: 'utf8' });
  const notes = resolveNotes(process.env.OTA_NOTES, commitMessage);
  const publish = process.env.OTA_PUBLISH === 'true';
  const columns = publish ? 'eas_group_id,android_update_id' : 'eas_group_id';
  const already = await supabase(`beta_ota_updates?source_commit=eq.${source_commit}&runtime=eq.${hash}&select=${columns}`);
  if (already.length && publish) throw Error('An OTA for this commit and runtime is already recorded');
  writeFileSync(stateFile, JSON.stringify({
    source_commit, runtime: hash, apk_build: active.version_code, version: active.version, notes,
  }));
  console.log(`OTA runtime matches active private beta ${active.version} (build ${active.version_code})`);
}

async function record(updateFile, stateFile) {
  const rows = parseEasOutput(readFileSync(updateFile, 'utf8'), 'array');
  const checked = JSON.parse(readFileSync(stateFile, 'utf8'));
  const entry = publicationRecord(rows, checked);
  console.log(`EAS published update group ${entry.eas_group_id}`);
  await supabase('beta_ota_updates?on_conflict=eas_group_id', {
    method: 'POST',
    headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
    body: JSON.stringify(entry),
  });
  const [stored] = await supabase(`beta_ota_updates?eas_group_id=eq.${entry.eas_group_id}&select=android_update_id`);
  if (stored?.android_update_id !== entry.android_update_id) {
    throw Error('Website changelog did not record the exact Android update ID');
  }
  console.log('Website changelog published');
}

if (require.main === module) {
  const [command, ...args] = process.argv.slice(2);
  const action = command === 'verify' ? verify : command === 'record' ? record : null;
  if (!action) throw Error('Expected verify or record');
  action(...args).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
module.exports = { verifyRuntime, publicationRecord, resolveNotes, parseEasOutput };

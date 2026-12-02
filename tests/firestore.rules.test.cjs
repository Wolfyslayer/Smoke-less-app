const {test, before, after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {initializeTestEnvironment, assertSucceeds, assertFails} = require('@firebase/rules-unit-testing');
const {doc, getDoc, setDoc, updateDoc, deleteDoc} = require('firebase/firestore');

let env;
const projectId = 'smokeless-rules-test';
const valid = (id = 'e1') => ({
  schemaVersion: 1, updatedAt: new Date('2025-01-01T00:00:00Z'),
  revision: 1, deleted: false, id, at: '2025-01-01T12:00:00.000Z'
});
const path = (uid, id = 'e1') => `users/${uid}/entries/${id}`;
const db = uid => env.authenticatedContext(uid).firestore();

before(async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, 'Run through Firebase Emulator Suite');
  env = await initializeTestEnvironment({
    projectId,
    firestore: {rules: fs.readFileSync('firestore.rules', 'utf8')}
  });
});
after(async () => { if (env) await env.cleanup(); });

test('guest cannot read or write', async () => {
  const guest = env.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(guest, path('alice'))));
  await assertFails(setDoc(doc(guest, path('alice')), valid()));
});
test('owner may create and read valid record', async () => {
  await assertSucceeds(setDoc(doc(db('alice'), path('alice')), valid()));
  await assertSucceeds(getDoc(doc(db('alice'), path('alice'))));
});
test('cross-user reads and writes are rejected', async () => {
  await assertFails(getDoc(doc(db('bob'), path('alice'))));
  await assertFails(setDoc(doc(db('bob'), path('alice','other')), valid('other')));
});
test('unknown fields and invalid data are rejected', async () => {
  await assertFails(setDoc(doc(db('alice'), path('alice','bad')), {...valid('bad'), secret: 'no'}));
  await assertFails(setDoc(doc(db('alice'), path('alice','bad2')), {...valid('bad2'), revision: 0}));
  await assertFails(setDoc(doc(db('alice'), path('alice','bad3')), {...valid('bad3'), at: 'x'.repeat(50)}));
});
test('revision must advance and hard delete is denied', async () => {
  const ref = doc(db('alice'), path('alice','rev'));
  await assertSucceeds(setDoc(ref, valid('rev')));
  await assertFails(updateDoc(ref, {revision: 1}));
  await assertFails(updateDoc(ref, {revision: 3}));
  await assertSucceeds(updateDoc(ref, {revision: 2, deleted: true}));
  await assertFails(deleteDoc(ref));
});
test('unlisted paths and parent documents are denied', async () => {
  await assertFails(setDoc(doc(db('alice'), 'users/alice'), {test: true}));
  await assertFails(setDoc(doc(db('alice'), 'users/alice/sync/device1'), {test: true}));
});

test('account deletion lock blocks all client writes including tombstones', async () => {
  const uid = 'locked-user';
  const ref = doc(db(uid), path(uid, 'before'));
  await assertSucceeds(setDoc(ref, valid('before')));
  await env.withSecurityRulesDisabled(async context => {
    await setDoc(doc(context.firestore(), `users/${uid}/control/deletion`), {state: 'deleting'});
  });
  await assertSucceeds(getDoc(ref));
  await assertFails(setDoc(doc(db(uid), path(uid, 'new')), valid('new')));
  await assertFails(updateDoc(ref, {revision: 2, deleted: true}));
  await assertFails(updateDoc(ref, {revision: 2, at: '2025-01-02T12:00:00.000Z'}));
  await assertFails(deleteDoc(ref));
  await assertFails(setDoc(doc(db(uid), `users/${uid}/control/deletion`), {state: 'completed'}));
  await assertFails(deleteDoc(doc(db(uid), `users/${uid}/control/deletion`)));
});

test('deletion lock persists through interrupted and completed states', async () => {
  const uid = 'recovery-user';
  const record = doc(db(uid), path(uid, 'existing'));
  const lockPath = `users/${uid}/control/deletion`;
  await assertSucceeds(setDoc(record, valid('existing')));
  for (const state of ['deleting', 'completed']) {
    await env.withSecurityRulesDisabled(async context => {
      await setDoc(doc(context.firestore(), lockPath), {state});
    });
    await assertFails(setDoc(doc(db(uid), path(uid, 'resurrected')), valid('resurrected')));
    await assertFails(updateDoc(record, {revision: 2, deleted: true}));
    await assertFails(deleteDoc(record));
    await assertFails(deleteDoc(doc(db(uid), lockPath)));
  }
  // The lock is server-owned, even when a different authenticated user tries.
  await assertFails(getDoc(doc(db('intruder'), lockPath)));
  await assertFails(setDoc(doc(db('intruder'), lockPath), {state: 'completed'}));
});

test('SOS cravings accept optional strategy outcomes and reject invalid fields', async () => {
  const uid='sos-outcomes';
  const cravingPath=id=>`users/${uid}/cravings/${id}`;
  const base=id=>({...valid(id),intensity:3,trigger:'Stress'});
  await assertSucceeds(setDoc(doc(db(uid),cravingPath('legacy')),base('legacy')));
  await assertSucceeds(setDoc(doc(db(uid),cravingPath('helped')),{...base('helped'),startIntensity:5,strategy:'Drick ett glas vatten',helpful:true}));
  await assertSucceeds(setDoc(doc(db(uid),cravingPath('not-helped')),{...base('not-helped'),startIntensity:4,strategy:'Byt miljö',helpful:false}));
  await assertFails(setDoc(doc(db(uid),cravingPath('bad-intensity')),{...base('bad-intensity'),startIntensity:6}));
  await assertFails(setDoc(doc(db(uid),cravingPath('bad-strategy')),{...base('bad-strategy'),strategy:''}));
  await assertFails(setDoc(doc(db(uid),cravingPath('bad-result')),{...base('bad-result'),helpful:'yes'}));
  await assertFails(setDoc(doc(db(uid),cravingPath('unknown')),{...base('unknown'),unknown:true}));
});

test('owners can undo a smoke-free check-in with exactly the next revision', async () => {
  const date = '2026-12-02';
  const checkinPath = `users/alice/checkins/${date}`;
  const ref = doc(db('alice'), checkinPath);
  await assertSucceeds(setDoc(ref, {
    date, complete: true, smokeFree: true, schemaVersion: 1,
    revision: 1, deleted: false, updatedAt: new Date()
  }));
  const undo = {complete: false, smokeFree: false, revision: 2};
  await assertFails(updateDoc(doc(db('bob'), checkinPath), undo));
  await assertSucceeds(updateDoc(ref, undo));
  await assertFails(updateDoc(ref, {complete: true, smokeFree: true, revision: 2}));
  const synced = await getDoc(doc(db('alice'), checkinPath));
  assert.equal(synced.data().smokeFree, false);
});

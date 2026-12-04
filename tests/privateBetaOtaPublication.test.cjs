const {test}=require('node:test');
const assert=require('node:assert/strict');
const {publicationRecord}=require('../scripts/private-beta-ota.cjs');

const checked={source_commit:'a'.repeat(40),runtime:'b'.repeat(40),apk_build:5,version:'1.0.0',notes:'Exact Android notes'};
const offered={
 id:'da12e56f-504f-403f-9905-c2497013aaad',group:'a97b6f90-7421-403e-ad5b-ab716b78191a',
 platform:'android',runtimeVersion:checked.runtime,gitCommitHash:checked.source_commit,createdAt:'2026-12-02T10:00:00Z',
};

test('publication records the Android update ID separately from its group ID',()=>{
 const record=publicationRecord([offered],checked);
 assert.equal(record.eas_group_id,offered.group);
 assert.equal(record.android_update_id,offered.id);
 assert.equal(record.notes,checked.notes);
});

test('publication rejects missing or invalid IDs and EAS offers for a different candidate',()=>{
 for(const patch of [{id:undefined},{id:'invalid'},{platform:'ios'},{runtimeVersion:'other'},{gitCommitHash:'other'}]){
  assert.throws(()=>publicationRecord([{...offered,...patch}],checked),/unexpected publication metadata/);
 }
 assert.throws(()=>publicationRecord([offered,offered],checked),/unexpected publication metadata/);
});

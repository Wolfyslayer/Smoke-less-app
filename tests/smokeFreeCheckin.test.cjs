const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const ts=require('typescript');

function load(file){
 const exports={};
 const context={exports,Date,require:id=>load(path.resolve(path.dirname(file),id+'.ts'))};
 const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 vm.runInNewContext(js,context);
 return exports;
}
const {setSmokeFreeToday}=load('src/utils/checkinActions.ts');
const {addCigaretteEntry,removeCigaretteEntry}=load('src/utils/entryActions.ts');
const {reconcileCheckins}=load('src/checkinSync.ts');
const {previewMerge}=load('src/syncMerge.ts');
const {isOwnedAccountKey}=load('src/accountDeletionSafety.ts');
const {dayKey}=load('src/domain.ts');
const date=dayKey(new Date());
const confirmed={date,complete:true,smokeFree:true};
const undone={date,complete:false,smokeFree:false};
const data=(checkins=[],entries=[])=>({profile:{mode:'quit'},checkins,entries,cravings:[]});
const versions=new Map([[date,3]]);
const observed=new Map([[date,{checkin:confirmed,revision:3}]]);
const normalize=value=>JSON.parse(JSON.stringify(value));

test('explicit confirmation, undo and later cigarette registration use the same check-in',()=>{
 const initial=data();
 const checked=setSmokeFreeToday(initial,date,true);
 assert.deepEqual(normalize(checked.checkins),[confirmed]);
 assert.equal(checked.entries,initial.entries);
 assert.deepEqual(normalize(setSmokeFreeToday(checked,date,false).checkins),[undone]);
 const smoked=addCigaretteEntry(checked,null,null);
 assert.deepEqual(normalize(smoked.checkins),[undone]);
 assert.equal(setSmokeFreeToday(smoked,date,true),smoked);
 assert.deepEqual(normalize(removeCigaretteEntry(smoked,smoked.entries[0].id).checkins),[undone]);
 assert.equal(setSmokeFreeToday(initial,'2000-01-01',true),initial);
 const reduction={...initial,profile:{mode:'reduce'}};
 assert.equal(setSmokeFreeToday(reduction,date,true),reduction);
});

test('reduction reaches zero naturally or on the planned quit date without changing mode',()=>{
 const now=new Date(2026,11,3,12);
 const date=dayKey(now);
 const profile={mode:'reduce',speed:'fast',baseline:2,startAt:new Date(2026,10,29,12).toISOString(),dailyTargetOverride:null};
 const automatic={...data(),profile};
 const before=new Date(2026,11,2,12);
 assert.equal(setSmokeFreeToday(automatic,dayKey(before),true,before),automatic);
 for(const current of [automatic,{...automatic,profile:{...profile,plannedQuitAt:now.toISOString(),dailyTargetOverride:1}}]){
  const checked=setSmokeFreeToday(current,date,true,now);
  assert.deepEqual(normalize(checked.checkins),[{date,complete:true,smokeFree:true}]);
  assert.equal(checked.profile,current.profile);
  assert.equal(setSmokeFreeToday(checked,date,false,now).checkins[0].complete,false);
 }
});

test('offline undo writes only against the observed revision and another device adopts it',()=>{
 const a=reconcileCheckins(data([undone]),data([confirmed]),versions,observed,Date.now());
 assert.deepEqual(normalize(a.writes),[{checkin:undone,expected:{checkin:confirmed,revision:3}}]);
 const b=reconcileCheckins(data([confirmed]),data([undone]),new Map([[date,4]]),observed,Date.now());
 assert.deepEqual(normalize(b.comparable),[undone]);
 assert.equal(b.writes.length,0);
 const stale=reconcileCheckins(data([undone]),data([confirmed]),new Map([[date,5]]),observed,Date.now());
 assert.equal(stale.writes.length,0);
 assert.equal(previewMerge(data(stale.comparable),data([confirmed])).safeToApply,false);
 const unknown=reconcileCheckins(data([undone]),data([confirmed]),versions,new Map(),Date.now());
 assert.equal(unknown.writes.length,0);
 assert.equal(previewMerge(data(unknown.comparable),data([confirmed])).safeToApply,false);
});

test('a cigarette from another device invalidates smoke-free status even before that device saw the check-in',()=>{
 const entry={id:'remote',at:new Date().toISOString()};
 for(const profile of [{mode:'quit'},{mode:'reduce',dailyTargetOverride:0}]){
  const local={...data([confirmed]),profile};
  const recorded=addCigaretteEntry(local,null,null);
  assert.deepEqual(normalize(recorded.checkins),[undone]);
  assert.deepEqual(normalize(removeCigaretteEntry(recorded,recorded.entries[0].id).checkins),[undone]);
  const remote={...data([],[entry]),profile};
  const result=reconcileCheckins(remote,local,versions,new Map(),Date.now());
  assert.deepEqual(normalize(result.writes),[{checkin:undone,expected:{checkin:confirmed,revision:3}}]);
  const reverse=reconcileCheckins(local,remote,new Map(),new Map(),Date.now());
  assert.deepEqual(normalize(reverse.comparable),[undone]);
 }
});

test('check-in sync baselines are purged only with their owning account',()=>{
 assert.equal(isOwnedAccountKey('a','smokeless:checkin-sync:v1:account:a'),true);
 assert.equal(isOwnedAccountKey('a','smokeless:checkin-sync:v1:account:b'),false);
});

const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript');
const identity=require('../config/projectIdentity.json');
function load(file,deps={},globals={}){const context={exports:{},URL,...globals,require:id=>{assert(id in deps,id);return deps[id]}};vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText,context);return context.exports;}
const notes=load('src/updates/previewOtaNotes.ts',{'../betaPortalConfig':{}});
const manifest=load('src/updates/previewManifest.ts',{'../../config/projectIdentity.json':identity});const {createPreviewUpdateService,UPDATE_CHECK_KEY}=load('src/updates/previewUpdateService.ts',{'./previewManifest':manifest,'./previewOtaNotes':notes,'../domain/productLinks':load('src/domain/productLinks.ts')});
const info={applicationId:identity.preview.package,projectId:identity.preview.projectId,channel:'preview',build:10,version:'6.0.0',runtime:'native-1'};
function setup(overrides={}){let at=100000000,writes=[],calls={ota:0,download:0,open:[]};const values=new Map();const deps={info,now:()=>at,storage:{getItem:async key=>values.get(key)??null,setItem:async(key,value)=>{writes.push(key);values.set(key,value)}},checkOta:async()=>{calls.ota++;return {isAvailable:true}},fetchOta:async()=>{calls.download++;return {isNew:true}},openUrl:async url=>calls.open.push(url),...overrides};return {service:createPreviewUpdateService(deps),calls,writes,values,setTime:v=>at=v};}
test('startup checks are throttled, manual checks work, and only the isolated timestamp is stored',async()=>{
 const s=setup();await Promise.all([s.service.check(),s.service.check()]);assert.equal(s.calls.ota,1);await s.service.check();assert.equal(s.calls.ota,1);await s.service.check(true);assert.equal(s.calls.ota,2);assert(s.writes.every(key=>key===UPDATE_CHECK_KEY));assert.equal(s.service.getSnapshot().otaAvailable,true);
});
test('wrong app/channel cannot check, download or open links',async()=>{
 for(const patch of [{applicationId:identity.production.package},{channel:'production'},{projectId:identity.production.projectId}]){const s=setup({info:{...info,...patch}});await s.service.check(true);await s.service.download();await s.service.openNative();assert.equal(s.calls.ota,0);assert.equal(s.calls.download,0);assert.equal(s.calls.open.length,0);}
});
test('OTA download applies at next start without a programmatic reload or duplicate fetch',async()=>{
 const s=setup();await s.service.check(true);await Promise.all([s.service.download(),s.service.download()]);assert.equal(s.calls.download,1);assert.equal(s.service.getSnapshot().status,'downloaded');await s.service.check(true);assert.equal(s.calls.ota,1);
});
test('an offline OTA check gives a recoverable error and can still open the fixed beta portal',async()=>{
 const s=setup({checkOta:async()=>{throw Error('private provider error')}});
 await s.service.check(true);
 assert.equal(s.service.getSnapshot().status,'error');
 assert(!s.service.getSnapshot().message.includes('private provider'));
 await s.service.openNative();
 assert.deepEqual(s.calls.open,['https://wolfyslayer.online/smoke-less/beta/']);
});
test('manifest publisher accepts only finished Preview artifacts',()=>{
 const {manifestFromBuild}=require('../scripts/publish-preview-manifest.cjs');const build={platform:'ANDROID',status:'FINISHED',buildProfile:'preview',distribution:'INTERNAL',updateChannel:{name:'preview'},app:{id:identity.preview.projectId},appIdentifier:identity.preview.package,appBuildVersion:'11',appVersion:'6.0.1',runtime:{version:'native-2'},artifacts:{applicationArchiveUrl:'https://expo.dev/artifacts/eas/example123.apk'}};assert.equal(manifestFromBuild(build).build,11);for(const patch of [{buildProfile:'production'},{status:'ERRORED'},{appIdentifier:identity.production.package},{updateChannel:{name:'production'}},{expirationDate:'2000-01-01T00:00:00Z'}])assert.throws(()=>manifestFromBuild({...build,...patch}));
});
test('no update and failed OTA download preserve history and remain recoverable',async()=>{
 const none=setup({checkOta:async()=>({isAvailable:false})});await none.service.check(true);
 assert.equal(none.service.getSnapshot().status,'ready');assert.equal(none.service.getSnapshot().otaAvailable,false);await none.service.download();assert.equal(none.calls.download,0);
 const failed=setup({fetchOta:async()=>{throw Error('provider secret detail')}});await failed.service.check(true);await failed.service.download();assert.equal(failed.service.getSnapshot().status,'ready');assert.equal(failed.service.getSnapshot().otaAvailable,true);assert(!failed.service.getSnapshot().message.includes('secret'));assert(failed.writes.every(key=>key===UPDATE_CHECK_KEY));
});

test('OTA notes belong to the offered Android ID and a changed download is rejected',async()=>{
 const id='da12e56f-504f-403f-9905-c2497013aaad';
 const lookedUp=[];
 const {service}=setup({
  checkOta:async()=>({isAvailable:true,manifest:{id}}),
  fetchOtaNotes:async offered=>{lookedUp.push(offered);return {version:'1.0.0',notes:'Exact Android notes'};},
  fetchOta:async()=>({isNew:true,manifest:{id:'3268979f-bce3-493f-98bd-c01a001daeba'}}),
 });
 await service.check(true);
 assert.deepEqual(lookedUp,[id]);
 assert.equal(service.getSnapshot().otaNotes.notes,'Exact Android notes');
 await service.download('3268979f-bce3-493f-98bd-c01a001daeba');
 assert.equal(service.getSnapshot().otaNotes.notes,'Exact Android notes');
 await service.download(id);
 assert.equal(service.getSnapshot().status,'ready');
 assert.equal(service.getSnapshot().otaNotes,null);
 assert.match(service.getSnapshot().message,/ändrades under hämtningen/);
});

test('public notes lookup rejects sibling OTA rows and only queries the fixed endpoint',async()=>{
 const id='da12e56f-504f-403f-9905-c2497013aaad';
 const otherId='3268979f-bce3-493f-98bd-c01a001daeba';
 let rows=[{android_update_id:otherId,version:'1.0.0',notes:'Sibling update'}];
 const {fetchPreviewOtaNotes}=load('src/updates/previewOtaNotes.ts',{'../betaPortalConfig':{
  betaPortalProject:'https://example.test',betaPortalPublishableKey:'public-key',
 }},{
  AbortController,setTimeout,clearTimeout,fetch:async(url,options)=>{
   const endpoint=new URL(url);
   assert.equal(endpoint.origin,'https://example.test');
   assert.equal(endpoint.pathname,'/rest/v1/beta_android_ota_changelog');
   assert.equal(endpoint.searchParams.get('android_update_id'),'eq.'+id);
   assert.equal(options.redirect,'error');
   return {ok:true,json:async()=>rows};
  },
 });
 assert.equal(await fetchPreviewOtaNotes(id),null);
 rows=[{android_update_id:id,version:'1.0.0',notes:'Correct update'}];
 assert.equal((await fetchPreviewOtaNotes(id)).notes,'Correct update');
});

test('verified OTA waits for safe persistence and can retry a reload without refetching',async()=>{
 const id='da12e56f-504f-403f-9905-c2497013aaad';
 let fetched=0,reloads=0;
 const {service}=setup({
  checkOta:async()=>({isAvailable:true,manifest:{id}}),
  fetchOta:async()=>{fetched++;return {isNew:true,manifest:{id}};},
  reload:async()=>{if(++reloads===1)throw Error('reload unavailable');},
 });
 await service.check(true);
 await service.download(id,async()=>false);
 assert.equal(reloads,0);
 assert.equal(service.getSnapshot().status,'downloaded');
 await service.restart(async()=>true);
 assert.match(service.getSnapshot().message,/Kunde inte starta om/);
 await service.restart(async()=>true);
 assert.equal(reloads,2);
 assert.equal(fetched,1);
});

test('matching OTA automatically restarts once and rollback never invokes automatic restart',async()=>{
 const id='da12e56f-504f-403f-9905-c2497013aaad';
 for(const rollback of [false,true]){
  let reloads=0;
  const {service}=setup({
   checkOta:async()=>rollback?{isAvailable:false,isRollBackToEmbedded:true}:{isAvailable:true,manifest:{id}},
   fetchOta:async()=>rollback?{isNew:false,isRollBackToEmbedded:true}:{isNew:true,manifest:{id}},
   reload:async()=>{reloads++;},
  });
  await service.check(true);
  await Promise.all([service.download(rollback?null:id,async()=>true),service.download(rollback?null:id,async()=>true)]);
  assert.equal(reloads,rollback?0:1);
 }
});

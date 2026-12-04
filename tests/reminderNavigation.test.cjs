const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');

function load(file,dependencies){
 const exports={};
 vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{
  exports,require:id=>dependencies[id],
 });
 return exports;
}
const ids=['smokeless-checkin-v2','smokeless-risk-v2'];
const navigation=load('src/notifications/reminderNavigation.ts',{'../domain/reminders':{reminderIds:ids}});
const response=(identifier,date,type='daily',actionIdentifier='default')=>({actionIdentifier,notification:{date,request:{identifier,trigger:{type}}}});

test('push routing accepts only a Preview OTA identifier from the push channel',()=>{
 const id='da12e56f-504f-403f-9905-c2497013aaad';
 assert.equal(navigation.previewPushUpdateId({type:'push'},{kind:'preview-ota',updateId:id}),id);
 assert.equal(navigation.previewPushUpdateId({type:'daily'},{kind:'preview-ota',updateId:id}),null);
 assert.equal(navigation.previewPushUpdateId({type:'push'},{kind:'preview-ota',updateId:'https://example.test/'}),null);
});

test('local reminders wait for session readiness and each occurrence is handled once',()=>{
 const navigated=[];
 const states=[],refs=[],effects=[];
 let stateIndex,refIndex,effectIndex,listener;
 let latest=response(ids[0],1,'weekly');
 const react={
  useState:initial=>{const i=stateIndex++;if(!(i in states))states[i]=initial;return [states[i],next=>states[i]=next];},
  useRef:initial=>{const i=refIndex++;return refs[i]??(refs[i]={current:initial});},
  useEffect:(effect,deps)=>{const i=effectIndex++,previous=effects[i];if(previous&&deps.every((value,index)=>Object.is(value,previous.deps[index])))return;previous?.cleanup?.();effects[i]={deps,cleanup:effect()};},
 };
 const notifications={
  DEFAULT_ACTION_IDENTIFIER:'default',
  setNotificationHandler(){},
  addNotificationResponseReceivedListener:callback=>{listener=callback;return {remove(){}};},
  getLastNotificationResponse:()=>latest,
  clearLastNotificationResponse:()=>{latest=null;},
 };
 const {useReminderNavigation}=load('src/hooks/useReminderNavigation.ts',{
  react,'react-native':{Platform:{OS:'android'}},'expo-notifications':notifications,'../notifications/reminderNavigation':navigation,
 });
 const render=ready=>{stateIndex=refIndex=effectIndex=0;useReminderNavigation(ready,destination=>navigated.push(destination));};
 render(false);
 listener(latest);
 render(false);
 assert.deepEqual(navigated,[]);
 render(true);
 assert.deepEqual(navigated,['register']);
 assert.equal(latest,null);
 listener(response(ids[0],1,'weekly'));
 listener(response(ids[1],2,'push'));
 listener(response(ids[1],2,'daily','dismiss'));
 listener(response('unrecognized',2));
 render(true);
 assert.deepEqual(navigated,['register']);
 listener(response(ids[1],3));
 render(true);
 listener(response(ids[1],4));
 render(true);
 assert.deepEqual(navigated,['register','sos','sos']);
});

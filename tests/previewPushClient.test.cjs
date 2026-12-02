const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript');

const install='da12e56f-504f-403f-9905-c2497013aaad',key='a97b6f90-7421-403e-ad5b-ab716b78191a';
const hours={zone:'Europe/Stockholm',start_hour:22,end_hour:7};
function fixture(){
 const values=new Map(),history=[];
 let offline=false,failActivation=false;
 const storage={getItem:async k=>values.get(k)??null,setItem:async(k,v)=>values.set(k,v),removeItem:async k=>values.delete(k)};
 const exports={};
 vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/notifications/previewPushClient.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText,{
  exports,AbortController,setTimeout,clearTimeout,
  require:id=>id==='../feedback/betaEmailCode'?{verifyBetaCode:async()=> 'access'}:id==='@react-native-async-storage/async-storage'?storage:{betaPortalProject:'https://test.invalid',betaPortalPublishableKey:'public'},
  fetch:async(url,request)=>{
   const path=new URL(url).pathname;
   history.push({path,body:JSON.parse(request.body),authorized:!!request.headers.Authorization});
   if(offline||failActivation&&path.endsWith('/activate_beta_consumer_push'))throw Error('offline');
    if(path.endsWith('/allocate_beta_consumer_push'))return Response.json({install,key});
   if(path.endsWith('/activate_beta_consumer_push'))assert([...values.values()][0].includes('"state":"pending"'));
   if(path.endsWith('/refresh_beta_consumer_push'))return Response.json(true);
   return new Response(null,{status:204});
  },
 });
 return {client:exports,values,history,setOffline:value=>offline=value,failActivation:()=>failActivation=true};
}
test('consent is revocable without keeping beta credentials and can retry offline opt-out',async()=>{
 const f=fixture();
 await f.client.enablePreviewPush('test@example.invalid','password','ExpoPushToken[test]','a'.repeat(40),hours);
 assert(![...f.values.values()][0].includes('password'));
 assert(![...f.values.values()][0].includes('access'));
 assert.equal(await f.client.reconcilePreviewPush(true,hours),true);
 f.setOffline(true);
 await assert.rejects(f.client.disablePreviewPush());
 assert([...f.values.values()][0].includes('"state":"revoke"'));
 f.setOffline(false);
 await f.client.retryPendingPreviewPush();
 assert.equal(f.values.size,0);
 assert.equal(f.history.at(-1).authorized,false);
 assert.equal(f.history.at(-1).body.revoke_key,key);
});
test('a failed activation keeps a revocation key for recovery',async()=>{
 const f=fixture();f.failActivation();
 await assert.rejects(f.client.enablePreviewPush('test@example.invalid','password','ExpoPushToken[test]','a'.repeat(40),hours));
 await f.client.retryPendingPreviewPush();
 assert.equal(f.values.size,0);
});

test('email codes use existing accounts and are exchanged for a Supabase session',async()=>{
 const exports={},calls=[];
 vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/feedback/betaEmailCode.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{
  exports,require:()=>({betaPortalProject:'https://test.invalid',betaPortalPublishableKey:'public'}),
  fetch:async(url,request)=>{
   calls.push([new URL(url).pathname,JSON.parse(request.body)]);
   return Response.json({access_token:'access'});
  },
 });
 await exports.requestBetaCode(' test@example.invalid ');
 assert.equal(await exports.verifyBetaCode('test@example.invalid','bad'),null);
 assert.equal(await exports.verifyBetaCode('test@example.invalid','123456'),'access');
 assert.deepEqual(calls,[
  ['/auth/v1/otp',{email:'test@example.invalid',create_user:false}],
  ['/auth/v1/verify',{email:'test@example.invalid',token:'123456',type:'email'}],
 ]);
});

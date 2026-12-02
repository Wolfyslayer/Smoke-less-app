const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');

function load(path){
 const exports={};
 vm.runInNewContext(ts.transpileModule(fs.readFileSync(path,'utf8'),{
  compilerOptions:{module:ts.ModuleKind.CommonJS},
 }).outputText,{exports});
 return exports;
}

test('completed Google onboarding crosses the account remount once and preserves existing plans and records',async()=>{
 const {stageGoogleOnboarding,takeGoogleOnboarding}=load('src/onboardingGoogleHandoff.ts');
 const {completeOnboarding}=load('src/domain/onboarding.ts');
 const selected={baseline:12};
 const history={entries:[{id:'existing'}]};
 let confirm;
 const signedIn=new Promise(resolve=>{confirm=resolve;});
 stageGoogleOnboarding(selected,signedIn);
 const resumed=takeGoogleOnboarding('account-a',()=>true);
 confirm('account-a');
 const plan=await resumed;
 assert.equal(plan,selected);
 assert.equal(completeOnboarding(history,plan).profile,selected);
 assert.equal(completeOnboarding(history,plan).entries,history.entries);
 const existing={...history,profile:{baseline:20}};
 assert.equal(completeOnboarding(existing,plan),existing);
 assert.equal(await takeGoogleOnboarding('account-a',()=>true),null);
});

test('failed Google sign-in and a different UID cannot receive the completed plan',async()=>{
 const {stageGoogleOnboarding,takeGoogleOnboarding}=load('src/onboardingGoogleHandoff.ts');
 stageGoogleOnboarding({baseline:12},Promise.resolve(null));
 assert.equal(await takeGoogleOnboarding('account-a',()=>true),null);
 stageGoogleOnboarding({baseline:12},Promise.resolve('account-a'));
 assert.equal(await takeGoogleOnboarding('account-b',()=>true),null);
 assert.equal(await takeGoogleOnboarding('account-a',()=>true),null);
});

test('an effect replay cannot consume the plan on behalf of a stale account session',async()=>{
 const {stageGoogleOnboarding,takeGoogleOnboarding}=load('src/onboardingGoogleHandoff.ts');
 const plan={baseline:12};
 stageGoogleOnboarding(plan,Promise.resolve('account-a'));
 assert.equal(await takeGoogleOnboarding('account-a',()=>false),null);
 assert.equal(await takeGoogleOnboarding('account-a',()=>true),plan);
});

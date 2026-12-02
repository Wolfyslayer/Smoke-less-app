import AsyncStorage from '@react-native-async-storage/async-storage';
import {betaPortalProject,betaPortalPublishableKey} from '../betaPortalConfig';

const storageKey='smokeless:preview-push-installation:v1';
type Device={install:string;key:string;state:'pending'|'active'|'revoke'};
export type PushHours={zone:string;start_hour:number|null;end_hour:number|null};
const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
let tail:Promise<unknown>=Promise.resolve();

function serialize<T>(task:()=>Promise<T>):Promise<T>{
 const result=tail.then(task,task);
 tail=result.catch(()=>{});
 return result;
}
async function call(path:string,body:object,access?:string){
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const response=await fetch(betaPortalProject+path,{
   method:'POST',redirect:'error',signal:controller.signal,
   headers:{apikey:betaPortalPublishableKey,'Content-Type':'application/json',...(access?{Authorization:'Bearer '+access}:{})},
   body:JSON.stringify(body),
  });
  if(!response.ok)throw Error('Beta request failed');
  if(response.status===204)return null;
  const text=await response.text();
  return text?JSON.parse(text):null;
 }finally{clearTimeout(timeout);}
}
const rpc=(name:string,body:object,access?:string)=>call('/rest/v1/rpc/'+name,body,access);
async function read():Promise<Device|null>{
 const raw=await AsyncStorage.getItem(storageKey);
 if(!raw)return null;
 const device=JSON.parse(raw) as Partial<Device>;
 if(typeof device.install!=='string'||!uuid.test(device.install)||typeof device.key!=='string'||!uuid.test(device.key)||
    (device.state!=='pending'&&device.state!=='active'&&device.state!=='revoke'))throw Error('Invalid device record');
 return device as Device;
}
const persist=(device:Device)=>AsyncStorage.setItem(storageKey,JSON.stringify(device));
async function revoke(device:Device){
 await persist({...device,state:'revoke'});
 await rpc('revoke_beta_consumer_push',{install:device.install,revoke_key:device.key});
 await AsyncStorage.removeItem(storageKey);
}
export const disablePreviewPush=()=>serialize(async()=>{
 const device=await read();
 if(device)await revoke(device);
});
export const retryPendingPreviewPush=()=>serialize(async()=>{
 const device=await read();
 if(device&&device.state!=='active')await revoke(device);
});
export const reconcilePreviewPush=(master:boolean,hours:PushHours,identity?:{runtime:string;getToken:()=>Promise<string>})=>serialize(async()=>{
 const device=await read();
 if(!device)return false;
 if(!master||device.state!=='active'){
  await revoke(device);
  return false;
 }
 const token=identity?{push_token:await identity.getToken(),app_runtime:identity.runtime}:{};
 const current=await rpc('refresh_beta_consumer_push',{install:device.install,device_key:device.key,...hours,...token});
 if(current!==true)await AsyncStorage.removeItem(storageKey);
 return current===true;
});
export const enablePreviewPush=(email:string,password:string,token:string,runtime:string,hours:PushHours)=>serialize(async()=>{
 const existing=await read();
 if(existing)await revoke(existing);
 const session=await call('/auth/v1/token?grant_type=password',{email,password});
 const access=session?.access_token;
 if(typeof access!=='string'||!access)throw Error('Beta sign-in failed');
 const allocation=await rpc('allocate_beta_consumer_push',{},access);
 if(typeof allocation?.install!=='string'||!uuid.test(allocation.install)||typeof allocation?.key!=='string'||!uuid.test(allocation.key))throw Error('Invalid device allocation');
 const device:Device={install:allocation.install,key:allocation.key,state:'pending'};
 await persist(device);
 await rpc('activate_beta_consumer_push',{install:device.install,device_key:device.key,push_token:token,app_runtime:runtime,...hours},access);
 await persist({...device,state:'active'});
});

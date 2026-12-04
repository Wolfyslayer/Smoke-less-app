import {betaPortalProject,betaPortalPublishableKey} from '../betaPortalConfig';

export type PreviewOtaNotes={version:string;notes:string};
const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

export function offeredUpdateId(manifest:unknown):string|null{
 if(!manifest||typeof manifest!=='object'||!('id' in manifest))return null;
 return typeof manifest.id==='string'&&uuid.test(manifest.id)?manifest.id.toLowerCase():null;
}

export async function fetchPreviewOtaNotes(id:string):Promise<PreviewOtaNotes|null>{
 if(!uuid.test(id))return null;
 const url=new URL(betaPortalProject+'/rest/v1/beta_android_ota_changelog');
 url.searchParams.set('android_update_id','eq.'+id);
 url.searchParams.set('select','android_update_id,version,notes');
 url.searchParams.set('limit','2');
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),5000);
 try{
  const response=await fetch(url.toString(),{headers:{apikey:betaPortalPublishableKey},redirect:'error',signal:controller.signal});
  if(!response.ok)return null;
  const rows:unknown=await response.json();
  if(!Array.isArray(rows)||rows.length!==1)return null;
  const release=rows[0];
  if(release?.android_update_id!==id||typeof release.version!=='string'||typeof release.notes!=='string')return null;
  const version=release.version.trim(),notes=release.notes.trim();
  return version&&version.length<=100&&notes&&notes.length<=4000?{version,notes}:null;
 }catch{return null;}
 finally{clearTimeout(timeout);}
}

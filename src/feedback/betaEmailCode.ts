import {betaPortalProject,betaPortalPublishableKey} from '../betaPortalConfig';

async function auth(path:string,body:object){
 return fetch(betaPortalProject+'/auth/v1/'+path,{
  method:'POST',redirect:'error',
  headers:{apikey:betaPortalPublishableKey,'Content-Type':'application/json'},
  body:JSON.stringify(body),
 });
}

export async function requestBetaCode(email:string){
 const response=await auth('otp',{email:email.trim(),create_user:false});
 if(response.status===429)throw Error('För många kodförsök. Vänta en stund.');
 if(!response.ok&&response.status!==400&&response.status!==422)throw Error('Kunde inte begära en kod.');
}

export async function verifyBetaCode(email:string,code:string):Promise<string|null>{
 if(!/^\d{6,10}$/.test(code.trim()))return null;
 const response=await auth('verify',{email:email.trim(),token:code.trim(),type:'email'});
 if([400,401,403,422].includes(response.status))return null;
 if(!response.ok)throw Error('Kunde inte verifiera koden.');
 const {access_token:token}=await response.json();
 return typeof token==='string'&&token?token:null;
}

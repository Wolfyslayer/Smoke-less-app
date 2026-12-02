import type {Profile} from './domain';

type Handoff={profile:Profile;uid:Promise<string|null>};
let pending:Handoff|null=null;

// The guest and account sessions are separate React trees. Only the plan
// explicitly selected at the end of setup is carried between them.
export function stageGoogleOnboarding(profile:Profile,uid:Promise<string|null>) {
 pending={profile,uid};
}

export function googleOnboardingPending(){return pending!==null;}

export async function takeGoogleOnboarding(expectedUid:string,isCurrent:()=>boolean):Promise<Profile|null>{
 const attempt=pending;
 if(!attempt)return null;
 const uid=await attempt.uid;
 if(pending!==attempt||!isCurrent())return null;
 pending=null;
 return uid===expectedUid?attempt.profile:null;
}

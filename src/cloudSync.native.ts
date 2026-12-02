import firestore from '@react-native-firebase/firestore';
import {getAuth} from '@react-native-firebase/auth';
import type {Data,Profile} from './domain';
import {isCloudCheckin,isCloudData, userDocumentPath} from './cloudSchema';
import {readCloudSnapshot} from './cloudRead.native';
import {previewMerge,canUpdateObservedPlan} from './syncMerge';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {assertAccountWritable,writeAccountScoped} from './accountDeletionSafety';
import {recordServerDeletion} from './cloudDeletion.native';
import {accountDeletionRemoteEnabled} from './accountDeletionConfig';

import {reconcileCheckins,sameCheckin,type CheckinVersion} from './checkinSync';

async function readCheckinBaseline(key:string):Promise<Map<string,CheckinVersion>>{
 const raw=await AsyncStorage.getItem(key);
 const records:unknown=raw===null?[]:JSON.parse(raw);
 if(!Array.isArray(records))throw new Error('Lokala synkversioner för avstämningar är ogiltiga.');
 const versions=new Map<string,CheckinVersion>();
 for(const record of records){
  if(!isCloudCheckin(record?.checkin)||!Number.isSafeInteger(record.revision)||record.revision<1){
   throw new Error('Lokal synkversion för avstämning är ogiltig.');
  }
  versions.set(record.checkin.date,record);
 }
 return versions;
}
// Profile writes still use a session-only baseline.
const observedPlans = new Map<string,string>();
let accountEpoch=0;
/** Forget in-memory cloud baselines on account transitions. */
export function resetObservedCloudPlans():void { accountEpoch++; observedPlans.clear(); }
const fingerprint = (profile:Profile) => JSON.stringify(Object.fromEntries(Object.entries(profile).filter(([,v])=>v!==undefined).sort(([a],[b])=>a.localeCompare(b))));

/**
 * Safe, additive synchronization: read server state, merge only when there
 * are no conflicts/tombstones, and create missing documents transactionally.
 * Mutations require an observed version, checked again inside a transaction.
 */
export async function syncCloudData(uid: string, local: Data): Promise<Data> {
  await assertAccountWritable(AsyncStorage,uid);
  const startedEpoch=accountEpoch;
  const assertUser = () => {
    if(startedEpoch!==accountEpoch) throw new Error('Kontosessionen ändrades. Synkronisering avbruten.');
    if (getAuth().currentUser?.uid !== uid) throw new Error('Kontot ändrades. Synkronisering avbruten.');
  };
  assertUser();
  if (!isCloudData(local)) throw new Error('Lokala data har ogiltigt format för molnsynkronisering.');
  const remote = await readCloudSnapshot(uid);
  assertUser();
  if (remote.hasTombstones) throw new Error('Molnet innehåller raderade poster. Automatisk synkronisering pausad för att undvika återställning av raderad data.');
  const remotePlan = remote.data.profile;
  const localPlan = local.profile;
  const known = observedPlans.get(uid);
  const planChanged = !!localPlan && !!remotePlan && fingerprint(localPlan)!==fingerprint(remotePlan);
  // The cloud owns an existing plan on the first sync after login (or after a
  // different device changed it). A locally edited plan may only be uploaded
  // after this session has observed the exact remote baseline. This prevents
  // a stale local plan from blocking all history synchronization.
  const canUpdatePlan = planChanged && canUpdateObservedPlan(known,remotePlan);
  const cloudOwnsPlan = planChanged && !canUpdatePlan;
  const baselineKey=`smokeless:checkin-sync:v1:account:${encodeURIComponent(uid)}`;
  const observed=await readCheckinBaseline(baselineKey);
  assertUser();
  const checkins=reconcileCheckins(local,remote.data,remote.checkinRevisions,observed,Date.now());
  const preview=previewMerge({
    ...local,
    profile:cloudOwnsPlan||canUpdatePlan?remotePlan:local.profile,
    checkins:checkins.comparable,
  },remote.data);
  if (!preview.safeToApply) {
    const types=[...new Set(preview.conflicts.map(conflict=>conflict.collection))].join(', ');
    throw new Error('Lokal historik och molnhistorik skiljer sig ('+types+'). Automatisk synkronisering pausad för att undvika överskrivning.');
  }
  const writeStage=async <T>(stage:string,operation:()=>Promise<T>):Promise<T>=>{
    try{return await operation();}
    catch(error){const message=error instanceof Error?error.message:String(error);throw new Error('Firestore / '+stage+': '+message);}
  };
  const db=firestore();
  const base=db.doc(userDocumentPath(uid));
  const jobs: {path:string;payload:Record<string,unknown>}[] = [];
  if (local.profile && !remote.data.profile) jobs.push({path:'settings/plan',payload:local.profile as unknown as Record<string,unknown>});
  const addMissing = <T extends Record<string,unknown>>(collection:string, localItems:T[], remoteItems:T[], key:(v:T)=>string) => {
    const existing = new Set(remoteItems.map(key));
    for (const item of localItems) if (!existing.has(key(item))) jobs.push({path:collection+'/'+key(item),payload:item});
  };
  addMissing('entries',local.entries as unknown as Record<string,unknown>[],remote.data.entries as unknown as Record<string,unknown>[],v=>String(v.id));
  addMissing('cravings',local.cravings as unknown as Record<string,unknown>[],remote.data.cravings as unknown as Record<string,unknown>[],v=>String(v.id));
  addMissing('checkins',checkins.comparable as unknown as Record<string,unknown>[],remote.data.checkins as unknown as Record<string,unknown>[],v=>String(v.date));
  if (canUpdatePlan && localPlan && remotePlan) {
    assertUser();
    const planDoc=base.collection('settings').doc('plan');
    await writeStage('uppdatera plan',()=>db.runTransaction(async transaction=>{
      const current=await transaction.get(planDoc);
      if (!current.exists()) throw new Error('Planen ändrades i molnet. Försök igen.');
      const raw=current.data() as Record<string,unknown>;
      if (raw.schemaVersion!==1 || raw.deleted!==false || !Number.isInteger(raw.revision) || (raw.revision as number)<1) throw new Error('Planens molnversion är ogiltig.');
      const {schemaVersion,revision,deleted,updatedAt,...payload}=raw;
      if (fingerprint(payload as Profile)!==known) throw new Error('Planen ändrades på en annan enhet. Ingen information har skrivits över.');
      assertUser();
      transaction.set(planDoc,{...Object.fromEntries(Object.entries(localPlan).filter(([,value])=>value!==undefined)),schemaVersion:1,revision:(revision as number)+1,deleted:false,updatedAt:firestore.FieldValue.serverTimestamp()});
    }));
  }
  for (const job of jobs) {
    assertUser();
    const targetDoc=base.collection(job.path.split('/')[0]).doc(job.path.split('/')[1]);
    await writeStage('skapa '+job.path,()=>db.runTransaction(async transaction => {
      const existing = await transaction.get(targetDoc);
      if (existing.exists()) {
        // A concurrent writer appeared; do not overwrite it.
        throw new Error('Molndata ändrades under synkroniseringen. Försök igen.');
      }
      assertUser();
      transaction.set(targetDoc,{
        ...Object.fromEntries(Object.entries(job.payload).filter(([,value])=>value!==undefined)),
        schemaVersion:1,
        revision:1,
        deleted:false,
        updatedAt:firestore.FieldValue.serverTimestamp(),
      });
    }));
  }
  const updated=new Map<string,CheckinVersion>();
  for(const {checkin,expected} of checkins.writes){
    assertUser();
    const target=base.collection('checkins').doc(checkin.date);
    const version=await writeStage('uppdatera avstämning',()=>db.runTransaction(async transaction=>{
      const current=await transaction.get(target);
      const raw=current.data();
      if(!raw||raw.schemaVersion!==1||raw.deleted!==false||raw.revision!==expected.revision||
         !sameCheckin({date:raw.date,complete:raw.complete,smokeFree:raw.smokeFree},expected.checkin)){
        throw new Error('Avstämningen ändrades på en annan enhet. Försök igen.');
      }
      assertUser();
      const revision=expected.revision+1;
      transaction.set(target,{...checkin,schemaVersion:1,revision,deleted:false,updatedAt:firestore.FieldValue.serverTimestamp()});
      return {checkin,revision};
    }));
    updated.set(checkin.date,version);
  }
  for(const checkin of checkins.comparable){
    if(!remote.checkinRevisions.has(checkin.date))checkins.baseline.set(checkin.date,{checkin,revision:1});
  }
  for(const [date,version] of updated)checkins.baseline.set(date,version);
  assertUser();
  const baseline=[...checkins.baseline.values()].sort((a,b)=>a.checkin.date.localeCompare(b.checkin.date));
  const previous=[...observed.values()].sort((a,b)=>a.checkin.date.localeCompare(b.checkin.date));
  if(JSON.stringify(baseline)!==JSON.stringify(previous)){
    await writeAccountScoped(AsyncStorage,uid,baselineKey,JSON.stringify(baseline));
  }
  assertUser();
  const finalPlan=canUpdatePlan?localPlan:preview.merged.profile;
  if(finalPlan) observedPlans.set(uid,fingerprint(finalPlan));
  else observedPlans.delete(uid);
  return {...preview.merged,profile:finalPlan,checkins:preview.merged.checkins.map(checkin=>updated.get(checkin.date)?.checkin??checkin)};
}

/** Subscribe to server changes in all four account collections.
 * Listener callbacks only request a safe re-sync; they never overwrite local data.
 */
export function subscribeCloudChanges(uid:string,onChange:()=>void,onError:(error:Error)=>void):()=>void {
 if(getAuth().currentUser?.uid!==uid)return ()=>{};
 const base=firestore().doc(userDocumentPath(uid));
 const stops:(()=>void)[]=[];
 let initial=accountDeletionRemoteEnabled?5:4;
 const changed=()=>{if(initial>0){initial--;return;}if(getAuth().currentUser?.uid===uid)onChange();};
 const failed=(error:Error)=>{if(getAuth().currentUser?.uid===uid)onError(error);};
 try{
  if(accountDeletionRemoteEnabled)stops.push(base.collection('control').doc('deletion').onSnapshot(snapshot=>{
   if(snapshot.exists())void recordServerDeletion(uid,snapshot.data()?.state).catch(failed);
   else changed();
  },failed));
  stops.push(base.collection('settings').doc('plan').onSnapshot(changed,failed));
  for(const name of ['entries','cravings','checkins']){
   stops.push(base.collection(name).onSnapshot(changed,failed));
  }
 }catch(error){
  stops.forEach(stop=>stop());
  failed(error instanceof Error?error:new Error(String(error)));
 }
 return ()=>stops.forEach(stop=>stop());
}

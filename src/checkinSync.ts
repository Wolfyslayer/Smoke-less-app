import {dayKey,type Checkin,type Data} from './domain';

export type CheckinVersion={checkin:Checkin;revision:number};
export const sameCheckin=(a:Checkin|undefined,b:Checkin|undefined)=>
 a===undefined||b===undefined?a===b:a.date===b.date&&a.complete===b.complete&&a.smokeFree===b.smokeFree;

/** Reconcile only explicit check-in edits. The regular merge still detects unrelated conflicts. */
export function reconcileCheckins(local:Data,remote:Data,versions:Map<string,number>,observed:Map<string,CheckinVersion>,now:number){
 const localDays=new Map(local.checkins.map(checkin=>[checkin.date,checkin]));
 const remoteDays=new Map(remote.checkins.map(checkin=>[checkin.date,checkin]));
 const writes:{checkin:Checkin;expected:CheckinVersion}[]=[];
 const baseline=new Map<string,CheckinVersion>();
 if(localDays.size!==local.checkins.length||remoteDays.size!==remote.checkins.length){
  return {comparable:local.checkins,writes,baseline:observed};
 }
 const quit=local.profile?.mode==='quit'||remote.profile?.mode==='quit';
 const smokedDays=new Set([...local.entries,...remote.entries].filter(entry=>Date.parse(entry.at)<=now).map(entry=>dayKey(new Date(entry.at))));
 const comparable=new Map(localDays);
 for(const [date,server] of remoteDays){
  const revision=versions.get(date);
  if(revision===undefined)continue;
  const previous=observed.get(date);
  const current=localDays.get(date);
  const serverVersion={checkin:server,revision};
  const smokeFreeInvalid=smokedDays.has(date)&&quit&&(server.smokeFree||current?.smokeFree);
  if(smokeFreeInvalid){
   const checkin={date,complete:false,smokeFree:false};
   if(!sameCheckin(checkin,server))writes.push({checkin,expected:serverVersion});
   comparable.set(date,server);
  }else if(!current||sameCheckin(current,server)){
   baseline.set(date,serverVersion);
  }else if(previous&&current){
   if(sameCheckin(current,previous.checkin)){
    // Adopt a newer cloud version when this device did not edit the day.
    comparable.set(date,server);
    baseline.set(date,previous);
   }else if(previous.revision===revision&&sameCheckin(previous.checkin,server)){
    writes.push({checkin:current,expected:serverVersion});
    comparable.set(date,server);
   }
  }
 }
 for(const [date,checkin] of localDays){
  if(!remoteDays.has(date)&&checkin.smokeFree&&smokedDays.has(date)&&quit){
   comparable.set(date,{date,complete:false,smokeFree:false});
  }
 }
 return {comparable:[...comparable.values()],writes,baseline};
}

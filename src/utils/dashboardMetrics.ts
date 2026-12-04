import type {Data} from '../domain';
import {dayKey,target} from '../domain';

export function getDashboardMetrics(data:Data,clock:number){
 const now=new Date(clock);
 const today=dayKey(now);
 const p=data.profile;
 const goal=p?target(p,now):0;
 const planDates=Array.from({length:7},(_,i)=>{
  const date=new Date(clock);
  date.setHours(12,0,0,0);
  date.setDate(date.getDate()-(6-i));
  return date;
 });
 const counts=new Map(planDates.map(date=>[dayKey(date),0]));
 // Include today's key even if switching calendar dates produced an unusual week.
 counts.set(today,0);
 const confirmedKeys=new Set(data.checkins.filter(checkin=>checkin.complete).map(checkin=>checkin.date));
 const cutoff=clock-30*86400000;
 const recentCigarettes:Data['entries']=[];
 const cigaretteCounts:Record<string,number>={};
 for(const entry of data.entries){
  const at=Date.parse(entry.at);
  if(!Number.isFinite(at)||at>clock)continue;
  const key=dayKey(new Date(at));
  const logged=counts.get(key);
  if(logged!==undefined)counts.set(key,logged+1);
  if(at>=cutoff){
   recentCigarettes.push(entry);
   if(entry.trigger)cigaretteCounts[entry.trigger]=(cigaretteCounts[entry.trigger]??0)+1;
  }
 }
 const sorted=[...data.entries].sort((a,b)=>b.at.localeCompare(a.at));
 const last=sorted.find(entry=>Date.parse(entry.at)<=clock);
 const elapsed=last?Math.max(0,Math.floor((clock-Date.parse(last.at))/60000)):null;
 const duration=elapsed===null?'Ingen registrerad':elapsed>=60?Math.floor(elapsed/60)+' h '+elapsed%60+' min':elapsed+' min';
 const planWeek=planDates.map(date=>{
  const key=dayKey(date),logged=counts.get(key)??0,limit=p?target(p,date):0,confirmed=confirmedKeys.has(key);
  return {key,logged,limit,confirmed,within:confirmed&&logged<=limit};
 });
 const confirmedDays=planWeek.filter(day=>day.confirmed).length;
 const withinDays=planWeek.filter(day=>day.within).length;
 const todayReduction=p?Math.max(0,p.baseline-goal):0;
 const recentCravings:Data['cravings']=[];
 const cravingCounts:Record<string,number>={};
 for(const craving of data.cravings){
  const at=Date.parse(craving.at);
  if(at>=cutoff&&at<=clock){
   recentCravings.push(craving);
   cravingCounts[craving.trigger]=(cravingCounts[craving.trigger]??0)+1;
  }
 }
 const cravingTriggers=Object.entries(cravingCounts).sort((a,b)=>b[1]-a[1]);
 const cigaretteTriggers=Object.entries(cigaretteCounts).sort((a,b)=>b[1]-a[1]);
 const weekly=planWeek.map(day=>day.logged);
 const todayCount=counts.get(today)??0;
 return {p,today,todayCount,goal,sorted,last,elapsed,duration,planWeek,confirmedDays,withinDays,todayReduction,recentCravings,cravingTriggers,recentCigarettes,cigaretteTriggers,weekly};
}

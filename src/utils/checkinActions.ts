import {dayKey,target,type Data} from '../domain';

/** Mark a day as checked in, replacing an earlier check-in for that date. */
export function confirmDailyCheckin(data:Data,date:string,todayCount:number):Data{
 return {...data,checkins:[...data.checkins.filter(c=>c.date!==date),{date,complete:true,smokeFree:todayCount===0}]};
}

export function setSmokeFreeToday(data:Data,shownDay:string,confirmed:boolean,now=new Date()):Data{
 const date=dayKey(now);
 if(!data.profile||shownDay!==date||target(data.profile,now)!==0)return data;
 const current=data.checkins.find(checkin=>checkin.date===date);
 if(!confirmed&&!(current?.complete&&current.smokeFree))return data;
 if(confirmed&&(current?.complete&&current.smokeFree||data.entries.some(entry=>{
  const at=new Date(entry.at);
  return at<=now&&dayKey(at)===date;
 })))return data;
 return {...data,checkins:[...data.checkins.filter(checkin=>checkin.date!==date),{date,complete:confirmed,smokeFree:confirmed}]};
}

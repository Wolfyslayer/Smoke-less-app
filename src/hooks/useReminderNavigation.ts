import {useEffect,useRef,useState} from 'react';
import {Platform} from 'react-native';
import * as Notifications from 'expo-notifications';
import {reminderDestination} from '../notifications/reminderNavigation';

type Destination=NonNullable<ReturnType<typeof reminderDestination>>;
let lastHandled:string|null=null;

export function useReminderNavigation(ready:boolean,onNavigate:(destination:Destination)=>void){
 const [pending,setPending]=useState<{key:string;destination:Destination}|null>(null);
 const navigate=useRef(onNavigate);
 navigate.current=onNavigate;
 useEffect(()=>{
  if(Platform.OS!=='android')return;
  const receive=(response:Notifications.NotificationResponse)=>{
   const {request,date}=response.notification;
   const destination=reminderDestination(request);
   if(response.actionIdentifier!==Notifications.DEFAULT_ACTION_IDENTIFIER||!destination)return;
   const key=request.identifier+':'+date;
   if(key!==lastHandled)setPending({key,destination});
  };
  const subscription=Notifications.addNotificationResponseReceivedListener(receive);
  const initial=Notifications.getLastNotificationResponse();
  if(initial)receive(initial);
  return ()=>subscription.remove();
 },[]);
 useEffect(()=>{
  if(!ready||!pending)return;
  setPending(null);
  if(lastHandled===pending.key)return;
  lastHandled=pending.key;
  const latest=Notifications.getLastNotificationResponse();
  if(latest&&latest.notification.request.identifier+':'+latest.notification.date===pending.key){
   Notifications.clearLastNotificationResponse();
  }
  navigate.current(pending.destination);
 },[ready,pending]);
}

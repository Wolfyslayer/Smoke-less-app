import {useEffect,useRef,useState} from 'react';
import {Platform} from 'react-native';
import * as Notifications from 'expo-notifications';
import {previewPushUpdateId,reminderDestination} from '../notifications/reminderNavigation';

type Destination=NonNullable<ReturnType<typeof reminderDestination>>;
let lastHandled:string|null=null;

export function useReminderNavigation(ready:boolean,onNavigate:(destination:Destination)=>void,onPush?:(id:string)=>void,pushReady=ready){
 const [pending,setPending]=useState<({key:string}&({destination:Destination}|{updateId:string}))|null>(null);
 const navigate=useRef(onNavigate);
 navigate.current=onNavigate;
 const openPush=useRef(onPush);
 openPush.current=onPush;
 useEffect(()=>{
  if(Platform.OS!=='android')return;
  Notifications.setNotificationHandler({
   handleNotification:async ({request})=>{
    const visible=!!reminderDestination(request)||!!previewPushUpdateId(request.trigger,request.content.data);
    return {shouldShowBanner:visible,shouldShowList:visible,shouldPlaySound:visible,shouldSetBadge:false};
   },
  });
  const receive=(response:Notifications.NotificationResponse)=>{
   const {request,date}=response.notification;
   const destination=reminderDestination(request);
   if(response.actionIdentifier!==Notifications.DEFAULT_ACTION_IDENTIFIER)return;
   const updateId=previewPushUpdateId(request.trigger,request.content?.data);
   if(!destination&&!updateId)return;
   const key=request.identifier+':'+date;
   if(key===lastHandled)return;
   if(destination)setPending({key,destination});
   else if(updateId)setPending({key,updateId});
  };
  const subscription=Notifications.addNotificationResponseReceivedListener(receive);
  const initial=Notifications.getLastNotificationResponse();
  if(initial)receive(initial);
  return ()=>{subscription.remove();Notifications.setNotificationHandler(null);};
 },[]);
 useEffect(()=>{
  if(!ready||!pending||('updateId' in pending&&!pushReady))return;
  setPending(null);
  if(lastHandled===pending.key)return;
  lastHandled=pending.key;
  const latest=Notifications.getLastNotificationResponse();
  if(latest&&latest.notification.request.identifier+':'+latest.notification.date===pending.key){
   Notifications.clearLastNotificationResponse();
  }
  if('updateId' in pending)openPush.current?.(pending.updateId);
  else navigate.current(pending.destination);
 },[ready,pending,pushReady]);
}

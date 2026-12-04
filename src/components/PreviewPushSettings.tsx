import {BetaCodeRequest} from './BetaCodeRequest';
import {dismissPreviewPush} from '../notifications/dismissPreviewPush';
import React,{useEffect,useRef,useState} from 'react';
import {AppState,Platform,Text,TextInput,View} from 'react-native';
import * as Notifications from 'expo-notifications';
import {getPreviewUpdateService} from '../updates/previewUpdateClient';
import type {ReminderSettings} from '../domain/reminders';
import {disablePreviewPush,enablePreviewPush,reconcilePreviewPush,type PushHours} from '../notifications/previewPushClient';
import {AppButton,AppCard} from './ui';
import {useThemeColors} from '../theme';

export function PreviewPushSettings({settings}:{settings:ReminderSettings}){
 const preview=Platform.OS==='android'?getPreviewUpdateService():null;
 return preview?<PushControls project={preview.info.projectId} runtime={preview.info.runtime} settings={settings}/>:null;
}
function PushControls({project,runtime,settings}:{project:string;runtime:string;settings:ReminderSettings}){
 const C=useThemeColors();
 const [email,setEmail]=useState(''),[code,setCode]=useState('');
 const [busy,setBusy]=useState(false),[active,setActive]=useState(false),[editing,setEditing]=useState(false),[status,setStatus]=useState('');
 const master=useRef(settings.master);
 master.current=settings.master;
 useEffect(()=>{if(!settings.master){setCode('');setEditing(false);}},[settings.master]);
 const hours=():PushHours=>({
  zone:Intl.DateTimeFormat().resolvedOptions().timeZone,
  start_hour:settings.quiet?settings.quietStart:null,end_hour:settings.quiet?settings.quietEnd:null,
 });
 useEffect(()=>{
  let mounted=true;
  const refresh=async()=>{
   try{
    const permission=await Notifications.getPermissionsAsync();
    if(!mounted)return;
    const enabled=await reconcilePreviewPush(master.current&&permission.granted,hours(),{runtime,getToken:async()=>(await Notifications.getExpoPushTokenAsync({projectId:project})).data});
    if(mounted){setActive(enabled);setStatus('');}
   }catch{if(mounted)setStatus('Pushinställningen kunde inte synkas. Försök igen när du är online.');}
  };
  void refresh();
  const subscription=AppState.addEventListener('change',state=>{if(state==='active')void refresh();});
  return()=>{mounted=false;subscription.remove();};
 },[settings.master,settings.quiet,settings.quietStart,settings.quietEnd]);
 const activate=async()=>{
  if(busy||!master.current)return;
  setBusy(true);setStatus('');
  try{
   await Notifications.setNotificationChannelAsync('smokeless-updates-v1',{
    name:'Appuppdateringar',importance:Notifications.AndroidImportance.DEFAULT,
    lockscreenVisibility:Notifications.AndroidNotificationVisibility.PRIVATE,
   });
   const current=await Notifications.getPermissionsAsync();
   const allowed=current.granted||(current.canAskAgain&&(await Notifications.requestPermissionsAsync()).granted);
   if(!allowed){setStatus('Androids notisbehörighet behövs.');return;}
   const token=await Notifications.getExpoPushTokenAsync({projectId:project});
   if(!master.current)return;
   await enablePreviewPush(email.trim(),code,token.data,runtime,hours());
   if(!master.current){await disablePreviewPush();return;}
   setActive(true);setEditing(false);
  }catch{setStatus('Kunde inte aktivera push. Kontrollera betakontot och försök igen.');}
  finally{setCode('');setBusy(false);}
 };
 const turnOff=async()=>{
  if(busy)return;
  setBusy(true);setActive(false);
  try{await Promise.all([disablePreviewPush(),dismissPreviewPush()]);setStatus('Push är avstängd.');}
  catch{setStatus('Avregistrering väntar. Försök igen när du är online.');}
  finally{setBusy(false);}
 };
 const input={minHeight:48,padding:12,borderWidth:1,borderColor:C.border,borderRadius:14,color:C.text};
 return <AppCard>
  <Text accessibilityRole="header" style={{color:C.text,fontWeight:'700'}}>Appuppdateringar</Text>
  <Text style={{color:C.textMuted}}>Få push om kompatibla Preview-uppdateringar. Aktivering kräver ett godkänt betakonto.</Text>
  {active?<AppButton title="Stäng av uppdateringsnotiser" secondary disabled={busy} onPress={()=>void turnOff()}/>:null}
  {!active&&!editing?<AppButton title="Aktivera uppdateringsnotiser" secondary disabled={busy||!settings.master} onPress={()=>setEditing(true)}/>:null}
  {editing&&settings.master?<View style={{gap:8}}>
   <TextInput style={input} accessibilityLabel="Betakontots e-postadress" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" editable={!busy}/>
   <BetaCodeRequest email={email} disabled={busy}/>
   <TextInput style={input} accessibilityLabel="Engångskod från mejlet" value={code} onChangeText={setCode} keyboardType="number-pad" autoComplete="one-time-code" maxLength={10} editable={!busy}/>
   <AppButton title="Aktivera med betakonto" disabled={busy||!email.trim()||!code} onPress={()=>void activate()}/>
   <AppButton title="Avbryt" secondary disabled={busy} onPress={()=>{setEditing(false);setCode('');}}/>
  </View>:null}
  {status?<Text accessibilityLiveRegion="polite" style={{color:C.textMuted}}>{status}</Text>:null}
 </AppCard>;
}

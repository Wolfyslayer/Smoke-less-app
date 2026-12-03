import {disablePreviewPush} from '../notifications/previewPushClient';
import {dismissPreviewPush} from '../notifications/dismissPreviewPush';
import {PreviewPushSettings} from './PreviewPushSettings';
import React,{useEffect,useRef,useState} from 'react';
import {AppState,Linking,Platform,Pressable,StyleSheet,Text,TextInput,View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import {AppCard} from './ui';
import {SettingsSwitch} from './SettingsSwitch';
import {createReminderService} from '../reminderService';
import {ReminderError,reminderDefaults,type ReminderSettings as Settings} from '../domain/reminders';
import {useThemeStyles,type ThemeColors} from '../theme';
const checkinChannel='smokeless-reminders-v1';
const riskChannel='smokeless-risk-v1';
const service=createReminderService(AsyncStorage,{
 permission:async(prompt)=>{
  if(Platform.OS==='web')return false;
  if(Platform.OS==='android'){
   const channel={importance:Notifications.AndroidImportance.DEFAULT,lockscreenVisibility:Notifications.AndroidNotificationVisibility.PRIVATE};
   const legacy=await Notifications.getNotificationChannelAsync(checkinChannel);
   await Notifications.setNotificationChannelAsync(checkinChannel,{...channel,name:'Avstämningar'});
   await Notifications.setNotificationChannelAsync(riskChannel,{
    ...channel,name:'Risksituationer',
    importance:legacy?.importance===Notifications.AndroidImportance.NONE?Notifications.AndroidImportance.NONE:channel.importance,
   });
  }
  const current=await Notifications.getPermissionsAsync();
  return current.granted||(prompt&&current.canAskAgain&&(await Notifications.requestPermissionsAsync()).granted);
 },
 cancel:async id=>{
  if(Platform.OS==='web')return;
  await Notifications.cancelScheduledNotificationAsync(id);
  await Notifications.dismissNotificationAsync(id);
 },
 scheduled:async()=>Platform.OS==='web'?[]:(await Notifications.getAllScheduledNotificationsAsync()).map(n=>n.identifier),
 schedule:async request=>{
  const channelId=request.identifier==='smokeless-risk-v2'?riskChannel:checkinChannel;
  const {hour,minute}=request;
  return Notifications.scheduleNotificationAsync({
   identifier:request.identifier,content:{title:'Smoke Less',body:request.body},
   trigger:request.weekly?{type:Notifications.SchedulableTriggerInputTypes.WEEKLY,weekday:2,hour,minute,channelId}
    :{type:Notifications.SchedulableTriggerInputTypes.DAILY,hour,minute,channelId},
  });
 },
});
const timeFields=['hour','minute','riskHour','riskMinute','quietStart','quietEnd'] as const;
type Times=Record<typeof timeFields[number],string>;
const timeTexts=(settings:Settings)=>Object.fromEntries(timeFields.map(key=>[key,String(settings[key]).padStart(2,'0')])) as Times;
export function ReminderSettings(){
 const styles=useThemeStyles(createStyles);

 const [settings,setSettings]=useState<Settings>(reminderDefaults),[times,setTimes]=useState(timeTexts(reminderDefaults));
 const [retryAllowed,setRetryAllowed]=useState(false);
 const [ready,setReady]=useState(false),[busy,setBusy]=useState(false),[status,setStatus]=useState('Läser inställningar…');
 const [permission,setPermission]=useState<boolean|null>(null);
 const lock=useRef(false),mounted=useRef(true);
 useEffect(()=>{
  if(Platform.OS==='web')return;
  let active=true;
  const refresh=()=>void Notifications.getPermissionsAsync().then(result=>{
   if(active)setPermission(result.granted);
  }).catch(()=>{if(active)setPermission(null);});
  refresh();
  const subscription=AppState.addEventListener('change',state=>{if(state==='active')refresh();});
  return()=>{active=false;subscription.remove();};
 },[]);
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
 const run=async(action:()=>Promise<void>)=>{if(lock.current)return;lock.current=true;setBusy(true);try{await action();}catch(error){if(mounted.current)setStatus(error instanceof ReminderError?error.message:'Kunde inte uppdatera påminnelser. Försök igen.');}finally{lock.current=false;if(mounted.current)setBusy(false);}};
 const read=()=>run(async()=>{const result=await service.read();if(!mounted.current)return;setSettings(result.settings);setTimes(timeTexts(result.settings));setReady(true);setStatus(Platform.OS==='web'?'Schemalagda påminnelser stöds bara i mobilappen.':result.active?`${result.active} schemalagda påminnelser hittades. Leverans kräver telefonens notisbehörighet.`:'Inga aktiva påminnelser.');});
 useEffect(()=>{void read();},[]);
 const save=async(next:Settings,prompt:boolean,resetTimes=false)=>{
  try{
   await service.apply(next,prompt);
   if(mounted.current){
    setRetryAllowed(false);
    setStatus(next.master&&(next.checkin||next.risk)?'Påminnelsevalen är sparade.':'Valen är sparade. Inga påminnelser är aktiva.');
   }
  }catch(error){
   if(mounted.current)setRetryAllowed(true);
   throw error;
  }finally{
   const result=await service.read();
   if(mounted.current){
    setSettings(result.settings);
    if(resetTimes)setTimes(timeTexts(result.settings));
   }
   if(Platform.OS!=='web'){
    const current=await Notifications.getPermissionsAsync().catch(()=>null);
    if(mounted.current)setPermission(current?.granted??null);
   }
  }
 };
 const toggle=(key:'checkin'|'risk'|'quiet',value:boolean)=>run(async()=>{
  await save({...settings,[key]:value},key!=='quiet'&&value);
 });
 const commitTimes=()=>run(async()=>{
  if(timeFields.some(key=>!/^\d{1,2}$/.test(times[key])))throw new ReminderError('Ange timmar 0–23 och minuter 0–59.');
  const next={...settings,...Object.fromEntries(timeFields.map(key=>[key,Number(times[key])]))} as Settings;
  if(timeFields.some(key=>next[key]!==settings[key]))await save(next,false,true);
 });
 const field=(key:typeof timeFields[number],label:string)=><TextInput accessibilityLabel={label} editable={ready&&!busy} keyboardType="number-pad" maxLength={2} value={times[key]}
  onChangeText={value=>setTimes(v=>({...v,[key]:value}))} onEndEditing={()=>void commitTimes()} style={styles.input}/>;
 const switchButton=(key:'checkin'|'risk'|'quiet',label:string)=><SettingsSwitch label={label} value={settings[key]} disabled={!ready||busy||Platform.OS==='web'} onValueChange={value=>void toggle(key,value)}/>;
 const changeMaster=(master:boolean)=>run(async()=>{
  if(master){await save({...settings,master},true);return;}
  const results=await Promise.allSettled([
   save({...settings,master:false},false),disablePreviewPush(),dismissPreviewPush(),
  ]);
  if(results[0].status==='rejected')throw new ReminderError('Kunde inte stänga av alla lokala påminnelser. Försök igen.');
  if(results[1].status==='rejected')throw new ReminderError('Lokala påminnelser är avstängda. Push avregistreras när appen kan ansluta igen.');
  if(results[2].status==='rejected')throw new ReminderError('Notiser är avstängda. Redan visade notiser kunde inte tas bort.');
 });
 const openSettings=()=>void Linking.openSettings().catch(()=>setStatus('Kunde inte öppna Android-inställningarna.'));
 return <View style={styles.screen}>
  <AppCard style={styles.card}>
  <Text accessibilityRole="header" style={styles.heading}>Notiser på den här enheten</Text>
  <Text style={styles.text}>Frivilligt stöd utan uppgifter om din plan eller historik på låsskärmen. Inställningarna gäller hela enheten, även vid kontobyte. Appnamnet kan synas. Behörighet efterfrågas först när du aktiverar.</Text>
  <SettingsSwitch label="Alla notiser" value={settings.master} disabled={!ready||busy||Platform.OS==='web'} onValueChange={value=>void changeMaster(value)}/>
  </AppCard>
  <AppCard style={styles.card}>
  <Text accessibilityRole="header" style={styles.heading}>Påminnelser och tysta tider</Text>
  {switchButton('checkin','Avstämning')}
  {settings.checkin&&<><View accessibilityRole="radiogroup" style={styles.section}>{(['daily','weekly'] as const).map(frequency=><Pressable key={frequency} accessibilityRole="radio" accessibilityState={{checked:settings.frequency===frequency,disabled:!ready||busy}} disabled={!ready||busy} onPress={()=>void run(async()=>{await save({...settings,frequency},false);})} style={styles.button}><Text style={styles.text}>{frequency==='daily'?'Dagligen':'Varje måndag'}</Text></Pressable>)}</View><Text style={styles.text}>Tid för avstämning</Text><View style={styles.row}>{field('hour','Timme för avstämning, 0 till 23')}{field('minute','Minut för avstämning, 0 till 59')}</View></>}
  {switchButton('risk','Förberedelse inför en risksituation')}
  {settings.risk&&<><Text style={styles.text}>Välj en tid före en situation du vill förbereda dig för. Dagligen. Ingen beskrivning sparas.</Text><View style={styles.row}>{field('riskHour','Timme för förberedelse, 0 till 23')}{field('riskMinute','Minut för förberedelse, 0 till 59')}</View></>}
  {switchButton('quiet','Tysta tider')}
  {settings.quiet&&<><Text style={styles.text}>Från hel timme till hel timme. Samma timme betyder tyst hela dygnet. Tider inom fönstret kan inte aktiveras.</Text><View style={styles.row}>{field('quietStart','Tyst från timme, 0 till 23')}{field('quietEnd','Tyst till timme, 0 till 23')}</View></>}
  </AppCard>
  <AppCard style={styles.card}>
  <Text accessibilityRole="header" style={styles.heading}>Behörighet och status</Text>
  {retryAllowed&&settings.master?<Pressable accessibilityRole="button" disabled={busy} onPress={()=>void run(async()=>{await save(settings,true);})} style={styles.button}><Text style={styles.link}>Försök aktivera påminnelser igen</Text></Pressable>:null}
  {Platform.OS==='android'?<>
   {permission===false?<Text accessibilityLiveRegion="polite" style={styles.text}>Android har inte gett appen notisbehörighet.</Text>:null}
   <Pressable accessibilityRole="button" onPress={openSettings} style={styles.button}><Text style={styles.link}>Öppna appens Android-inställningar</Text></Pressable>
  </>:null}
  {!ready&&<Pressable accessibilityRole="button" disabled={busy} onPress={()=>void read()} style={styles.button}><Text style={styles.link}>Läs inställningar igen</Text></Pressable>}
  <Text accessibilityLiveRegion="polite" style={styles.text}>{status}</Text>
  <Text style={styles.text}>Tiderna följer telefonens lokala tidszon. Reglage sparas direkt. En ändrad tid sparas när du lämnar fältet. Saknade registreringar används inte för att skicka fler notiser. Du kan också stänga av notiser i telefonens inställningar.</Text>
  </AppCard>
  {ready?<PreviewPushSettings settings={settings}/>:null}
 </View>;
}
const createStyles=(C:ThemeColors)=>StyleSheet.create({screen:{gap:12},card:{gap:10,padding:14,borderRadius:18,borderWidth:1,borderColor:C.border},section:{gap:8},heading:{fontSize:17,fontWeight:'700',color:C.text},text:{fontSize:14,lineHeight:21,color:C.dim},link:{fontSize:15,fontWeight:'800',color:C.lime},row:{flexDirection:'row',gap:12},input:{flex:1,minWidth:0,minHeight:48,padding:12,fontSize:16,color:C.white,borderWidth:1,borderColor:C.border,borderRadius:12,backgroundColor:C.elevated},button:{minHeight:48,padding:12,justifyContent:'center',borderWidth:1,borderColor:C.border,borderRadius:12}});

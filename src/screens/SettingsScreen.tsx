import {BetaFeedbackSettings} from '../components/BetaFeedbackSettings';
import {SettingsGroup,SettingsRow} from '../components/SettingsRows';
import {Bell,Download,LayoutGrid,MessageSquare,Palette} from 'lucide-react-native';
import type {SettingsTab,Tab} from '../hooks/useSessionNavigation';
import {AppearanceSettings} from '../components/AppearanceSettings';
import {SettingsSwitch} from '../components/SettingsSwitch';
import {PreviewUpdateSettings} from '../components/PreviewUpdateSettings';
import Constants from 'expo-constants';
import React,{useEffect,useState} from 'react';
import {ReminderSettings} from '../components/ReminderSettings';
import {StyleSheet,Text,View} from 'react-native';
import {useAppTheme,useThemeStyles,type ThemeColors} from '../theme';
import {AppCard} from '../components/ui';
import type {Data} from '../domain';
import {setWidgetOptIn,widgetOptedIn,refreshWidgetSnapshot} from '../widgets/widgetPreferences';

import type {PrepareUpdateReload} from '../updates/previewUpdateService';

type Props={prepareUpdateReload?:PrepareUpdateReload;data:Data;tab?:SettingsTab;onNavigate:(tab:Tab)=>void};
export function validReminderTime(hourText:string,minuteText:string){return /^[0-9]{1,2}$/.test(hourText)&&/^[0-9]{1,2}$/.test(minuteText)&&Number(hourText)<=23&&Number(minuteText)<=59}
export function reminderStatusMessage(optedIn:boolean,permissionGranted:boolean,hasSavedId:boolean,hasScheduledId:boolean){if(!optedIn)return 'Påminnelser är avstängda.';if(!permissionGranted)return 'Notisbehörighet saknas. Tillåt notiser i telefonens inställningar och aktivera sedan påminnelsen igen.';return hasSavedId&&hasScheduledId?'Påminnelse är schemalagd och notiser är tillåtna.':'Ingen aktiv påminnelse hittades. Tryck Aktivera påminnelse för att schemalägga.'}
const Card=({children,style}:{children:React.ReactNode;style?:React.ComponentProps<typeof AppCard>['style']})=><AppCard tone="surface" style={style}>{children}</AppCard>;
export function SettingsScreen({data,tab,onNavigate,prepareUpdateReload}:Props){
 const preview=Constants.expoConfig?.extra?.appVariant==='preview';
 const {mode}=useAppTheme();
 const modeLabel=mode==='light'?'Ljust':mode==='dark'?'Mörkt':'System';
 if(tab==='appearance')return <AppearanceSettings/>;
 if(tab==='notifications')return <ReminderSettings/>;
 if(tab==='widgets')return <WidgetSettings data={data}/>;
 if(tab==='updates')return preview?<PreviewUpdateSettings prepareReload={prepareUpdateReload}/>:null;
 if(tab==='feedback')return preview?<Card style={{gap:10,padding:18}}><BetaFeedbackSettings/></Card>:null;
 return <View style={{gap:16}}>
  <SettingsGroup title="PERSONLIGA INSTÄLLNINGAR">
   <SettingsRow title="Utseende" description={modeLabel} icon={Palette} onPress={()=>onNavigate('appearance')}/>
   <SettingsRow title="Notiser" description="Påminnelser och tysta tider" icon={Bell} onPress={()=>onNavigate('notifications')}/>
   <SettingsRow title="Android-widgetar" description="Innehåll och integritet på hemskärmen" icon={LayoutGrid} onPress={()=>onNavigate('widgets')} last/>
  </SettingsGroup>
  {preview&&<SettingsGroup title="APP OCH SUPPORT">
   <SettingsRow title="Appuppdateringar" description="Sök efter nya Preview-versioner" icon={Download} onPress={()=>onNavigate('updates')}/>
   <SettingsRow title="Feedback och felrapport" description="Rapportera ett problem eller föreslå en förbättring" icon={MessageSquare} onPress={()=>onNavigate('feedback')} last/>
  </SettingsGroup>}
 </View>;
}

function WidgetSettings({data}:{data:Data}){
 const styles=useThemeStyles(createStyles);
 const [widgetEnabled,setWidgetEnabled]=useState(false);
 const [widgetBusy,setWidgetBusy]=useState(true);
 const [widgetMessage,setWidgetMessage]=useState('');
 useEffect(()=>{let active=true;void widgetOptedIn().then(enabled=>{if(active)setWidgetEnabled(enabled)}).catch(()=>{if(active)setWidgetMessage('Kunde inte läsa widgetinställningen.')}).finally(()=>{if(active)setWidgetBusy(false)});return()=>{active=false}},[]);
 const toggleWidget=async()=>{
  if(widgetBusy)return;
  setWidgetBusy(true);setWidgetMessage('');
  const next=!widgetEnabled;
  try{
   await setWidgetOptIn(next);
   if(next)await refreshWidgetSnapshot(data);
   setWidgetEnabled(next);
   setWidgetMessage(next?'Dagens framsteg får visas i widgeten. Lägg till Smoke Less via hemskärmens widgetmeny. Om widgeten saknas, kontrollera att du har den senaste appversionen.':'Widgetens sparade uppgifter har rensats.');
  }catch{
   if(next)await setWidgetOptIn(false).catch(()=>{});
   setWidgetMessage('Kunde inte ändra widgetinställningen. Försök igen.');
  }finally{setWidgetBusy(false)}
 };

 return <Card style={{gap:10,padding:18}}>
   <Text style={styles.muted}>Du väljer själv om dagens antal och mål får visas på hemskärmen. Lägg till widgeten från telefonens hemskärm när du har aktiverat den här.</Text>
   <SettingsSwitch label="Visa dagens antal och mål i widgetar" value={widgetEnabled} disabled={widgetBusy} onValueChange={()=>void toggleWidget()}/>
   <Text style={styles.muted}>Dagens framsteg finns som vanlig och kompakt widget. Registrera och SOS är genvägar som inte visar personliga uppgifter. Lägg till dem via telefonens widgetmeny. Registreringswidgeten öppnar appen; den sparar ingen cigarett automatiskt.</Text>
   {widgetMessage?<Text accessibilityLiveRegion="polite" style={styles.muted}>{widgetMessage}</Text>:null}
 </Card>;
}
const createStyles=(C:ThemeColors)=>StyleSheet.create({muted:{fontSize:15,color:C.muted,lineHeight:23}});

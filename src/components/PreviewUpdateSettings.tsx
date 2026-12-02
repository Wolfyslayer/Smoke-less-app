import React,{useEffect,useRef,useSyncExternalStore} from 'react';
import {Text} from 'react-native';
import Constants from 'expo-constants';
import {getPreviewUpdateService} from '../updates/previewUpdateClient';
import {useThemeColors} from '../theme';
import {AppButton,AppCard} from './ui';
import {ConfirmationDialog} from './ConfirmationDialog';
import {useConfirmationDialog} from '../hooks/useConfirmationDialog';
import type {PrepareUpdateReload,PreviewUpdateService} from '../updates/previewUpdateService';
export function PreviewUpdateSettings({prepareReload}:{prepareReload?:PrepareUpdateReload}={}){
 if(Constants.expoConfig?.extra?.appVariant!=='preview')return null;
 const service=getPreviewUpdateService();return service?<UpdateControls service={service} prepareReload={prepareReload}/>:<Unavailable/>;
}
function Unavailable(){const C=useThemeColors();return <Text style={{color:C.textMuted}}>Uppdateringskontrollen finns i den fristående Preview-appen.</Text>;}
function UpdateControls({service,prepareReload}:{service:PreviewUpdateService;prepareReload?:PrepareUpdateReload}){
 const C=useThemeColors(),state=useSyncExternalStore(service.subscribe,service.getSnapshot,service.getSnapshot);
 const {dialog,setDialog,ask}=useConfirmationDialog();
 const mounted=useRef(false);
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
 const busy=state.status==='checking'||state.status==='downloading'||state.status==='reloading',release=state.nativeRelease;
 const offer=()=>{
  const current=service.getSnapshot();
  if(!mounted.current||!current.otaAvailable||current.status!=='ready')return;
  const notes=current.otaNotes?.notes??'Ändringsloggen för den här uppdateringen är inte tillgänglig.';
  const action=current.otaId&&prepareReload?'Appen startar om automatiskt när installationen är klar och historiken har sparats.':'Uppdateringen används nästa gång appen startas.';
  ask(current.otaNotes?`Preview ${current.otaNotes.version}`:'Appuppdatering',`${notes}\n\n${action}`,
   ()=>void service.download(current.otaId,prepareReload),'Installera uppdatering','Senare');
 };
 const check=async()=>{await service.check(true);offer();};
 return <><AppCard>
  <Text accessibilityRole="header" style={{fontSize:20,fontWeight:'700',color:C.text}}>Preview-uppdateringar</Text>
  <Text style={{color:C.textMuted}}>Installerad {service.info.version} · bygge {service.info.build}</Text>
  <Text style={{color:C.textMuted}}>Preview · appuppdateringar aktiverade</Text>
  <Text style={{color:C.textMuted}}>{state.lastCheck?`Senast kontrollerad: ${new Date(state.lastCheck).toLocaleString('sv-SE')}`:'Ingen uppdateringskontroll gjord ännu.'}</Text>
  <Text accessibilityLiveRegion="polite" style={{color:C.textMuted}}>{state.message||'Sök efter appuppdateringar och nya Preview-versioner.'}</Text>
  <AppButton title={state.status==='downloading'?'Hämtar…':busy?'Kontrollerar…':'Sök efter uppdateringar'} disabled={busy||state.status==='downloaded'} onPress={()=>void check()}/>
  {state.otaAvailable?<AppButton title="Hämta appuppdatering" secondary disabled={busy} onPress={offer}/>:null}
  {state.status==='downloaded'&&state.otaId&&prepareReload?<AppButton title="Starta om för att installera" secondary onPress={()=>void service.restart(prepareReload)}/>:null}
  {release?<>
   <Text style={{color:C.text}}>Ny Preview {release.version} · bygge {release.build}</Text>
   <Text style={{color:C.textMuted}}>Publicerad: {new Date(release.publishedAt).toLocaleDateString('sv-SE')}</Text>
   <Text style={{color:C.text}}>{release.releaseNotes}</Text>
   <AppButton title="Ladda ner uppdatering" secondary disabled={busy} onPress={()=>ask(`Preview ${release.version} (bygge ${release.build})`,`${release.releaseNotes}\n\nNedladdningen öppnas från GitHub Releases. Android ber dig godkänna installationen. Behåll appens data; avinstallera inte för att uppdatera.`,()=>void service.openNative(),'Ladda ner uppdatering')}/>
  </>:null}
 </AppCard><ConfirmationDialog dialog={dialog} onClose={()=>setDialog(null)}/></>;
}

import React,{useState} from 'react';
import {Linking,Text,View} from 'react-native';
import Constants from 'expo-constants';
import * as Application from 'expo-application';
import {BookOpen,LifeBuoy,Shield,ExternalLink} from 'lucide-react-native';
import {AppCard} from '../components/ui';
import {BrandMark} from '../components/BrandMark';
import {SettingsGroup,SettingsRow} from '../components/SettingsRows';
import {useThemeColors} from '../theme';
import type {Tab} from '../hooks/useSessionNavigation';
import {openProductPage} from '../domain/productLinks';

export function AboutScreen({onNavigate}:{onNavigate:(tab:Tab)=>void}){
 const colors=useThemeColors();
 const version=Application.nativeApplicationVersion??Constants.expoConfig?.version;
 const build=Application.nativeBuildVersion;
 const preview=Constants.expoConfig?.extra?.appVariant==='preview';
 const versionLabel=[version?`Appversion ${version}`:'Utvecklingsversion',build?`Build ${build}`:null,preview?'Preview':null].filter(Boolean).join(' · ');
 const [linkFailed,setLinkFailed]=useState(false);
 const open=async(page:'support'|'privacy')=>setLinkFailed(!await openProductPage(page,url=>Linking.openURL(url)));
 return <View style={{gap:16}}>
  <AppCard>
   <BrandMark size={38}/>
   <View style={{gap:4}}>
    <Text accessibilityRole="header" style={{fontSize:24,fontWeight:'700',color:colors.text}}>Smoke Less</Text>
    <Text selectable style={{fontSize:14,color:colors.textMuted}}>{versionLabel}</Text>
   </View>
   <Text style={{fontSize:16,lineHeight:24,color:colors.textMuted}}>Följ dina vanor och hitta stöd i din egen takt. Appen ersätter inte medicinsk rådgivning.</Text>
  </AppCard>
  <SettingsGroup title="HJÄLP OCH KÄLLOR">
   <SettingsRow title="Kunskap och källor" description="Läs om rökstopp och hitta källor" icon={BookOpen} onPress={()=>onNavigate('benefits')}/>
   <SettingsRow title="Hjälp vid röksug" description="Öppna SOS och stödövningar" icon={LifeBuoy} onPress={()=>onNavigate('sos')} last/>
  </SettingsGroup>
  <SettingsGroup title="INTEGRITET OCH SUPPORT">
   <SettingsRow title="Data och integritet" description="Hantera lokal historik och synkronisering" icon={Shield} onPress={()=>onNavigate('backup')}/>
   <SettingsRow title="Support och kontoradering" description="Öppnar Smoke Less-webbplatsen" icon={ExternalLink} onPress={()=>void open('support')}/>
   <SettingsRow title="Integritetsinformation" description="Öppnar Smoke Less-webbplatsen" icon={ExternalLink} onPress={()=>void open('privacy')} last/>
  </SettingsGroup>
  {linkFailed?<Text accessibilityRole="alert" style={{color:colors.danger}}>Kunde inte öppna webbplatsen. Försök igen.</Text>:null}
 </View>;
}

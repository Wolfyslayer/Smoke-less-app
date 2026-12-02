import React from 'react';
import {Text,View} from 'react-native';
import {Sun,Moon,Monitor} from 'lucide-react-native';
import {useAppTheme} from '../theme';
import {SettingsChoiceRow,SettingsGroup} from './SettingsRows';

const choices=[
 {value:'light',label:'Ljust',hint:'Använd alltid ljust tema',icon:Sun},
 {value:'dark',label:'Mörkt',hint:'Använd alltid mörkt tema',icon:Moon},
 {value:'system',label:'System',hint:'Följ telefonens inställning',icon:Monitor},
] as const;

export function AppearanceSettings(){
 const {mode,colors,setMode,saving,error,ready}=useAppTheme();
 return <View style={{gap:12}}>
  <View accessibilityRole="radiogroup" accessibilityLabel="Appens tema">
   <SettingsGroup title="TEMA">
    {choices.map(({value,label,hint,icon},index)=><SettingsChoiceRow key={value}
     title={label} description={hint} icon={icon} checked={mode===value}
     disabled={!ready} last={index===choices.length-1} onPress={()=>void setMode(value)}/>)}
   </SettingsGroup>
  </View>
  <Text style={{color:colors.textMuted,fontSize:14}}>Temat sparas automatiskt på den här enheten.</Text>
  {saving?<Text accessibilityLiveRegion="polite" style={{color:colors.textMuted}}>Sparar utseende…</Text>:null}
  {error?<Text accessibilityRole="alert" style={{color:colors.danger}}>{error}</Text>:null}
 </View>;
}

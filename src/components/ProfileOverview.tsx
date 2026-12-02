import React from 'react';
import {Pressable,StyleSheet,Text,View} from 'react-native';
import {UserRound,Target,Settings,Cloud,Info,ChevronRight,Heart,SlidersHorizontal} from 'lucide-react-native';
import {profileCategories} from '../profileCategories';
import {SettingsGroup,SettingsRow} from './SettingsRows';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';
import type {Tab} from '../hooks/useSessionNavigation';
import type {SyncPhase} from '../hooks/useCloudSync';
import type {Profile} from '../domain';

type Props={
 accountEmail:string|null;onNavigate:(tab:Tab)=>void;syncPhase?:SyncPhase;
 profile?:Profile;todayCount?:number;dailyGoal?:number;
};
const [account,journey,settings,data,about]=profileCategories;
const statusLabels={idle:'Synkstatus ännu inte tillgänglig',syncing:'Synkroniserar…',synced:'Historiken är synkroniserad',error:'Synkroniseringen behöver kontrolleras'};

export function ProfileOverview({accountEmail,onNavigate,syncPhase='idle'}:Props){
 const C=useThemeColors(),s=useThemeStyles(createStyles);
 const signedIn=accountEmail!==null;
 return <View style={s.screen}>
  <Pressable style={s.identity} accessibilityRole="button" accessibilityLabel={account.title} accessibilityHint={account.description}
   onPress={()=>onNavigate(account.destination)}>
   <View style={s.avatar}><UserRound size={24} color={C.accent}/></View>
   <View style={s.copy}>
    <Text style={s.title}>{signedIn?'Mitt konto':'Gästläge'}</Text>
    {accountEmail&&<Text selectable style={s.description}>{accountEmail}</Text>}
    <Text style={s.description}>{signedIn?statusLabels[syncPhase]:'Historiken sparas på den här enheten.'}</Text>
    {!signedIn&&<Text style={s.action}>Logga in eller skapa konto</Text>}
   </View>
   <ChevronRight size={18} color={C.textMuted}/>
  </Pressable>
  <SettingsGroup title="DIN RESA">
   <SettingsRow {...journey} icon={Target} onPress={()=>onNavigate(journey.destination)}/>
   <SettingsRow title="Anpassa min plan" description="Metod och dagsmål" icon={SlidersHorizontal} onPress={()=>onNavigate('plan-settings')} last/>
  </SettingsGroup>
  <SettingsGroup title="HANTERA APPEN">
   <SettingsRow {...settings} icon={Settings} onPress={()=>onNavigate(settings.destination)}/>
   <SettingsRow {...data} icon={Cloud} onPress={()=>onNavigate(data.destination)}/>
   <SettingsRow {...about} icon={Info} onPress={()=>onNavigate(about.destination)} last/>
  </SettingsGroup>
  <Pressable accessibilityRole="button" accessibilityLabel="Öppna SOS-stöd" onPress={()=>onNavigate('sos')} style={s.support}>
   <Heart size={21} color={C.accent}/>
   <View style={s.copy}><Text style={s.title}>Behöver du stöd just nu?</Text><Text style={s.description}>Öppna SOS direkt</Text></View>
   <ChevronRight size={18} color={C.accent}/>
  </Pressable>
 </View>;
}

const createStyles=(C:ThemeColors)=>StyleSheet.create({
 screen:{gap:16},
 identity:{flexDirection:'row',gap:12,alignItems:'center',padding:16,borderRadius:16,borderWidth:1,borderColor:C.border,backgroundColor:C.surface,minHeight:64},
 avatar:{width:42,height:42,borderRadius:14,backgroundColor:C.accentSubtle,alignItems:'center',justifyContent:'center'},
 copy:{flex:1,minWidth:0,gap:4},
 title:{fontSize:16,fontWeight:'700',color:C.text},
 description:{fontSize:14,lineHeight:20,color:C.textMuted},
 action:{fontSize:14,fontWeight:'700',color:C.accent},
 support:{minHeight:76,flexDirection:'row',alignItems:'center',gap:14,padding:18,borderRadius:16,backgroundColor:C.accentSubtle},
});

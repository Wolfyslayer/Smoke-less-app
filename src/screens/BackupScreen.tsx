import React from 'react';
import {StyleSheet,Text,View} from 'react-native';
import {Cloud,Shield,UserRound} from 'lucide-react-native';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';
import {AppCard,AppButton} from '../components/ui';
import {SettingsGroup,SettingsRow} from '../components/SettingsRows';
import {LegacyRecoveryCleanup} from '../components/LegacyRecoveryCleanup';
import type {SyncPhase} from '../hooks/useCloudSync';

type Props={
 accountEmail:string|null;syncStatus:string;syncPhase:SyncPhase;
 onGuestReset:()=>void;onOpenAccount:()=>void;cloudActions?:React.ReactNode;onRetrySync?:()=>void;
};
export function BackupScreen({accountEmail,syncStatus,syncPhase,onGuestReset,onOpenAccount,cloudActions,onRetrySync}:Props){
 const colors=useThemeColors(),styles=useThemeStyles(createStyles);
 const loggedIn=accountEmail!==null;
 const statusColor=syncPhase==='error'?colors.danger:syncPhase==='synced'?colors.success:colors.muted;
 return <View style={styles.screen}>
  <AppCard>
   <View style={styles.heading}>
    <Cloud size={22} color={colors.accent}/>
    <Text style={styles.title} accessibilityRole="header">{loggedIn?'Molnsynkronisering':'Historik på den här enheten'}</Text>
   </View>
   {loggedIn?<>
    {accountEmail?<Text selectable style={styles.muted}>{accountEmail}</Text>:null}
    <Text accessibilityLiveRegion="polite" style={[styles.muted,{color:statusColor}]}>
     {syncStatus||'Väntar på synkronisering.'}
    </Text>
    {onRetrySync&&(syncPhase==='error'||syncPhase==='idle')?<AppButton title={syncPhase==='error'?'Försök synkronisera igen':'Synkronisera nu'} secondary onPress={onRetrySync}/>:null}
   </>:<Text style={styles.muted}>I gästläge sparas historiken på den här enheten. Den kan försvinna om appen avinstalleras eller telefonen byts.</Text>}
  </AppCard>
  {loggedIn?cloudActions:null}
  <SettingsGroup title="KONTO OCH INTEGRITET">
   <SettingsRow title={loggedIn?'Mitt konto':'Logga in eller skapa konto'}
    description={loggedIn?'Kontosäkerhet och kontoradering':'Synkronisera din historik med ett konto'} icon={UserRound}
    onPress={onOpenAccount} last/>
  </SettingsGroup>
  <LegacyRecoveryCleanup/>
  {!loggedIn?<AppCard>
   <View style={styles.heading}>
    <Shield size={22} color={colors.warning}/>
    <Text style={styles.title} accessibilityRole="header">Hantera gästhistorik</Text>
   </View>
   <Text style={styles.muted}>En lokal skyddskopia skapas innan gästhistoriken rensas. Den försvinner vid avinstallation och kan inte exporteras eller återställas från den här vyn.</Text>
   <AppButton title="Radera gästhistorik (med bekräftelse)" secondary onPress={onGuestReset}/>
  </AppCard>:null}
 </View>;
}

const createStyles=(colors:ThemeColors)=>StyleSheet.create({
 screen:{gap:16},
 heading:{flexDirection:'row',alignItems:'center',gap:10},
 title:{flexShrink:1,fontSize:17,fontWeight:'700',color:colors.text},
 muted:{fontSize:15,color:colors.muted,lineHeight:23},
});

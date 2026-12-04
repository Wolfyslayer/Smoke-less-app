import React from 'react';
import Constants from 'expo-constants';
import {Pressable,Text,TextInput,View,StyleSheet} from 'react-native';
import {UserRound,Shield,Cloud} from 'lucide-react-native';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';

import {AppButton,AppCard} from '../components/ui';
import {SettingsGroup,SettingsRow} from '../components/SettingsRows';

type AccountUser={email?:string|null};
type Props={
 accountUser:AccountUser|null;emailVerified:boolean;verificationBusy:boolean;accountBusy:boolean;
 migrationBusy:boolean;
 accountMode:'login'|'signup';accountEmail:string;accountPassword:string;
 onVerification:(action:'send'|'refresh')=>void;
 onEmailChange:(value:string)=>void;
 onPasswordChange:(value:string)=>void;onAccountAction:(action:'login'|'signup'|'reset'|'logout')=>void;
 googleConfigured:boolean;onGoogleSignIn:()=>void;onToggleAccountMode:()=>void;onOpenSecurity:()=>void;onOpenData:()=>void;
};
const validEmail=(value:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
export function AccountScreen({accountUser,emailVerified,verificationBusy,accountBusy,migrationBusy,accountMode,accountEmail,accountPassword,onVerification,onEmailChange,onPasswordChange,onAccountAction,googleConfigured,onGoogleSignIn,onToggleAccountMode,onOpenSecurity,onOpenData}:Props){
 const C=useThemeColors(); const s=useThemeStyles(createS);

 return <View style={{gap:14}}>
 {Constants.expoConfig?.extra?.previewUsesSharedFirebase?<Text accessibilityRole="alert" style={s.muted}>Det här är Preview. Inloggning använder samma kontomiljö som din ordinarie app. Använd ett separat testkonto om du vill undvika att ändra din vanliga historik.</Text>:null}

 <AppCard style={[s.card,s.identity]}>
  <View style={{flexDirection:'row',alignItems:'center',gap:13}}><View style={{width:48,height:48,borderRadius:15,backgroundColor:C.limeSoft,alignItems:'center',justifyContent:'center'}}><UserRound size={25} color={C.lime}/></View><View style={{flex:1,gap:4}}><Text accessibilityRole="header" style={s.cardTitle}>{accountUser?'Ditt Smoke Less-konto':'Skydda din resa'}</Text><Text style={s.muted}>{accountUser?.email||'Logga in eller skapa ett konto för kontosynk.'}</Text></View></View>
 </AppCard>
  {accountUser?<AppCard style={s.card}>
  <View style={{flexDirection:'row',alignItems:'center',gap:12}}><View style={s.actionIcon}><Shield size={22} color={C.lime}/></View><View style={{flex:1,gap:4}}><Text style={s.cardTitle}>Kontouppgifter</Text><Text style={s.muted}>E-post och inloggningssätt</Text></View></View>
  <View style={{gap:9,padding:13,borderRadius:14,backgroundColor:C.elevated,borderWidth:1,borderColor:C.border}}>
   <Text style={s.cardTitle} accessibilityRole="header">E-postverifiering</Text>
   <Text style={{color:emailVerified?C.lime:C.warning,fontSize:15,fontWeight:'800'}}>{emailVerified?'✓ Verifierad e-postadress':'E-postadressen är inte verifierad'}</Text>
   {!emailVerified?<><Text style={s.muted}>Verifiera din e-postadress för att skydda åtkomsten till ditt konto. Öppna länken i mejlet och kontrollera sedan status här.</Text><AppButton title={verificationBusy?'Vänta…':'Skicka verifieringsmejl'} secondary disabled={verificationBusy||accountBusy} onPress={()=>onVerification('send')}/><AppButton title={verificationBusy?'Kontrollerar…':'Kontrollera verifiering'} secondary disabled={verificationBusy||accountBusy} onPress={()=>onVerification('refresh')}/></>:null}
  </View>

 </AppCard>:<AppCard style={s.card}>
  <View style={{flexDirection:'row',alignItems:'center',gap:12}}><View style={s.actionIcon}><Shield size={22} color={C.lime}/></View><View style={{flex:1,gap:4}}><Text accessibilityRole="header" style={s.cardTitle}>{accountMode==='login'?'Välkommen tillbaka':'Skapa ditt konto'}</Text><Text style={s.muted}>Spara din resa tryggt med molnsäkerhetskopiering.</Text></View></View>
  <View style={s.field}><Text style={s.fieldLabel}>E-postadress</Text><TextInput accessibilityLabel="E-postadress" autoCapitalize="none" keyboardType="email-address" autoComplete="email" placeholder="E-postadress" placeholderTextColor={C.dim} value={accountEmail} onChangeText={onEmailChange} style={s.input}/></View>
  {accountEmail.trim()&&!validEmail(accountEmail)?<Text accessibilityRole="alert" style={s.muted}>Ange en giltig e-postadress, till exempel namn@exempel.se.</Text>:null}
  <View style={s.field}><Text style={s.fieldLabel}>Lösenord</Text><TextInput accessibilityLabel="Lösenord" secureTextEntry autoCapitalize="none" autoComplete={accountMode==='signup'?'new-password':'current-password'} placeholder="Lösenord" placeholderTextColor={C.dim} value={accountPassword} onChangeText={onPasswordChange} style={s.input}/></View>
  {accountMode==='signup'&&accountPassword.length>0&&accountPassword.length<6?<Text accessibilityRole="alert" style={s.muted}>Lösenordet måste innehålla minst 6 tecken.</Text>:null}
  <AppButton title={accountBusy?'Vänta…':accountMode==='login'?'Logga in':'Skapa konto'} disabled={accountBusy||!validEmail(accountEmail)||!accountPassword||(accountMode==='signup'&&accountPassword.length<6)} onPress={()=>onAccountAction(accountMode)}/>
  <AppButton title={accountBusy?'Vänta…':'Fortsätt med Google'} secondary disabled={accountBusy||!googleConfigured} onPress={onGoogleSignIn}/>
  {!googleConfigured?<Text style={s.muted} accessibilityLiveRegion="polite">Google-inloggning är inte tillgänglig just nu. Du kan använda e-post och lösenord.</Text>:null}
  <AppButton title={accountMode==='login'?'Skapa ett nytt konto':'Jag har redan ett konto'} secondary disabled={accountBusy} onPress={()=>onToggleAccountMode()}/>
  <Pressable disabled={accountBusy||!validEmail(accountEmail)} onPress={()=>onAccountAction('reset')} accessibilityRole="button" accessibilityLabel="Återställ lösenord" accessibilityState={{disabled:accountBusy||!validEmail(accountEmail)}} style={{minHeight:48,justifyContent:"center",paddingVertical:5,alignSelf:'center',opacity:accountBusy||!validEmail(accountEmail)?0.5:1}}><Text style={s.link}>Glömt lösenord?</Text></Pressable>
 </AppCard>}
 {accountUser?<SettingsGroup title="Kontoinställningar">
  <SettingsRow title="Kontosäkerhet" description="Inloggningsmetoder, lösenord och kontoradering" icon={Shield} onPress={onOpenSecurity}/>
  <SettingsRow title="Data och synkronisering" description="Hantera lokal historik och molndata" icon={Cloud} onPress={onOpenData} last/>
 </SettingsGroup>:null}
 {!accountUser?<AppCard style={[s.card,{borderColor:C.warning}]}>
  <Text style={[s.cardTitle,{color:C.warning}]}>⚠️ Skydda din historik</Text>
  <Text style={s.muted}>Utan konto lagras din historik bara på den här enheten. Den kan försvinna om du avinstallerar appen eller byter telefon.</Text>
 </AppCard>:<AppCard style={s.card}>
  <Text style={s.cardTitle}>Kontohantering</Text><Text style={s.muted}>Du kan logga ut utan att radera din lokala gästhistorik.</Text>
  <AppButton title={accountBusy?'Vänta…':'Logga ut'} secondary disabled={migrationBusy||accountBusy} onPress={()=>onAccountAction('logout')}/>
 </AppCard>}
 </View>;
}
const createS=(C:ThemeColors)=>StyleSheet.create({
 card:{borderRadius:18,padding:14,borderWidth:1,borderColor:C.border,gap:12},
 identity:{backgroundColor:C.accentSubtle},
 field:{gap:6},
 fieldLabel:{fontSize:14,fontWeight:'600',color:C.text},
 cardTitle:{fontSize:16,fontWeight:'800',color:C.white},
 muted:{fontSize:15,color:C.muted,lineHeight:23},
 actionIcon:{width:36,height:36,borderRadius:11,backgroundColor:C.elevated,alignItems:'center',justifyContent:'center'},
 link:{color:C.lime,fontSize:15,fontWeight:'800'},
 input:{backgroundColor:C.elevated,borderRadius:14,borderWidth:1,borderColor:C.border,color:C.white,padding:12,fontSize:15,minHeight:48},
});

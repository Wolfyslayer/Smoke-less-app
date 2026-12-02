import React,{useState} from 'react';
import {Text,TextInput,View} from 'react-native';
import {AppButton,AppCard} from '../components/ui';
import {useThemeColors} from '../theme';

type Props={
 email:string|null;hasPassword:boolean;hasGoogle:boolean;googleConfigured:boolean;busy:boolean;deletionEnabled:boolean;deletionBusy:boolean;
 onPasswordReset:()=>void;onLinkGoogle:(password:string)=>void;onDelete:()=>void;
};

export function AccountSecurityScreen({email,hasPassword,hasGoogle,googleConfigured,busy,deletionEnabled,deletionBusy,onPasswordReset,onLinkGoogle,onDelete}:Props){
 const colors=useThemeColors();
 const [linkOpen,setLinkOpen]=useState(false);
 const [password,setPassword]=useState('');
 const closeLink=()=>{setPassword('');setLinkOpen(false);};
 const body={fontSize:15,lineHeight:22,color:colors.textMuted};
 const heading={fontSize:17,fontWeight:'700' as const,color:colors.text};

 return <View style={{gap:16}}>
  <AppCard>
   <Text accessibilityRole="header" style={heading}>Inloggningsmetoder</Text>
   {hasPassword?<Text style={body}>E-post och lösenord</Text>:null}
   {hasGoogle?<Text style={body}>Google är kopplat till kontot.</Text>:null}
   {hasPassword&&googleConfigured&&!hasGoogle?linkOpen?<>
    <Text style={body}>Bekräfta ditt nuvarande lösenord för att koppla Google till samma konto.</Text>
    <TextInput accessibilityLabel="Nuvarande lösenord för Google-koppling" secureTextEntry autoCapitalize="none"
     autoComplete="current-password" value={password} onChangeText={setPassword} editable={!busy}
     style={{minHeight:48,padding:12,borderWidth:1,borderColor:colors.border,borderRadius:14,color:colors.text,backgroundColor:colors.elevated}}/>
    <AppButton title="Fortsätt med Google" disabled={busy||!password} onPress={()=>{onLinkGoogle(password);closeLink();}}/>
    <AppButton title="Avbryt" secondary onPress={closeLink}/>
   </>:<AppButton title="Koppla Google till kontot" secondary disabled={busy} onPress={()=>setLinkOpen(true)}/>:null}
  </AppCard>
  {hasPassword&&email?<AppCard>
   <Text accessibilityRole="header" style={heading}>Lösenord</Text>
   <Text style={body}>En länk för lösenordsbyte skickas till {email}.</Text>
   <AppButton title="Skicka länk för lösenordsbyte" secondary disabled={busy} onPress={onPasswordReset}/>
  </AppCard>:null}
  <AppCard>
   <Text accessibilityRole="header" style={heading}>Radera data och konto</Text>
   {deletionEnabled?<>
    <Text style={body}>Radera ditt konto och tillhörande kontohistorik permanent. Gästhistorik och andra kontons aktiva historik behålls.</Text>
    <AppButton title="Radera konto och kontohistorik" secondary disabled={deletionBusy} onPress={onDelete}/>
   </>:<Text style={body}>Kontoradering är inte tillgänglig i den här appversionen.</Text>}
  </AppCard>
 </View>;
}

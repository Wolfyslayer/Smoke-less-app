import React,{useRef,useState} from 'react';
import {Text} from 'react-native';
import {requestBetaCode} from '../feedback/betaEmailCode';
import {useThemeColors} from '../theme';
import {AppButton} from './ui';

export function BetaCodeRequest({email,disabled}:{email:string;disabled:boolean}){
 const colors=useThemeColors();
 const inFlight=useRef(false);
 const [busy,setBusy]=useState(false),[status,setStatus]=useState('');
 const send=async()=>{
  if(inFlight.current)return;
  inFlight.current=true;
  setBusy(true);
  try{
   await requestBetaCode(email);
   setStatus('Om kontot finns får du ett mejl med en kod.');
  }catch{setStatus('Kunde inte skicka kod just nu. Vänta en stund och försök igen.');}
  finally{inFlight.current=false;setBusy(false);}
 };
 return <>
  <AppButton title={busy?'Skickar kod…':'Skicka engångskod'} secondary disabled={busy||disabled||!email.trim()} onPress={()=>void send()}/>
  {status?<Text accessibilityLiveRegion="polite" style={{color:colors.textMuted}}>{status}</Text>:null}
 </>;
}

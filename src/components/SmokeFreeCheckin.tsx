import React from 'react';
import {Text} from 'react-native';
import {AppButton,AppCard} from './ui';
import {useThemeColors} from '../theme';

export function SmokeFreeCheckin({count,confirmed,onChange}:{count:number;confirmed:boolean;onChange:(confirmed:boolean)=>void}){
 const colors=useThemeColors();
 const status=count>0?'Cigaretter registrerade idag':confirmed?'Bekräftat rökfri idag':'Ingen rökfri avstämning ännu';
 return <AppCard>
  <Text accessibilityLiveRegion="polite" style={{color:colors.text,fontSize:16,fontWeight:'700'}}>{status}</Text>
  {count===0?<AppButton title={confirmed?'Ångra avstämning':'Jag har inte rökt idag'} secondary={confirmed} onPress={()=>onChange(!confirmed)}/>:null}
 </AppCard>;
}

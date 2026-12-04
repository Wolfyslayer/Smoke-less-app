import React from 'react';
import {Text,View} from 'react-native';
import {AppButton,AppCard} from './ui';
import {useThemeColors} from '../theme';

export function SmokeFreeCheckin({count,confirmed,onChange,inline=false}:{count:number;confirmed:boolean;onChange:(confirmed:boolean)=>void;inline?:boolean}){
 const colors=useThemeColors();
 const status=count>0?'Cigaretter registrerade idag':confirmed?'Bekräftat rökfri idag':'Ingen rökfri avstämning ännu';
 const content=<>
  <Text accessibilityLiveRegion="polite" style={{color:colors.text,fontSize:16,fontWeight:'700'}}>{status}</Text>
  {count===0?<AppButton compact={inline} title={confirmed?'Ångra avstämning':'Jag har inte rökt idag'} secondary={confirmed} onPress={()=>onChange(!confirmed)}/>:null}
 </>;
 return inline?<View style={{gap:8}}>{content}</View>:<AppCard>{content}</AppCard>;
}

import React from 'react';
import {Pressable,StyleSheet,Text,View} from 'react-native';
import {ChevronRight,type LucideIcon} from 'lucide-react-native';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';

export function SettingsGroup({title,children}:{title:string;children:React.ReactNode}){
 const s=useThemeStyles(styles);
 return <View style={s.section}>
  <Text accessibilityRole="header" style={s.groupTitle}>{title}</Text>
  <View style={s.group}>{children}</View>
 </View>;
}

type RowContent={title:string;description:string;icon:LucideIcon;last?:boolean};
type RowProps=RowContent&{onPress:()=>void};
type RowChoiceProps=RowProps&{checked:boolean;disabled?:boolean};

function SettingsRowContent({title,description,icon:Icon,children}:{title:string;description:string;icon:LucideIcon;children:React.ReactNode}){
 const C=useThemeColors(),s=useThemeStyles(styles);
 return <>
  <View style={s.icon}><Icon size={20} color={C.accent}/></View>
  <View style={s.copy}><Text style={s.title}>{title}</Text><Text style={s.description}>{description}</Text></View>
  {children}
 </>;
}

export function SettingsRow({title,description,icon,onPress,last=false}:RowProps){
 const C=useThemeColors(),s=useThemeStyles(styles);
 return <Pressable accessibilityRole="button" accessibilityLabel={title} accessibilityHint={description}
  onPress={onPress} style={({pressed})=>[s.row,!last&&s.divider,pressed&&{backgroundColor:C.elevated}]}>
  <SettingsRowContent title={title} description={description} icon={icon}>
   <ChevronRight size={18} color={C.textMuted}/>
  </SettingsRowContent>
 </Pressable>;
}

export function SettingsChoiceRow({title,description,icon,onPress,last=false,checked,disabled=false}:RowChoiceProps){
 const C=useThemeColors(),s=useThemeStyles(styles);
 return <Pressable accessibilityRole="radio" accessibilityLabel={title} accessibilityHint={description}
  accessibilityState={{checked,disabled}} disabled={disabled} onPress={onPress}
  style={({pressed})=>[s.row,!last&&s.divider,checked&&s.selected,pressed&&{backgroundColor:C.elevated}]}>
  <SettingsRowContent title={title} description={description} icon={icon}>
   <View accessible={false} style={[s.radio,checked&&s.radioChecked]}>{checked?<View style={s.radioDot}/>:null}</View>
  </SettingsRowContent>
 </Pressable>;
}

const styles=(C:ThemeColors)=>StyleSheet.create({
 section:{gap:8},
 groupTitle:{fontSize:12,fontWeight:'700',letterSpacing:1,color:C.textMuted,paddingHorizontal:4},
 group:{backgroundColor:C.surface,borderRadius:16,borderWidth:1,borderColor:C.border,overflow:'hidden'},
 row:{minHeight:64,flexDirection:'row',alignItems:'center',gap:12,paddingHorizontal:14,paddingVertical:10},
 selected:{backgroundColor:C.accentSubtle},
 radio:{width:18,height:18,borderRadius:9,borderWidth:2,borderColor:C.textMuted,alignItems:'center',justifyContent:'center'},
 radioChecked:{borderColor:C.accent},
 radioDot:{width:8,height:8,borderRadius:4,backgroundColor:C.accent},
 divider:{borderBottomWidth:StyleSheet.hairlineWidth,borderBottomColor:C.border},
 icon:{width:40,height:40,borderRadius:14,alignItems:'center',justifyContent:'center',backgroundColor:C.accentSubtle},
 copy:{flex:1,minWidth:0,gap:3},
 title:{fontSize:16,fontWeight:'700',color:C.text},
 description:{fontSize:14,lineHeight:20,color:C.textMuted},
});

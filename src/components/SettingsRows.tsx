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

export function SettingsRow({title,description,icon:Icon,onPress,last=false}:{title:string;description:string;icon:LucideIcon;onPress:()=>void;last?:boolean}){
 const C=useThemeColors(),s=useThemeStyles(styles);
 return <Pressable accessibilityRole="button" accessibilityLabel={title} accessibilityHint={description}
  onPress={onPress} style={({pressed})=>[s.row,!last&&s.divider,pressed&&{backgroundColor:C.elevated}]}>
  <View style={s.icon}><Icon size={20} color={C.accent}/></View>
  <View style={s.copy}><Text style={s.title}>{title}</Text><Text style={s.description}>{description}</Text></View>
  <ChevronRight size={18} color={C.textMuted}/>
 </Pressable>;
}

const styles=(C:ThemeColors)=>StyleSheet.create({
 section:{gap:8},
 groupTitle:{fontSize:12,fontWeight:'700',letterSpacing:1,color:C.textMuted,paddingHorizontal:4},
 group:{backgroundColor:C.surface,borderRadius:16,borderWidth:1,borderColor:C.border,overflow:'hidden'},
 row:{minHeight:64,flexDirection:'row',alignItems:'center',gap:12,paddingHorizontal:14,paddingVertical:10},
 divider:{borderBottomWidth:StyleSheet.hairlineWidth,borderBottomColor:C.border},
 icon:{width:40,height:40,borderRadius:14,alignItems:'center',justifyContent:'center',backgroundColor:C.accentSubtle},
 copy:{flex:1,minWidth:0,gap:3},
 title:{fontSize:16,fontWeight:'700',color:C.text},
 description:{fontSize:14,lineHeight:20,color:C.textMuted},
});

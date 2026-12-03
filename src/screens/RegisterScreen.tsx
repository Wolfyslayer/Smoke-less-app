import React from 'react';
import {Pressable,StyleSheet,Text,View} from 'react-native';
import {CalendarCheck,Clock,Heart,Trash2} from 'lucide-react-native';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';
import {dayKey,type Cigarette} from '../domain';

type Props={
 smokeFreeCheckin?:React.ReactNode;
 todayCount:number;goal:number;duration:string;sorted:Cigarette[];today:string;
 last:Cigarette|undefined;clock?:number;onSOS?:()=>void;onOpenRegister:()=>void;onOpenHistory:()=>void;onRemove:(id:string)=>void;
};
function Button({title,onPress,secondary=false,disabled=false}:{title:string;onPress:()=>void;secondary?:boolean;disabled?:boolean}){
 const C=useThemeColors(); const styles=useThemeStyles(createStyles);

 return <Pressable accessibilityRole="button" accessibilityLabel={title} accessibilityState={{disabled}} disabled={disabled} onPress={onPress} style={({pressed})=>[styles.button,secondary&&styles.buttonSecondary,(pressed||disabled)&&{opacity:disabled?.4:.8}]}><Text style={[styles.buttonText,secondary&&{color:C.white}]}>{title}</Text></Pressable>;
}
export function RegisterScreen({smokeFreeCheckin,todayCount,goal,duration,sorted,today,last,clock,onSOS,onOpenRegister,onOpenHistory,onRemove}:Props){
 const C=useThemeColors(); const styles=useThemeStyles(createStyles);

 const smokeFree=goal===0;
 const todayEntries=sorted.filter(entry=>{
  const date=new Date(entry.at);
  return Number.isFinite(date.getTime())&&(clock===undefined||date.getTime()<=clock)&&dayKey(date)===today;
 }).slice(0,10);

 return <View style={styles.screen}>
  <View style={styles.registerHero}>
   <View style={styles.sectionRow}>
    <View style={styles.heroTitle}><CalendarCheck size={22} color={C.accent}/><Text accessibilityRole="header" style={styles.heading}>Registrera idag</Text></View>
    <Text style={styles.mode}>{smokeFree?'Rökfri plan':'Nedtrappning'}</Text>
   </View>
   <View style={styles.registerOverview}>
    <View style={styles.metric}>
     <Text style={styles.heroNumber}>{todayCount}</Text>
     <Text style={styles.muted}>Registrerade cigaretter</Text>
    </View>
    <View style={styles.lastRegistration}>
     <Text style={styles.muted}>{smokeFree?'Senaste cigaretten':'Dagens övre gräns'}</Text>
     <Text style={styles.statValue}>{smokeFree?(duration||'Ingen ännu'):goal}</Text>
    </View>
   </View>
   {!smokeFree&&last?<Text style={styles.muted}>Senaste cigaretten · {duration}</Text>:null}
  </View>
  {smokeFreeCheckin}
  <View style={styles.actionRow}>
   <View style={styles.action}><Button title="Registrera cigarett" secondary={smokeFree&&todayCount===0} onPress={onOpenRegister}/></View>
   {onSOS?<Pressable accessibilityRole="button" accessibilityLabel="SOS · Stöd vid röksug" onPress={onSOS} style={styles.sos}>
    <Heart size={18} color={C.danger}/><Text style={styles.sosText}>SOS · Stöd nu</Text>
   </Pressable>:null}
  </View>
  <View style={styles.history}>
   <View style={styles.sectionRow}><Text accessibilityRole="header" style={[styles.heading,{flexShrink:1}]}>Dagens historik</Text><Pressable accessibilityRole="button" accessibilityLabel="Visa alla registreringar" accessibilityHint="Öppnar din fullständiga historik" onPress={onOpenHistory} style={styles.historyLink}><Text style={styles.link}>Visa alla</Text></Pressable></View>
   {todayEntries.length===0?<Text style={styles.muted}>Inga cigaretter registrerade idag.</Text>:null}
   {todayEntries.map(e=><View key={e.id} style={[styles.card,styles.inline]}>
   <Clock size={19} color={C.lime}/>
   <Text style={[styles.cardTitle,{flex:1}]}>{new Date(e.at).toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'})}</Text>
   <Pressable accessibilityRole="button" accessibilityLabel={`Ta bort registrering från ${new Date(e.at).toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'})}`} accessibilityHint="Öppnar bekräftelse innan registreringen tas bort" onPress={()=>onRemove(e.id)} style={styles.deleteAction}><Trash2 color={C.danger} size={20}/></Pressable>
  </View>)}
  </View>
  <Button title="Ångra senaste registreringen" secondary disabled={!last} onPress={()=>last&&onRemove(last.id)}/>
 </View>;
}
const createStyles=(C:ThemeColors)=>StyleSheet.create({
 screen:{gap:12},
 registerHero:{backgroundColor:C.surface,borderWidth:1,borderColor:C.border,borderRadius:18,padding:14,gap:12},
 registerOverview:{flexDirection:'row',flexWrap:'wrap',alignItems:'center',gap:12},
 heroTitle:{flexDirection:'row',alignItems:'center',gap:8,flexShrink:1},
 mode:{color:C.accent,fontSize:13,fontWeight:'600'},
 metric:{flex:1,minWidth:120,gap:2},
 lastRegistration:{flex:1,minWidth:105,gap:4,paddingLeft:12,borderLeftWidth:1,borderLeftColor:C.border},
 card:{backgroundColor:C.elevated,borderRadius:12,paddingHorizontal:12},
 heroNumber:{fontSize:32,fontWeight:'700',color:C.white},
 history:{gap:8,padding:14,borderRadius:18,borderWidth:1,borderColor:C.border,backgroundColor:C.surface},
 actionRow:{flexDirection:'row',flexWrap:'wrap',gap:8},
 action:{flex:1,minWidth:145},
 sos:{flex:1,minWidth:120,minHeight:48,gap:8,flexDirection:'row',alignItems:'center',justifyContent:'center',padding:10,borderRadius:14,backgroundColor:C.surface,borderWidth:1,borderColor:C.danger},
 sosText:{color:C.danger,fontWeight:'700',flexShrink:1},
 statValue:{fontSize:20,fontWeight:'800',color:C.white},
 muted:{fontSize:15,lineHeight:23,color:C.dim},
 sectionRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:8},historyLink:{minHeight:48,justifyContent:'center',paddingHorizontal:8},deleteAction:{minWidth:48,minHeight:48,alignItems:'center',justifyContent:'center'},
 heading:{fontSize:19,fontWeight:'800',color:C.white},link:{color:C.lime,fontSize:15,fontWeight:'700'},
 inline:{flexDirection:'row',alignItems:'center',gap:14},cardTitle:{fontSize:16,fontWeight:'800',color:C.white},
 button:{backgroundColor:C.lime,borderRadius:14,minHeight:49,alignItems:'center',justifyContent:'center',paddingHorizontal:14},
 buttonSecondary:{backgroundColor:C.soft},buttonText:{fontWeight:'800',color:C.onAccent,fontSize:14,textAlign:'center',flexShrink:1},
});

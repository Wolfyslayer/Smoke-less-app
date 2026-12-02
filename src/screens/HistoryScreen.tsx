import React from 'react';
import {Pressable,StyleSheet,Text,View} from 'react-native';
import {CalendarDays,Trash2} from 'lucide-react-native';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';
import type {Cigarette,Data} from '../domain';
import {buildPersonalTrends} from '../domain/personalTrends';

type Props={data:Data;clock:number;sorted:Cigarette[];onRemove:(id:string)=>void};
const date=(d:Date)=>d.toLocaleDateString('sv-SE',{day:'numeric',month:'long',year:'numeric'});

export function HistoryScreen({data,clock,sorted,onRemove}:Props){
 const C=useThemeColors(); const styles=useThemeStyles(createStyles);

 const smokeFreeDays=buildPersonalTrends(data,clock).smokeFreeDays.reverse();

 return <View style={styles.screen}>
  <View style={[styles.card,{padding:19,borderColor:C.border}]}>
   <Text style={styles.label}>REGISTRERINGAR TOTALT</Text>
   <Text style={styles.heroNumber}>{data.entries.length}</Text>
  </View>
  {sorted.length===0&&smokeFreeDays.length===0?<View style={styles.card}><Text style={styles.muted}>Ingen historik ännu.</Text></View>:
   sorted.map(entry=><View key={entry.id} style={[styles.card,styles.inline]}>
    <CalendarDays size={20} color={C.lime}/>
    <View style={{flex:1}}>
     <Text style={styles.cardTitle}>{date(new Date(entry.at))}</Text>
     <Text style={styles.muted}>{new Date(entry.at).toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'})}</Text>
    </View>
    <Pressable accessibilityRole="button" accessibilityLabel={`Ta bort registrering från ${date(new Date(entry.at))} klockan ${new Date(entry.at).toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'})}`} accessibilityHint="Öppnar bekräftelse innan registreringen tas bort" onPress={()=>onRemove(entry.id)} style={styles.deleteAction}>
     <Trash2 color={C.danger} size={20}/>
    </Pressable>
   </View>)}
  {smokeFreeDays.length>0?<View style={styles.card}>
   <Text accessibilityRole="header" style={styles.cardTitle}>Bekräftat rökfria dagar</Text>
   {smokeFreeDays.map(day=><Text key={day} style={styles.muted}>{date(new Date(day+'T12:00:00'))}</Text>)}
  </View>:null}
 </View>;
}
const createStyles=(C:ThemeColors)=>StyleSheet.create({
 screen:{gap:16},deleteAction:{minWidth:48,minHeight:48,alignItems:'center',justifyContent:'center'},
 card:{backgroundColor:C.elevated,borderWidth:1,borderColor:C.border,borderRadius:16,padding:17,gap:8},
 inline:{flexDirection:'row',alignItems:'center',gap:14},
 label:{fontSize:11,fontWeight:'800',letterSpacing:1.5,color:C.lime},
 heroNumber:{fontSize:48,fontWeight:'900',color:C.white},
 muted:{fontSize:15,lineHeight:23,color:C.dim},
 cardTitle:{fontSize:16,fontWeight:'800',color:C.white},
});

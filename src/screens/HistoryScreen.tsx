import React,{useState} from 'react';
import {Pressable,StyleSheet,Text,View} from 'react-native';
import {CalendarDays,Check,Trash2} from 'lucide-react-native';
import {AppCard} from '../components/ui';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';
import {dayKey,type Cigarette,type Data} from '../domain';
import {buildPersonalTrends} from '../domain/personalTrends';

type Props={data:Data;clock:number;sorted:Cigarette[];onRemove:(id:string)=>void};
const date=(d:Date)=>d.toLocaleDateString('sv-SE',{day:'numeric',month:'long',year:'numeric'});
const time=(d:Date)=>d.toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'});

export function HistoryScreen({data,clock,sorted,onRemove}:Props){
 const colors=useThemeColors();
 const styles=useThemeStyles(createStyles);
 const [selected,setSelected]=useState<'days'|'entries'|null>(null);
 const smokeFreeDays=buildPersonalTrends(data,clock).smokeFreeDays.reverse();
 const groups=new Map<string,Cigarette[]>();
 for(const entry of sorted){
  const day=dayKey(new Date(entry.at));
  const entries=groups.get(day);
  if(entries)entries.push(entry);else groups.set(day,[entry]);
 }

 const hasBoth=groups.size>0&&smokeFreeDays.length>0;
 const section=selected??(smokeFreeDays.length?'days':'entries');

 return <View style={styles.screen}>
  <View style={styles.summary}>
   <AppCard style={[styles.card,styles.metric]}>
    <Check size={20} color={colors.accent}/>
    <Text style={styles.number}>{smokeFreeDays.length}</Text>
    <Text style={styles.muted}>Bekräftat rökfria dagar</Text>
   </AppCard>
   <AppCard style={[styles.card,styles.metric]}>
    <CalendarDays size={20} color={colors.accent}/>
    <Text style={styles.number}>{data.entries.length}</Text>
    <Text style={styles.muted}>Registrerade cigaretter</Text>
   </AppCard>
  </View>
  {hasBoth?<View accessibilityRole="tablist" style={styles.summary}>
   {([['days','Rökfria dagar'],['entries','Cigaretter']] as const).map(([id,label])=><Pressable key={id} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{selected:section===id}} onPress={()=>setSelected(id)} style={[styles.tab,section===id&&styles.activeTab]}>
    <Text style={section===id?styles.activeLabel:styles.tabLabel}>{label}</Text>
   </Pressable>)}
  </View>:null}
  {groups.size===0&&smokeFreeDays.length===0?
   <AppCard style={styles.card}>
    <Text accessibilityRole="header" style={styles.heading}>Ingen historik ännu</Text>
    <Text style={styles.muted}>Dina cigarettregistreringar och bekräftat rökfria dagar visas här.</Text>
   </AppCard>:null}
  {smokeFreeDays.length>0&&(!hasBoth||section==='days')?<AppCard style={styles.card}>
   <Text accessibilityRole="header" style={styles.heading}>Rökfria avstämningar</Text>
   {smokeFreeDays.map(day=><View key={day} style={styles.row}>
    <Check size={18} color={colors.accent}/>
    <Text style={styles.muted}>{date(new Date(day+'T12:00:00'))}</Text>
   </View>)}
  </AppCard>:null}
  {groups.size>0&&(!hasBoth||section==='entries')?<>
  <Text accessibilityRole="header" style={styles.heading}>Cigarettregistreringar</Text>
  {[...groups].map(([day,entries])=>{
   const label=date(new Date(entries[0].at));
   return <AppCard key={day} style={styles.card}>
    <View style={styles.row}>
     <CalendarDays size={18} color={colors.accent}/>
     <Text accessibilityRole="header" style={styles.heading}>{label}</Text>
    </View>
    {entries.map(entry=>{
     const at=time(new Date(entry.at));
     return <View key={entry.id} style={[styles.row,styles.entry]}>
      <Text style={[styles.muted,styles.entryTime]}>{at}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`Ta bort registrering från ${label} klockan ${at}`} accessibilityHint="Öppnar bekräftelse innan registreringen tas bort" onPress={()=>onRemove(entry.id)} style={styles.deleteAction}>
       <Trash2 color={colors.danger} size={20}/>
      </Pressable>
     </View>;
    })}
   </AppCard>;
  })}
  </>:null}
 </View>;
}

const createStyles=(colors:ThemeColors)=>StyleSheet.create({
 screen:{gap:12},
 summary:{flexDirection:'row',flexWrap:'wrap',gap:8},
 card:{padding:14,gap:8,borderRadius:18,borderWidth:1,borderColor:colors.border},
 metric:{flexGrow:1,flexBasis:120},
 tab:{flexGrow:1,flexBasis:120,minHeight:48,padding:8,justifyContent:'center',alignItems:'center',backgroundColor:colors.elevated,borderRadius:12},
 activeTab:{backgroundColor:colors.accent},
 tabLabel:{fontSize:14,fontWeight:'600',color:colors.text},
 activeLabel:{fontSize:14,fontWeight:'700',color:colors.onAccent},
 row:{flexDirection:'row',alignItems:'center',gap:8},
 entry:{borderTopWidth:1,borderTopColor:colors.border},
 entryTime:{flex:1},
 deleteAction:{minWidth:48,minHeight:48,alignItems:'center',justifyContent:'center'},
 number:{fontSize:26,fontWeight:'700',color:colors.text},
 muted:{fontSize:14,lineHeight:21,color:colors.textMuted,flexShrink:1},
 heading:{fontSize:16,fontWeight:'700',color:colors.text,flexShrink:1},
});

import {Coins,Clock,Wind} from 'lucide-react-native';
import React,{useEffect,useMemo,useState} from 'react';
import {Pressable,StyleSheet,Text,View,useWindowDimensions} from 'react-native';
import {dayKey,nextReductionMilestone,savings,type Data} from '../domain';
import {useDashboardPreferences} from '../hooks/useDashboardPreferences';
import type {DashboardPreferences} from '../dashboardPreferences';
import {DashboardEditor,dashboardCardLabels} from './DashboardEditor';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';

type Props={actions?:React.ReactNode;uid:string|null;data:Data;clock:number;duration:string;weekly:number[];goalCard:React.ReactNode};
export function DashboardOverview({actions,uid,data,clock,duration,weekly,goalCard}:Props){
 const s=useThemeStyles(createS);
 const C=useThemeColors(),{fontScale,width}=useWindowDimensions();

 const [expanded,setExpanded]=useState(false);
 useEffect(()=>setExpanded(false),[uid]);
 const preferences=useDashboardPreferences(uid);
 const today=dayKey(new Date(clock));
 const minute=Math.floor(clock/60000);
 const cravingCount=useMemo(()=>data.cravings.filter(c=>{const at=new Date(c.at);return Number.isFinite(at.getTime())&&at.getTime()<=clock&&dayKey(at)===today;}).length,[data.cravings,today,minute]);
 const saved=useMemo(()=>savings(data),[data,today]);
 const milestone=useMemo(()=>data.profile?nextReductionMilestone(data.profile,new Date(clock)):null,[data.profile,today]);
 const compact=width>=360&&fontScale<=1.3;
 function renderCards(layout:DashboardPreferences){
  const cards=layout.cards.filter(id=>id!=='goal');
  if(!cards.length)return null;
  return <View style={s.summaryGrid}>
   {cards.map(id=>{
    const half=compact&&(id==='time'||id==='savings'||id==='cravings')&&!layout.wide?.includes(id);
    return <View key={id} style={[s.card,half?s.half:s.full]}>
     {id==='time'?<Clock size={20} color={C.accent}/>:id==='savings'?<Coins size={20} color={C.accent}/>:id==='cravings'?<Wind size={20} color={C.accent}/>:null}
     {id==='progress'||id==='milestone'?<Text accessibilityRole="header" style={s.title}>{dashboardCardLabels[id]}</Text>:null}
   {id==='time'?<><Text style={s.value}>{duration||'Ingen cigarett registrerad'}</Text><Text style={s.muted}>Sedan senaste registrering</Text></>:null}
   {id==='savings'?<><Text style={s.value}>{new Intl.NumberFormat('sv-SE',{maximumFractionDigits:0}).format(saved)} kr</Text><Text style={s.muted}>Uppskattat sparat</Text></>:null}
   {id==='cravings'?<><Text style={s.value}>{cravingCount} registrerade idag</Text><Text style={s.muted}>{cravingCount===0?'Inget röksug registrerat idag. SOS finns när du behöver stöd.':'Följ dina situationer och strategier i SOS och Statistik.'}</Text></>:null}
   {id==='milestone'?<><Text style={s.value}>{milestone?`${milestone.goal} cigaretter per dag`:'Fortsätt med dagens mål'}</Text><Text style={s.muted}>{milestone?milestone.date.toLocaleDateString('sv-SE',{day:'numeric',month:'long',year:'numeric'}):'Inget kommande minskningssteg i planen. Se Min plan för mer information.'}</Text></>:null}
   {id==='progress'?<><View style={s.week}>{weekly.map((count,index)=>{const date=new Date(clock);date.setHours(12,0,0,0);date.setDate(date.getDate()-(weekly.length-1-index));return <View key={index} accessible accessibilityRole="text" accessibilityLabel={`${date.toLocaleDateString('sv-SE',{day:'numeric',month:'long'})}: ${count} registrerade cigaretter`} style={s.day}><Text style={s.value}>{count}</Text><Text style={s.muted}>{date.toLocaleDateString('sv-SE',{weekday:'short'})}</Text></View>})}</View><Text style={s.muted}>Registreringar under de senaste sju dagarna. Noll registreringar är inte en bekräftad rökfri dag.</Text></>:null}
    </View>;
   })}
  </View>;
 }
 return <View style={s.container}>
  {goalCard}
  {actions}
  <View style={s.summaryHeader}>
   <Text accessibilityRole="header" style={s.title}>Din överblick</Text>
   <Pressable accessibilityRole="button" accessibilityLabel="Anpassa startsidan" accessibilityState={{disabled:!preferences.ready}} disabled={!preferences.ready} onPress={()=>setExpanded(true)} style={s.toggle}><Text style={s.link}>Anpassa</Text></Pressable>
  </View>
  {preferences.error&&<Text accessibilityRole="alert" style={s.muted}>{preferences.error}</Text>}
  {renderCards(preferences.value)}
  {expanded&&preferences.ready&&<DashboardEditor key={uid===null?'guest':`account:${uid}`} value={preferences.value} onSave={preferences.update} onClose={()=>setExpanded(false)} preview={renderCards}/>}
 </View>;
}
const createS=(C:ThemeColors)=>StyleSheet.create({container:{gap:16},summaryHeader:{flexDirection:'row',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',gap:8},link:{color:C.accent,fontSize:14,fontWeight:'700'},summaryGrid:{flexDirection:'row',flexWrap:'wrap',gap:8},half:{width:'48%'},full:{width:'100%'},toggle:{minHeight:48,paddingVertical:12,justifyContent:'center'},card:{gap:8,padding:12,borderRadius:16,backgroundColor:C.surface,borderWidth:1,borderColor:C.border},title:{color:C.white,fontSize:20,fontWeight:'700'},value:{color:C.white,fontSize:21,fontWeight:'700',flexShrink:1},muted:{color:C.muted,fontSize:14,lineHeight:21},week:{flexDirection:'row',flexWrap:'wrap',gap:8},day:{minWidth:48,flexGrow:1,alignItems:'center',paddingVertical:8}});

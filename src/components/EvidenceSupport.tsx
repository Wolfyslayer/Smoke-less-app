import React,{useState} from 'react';
import {Linking,Pressable,StyleSheet,Text,View} from 'react-native';
import {ExternalLink} from 'lucide-react-native';
import {AppCard} from './ui';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';
import {openSupportSource,supportCards,supportCheckedAt,supportSources,supportTopics,type SupportTopic} from '../data/evidenceSupport';

export function EvidenceSupport(){
 const styles=useThemeStyles(createStyles);
 const colors=useThemeColors();

 const [topic,setTopic]=useState<SupportTopic>('Stöd i vardagen');
 const [failed,setFailed]=useState<keyof typeof supportSources|null>(null);
 return <View style={styles.section}>
  <Text accessibilityRole="header" style={styles.heading}>Kunskap och stöd</Text>
  <Text style={styles.body}>Välj vad du vill läsa. Valet sparas inte och används inte för att bedöma din hälsa.</Text>
  <View accessibilityRole="radiogroup" style={styles.topics}>{supportTopics.map(item=><Pressable key={item} accessibilityRole="radio" accessibilityState={{checked:item===topic}} onPress={()=>{setTopic(item);setFailed(null);}} style={[styles.choice,item===topic&&styles.selected]}><Text style={[styles.link,item===topic&&styles.selectedLabel]}>{item}</Text></Pressable>)}</View>
  {supportCards[topic].map(card=><AppCard key={card.title} style={styles.card}>
   <Text accessibilityRole="header" style={styles.title}>{card.title}</Text>
   <Text style={styles.body}>{card.text}</Text>
   {card.sources.map(id=><Pressable key={id} accessibilityRole="link" accessibilityLabel={`${supportSources[id].title}, öppnas i webbläsaren`} style={styles.source} onPress={()=>void openSupportSource(id,url=>Linking.openURL(url)).then(ok=>setFailed(ok?null:id))}><Text style={styles.link}>{supportSources[id].title}</Text><ExternalLink size={16} color={colors.accent}/></Pressable>)}
  </AppCard>)}
  {failed&&<AppCard style={styles.card}><Text accessibilityRole="alert" style={styles.body}>Länken kunde inte öppnas. Försök igen via källänken eller kopiera adressen till din webbläsare.</Text><Text selectable style={styles.body}>{supportSources[failed].url}</Text></AppCard>}
  <Text style={styles.body}>Källorna kontrollerades {supportCheckedAt}. Texterna kan läsas offline. Källänkar kräver internet och öppnas först när du trycker. Dina registreringar läggs inte till i länkarna.</Text>
  <Text style={styles.body}>Informationen är generell och ersätter inte individuell medicinsk bedömning. Appen rekommenderar inte preparat eller doser.</Text>
 </View>;
}
const createStyles=(C:ThemeColors)=>StyleSheet.create({
 section:{gap:12},heading:{fontSize:19,fontWeight:'700',color:C.text},
 card:{gap:8,borderRadius:18,borderWidth:1,borderColor:C.border,padding:14},
 title:{fontSize:16,fontWeight:'700',color:C.text},body:{color:C.textMuted,fontSize:14,lineHeight:21},
 topics:{flexDirection:'row',flexWrap:'wrap',gap:8},
 choice:{minHeight:48,flexGrow:1,paddingHorizontal:12,paddingVertical:8,justifyContent:'center',borderRadius:12,borderWidth:1,borderColor:C.border},
 selected:{borderColor:C.accent,backgroundColor:C.accent},
 selectedLabel:{color:C.onAccent},
 source:{minHeight:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8,paddingVertical:8,borderTopWidth:1,borderTopColor:C.border},
 link:{color:C.accent,fontSize:14,fontWeight:'600',flexShrink:1},
});

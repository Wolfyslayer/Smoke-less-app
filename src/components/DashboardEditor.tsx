import React,{useRef,useState} from 'react';
import {Modal,Pressable,ScrollView,StyleSheet,Text,View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {DASHBOARD_CARDS,RESIZABLE_DASHBOARD_CARDS,defaultDashboardPreferences,moveDashboardCard,normalizeDashboardPreferences,toggleDashboardCard,type DashboardCard,type DashboardPreferences} from '../dashboardPreferences';
import {useThemeStyles,type ThemeColors} from '../theme';
import {AppButton,AppCard,DialogSurface} from './ui';

export const dashboardCardLabels:Record<DashboardCard,string>={goal:'Dagens framsteg',time:'Tid sedan senaste cigaretten',savings:'Besparingar',progress:'Veckans framsteg',cravings:'Röksug',milestone:'Nästa delmål'};

type Props={
 value:DashboardPreferences;
 onSave:(value:DashboardPreferences)=>Promise<boolean>;
 onClose:()=>void;
 preview:(value:DashboardPreferences)=>React.ReactNode;
};

export function DashboardEditor({value,onSave,onClose,preview}:Props){
 const styles=useThemeStyles(createStyles);
 const insets=useSafeAreaInsets();
 const [draft,setDraft]=useState(value);
 const [question,setQuestion]=useState<'discard'|'reset'|null>(null);
 const [saving,setSaving]=useState(false);
 const [error,setError]=useState(false);
 const pending=useRef(false);
 const blocked=saving||!!question;
 const visible:DashboardCard[]=draft.cards.filter(id=>id!=='goal');
 const ordered=[...visible,...DASHBOARD_CARDS.filter(id=>id!=='goal'&&!draft.cards.includes(id))];
 const dirty=JSON.stringify(normalizeDashboardPreferences(draft))!==JSON.stringify(normalizeDashboardPreferences(value));

 function close(){
  if(pending.current)return;
  if(question){setQuestion(null);return;}
  if(dirty)setQuestion('discard');else onClose();
 }

 async function save(){
  if(pending.current||!dirty)return;
  pending.current=true;
  setSaving(true);
  setError(false);
  try{
   if(await onSave(draft)){onClose();return;}
   setError(true);
  }catch{
   setError(true);
  }finally{
   pending.current=false;
   setSaving(false);
  }
 }

 return <Modal visible animationType="none" onRequestClose={close}>
  <View accessibilityViewIsModal style={[styles.screen,{paddingTop:insets.top,paddingBottom:insets.bottom,paddingLeft:insets.left,paddingRight:insets.right}]}>
   <ScrollView accessibilityElementsHidden={!!question} importantForAccessibility={question?"no-hide-descendants":"auto"} contentContainerStyle={styles.content}>
    <Text accessibilityRole="header" style={styles.title}>Anpassa startsidan</Text>
    <AppCard style={styles.card}>
     <Text accessibilityRole="header" style={styles.heading}>Förhandsvisning</Text>
     <View style={styles.previewFixed}><Text style={styles.heading}>Dagens framsteg</Text><Text style={styles.text}>Registrera · SOS · Avstämning</Text></View>
     {preview(draft)}
    </AppCard>
    <AppCard style={styles.card}>
     <Text accessibilityRole="header" style={styles.heading}>Alltid synligt</Text>
     <Text style={styles.text}>Framstegscirkeln, Registrera, SOS och dagens avstämning.</Text>
    </AppCard>
    <Text accessibilityRole="header" style={styles.heading}>Valfria kort och sektioner</Text>
    {ordered.map(id=>{
     const index=visible.indexOf(id);
     const enabled=index>=0;
     const resizable=RESIZABLE_DASHBOARD_CARDS.find(card=>card===id);
     const wide=!!resizable&&draft.wide?.includes(resizable);
     const label=dashboardCardLabels[id];
     return <AppCard key={id} style={styles.card}>
      <Pressable accessibilityRole="switch" accessibilityLabel={`Visa ${label}`} accessibilityState={{checked:enabled,disabled:blocked}} disabled={blocked} onPress={()=>setDraft(current=>toggleDashboardCard(current,id))} style={styles.toggle}>
       <Text style={styles.heading}>{label}</Text><Text style={styles.text}>{enabled?'Visas':'Dolt'}</Text>
      </Pressable>
      {enabled&&<View style={styles.row}>
       {([-1,1] as const).map(direction=>{
        const disabled=blocked||index+direction<0||index+direction>=visible.length;
        const directionLabel=direction===-1?'uppåt':'nedåt';
        return <Pressable key={direction} accessibilityRole="button" accessibilityLabel={`Flytta ${label} ${directionLabel}`} accessibilityState={{disabled}} disabled={disabled} onPress={()=>setDraft(current=>moveDashboardCard({...current,cards:current.cards.filter(card=>card!=='goal')},id,direction))} style={[styles.control,disabled&&styles.disabled]}><Text style={styles.link}>{direction===-1?'Upp':'Ned'}</Text></Pressable>;
       })}
       {resizable&&<Pressable accessibilityRole="switch" accessibilityLabel={`Helbredd för ${label}`} accessibilityState={{checked:!!wide,disabled:blocked}} disabled={blocked} style={styles.control} onPress={()=>setDraft(current=>({...current,wide:wide?current.wide?.filter(card=>card!==resizable):[...(current.wide??[]),resizable]}))}>
        <Text style={styles.link}>{wide?'Helbredd':'Halvbredd'}</Text>
       </Pressable>}
      </View>}
     </AppCard>;
    })}
    <Text style={styles.text}>Layouten sparas på den här enheten för ditt konto eller gästläge.</Text>
    {error&&<Text accessibilityRole="alert" style={styles.text}>Layouten kunde inte sparas. Försök igen.</Text>}
    <View style={styles.row}>
     <AppButton title="Avbryt" secondary disabled={saving||!!question} onPress={close}/>
     <AppButton title={saving?'Sparar…':'Spara'} disabled={saving||!dirty||!!question} onPress={()=>void save()}/>
    </View>
    <AppButton title="Återställ standardlayout" secondary disabled={saving||!!question} onPress={()=>setQuestion('reset')}/>
   </ScrollView>
    {question&&<View style={[styles.confirmOverlay,{top:insets.top,bottom:insets.bottom,left:insets.left,right:insets.right}]}><ScrollView contentContainerStyle={styles.confirmContent}><DialogSurface>
     <Text accessibilityRole="alert" style={styles.heading}>{question==='reset'?'Återställ standardlayouten?':'Vill du kasta dina ändringar?'}</Text>
     <AppButton title={question==='reset'?'Återställ i utkastet':'Kasta ändringar'} onPress={()=>{if(question==='discard'){onClose();return;}setDraft(defaultDashboardPreferences());setQuestion(null);}}/>
     <AppButton title="Fortsätt redigera" secondary onPress={()=>setQuestion(null)}/>
    </DialogSurface></ScrollView></View>}
  </View>
 </Modal>;
}

const createStyles=(colors:ThemeColors)=>StyleSheet.create({
 screen:{flex:1,backgroundColor:colors.background},
 content:{padding:16,gap:12},
 confirmOverlay:{position:'absolute',top:0,right:0,bottom:0,left:0,backgroundColor:'rgba(0,0,0,.72)'},
 confirmContent:{flexGrow:1,justifyContent:'center',padding:24},
 title:{fontSize:23,fontWeight:'700',color:colors.text},
 heading:{fontSize:16,fontWeight:'700',color:colors.text,flexShrink:1},
 text:{fontSize:14,color:colors.textMuted,flexShrink:1},
 card:{padding:14,gap:8,borderWidth:1,borderColor:colors.border},
 toggle:{minHeight:48,justifyContent:'center',gap:4},
 row:{flexDirection:'row',flexWrap:'wrap',gap:8},
 control:{minHeight:48,minWidth:48,paddingHorizontal:12,justifyContent:'center',alignItems:'center',backgroundColor:colors.elevated,borderRadius:12},
 link:{fontSize:14,fontWeight:'600',color:colors.accent},
 previewFixed:{padding:12,borderRadius:12,backgroundColor:colors.elevated,gap:4},
 disabled:{opacity:.45},
});

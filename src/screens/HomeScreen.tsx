import {DailyProgressShareArtwork} from '../components/DailyProgressShareArtwork';
import {DashboardOverview} from '../components/DashboardOverview';
import React,{useState} from 'react';
import {Pressable,StyleSheet,Text,View} from 'react-native';
import {PlusCircle,LifeBuoy,ArrowUpRight} from 'lucide-react-native';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';
import {dayKey,type Data} from '../domain';

type Props={smokeFreeCheckin?:React.ReactNode;maintenancePanel?:React.ReactNode;journeyPanel?:React.ReactNode;uid:string|null;clock:number;data:Data;goal:number;todayCount:number;duration:string;weekly:number[];today:string;onRegister:()=>void;onSOS:()=>void;onPlan:()=>void;onHistory:()=>void;onStats:()=>void;onConfirmToday:()=>void};
function Card({children,style}:{children:React.ReactNode;style?:any}){
 const styles=useThemeStyles(createStyles);
return <View style={[styles.card,style]}>{children}</View>}
function Label({children}:{children:React.ReactNode}){
 const styles=useThemeStyles(createStyles);
return <Text style={styles.label}>{children}</Text>}
function Tile({icon:Icon,title,onPress,featured=false}:{icon:any;title:string;onPress:()=>void;featured?:boolean}){
 const C=useThemeColors(); const styles=useThemeStyles(createStyles);
return <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress} style={({pressed})=>[styles.tile,featured&&styles.primaryTile,pressed&&{opacity:.85}]}><Icon color={featured?C.onAccent:C.background} size={24}/><View style={{flex:1,gap:3}}><Text style={[styles.tileText,{color:featured?C.onAccent:C.background}]}>{title}</Text><Text style={{color:featured?C.onAccent:C.background,fontSize:12,flexShrink:1}}>{featured?'Öppna registreringen':'Andning och stöd direkt'}</Text></View></Pressable>}
export function HomeScreen({smokeFreeCheckin,maintenancePanel,journeyPanel,uid,clock,data,goal,todayCount,duration,weekly,today,onRegister,onSOS,onPlan,onHistory,onStats,onConfirmToday}:Props){
 const C=useThemeColors();
 const styles=useThemeStyles(createStyles);

 const [supportOpen,setSupportOpen]=useState(false);
 const checkin=data.checkins.find(x=>x.date===today&&x.complete);
 const setback=todayCount>goal||(goal===0&&todayCount>0);
 const previousDays=new Set(data.checkins.filter(x=>x.date<today&&x.complete).map(x=>x.date)).size;
 const triggerCounts=new Map<string,number>();
 const helpfulStrategies=new Map<string,number>();
 const helpfulByTrigger=new Map<string,Map<string,number>>();
 for(const craving of data.cravings){
  const date=new Date(craving.at);
  if(!Number.isFinite(date.getTime())||date.getTime()>clock||dayKey(date)>today)continue;
  if(craving.trigger)triggerCounts.set(craving.trigger,(triggerCounts.get(craving.trigger)??0)+1);
  if(craving.helpful!==true||!craving.strategy?.trim())continue;
  const strategy=craving.strategy.trim();
  helpfulStrategies.set(strategy,(helpfulStrategies.get(strategy)??0)+1);
  if(craving.trigger){
   let strategies=helpfulByTrigger.get(craving.trigger);
   if(!strategies){strategies=new Map<string,number>();helpfulByTrigger.set(craving.trigger,strategies);}
   strategies.set(strategy,(strategies.get(strategy)??0)+1);
  }
 }
 const topEntry=(counts:Map<string,number>)=>[...counts.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0];
 const frequentTrigger=topEntry(triggerCounts);
 const bestStrategy=topEntry(helpfulStrategies);
 const matchingStrategy=frequentTrigger?topEntry(helpfulByTrigger.get(frequentTrigger[0])??new Map<string,number>()):undefined;
 const encouragement=checkin?.complete&&checkin.smokeFree&&todayCount===0
  ?'Du har bekräftat en rökfri dag. Bra jobbat med din avstämning!'
  :todayCount>goal
   ?'En svårare dag tar inte bort dina tidigare framsteg. Du kan fortsätta när du vill.'
   :checkin?.complete
    ?'Du har stämt av dagen. Varje ärlig registrering hjälper dig att förstå dina vanor.'
    :todayCount===0
     ?'Ta dagen i din egen takt. Registrera det som händer och ge dig själv utrymme att lyckas.'
     :'Du följer dina vanor steg för steg. Varje registrering hjälper dig framåt.';
 return <View style={styles.screen}>
  <DashboardOverview alwaysShowGoal={goal===0} uid={uid} clock={clock} data={data} duration={duration} weekly={weekly} actions={<View style={styles.grid}><Tile icon={PlusCircle} title="Registrera" featured onPress={onRegister}/><Tile icon={LifeBuoy} title="SOS · Jag är röksugen" onPress={onSOS}/></View>} goalCard={(goal>0?maintenancePanel:null)??<DailyProgressShareArtwork todayCount={todayCount} dailyGoal={goal}/>}/>
  {smokeFreeCheckin}
  {goal===0?maintenancePanel:null}
  <Text style={styles.muted}>{encouragement}</Text>
  <Pressable accessibilityRole="button" accessibilityState={{expanded:supportOpen}} onPress={()=>setSupportOpen(v=>!v)} style={styles.recoveryLink}><Text style={styles.link}>{supportOpen?'Dölj stöd och fördjupning':'Stöd och fördjupning'}</Text></Pressable>
  {supportOpen?<View style={{gap:16}}>
  {journeyPanel}
  {bestStrategy?<Card style={{gap:9}}>
   <Text style={styles.label}>DIN PERSONLIGA COACH</Text>
   <Text accessibilityRole="header" style={styles.cardTitle}>Ett tips som du själv tyckt hjälpte</Text>
   <Text style={styles.muted}>Du har markerat ”{bestStrategy[0]}” som hjälpsamt vid röksug {bestStrategy[1]} {bestStrategy[1]===1?'gång':'gånger'}. Du kan prova samma strategi igen om den passar situationen.</Text>
   <Text style={styles.muted}>Tipset väljs utifrån de strategier du själv markerat som hjälpsamma i SOS. Om flera passar visas den du markerat flest gånger. Uppgifterna används här i appen, även utan konto. Tipset är varken en förutsägelse eller en medicinsk rekommendation.</Text>
   <Pressable accessibilityRole="button" accessibilityLabel="Öppna SOS-stöd från din personliga coach" accessibilityHint="Öppnar övningar och strategier vid röksug utan att ändra tidigare registreringar" onPress={onSOS} style={styles.recoveryLink}><Text style={styles.link}>Öppna SOS-stöd</Text></Pressable>
  </Card>:null}
  {setback?<Card style={{gap:12,borderColor:C.warning}}>
   <Label>FORTSÄTT EFTER EN SVÅR STUND</Label>
   <Text accessibilityRole="header" style={styles.cardTitle}>Du behöver inte börja om</Text>
   <Text style={styles.muted}>{previousDays>0?`Du har gjort ${previousDays} tidigare ${previousDays===1?"daglig avstämning":"dagliga avstämningar"}. Din historik finns kvar.`:"Även om du inte har några tidigare dagliga avstämningar kan du fortsätta härifrån."} Du behöver inte göra om dagens registreringar eller börja om planen.</Text>
   {frequentTrigger?<View style={{gap:6}}><Text accessibilityRole="header" style={styles.cardTitle}>En situation att förbereda sig för</Text><Text style={styles.muted}>Du har oftast angett ”{frequentTrigger[0]}” som situation vid röksug ({frequentTrigger[1]} registrerade tillfällen totalt). Det är en sammanställning av dina egna SOS-registreringar, inte en förutsägelse om framtida röksug.</Text><Text style={styles.muted}>{matchingStrategy?`Vid just den här situationen har du tidigare markerat ”${matchingStrategy[0]}” som hjälpsamt ${matchingStrategy[1]} ${matchingStrategy[1]===1?"gång":"gånger"}. Du kan prova det igen om det passar.`:"Fundera på ett enkelt alternativ inför nästa gång situationen uppstår, till exempel en kort paus eller att öppna SOS."}</Text></View>:null}
   <Text accessibilityRole="header" style={styles.cardTitle}>Välj ett nästa steg</Text>
   <Text style={styles.muted}>• Ta en kort paus och använd SOS om röksuget känns starkt.\n• Fortsätt registrera som vanligt, även om dagen blev annorlunda än planerat.\n• Se över planen om du behöver en lugnare takt.</Text>
   <Pressable accessibilityRole="button" accessibilityHint="Öppnar stöd vid röksug utan att ändra din plan eller historik" onPress={onSOS} style={styles.button}><Text style={styles.buttonText}>Få stöd just nu</Text></Pressable>
   <Pressable accessibilityRole="button" accessibilityHint="Visar tidigare registreringar utan att ändra dem" onPress={onHistory} style={styles.recoveryLink}><Text style={styles.link}>Se mina tidigare framsteg</Text></Pressable>
   <Pressable accessibilityRole="button" accessibilityHint="Öppnar planen där du kan fortsätta eller ändra takten utan att radera historik" onPress={onPlan} style={styles.recoveryLink}><Text style={styles.link}>Se eller anpassa min plan</Text></Pressable>
  </Card>:null}
  <View style={[styles.sectionRow,{flexWrap:'wrap'}]}><Text accessibilityRole="header" style={[styles.heading,{flexShrink:1}]}>Din utveckling</Text><Pressable accessibilityRole="button" accessibilityLabel="Visa mer statistik om din utveckling" onPress={onStats} style={styles.recoveryLink}><Text style={styles.link}>Visa mer</Text></Pressable></View>



  </View>:null}
  {!maintenancePanel&&!smokeFreeCheckin?<Card><Label>DAGLIG AVSTÄMNING</Label><Text style={styles.cardTitle}>{checkin?'Dagen är avstämd':'Har du registrerat alla dagens cigaretter?'}</Text>{!checkin?<Pressable accessibilityRole="button" accessibilityLabel="Bekräfta dagens registreringar" accessibilityHint="Markerar dagens registreringar som avstämda" onPress={onConfirmToday} style={styles.button}><Text style={styles.buttonText}>Bekräfta dagens registreringar</Text></Pressable>:<Text style={styles.muted}>{checkin.smokeFree?'Bekräftat rökfri dag':'Registreringarna är bekräftade'}</Text>}</Card>:null}
 </View>;
}
const createStyles=(C:ThemeColors)=>StyleSheet.create({
 screen:{gap:16},card:{backgroundColor:C.elevated,borderWidth:1,borderColor:C.border,borderRadius:16,padding:17,gap:8},
 label:{fontSize:11,fontWeight:'800',letterSpacing:1.5,color:C.lime},heroNumber:{fontSize:48,fontWeight:'900',color:C.white},
 muted:{fontSize:15,lineHeight:23,color:C.dim},statValue:{fontSize:26,fontWeight:'800',color:C.white},cardTitle:{fontSize:16,fontWeight:'800',color:C.white},
 heading:{fontSize:19,fontWeight:'800',color:C.white},link:{color:C.lime,fontSize:15,fontWeight:'700'},
 grid:{flexDirection:'column',gap:8},inline:{flexDirection:'row',alignItems:'center',gap:14},sectionRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12},
 tile:{minHeight:56,borderRadius:14,backgroundColor:C.danger,padding:12,gap:12,flexDirection:'row',alignItems:'center'},primaryTile:{minHeight:48,backgroundColor:C.accent},
 tileIcon:{width:39,height:39,borderRadius:12,backgroundColor:C.limeSoft,alignItems:'center',justifyContent:'center'},tileText:{color:C.white,fontWeight:'800',fontSize:14},
 bars:{minHeight:120,flexDirection:'row',alignItems:'flex-end',gap:8},ringText:{color:C.white,fontSize:19,fontWeight:'800'},
 recoveryLink:{minHeight:48,justifyContent:"center",paddingVertical:10},
 button:{backgroundColor:C.lime,borderRadius:14,minHeight:49,alignItems:'center',justifyContent:'center',paddingHorizontal:14},buttonText:{fontWeight:'800',color:C.onAccent,fontSize:14},
});

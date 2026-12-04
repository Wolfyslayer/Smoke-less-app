import React from 'react';
import {Text,View,StyleSheet} from 'react-native';
import {Coins} from 'lucide-react-native';
import {EvidenceSupport} from '../components/EvidenceSupport';
import {AppCard} from '../components/ui';
import {useThemeColors,useThemeStyles,type ThemeColors} from '../theme';
import {savings,type Data} from '../domain';

const formatMoney=(n:number)=>new Intl.NumberFormat('sv-SE',{maximumFractionDigits:0}).format(n);

export function BenefitsScreen({data}:{data:Data}){
 const colors=useThemeColors();
 const styles=useThemeStyles(createStyles);

 return <View style={styles.screen}>
  <AppCard style={styles.hero}>
   <View style={styles.summary}>
    <View style={styles.icon}><Coins size={24} color={colors.accent}/></View>
    <View style={styles.figures}>
     <Text accessibilityRole="header" style={styles.heading}>Uppskattad besparing</Text>
     <Text style={styles.number}>{formatMoney(savings(data))} kr</Text>
    </View>
   </View>
   <Text style={styles.muted}>Beräknat från din startnivå och dina registreringar.</Text>
  </AppCard>
  <EvidenceSupport/>
 </View>;
}

const createStyles=(colors:ThemeColors)=>StyleSheet.create({
 screen:{gap:16},
 hero:{backgroundColor:colors.surface,borderRadius:18,borderWidth:1,borderColor:colors.border,padding:14,gap:12},
 summary:{flexDirection:'row',flexWrap:'wrap',alignItems:'center',gap:12},
 icon:{width:48,height:48,borderRadius:12,backgroundColor:colors.accentSubtle,alignItems:'center',justifyContent:'center'},
 figures:{flexGrow:1,flexBasis:145,gap:4},
 heading:{fontSize:15,fontWeight:'600',color:colors.text},
 number:{fontSize:28,fontWeight:'700',color:colors.text},
 muted:{color:colors.textMuted,fontSize:14,lineHeight:21},
});

import React from 'react';
import {StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {useThemeColors, useThemeStyles, type ThemeColors} from '../theme';
import {AppCard} from './ui';

const radius = 49;
const circumference = 2 * Math.PI * radius;

export function HomeProgressCard({goal, count, checkin}: {goal: number; count: number; checkin?: React.ReactNode}) {
 const colors = useThemeColors();
 const styles = useThemeStyles(createStyles);
 const {width, fontScale} = useWindowDimensions();
 const stacked = width < 360 || fontScale > 1.25;
 const smokeFree = goal === 0;
 const remaining = Math.max(0, goal - count);
 const fraction = smokeFree ? 0 : Math.min(1, count / goal);

 return <AppCard style={styles.card}>
  <View style={styles.header}>
   <Text accessibilityRole="header" style={styles.heading}>Dagens framsteg</Text>
   <Text style={styles.badge}>{smokeFree ? 'Rökfri plan' : 'Nedtrappning'}</Text>
  </View>
  <View style={[styles.body, stacked && styles.stacked]}>
   <View accessible accessibilityLabel={smokeFree ? `${count} registrerade cigaretter idag` : `${remaining} kvar av dagsmålet ${goal}`} style={styles.ring}>
    <View style={styles.dial} importantForAccessibility="no-hide-descendants">
     <Svg viewBox="0 0 110 110" width={110} height={110}>
      <Circle cx={55} cy={55} r={radius} stroke={colors.border} strokeWidth={5} fill="none"/>
      {fraction > 0 && <Circle cx={55} cy={55} r={radius} stroke={colors.accent} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - fraction)} rotation={-90} origin="55,55"/>}
     </Svg>
     {!stacked && <Text style={styles.dialNumber} maxFontSizeMultiplier={1.25}>{smokeFree ? count : remaining}</Text>}
    </View>
    {stacked && <Text style={styles.number}>{smokeFree ? count : remaining}</Text>}
    <Text style={styles.detail}>{smokeFree ? 'cigaretter idag' : 'kvar idag'}</Text>
   </View>
   <View style={[styles.detailPanel, stacked && styles.fullWidth]}>
    {smokeFree ? checkin : <View style={styles.metrics}>
     <View style={styles.metric}><Text style={styles.number}>{count}</Text><Text style={styles.detail}>Registrerade</Text></View>
     <View style={styles.metric}><Text style={styles.number}>{goal}</Text><Text style={styles.detail}>Dagens mål</Text></View>
    </View>}
   </View>
  </View>
 </AppCard>;
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
 card: {borderWidth: 1, borderColor: colors.border, borderRadius: 18, padding: 14, gap: 12},
 header: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8},
 heading: {fontSize: 16, color: colors.text, fontWeight: '700'},
 badge: {fontSize: 12, color: colors.accent, fontWeight: '600'},
 body: {flexDirection: 'row', alignItems: 'center', gap: 12},
 stacked: {flexDirection: 'column'},
 ring: {alignItems: 'center', gap: 3},
 dial: {alignItems: 'center', justifyContent: 'center'},
 dialNumber: {position: 'absolute', color: colors.text, fontSize: 30, fontWeight: '700'},
 detailPanel: {flex: 1, borderLeftWidth: 1, borderLeftColor: colors.border, paddingLeft: 12},
 fullWidth: {flex: 0, alignSelf: 'stretch', borderLeftWidth: 0, paddingLeft: 0},
 metrics: {flexDirection: 'row', flexWrap: 'wrap', gap: 10},
 metric: {flexGrow: 1, gap: 3},
 number: {fontSize: 21, fontWeight: '700', color: colors.text},
 detail: {fontSize: 12, color: colors.textMuted},
});

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
const source=fs.readFileSync('src/domain/dailyShareCard.ts','utf8');
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const context={exports:{},Number,Math};
vm.runInNewContext(js,context);
const {buildDailyShareCard}=context.exports;
test('within limit: percentage is consumption, not success',()=>{
 const card=buildDailyShareCard({todayCount:3,dailyGoal:10});
 assert.equal(card.todayCount,3);assert.equal(card.dailyGoal,10);
 assert.equal(card.progressPercent,30);assert.equal(card.remaining,7);assert.match(card.message,/7 kvar/);
});
test('at and above limit: percentage capped but actual count preserved',()=>{
 assert.equal(buildDailyShareCard({todayCount:10,dailyGoal:10}).progressPercent,100);
 const over=buildDailyShareCard({todayCount:15,dailyGoal:10});
 assert.equal(over.progressPercent,100);assert.equal(over.todayCount,15);
 assert.equal(over.remaining,0);assert.match(over.message,/framsteg räknas fortfarande/);
});
test('zero goal and malformed inputs are safe',()=>{
 assert.equal(buildDailyShareCard({todayCount:0,dailyGoal:0}).progressPercent,0);
 assert.match(buildDailyShareCard({todayCount:0,dailyGoal:0}).message,/mål är en rökfri dag/);
 const card=buildDailyShareCard({todayCount:-4,dailyGoal:NaN});
 assert.equal(card.todayCount,0);assert.equal(card.dailyGoal,0);assert.equal(card.progressPercent,0);
});
test('share card model does not leak unrelated fields',()=>{
 const card=buildDailyShareCard({todayCount:2,dailyGoal:8,accountEmail:'private@example.com',entries:[{id:'secret'}]});
 assert.deepEqual(Object.keys(card).sort(),['dailyGoal','remaining','message','progressPercent','todayCount'].sort());
 assert.doesNotMatch(JSON.stringify(card),/private@example.com|secret/);
});
test('preview is opt-in and card does not access account data',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/showSharePreview,setShowSharePreview/);
 assert.match(profile,/showSharePreview\?<><View[^>]*><DailyProgressShareArtwork/);
 assert.match(profile,/setShowSharePreview\(previewOpenRef\.current\)/);
 assert.match(profile,/pngPathRef\.current=null/);
 assert.match(profile,/generation!==exportGenerationRef\.current/);
 assert.match(profile,/latestCountsRef\.current\.todayCount!==todayCount/);
 assert.match(profile,/latestCountsRef\.current\.dailyGoal!==dailyGoal/);
 assert.match(profile,/exportCountsRef\.current\?\.todayCount!==todayCount/);
 assert.match(profile,/exportCountsRef\.current\?\.dailyGoal!==dailyGoal/);
 assert.match(profile,/setShareError\(false\)/);
 assert.match(profile,/artworkRef\.current\.toDataURL\(/);
 assert.match(profile,/onPress=\{renderPng\}/);
 assert.match(profile,/Sharing\.shareAsync\(approvedPath/);
 assert.match(profile,/pngStatus!=='ready'/);
 assert.match(profile,/Sharing\.isAvailableAsync\(\)/);
 assert.match(profile,/pngPathRef\.current!==approvedPath/);
 assert.match(profile,/latestCountsRef\.current\.todayCount!==approvedCounts\?\.todayCount/);
 assert.match(profile,/Dela framsteg eller uppmuntran/);
 assert.match(profile,/Bilden innehåller bara dagens antal och mål/);
 assert.match(profile,/style=\{\[styles\.cardTitle,\{flexShrink:1\}\]\}/);
 assert.match(profile,/progressCardLayout\(buildDailyShareCard\(\{todayCount,dailyGoal\}\),fontScale\)\.height/);
 assert.match(profile,/accessibilityLiveRegion="polite"/);
 assert.match(profile,/accessibilityState=\{\{disabled:sharingPng,busy:sharingPng\}\}/);
 const card=fs.readFileSync('src/components/DailyProgressShareArtwork.tsx','utf8');
 assert.doesNotMatch(card,/accountEmail|profile\.|entries|cravings|Share\.share/);
});

test('share card normalizes fractional and infinite counts before calculating the graphic',()=>{
 const fractional=buildDailyShareCard({todayCount:3.9,dailyGoal:7.8});
 assert.equal(fractional.todayCount,3);
 assert.equal(fractional.dailyGoal,7);
 assert.equal(fractional.progressPercent,43);
 const infinite=buildDailyShareCard({todayCount:Infinity,dailyGoal:10});
 assert.equal(infinite.todayCount,0);
 assert.equal(infinite.progressPercent,0);
 const negative=buildDailyShareCard({todayCount:-Infinity,dailyGoal:-2});
 assert.equal(negative.todayCount,0);
 assert.equal(negative.dailyGoal,0);
});
test('zero cigarette goal stays at zero fill even when a cigarette was registered',()=>{
 const card=buildDailyShareCard({todayCount:2,dailyGoal:0});
 assert.equal(card.todayCount,2);
 assert.equal(card.dailyGoal,0);
 assert.equal(card.progressPercent,0);
 assert.match(card.message,/egen takt/);
});
test('daily share artwork has a descriptive accessible label and uses only normalized card values',()=>{
 const artwork=fs.readFileSync('src/components/DailyProgressShareArtwork.tsx','utf8');
 assert.match(artwork,/const card=buildDailyShareCard\(\{todayCount,dailyGoal\}\)/);
 assert.match(artwork,/accessibilityLabel=\{\`Dagens framsteg/);
 assert.match(artwork,/card\.todayCount/);
 assert.match(artwork,/card\.dailyGoal/);
 assert.doesNotMatch(artwork,/accountEmail|userId|firebase|AsyncStorage|historyEntries/);
});

test('artwork is memoized to avoid SVG redraws when share status changes',()=>{
 const artwork=fs.readFileSync('src/components/DailyProgressShareArtwork.tsx','utf8');
 assert.match(artwork,/import React,\{forwardRef,memo\} from 'react'/);
 assert.match(artwork,/DailyProgressShareArtwork=memo\(forwardRef/);
});

test('shared card geometry grows for large text and keeps the message below the ring',()=>{
 const {progressCardLayout}=context.exports;
 for(const scale of [1,1.3,2,2.5,3.2])for(const [todayCount,dailyGoal] of [[0,0],[2,0],[3,10],[15,10],[900000,1000000]]){
  const card=buildDailyShareCard({todayCount,dailyGoal}),layout=progressCardLayout(card,scale);
  assert.ok(Number.isFinite(layout.height));
  assert.ok(layout.messageY-13*layout.scale>layout.ringY+layout.ringRadius);
  assert.ok(layout.height>layout.messageY+layout.lines.length*13*layout.scale);
  assert.equal(layout.lines.join(' '),card.message);
 }
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/latestFontScaleRef\.current===fontScale/);
 assert.match(profile,/\[todayCount,dailyGoal,fontScale,themeName\]/);
});

test('centered hero keeps its number inside the ring and stacks statistics before the footer for large text',()=>{
 const {progressCardLayout}=context.exports;
 for(const scale of [1,1.3,2,2.5,3.2])for(const [todayCount,dailyGoal] of [[0,0],[3,10],[15,10],[900000,1000000]]){
  const layout=progressCardLayout(buildDailyShareCard({todayCount,dailyGoal}),scale);
  assert.ok(layout.numberY-layout.numberSize>=layout.ringY-layout.ringRadius);
  assert.ok(layout.numberY<=layout.ringY+layout.ringRadius);
  if(layout.stacked){assert.ok(layout.statsY>layout.captionY);assert.ok(layout.messageY-13*layout.scale>layout.statsY+73*layout.scale);}
  else{assert.equal(layout.horizontal,true);assert.ok(80+layout.ringRadius<162,'ring must stay left of the statistics');assert.ok(layout.messageY-13*layout.scale>layout.ringY+layout.ringRadius);}
  assert.equal(layout.stacked,scale>1.3);
 }
});

test('starting a new image clears an earlier sharing error and guards synchronous render errors',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/setPngStatus\('rendering'\);\s*setShareError\(false\);/);
 assert.match(profile,/catch\{if\(generation===exportGenerationRef\.current\)setPngStatus\('error'\);\}/);
});

test('share confirmation requires preview to remain open after asynchronous availability check',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/if\(!previewOpenRef\.current\|\|exportGenerationRef\.current!==approvedGeneration\|\|!approvedPath/);
 assert.match(profile,/previewOpenRef\.current=!previewOpenRef\.current/);
});

test('sharing rejects an approval invalidated by closing and reopening the preview',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/const approvedGeneration=exportGenerationRef\.current/);
 assert.match(profile,/exportGenerationRef\.current!==approvedGeneration/);
});

test('profile overview keeps account text selectable and category rows accessible',()=>{
 const profile=fs.readFileSync('src/components/ProfileOverview.tsx','utf8');
 assert.match(profile,/selectable style=\{s.description\}/);
 const rows=fs.readFileSync('src/components/SettingsRows.tsx','utf8');
 assert.match(rows,/accessibilityRole="button" accessibilityLabel=\{title\}/);
 assert.ok(Number(rows.match(/row:\{minHeight:(\d+)/)[1])>=48,'category rows must preserve accessible touch targets');
 assert.match(rows,/copy:\{[^}]*minWidth:0/);
});

test('plan summary is one accessible full-width navigation target',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/accessibilityLabel="Öppna min plan" accessibilityHint="Visar dina mål och din plan" onPress=\{\(\)=>onNavigate\('plan'\)\} style=\{\[styles\.row,\{minHeight:72\}\]\}/);
 assert.doesNotMatch(profile,/style=\{styles\.planAction\}/);
});

test('journey links remain stable while account categories live in the profile overview',()=>{
 const journey=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(journey,/const quickLinks=\[/);assert.match(journey,/quickLinks\.map\(item=>/);
 assert.doesNotMatch(journey,/item.to==='account'/);
 const categories=fs.readFileSync('src/profileCategories.ts','utf8');
 assert.match(categories,/title:'Mitt konto'/);assert.match(categories,/destination:'journey'/);
});

test('PNG preparation and stale-value status are announced to screen readers',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/pngStatus==='rendering'\?<Text accessibilityLiveRegion="polite" accessibilityRole="text"/);
 assert.match(profile,/Bilden förbereds\. Vänta tills den är klar innan du delar\./);
 assert.match(profile,/pngStatus==='ready'\?<Text accessibilityLiveRegion="polite" style=\{styles\.muted\}>Dagens värden har ändrats/);
});

test('changed daily values invalidate an in-flight PNG export before share',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/useLayoutEffect\(\(\)=>\{/);
 assert.match(profile,/latestCountsRef\.current=\{todayCount,dailyGoal\};\s*latestFontScaleRef\.current=fontScale;\s*latestThemeRef\.current=themeName;\s*\+\+exportGenerationRef\.current;\s*pngPathRef\.current=null;\s*exportCountsRef\.current=null;/);
 assert.match(profile,/setPngStatus\('idle'\);\s*setShareError\(false\);\s*\},\[todayCount,dailyGoal,fontScale,themeName\]\)/);
});

test('reminder settings support larger text and polite status announcements',()=>{
 const settings=fs.readFileSync('src/components/ReminderSettings.tsx','utf8');
 assert.match(settings,/accessibilityLiveRegion="polite"/);assert.match(settings,/minHeight:48/);assert.match(settings,/minWidth:0/);assert.doesNotMatch(settings,/numberOfLines/);
});

test('home quick actions expose accessible labels and adapt to larger text',()=>{
 const home=fs.readFileSync('src/screens/HomeScreen.tsx','utf8');
 assert.match(home,/function Tile\([\s\S]*?accessibilityRole="button" accessibilityLabel=\{title\}/);
 assert.match(home,/style=\{\[styles\.tileText,\{color:featured\?C\.onAccent:C\.background\}\]\}/);
 assert.match(home,/tileText:\{[^}]*color:C\.white[^}]*\}/);
 assert.match(home,/accessibilityRole="header" style=\{\[styles\.heading,\{flexShrink:1\}\]\}>Din utveckling/);
 assert.match(home,/accessibilityLabel="Visa mer statistik om din utveckling"/);
});

test('home coach aggregates craving history in a single pass with trigger-specific strategies',()=>{
 const home=fs.readFileSync('src/screens/HomeScreen.tsx','utf8');
 const section=home.slice(home.indexOf(' const triggerCounts=new Map<string,number>();'),home.indexOf(' const encouragement='));
 assert.equal((section.match(/for\(const craving of data\.cravings\)/g)||[]).length,1);
 assert.match(section,/const helpfulByTrigger=new Map<string,Map<string,number>>\(\)/);
 assert.match(section,/if\(!Number\.isFinite\(date\.getTime\(\)\)\|\|date\.getTime\(\)>clock\|\|dayKey\(date\)>today\)continue/);
 assert.match(section,/const matchingStrategy=frequentTrigger\?topEntry\(helpfulByTrigger\.get\(frequentTrigger\[0\]\)/);
});

test('home statistics and daily check-in actions have clear labels and minimum touch targets',()=>{
 const home=fs.readFileSync('src/screens/HomeScreen.tsx','utf8');
 assert.match(home,/accessibilityLabel="Visa mer statistik om din utveckling" onPress=\{onStats\} style=\{styles\.recoveryLink\}/);
 assert.match(home,/accessibilityLabel="Bekräfta dagens registreringar" accessibilityHint="Markerar dagens registreringar som avstämda"/);
 assert.match(home,/recoveryLink:\{minHeight:48/);
 assert.match(home,/sectionRow:\{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12\}/);
});

test('home progress hero remains readable with large system fonts and narrow screens',()=>{
 const home=fs.readFileSync('src/screens/HomeScreen.tsx','utf8');
 assert.match(home,/goalCard=\{maintenancePanel\?\?<DailyProgressShareArtwork todayCount=\{todayCount\} dailyGoal=\{goal\}\/>\}/);
 const {progressCardLayout}=context.exports;
 const card=buildDailyShareCard({todayCount:3,dailyGoal:10});
 assert.ok(progressCardLayout(card,3).height>progressCardLayout(card,1).height);
 assert.equal(progressCardLayout(card,3).stacked,true);
 assert.match(home,/style=\{\[styles\.sectionRow,\{flexWrap:'wrap'\}\]\}/);
});

test('closing the preview prevents delayed sharing failures from showing an obsolete error',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/catch\{if\(previewOpenRef\.current&&exportGenerationRef\.current===approvedGeneration\)setShareError\(true\);\}finally\{setSharingPng\(false\);\}/);
 assert.match(profile,/accessibilityHint="Öppnar telefonens delningsdialog för den förhandsgranskade bilden"/);
});

test('stale image sharing and empty exports cannot report errors on a new preview',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/catch\{if\(previewOpenRef\.current&&exportGenerationRef\.current===approvedGeneration\)setShareError\(true\);\}/);
 assert.match(profile,/if\(!base64\)\{if\(generation===exportGenerationRef\.current&&previewOpenRef\.current\)setPngStatus\('error'\);return;\}/);
});

test('approved share generation remains visible to error handler',()=>{
 const profile=fs.readFileSync('src/screens/JourneyScreen.tsx','utf8');
 assert.match(profile,/const approvedGeneration=exportGenerationRef\.current;\s*try\{/);
 assert.doesNotMatch(profile,/try\{\s*const approvedPath=pngPathRef\.current;\s*const approvedCounts=exportCountsRef\.current;\s*const approvedGeneration=/);
});

test('reminder settings explain inactive and web-only states on initial load',()=>{
 const settings=fs.readFileSync('src/components/ReminderSettings.tsx','utf8');
 assert.match(settings,/Platform.OS==='web'/);assert.match(settings,/result.active/);assert.match(settings,/service.read\(\)/);assert.match(settings,/setReady\(true\)/);
});

test('quit mode disables daily target adjustment controls rather than offering an ineffective action',()=>{
 const settings=fs.readFileSync('src/screens/SettingsPlanSection.tsx','utf8');
 assert.match(settings,/accessibilityLabel="Minska dagligt mål"[\s\S]*?disabled=\{p\.mode==='quit'\|\|\(draft\?\.value\?\?goal\)<=0\}/);
 assert.match(settings,/accessibilityLabel="Öka dagligt mål"[\s\S]*?accessibilityState=\{\{disabled:p\.mode==='quit'\}\} disabled=\{p\.mode==='quit'\}/);
});

test('home progress visuals announce their meaning and weekly values to screen readers',()=>{
 const artwork=fs.readFileSync('src/components/DailyProgressShareArtwork.tsx','utf8');
 assert.match(artwork,/\$\{card\.progressPercent\} procent av dagsmålet använt/);
 const overview=fs.readFileSync('src/components/DashboardOverview.tsx','utf8');
 assert.match(overview,/accessible accessibilityRole="text" accessibilityLabel=\{`\$\{date\.toLocaleDateString/);
 assert.match(overview,/\$\{count\} registrerade cigaretter/);
 assert.match(overview,/Noll registreringar är inte en bekräftad rökfri dag/);
});

test('plan settings preserve goal labels and headings at large font scales',()=>{
 const settings=fs.readFileSync('src/screens/SettingsPlanSection.tsx','utf8');
 assert.match(settings,/adjustsFontSizeToFit minimumFontScale=\{0\.7\} numberOfLines=\{1\} style=\{styles\.goal\}/);
 assert.match(settings,/inline:\{flexDirection:'row',alignItems:'center',gap:11,flexWrap:'wrap'\}/);
 assert.match(settings,/Nuvarande mål<\/Text><Text style=\{\{color:C\.lime,fontSize:14,fontWeight:'800',flexShrink:1\}\}/);
});

test('shared buttons and plan descriptions remain readable at large system text sizes',()=>{
 const ui=fs.readFileSync('src/components/ui.tsx','utf8');
 const plan=fs.readFileSync('src/screens/SettingsPlanSection.tsx','utf8');
 assert.match(ui,/buttonText:\{color:C\.onAccent,fontWeight:'800',fontSize:16,textAlign:'center',flexShrink:1\}/);
 assert.match(plan,/<View style=\{\{flex:1,minWidth:0,gap:4\}\}>/);
 assert.match(plan,/<View style=\{\{flex:1,minWidth:0,gap:3\}\}>/);
});

test('registration screen exposes safe large touch targets and contextual removal labels',()=>{
 const screen=fs.readFileSync('src/screens/RegisterScreen.tsx','utf8');
 assert.match(screen,/accessibilityLabel=\{title\} accessibilityState=\{\{disabled\}\}/);
 assert.match(screen,/accessibilityLabel="Visa alla registreringar" accessibilityHint="Öppnar din fullständiga historik"/);
 assert.match(screen,/accessibilityLabel=\{\x60Ta bort registrering från \$\{new Date\(e\.at\)/);
 assert.match(screen,/deleteAction:\{minWidth:48,minHeight:48/);
 assert.match(screen,/historyLink:\{minHeight:48/);
});

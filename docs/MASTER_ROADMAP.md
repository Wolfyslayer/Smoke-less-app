# Smoke Less – masterplan för utveckling och lansering

## Kandidatarbete från 2026-12-02

Arbetet fortsätter i [PR #184](https://github.com/Wolfyslayer/Smoke-less-app/pull/184).
Checklistorna i design- och funktionsdokumenten används för de nya
acceptanskraven. Fas 32:s fasta 8 × 4 räknas separat.

1. Gemensam UI och appövergripande förfining enligt [designen](PROFILE_SETTINGS_REDESIGN.md).
2. Profil, kontovyer och separata inställningssidor enligt samma design.
3. Rökfri dagsavstämning i Hem och Registrera, med synkad status och historik.
4. Tillförlitliga notiser enligt [notiskraven](NOTIFICATION_RELIABILITY.md).
5. Exakt ändringslogg, kontrollerad installation och omstart enligt [OTA-kraven](PREVIEW_UPDATE_UX.md).
6. Samordnad backend-PR för nya push- och OTA-kontrakt där de behövs.
7. Automatisk regression och fysisk Android-acceptans. Fysiska prov redovisas per kandidat.

Kodmilstolpe: delade inställningsrader, profilens grupper och typade
inställningsdestinationer. Notisklockan öppnar Notiser. Befintliga
formulär och lagringstjänster används på de nya undersidorna. Utseende
och Om Smoke Less använder samma kompakta rader som inställningsöversikten.
Data och synkronisering visar faktisk synkstatus och erbjuder manuellt
försök när synken väntar eller har misslyckats. Mitt konto länkar till en
separat Kontosäkerhet-vy med Firebase-kontots inloggningsmetoder.
Lösenordsfältet för Google-koppling öppnas uttryckligen och är lokalt för vyn.
Fysisk kontroll av tema, textstorlek, TalkBack, tangentbord och Tillbaka återstår.
Framstegskortet visar faktiska registreringar när dagsmålet är noll.
Historik och statistik använder samma beräkning för bekräftat rökfria dagar.
Hem och Registrera har en gemensam rökfri avstämning i Sluta helt.
Ångring och cigarettregistrering använder samma avstämning som tidigare.
Kontosynk prövar ändringar mot observerad Firestore-revision, med lokalt
kontobunden synkmetadata som följer kontots raderingsskydd. När ingen
tidigare revision finns och posterna skiljer sig behålls konfliktspärren.
Android-acceptans på två enheter, inklusive offline, omstart och
återanslutning, återstår.

Lokala påminnelser har ett eget huvudreglage som avbokar scheman men
bevarar kategorival. Notisbehörighet visas från Android och läses om när
appen återgår till förgrunden. Kategorier sparas direkt och giltiga tidsval sparas vid avslutad
redigering. Avstämningar och risksituationer har separata Android-kanaler.
Notistryck på Android öppnar Registrera för avstämning och SOS för
risksituationer. Navigeringen väntar tills appsessionen är klar.
Tryck på en OTA-push går till Appuppdateringar och visar erbjudandet
först när en ny kontroll matchar notisens exakta ID. Webb-PR #60
innehåller kö och Expo-arbetare. Appen erbjuder frivillig registrering
med godkänt betakonto och sparar en avregistreringsnyckel för installationen.
Huvudreglaget initierar avregistrering och rensar visade appnotiser.
Konfiguration, driftgodkännande och fysisk leveransverifiering återstår.
Preview kan slå upp anteckningar med exakt erbjudet Android-uppdaterings-ID
och jämför erbjudet ID med hämtad manifestidentitet. Webb-PR #58 lägger till
lookup-vyn. Publiceringsflödet verifierar att uppdaterings-ID:t sparades.
Manuell sökning visar installationserbjudandet med Senare. En verifierad
OTA ber Expo starta om när den aktiva sessionens skrivningar är klara.
Förgrundskontroll är tidsbegränsad som startkontrollen. Godkänd migrering,
serverpush och Android-acceptans återstår. Android-buildar hämtas via
den privata betaportalen, som kontrollerar betabehörigheten.

Feedback har grupperat rapportval, rapportfält och separat betakonto.
Förhandsvisning av enhetsuppgifter visas vid aktivt tillval. Widgetvyn
skiljer framsteg och integritet från genvägar och instruktioner. Planvyn
använder samma radiovalsrader för rökmål och stoppdatum. Förhandsvisning
och uttrycklig bekräftelse för måländringar finns kvar. Översiktens
dagssummering använder en genomgång av historiken efter ett mätt Node-prov.
Android-renderingen återstår att profilera.

## PR-ansvar granskat 2026-11-21

PR #184 har använts som samlingsgren för den senaste UI-kandidaten och integrationer från tidigare faser. Dess stora diff omfattar därför flera fasers arbete. Varje fas behåller sin befintliga käll-PR och sina egna acceptansgrindar. Widgetarnas nya visuella polering ligger i fas 30/PR #182 och integreras i samlingsgrenen för kandidatbygget.

| Fas och PR | Verifierad framdrift vid granskningen | Återstående arbete |
| --- | --- | --- |
| 25, #173 | 1/8 huvudpunkter, senaste säkerhetsrättning inväntar CI | Full raderings-/återhämtningsmatris, fysisk Android/tillgänglighet, policy/retention och slutliga releasegrindar. |
| 27, #175 | 3/8 och 24/32, grön CI | Visuell tema-/enhetsacceptans, full tillgänglighet och fasavslut. Senare referens-UI finns på samlingsgrenen. |
| 28, #180 | 6/8 och 29/32, grön CI | Fysisk profil-/inställningsacceptans och fasavslut. |
| 29, #181 | 6/8 och 28/32, grön CI | Verklig APK-/OTA-/publiceringsacceptans och uttryckligt lanseringsbeslut. |
| 30, #182 | 2/8, nya widgetändringar inväntar CI och native-prov | Språk/knappar, notiser, widgets, stora texter, konto-/dataskydd och releaseacceptans. |
| 31, #183 | 2/8 och 20/32, grön CI | Körning av hela Android E2E-flödet och verifierad runner, regressioner och fasavslut. |
| 32, #184 | 6/8 och 29/32 på be6c969, grön CI | Faktisk profilering, motiverade renderingsåtgärder, kandidatacceptans och slutgodkänd PR. |

Fas 26 kräver lansering och verklig återkoppling. Framdrift hämtas från senaste PR-head och dess fasta checklista. Nya commits kräver egna obligatoriska CI-resultat. En APK från samlingsgrenen stänger ingen annan fas automatiskt.

**Kompletterande online-QA 2026-11-17:** Två anslutna QA-emulatorer verifierade positiv postsynk, radering från sekundärklienten, spärr och återhämtning på primärklienten samt automatisk processomstart på båda. Raderad kontocache försvann och confirmed-markörer behölls. Kontrollkontots molndata och befintliga lokala cache samt primärklientens gästcache bevarades exakt. Se ACCOUNT_DELETION_TWO_DEVICE_QA.md. Full konflikt-/fel-/widgetmatris och fristående kandidatacceptans återstår.

**Raderings-QA 2026-11-17:** Ett riktat offlinefall med två separata Android-emulatorer passerade: osynkade poster återuppladdades inte, kontobunden lokal städning och kall återhämtning fungerade, kontrollkontot och gästhistoriken bevarades. Nytt serverprov använder först giltiga klientskrivningar som positiv kontroll och verifierar därefter raderingslåsets avvisning i fyra samlingar. Se ACCOUNT_DELETION_TWO_DEVICE_QA.md. Online-/konflikt-/felmatris och slutlig fristående kandidat är öppna; inga fasta fasräknare eller publika flaggor ändras av detta riktade prov.

**Riktad raderings-QA 2026-11-16:** I befintlig fas 25/PR #173 har en separat Android-debugapp med enbart lokala Firebase-demoemulatorer verifierat egen kontoradering och automatisk processomstart via **Starta om appen**. Andra kontots moln-/lokalhistorik och gästhistorik bevarades exakt. Verkliga omstarts-/återhämtningsfel rättades med regressionstester. Se ACCOUNT_DELETION_LOCAL_QA.md. Ingen publik flagga, Preview-APK, OTA eller webbdistribution aktiverades. Full matris och ny fristående kandidat är fortfarande öppna; fasta checklistor markeras inte färdiga av detta riktade prov.

**Syfte:** Denna fil är projektets långsiktiga, versionshanterade facit för vad vi har beslutat att bygga, vad som återstår och vad som är klart. Läs den tillsammans med `AI_WORKFLOW.md` före varje AI-arbetspass. En fas = en PR. Den aktiva PR:ns fasta huvudchecklista och aktuella CI-resultat styr exakt färdigstatus; markera inte en fas klar i denna fil förrän den är mergad och verifierad.

## Teststrategi beslutad 2026-11-04
- Samla omfattande manuell Android-acceptans, BrowserStack, skärmstorlekar, maximal text, TalkBack, tillgänglighet och full regression i **fas 25.0:s slutliga QA-grind före Google Play-lansering**. Tidigare ej utförda testpunkter förs dit och markeras inte som godkända.
- Under varje funktionsfas krävs fortsatt automatiska relevanta tester och gröna obligatoriska CI-kontroller på slutlig commit. Utför begränsade riktade manuella tester när en ny funktion eller datarisk motiverar det; inga påhittade testresultat.
- Skjut aldrig upp blockerande säkerhetsbrister, dataförlust, kontoöverskrivning eller trasig kärnfunktion till slutfasen. Åtgärda sådant innan fasen mergas.
- En fas = en PR, inklusive dokumentationsändringar för fasen. Undvik separata PR:er enbart för testpolicy.

## Projektets principer
- Android först (Expo/React Native); professionellt, lugnt svenskt gränssnitt, liten scrollmängd, stora textstorlekar och god tillgänglighet.
- Stöd både rökminskning och fullständigt rökstopp. Ingen skuldbeläggning, inga påhittade hälsolöften; evidensbaserat stöd och tydlig skillnad mellan mål och verklig konsumtion.
- Gästläge med tydlig varning för dataförlust vid enhetsbyte; frivilligt konto med Firebase Authentication och Firestore-synk. Ingen manuell JSON-säkerhetskopiering/återställning.
- Bevara historik när plan ändras. Säkerställ korrekt användaridentitet, bakåtkompatibla profiler, säker molnsynk och skydd mot konflikter.
- Prioritera gratis/låga driftskostnader, minimera onödiga tjänster och håll AI-funktioner frivilliga tills kostnad och integritet utretts.
- Vid varje commit: följ `AI_WORKFLOW.md`, kontrollera CI och rapportera om ny Android-build behövs.

## Policy för Firestore-regler och snabb CI
- Samla **alla icke-nödvändiga ändringar** av `firestore.rules` och tillhörande regeltester i en gemensam **avslutande säkerhetsfas före Google Play-lansering**, efter funktionsfaserna. För in varje identifierat behov i fasplanen utan att ändra reglerna i vanliga funktions-PR:er.
- **Undantag:** Om en aktuell fas kräver ändrade regler för att funktionen ska fungera korrekt och säkert, gör en **separat, avgränsad PR mot `main`** med regler och tester. Verifiera Firestore-CI och merga den innan den beroende funktionen godkänns.
- Behåll säkerhetstester och ändringsdetektion. Skjut aldrig upp en regeländring som krävs för åtkomstkontroll, integritet eller säker dataseparering bara för att spara CI-tid.
- **Fas 17, slutlig regelgranskning före release:** samla uppskjutna regelbehov, granska läs-/skrivrättigheter och kontoägarskap, testa med emulator (även nekade anrop), verifiera synk och kontoradering och merga den separata säkerhets-PR:en före publicering. Denna policy gäller även efter fas 8.

## Statusöversikt

| Fas | Namn | Status | PR / referens |
| --- | --- | --- | --- |
| 7.0 | Intern Android-beta, kvalitet och förberedelser | Klar, mergad | #138 |
| 8.0 | Personal Quit Plan 2.0 | Mergad; bred manuell regression flyttad till slutfas | #140 |
| 9.0 | SOS och röksug 2.0 | Mergad; bred manuell QA i fas 17 | #149 |
| 10.0 | Statistik och beteendeinsikter | Mergad; bred manuell QA i fas 17 | #150 |
| 11.0 | Motivation, milstolpar, ekonomi och hälsa | Mergad; bred manuell QA i fas 17 | #151 |
| 12.0 | Återfallsprevention och långsiktigt stöd | Mergad; bred manuell QA i fas 17 | #152 |
| 13.0 | Kunskapsbank och svenskt stöd | Mergad; bred manuell QA i fas 17 | #153 |
| 14.0 | Smart coach och personligt stöd | Mergad; manuell QA i fas 17 | #154 |
| 15.0 | Frivilligt socialt stöd | Mergad; manuell Android-QA i fas 17 | #155 |
| 16.0 | Slutpolering, prestanda, tillgänglighet och språk | Mergad; Android-verifiering återstår i fas 17 | #156 |
| 16.1 | Android-hemskärmswidgets | Planerad | — |
| 16.2 | Google-inloggning med Firebase | Planerad | — |
| 16.3 | Android-tillbakaknapp och navigations-UX | Planerad | — |
| 16.4 | Helhetsgranskning av UI, Safe Area och Android-enheter | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #161, `07ff48c` |
| 16.5 | Personlig dashboard och anpassningsbar startsida | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #162, `a3c53e8` |
| 16.6 | Flexiblare planering och långsiktig målanpassning | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #163, `525b07b` |
| 16.7 | Fördjupad statistik och personliga trender | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #164, `1781333` |
| 17.0 | Delningsbild som matchar dagens framsteg | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #165, `0fdd4b1` |
| 18.0 | Personlig rökstoppsresa och rätt stöd i rätt fas | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #166, `2857e3f` |
| 19.0 | Röksug i stunden och personliga handlingsplaner | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #167, `9d0505e` |
| 20.0 | Långsiktigt rökfri och återfallsprevention | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #168, `7cb70a4` |
| 21.0 | Evidensbaserat stod, nikotinlakemedel och vardvagar | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #169, `70a2295` |
| 22.0 | Varsamma påminnelser och tillgänglig motivation | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #170, `577558d` |
| 23.0 | Förenklad startsida och tydlig informationshierarki | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #171, `3a05bfc` |
| 24.0 | Lättbegriplig onboarding och vägledd användning | Mergad; 8/8 och 32/32, fysisk QA i fas 25 | #172, `d606126` |
| 25.0 | Slutlig Android-QA, säkerhet och releasegrind för APK-distribution | Pågår i PR #173; slutacceptans återstår | #173 |
| 26.0 | Uppföljning och förbättringar efter lansering | Planerad | — |
| 27.0 | Premium UI/UX-redesign och Light/Dark/System-teman | Startad enligt nytt användarbeslut; QA/release kvar i fas 25 | docs/PHASE_27_DESIGN.md |
| 28.0 | Profil, kontohantering och organiserade inställningar | Startad enligt användarbeslut | — |
| 29.0 | Fristående Preview APK, GitHub Releases och OTA via EAS | Pågår i PR #181; riktig APK och publicering ej verifierade | #181 |
| 30.0 | Release Polish och beredskap för GitHub-/webbdistribution | Pågår i PR #182; offentlig release kräver uttryckligt beslut | #182 |
| 31.0 | Automatiserade Android-flödestester och regressionsskydd | Kodunderlag 2/8 och 20/32; CI grön, verklig E2E ej körd | docs/PHASE_31_ANDROID_REGRESSION.md |
| 32.0 | Arkitektur, kodhälsa och långsiktigt underhåll | Kodmilstolpe 6/8 och 28/32; isolerad säkerhets-CI grön, nästa push/slutacceptans kvar | docs/PHASE_32_MAINTENANCE.md |


**Statuskorrigering 2026-11-05:** Fas 16.0 mergades i PR #156 (squash-commit `593d6c2`). Äldre inventerings- och checklistesektioner längre ned är historiska ögonblicksbilder, inte aktuell fasstatus. Androids PNG-export/systemdelning, Safe Area på olika enheter och bred manuell regression är inte enhetsverifierade och ingår i fas 25. En särskild visuell korrigering av delningskortet planeras i fas 17.

Tidigare arbete och detaljer finns i git-historiken, PR #138 och projektets övriga dokument. Fas 7.0 var **intern beta**, inte offentlig Play Store-lansering.

## Fas 8.0 – Personal Quit Plan 2.0 (MERGAD, PR #140)

**Mål:** En personlig, begriplig och ändringsbar rökstoppsplan utan förlorad historik.

**Fast huvudchecklista – exakt åtta huvudpunkter, fyra delpunkter per huvudpunkt (32 totalt):**

Status nedan är en konservativ arbetsbedömning utifrån implementerad funktionalitet. `[x]` betyder verifierat färdig delpunkt, `[ ]` betyder återstår att verifiera eller färdigställa. Behåll samma ID och antal under fasen. När CI är väntande räknas nya ändringar inte som verifierade. Rapportera både huvudpunkter och delpunkter i varje chattuppdatering.

1. [x] **Inventering och kompatibilitet (4/4)**
   - [x] 1.1 Inventera planmodell och sparade profilfält.
   - [x] 1.2 Inventera befintliga skärmar och planflöden.
   - [x] 1.3 Inventera befintliga tester och molnsynk.
   - [x] 1.4 Dokumentera risker och kompatibilitetskontrakt i `docs/PHASE_8_TECHNICAL_AUDIT.md`.
2. [x] **Tre vägar till rökstopp (4/4)**
   - [x] 2.1 Sluta direkt med nollmål.
   - [x] 2.2 Gradvis nedtrappning med valbar takt.
   - [x] 2.3 Nedtrappning mot valt stoppdatum.
   - [x] 2.4 Validera och spara metodval i onboarding/profil.
3. [x] **Personliga mål och progression (4/4)**
   - [x] 3.1 Utgå från användarens individuella dagsmål.
   - [x] 3.2 Beräkna framtida mål och delmål per kalenderdag.
   - [x] 3.3 Bevara historik och ursprunglig start vid planändring.
   - [x] 3.4 Testa mållogik för stoppdatum, nedtrappning och återstart.
4. [x] **Planöversikt och enkla justeringar (4/4)**
   - [x] 4.1 Visa dagens mål, nästa delmål och veckosammanfattning.
   - [x] 4.2 Erbjud ändring av takt och stoppdatum med bekräftelse.
   - [x] 4.3 Verifiera sju dagars förhandsvisning för båda ändringstyperna med grönt TypeScript-CI.
   - [x] 4.4 Visa tre närmaste dagar som standard med expanderbara 14 dagar; konsekvent förhandsvisning och avbryt för planjusteringar (kod implementerad, slutlig Android-verifiering i 7.4/8.1).
5. [x] **Missade mål, omplanering och omstart (4/4)**
   - [x] 5.1 Visa icke-skuldbeläggande stöd vid missat mål.
   - [x] 5.2 Erbjud omstart med bibehållen registreringshistorik.
   - [x] 5.3 Verifiera ändrat stoppdatum, passerat datum, eget dagsmål och strikt datumval med automatiska domäntester (slutlig Android-acceptans återstår).
   - [x] 5.4 Testa upprepade datumändringar och omstart med bibehållna registreringar, röksug, avstämningar och besparingsstart.
6. [x] **Migration, offline, gäst och kontosynk (4/4)**
   - [x] 6.1 Behåll bakåtkompatibla valfria profilfält.
   - [x] 6.2 Automatiska sessionstester verifierar lokalt sparade gästplaner utan nätverk, bevarad historik och isolering från inloggade konton (manuellt Android-test återstår i 8.2).
   - [x] 6.3 Automatiska tester verifierar konfliktförhandsvisning, observerad planversion och transaktionskontroll mot konkurrerande ändringar (verifiering på två riktiga enheter återstår i 8.2).
   - [x] 6.4 Automatiska sessionstester verifierar utloggning till gäst, kontobyten, köade skrivningar och fel vid kontoladdning utan att annan användares plan skrivs över (Android-acceptans återstår i 8.2).
7. [ ] **Tester och tillgänglighet (2/4)**
   - [x] 7.1 Lägg till automatiska domäntester för planberäkningar.
   - [x] 7.2 Regressionstester täcker omplanering med additiv historik och konflikter i både plan och registreringar, utan tysta överskrivningar (CI-verifiering krävs).
   - [ ] 7.3 Verifiera TalkBack, etiketter och tryckytor.
   - [ ] 7.4 Verifiera små skärmar och maximal systemtextstorlek på Android.
8. [ ] **Acceptans, CI och merge (1/4)**
   - [x] 8.1 Genomför funktionellt acceptanstest av alla tre metoderna (bekräftat på Android: metodbyte, sparande och korrekt mål efter omstart).
   - [ ] 8.2 Genomför regressionstest av historik, gästläge och molnsynk.
   - [ ] 8.3 Verifiera gröna obligatoriska CI-kontroller på slutlig commit.
   - [ ] 8.4 Squash-merga PR #140 till `main` efter godkänd acceptans.

**Framsteg vid införandet:** 6/8 huvudpunkter (75 %); 26/32 delpunkter (81,25 %). Delpunktsstatus är en initial bedömning och ska justeras efter verifiering, aldrig automatiskt vid commit.

**Tekniska nyckelkrav:** Valfritt `plannedQuitAt` får inte förväxlas med `startAt`/`originalStartAt`. Lokala kalenderdagar ska fungera över sommartid. Ändringar får inte skriva om cigaretter, röksug eller avstämningar. Firestore-profiluppdateringar kräver uttrycklig konflikt-/revisionshantering: nuvarande additiva synk uppdaterar inte befintlig fjärrprofil. Läs `docs/PHASE_8_TECHNICAL_AUDIT.md`.

**Acceptans:** Nya och befintliga användare kan förstå och justera sin plan; historik bevaras; gäst- och kontoläge fungerar; CI och relevanta Android-tester är verifierade.

## Fas 9.0 – SOS och röksug 2.0
- Utveckla SOS-knappen och den befintliga andningsövningen (4 sek in, 2 håll, 6 ut; haptik, utan röstljud).
- Erbjud flera korta, konkreta strategier för akuta röksug och möjligheten att välja det som fungerar bäst.
- Registrera intensitet, situation/trigger och resultat utan att göra stödet tungrott.
- Visa användarens egna återkommande triggers och fungerande strategier med respekt för integritet.
- Testa offline, tillgänglighet och avbrott mitt i en övning.

## Fas 10.0 – Statistik och beteendeinsikter
- Visa tydliga trender över cigaretter, rökfria dagar, planmål, röksug och framsteg.
- Skilj mellan registrerade fakta, uppskattningar och dagar utan uppgifter.
- Visa mönster över tid och möjlig koppling mellan triggers, tidpunkter och konsumtion.
- Gör diagram lättlästa på små skärmar och med skärmläsare.
- Säkerställ att statistik inte förvanskas när användaren ändrar sin plan.

## Fas 11.0 – Motivation, milstolpar, besparingar och hälsa
- Personliga milstolpar, uppmuntran och långsiktig överblick utan skuldbeläggning.
- Besparingar baserade på användarens egna paketpris, storlek och registrerade konsumtion.
- Tydlig skillnad mellan beräknade och faktiska besparingar.
- Hälsotidslinje med försiktigt formulerade, källbelagda generella hälsoeffekter; inga individuella medicinska garantier.
- Möjlighet att anpassa motiverande innehåll utan att skapa notisöverflöd.

## Fas 12.0 – Återfallsprevention och långsiktigt stöd
- Hjälp för svåra dagar och återfall utan att historik eller tidigare framsteg raderas.
- Möjlighet att återuppta, omplanera eller starta en ny period med bibehållen tidigare historik.
- Personliga strategier för högrisklägen och långsiktig uppföljning efter stoppdatum.
- Valbara, respektfulla påminnelser och möjlighet att stänga av dem.
- Testa att användaren aldrig tvingas börja om efter en enskild cigarett.

## Fas 13.0 – Kunskapsbank och svenskt stöd
- Kort, begripligt och evidensbaserat material om nikotinberoende, abstinens, vanor och återhämtning.
- Tydliga svenska hänvisningar till relevanta vård- och stödresurser; kontrollera att kontaktuppgifter och länkar är aktuella.
- Ange källor, uppdateringsdatum och medicinska begränsningar.
- Gör innehållet sökbart och tillgängligt även för användare som inte har konto.

## Fas 14.0 – Smart coach
- Börja med en transparent, regelbaserad coach som utgår från användarens mål, registreringar och val.
- Ge praktiska, personliga förslag utan att utge sig för att vara vårdpersonal.
- Utred eventuell AI-integration separat: frivilligt deltagande, kostnadstak, dataminimering, samtycke och säkerhet.
- Ingen extern betald AI-tjänst får bli ett krav för appens grundfunktioner.

## Fas 15.0 – Frivilligt socialt stöd (villkorad)
- Utvärdera om stödperson, frivillig delning eller community verkligen förbättrar användarupplevelsen.
- Inför inte öppna sociala funktioner utan tydliga planer för moderering, anmälningar, säkerhet och integritet.
- Användaren ska kunna nyttja hela kärnappen utan community.
- Fasens omfattning får minskas eller skjutas upp om modereringskostnad eller risk blir för hög; dokumentera beslutet.

## Fas 16.0 – Slutpolering, prestanda, tillgänglighet och språk
- Sammanhållen professionell design för alla skärmar, konsekventa modaler och komponenter.
- Minimal onödig scroll, korrekt safe area, olika Android-skärmstorlekar och maximala systemtextstorlekar.
- Skärmläsarstöd, kontrast, tryckytor, tydliga felmeddelanden och robust navigering.
- Prestanda, uppstart, offlinehantering, stabilitet och regressionskontroller.
- Förbered språkstöd och utöka språk först när svensk grundupplevelse är kvalitetssäkrad.

## Fas 16.3 – Android-tillbakaknapp och navigations-UX
**Mål:** Förutsägbar Android-navigering utan att appen stängs av misstag, med sammanhållen UI-polering.
- Androids systemknapp/gest för Tillbaka ska gå tillbaka i appens faktiska navigationshistorik, inte stänga appen när det finns en föregående vy.
- Öppna modaler, formulär, datumväljare och SOS-övningar ska stängas eller avbrytas säkert före sidbyte; osparade ändringar ska hanteras begripligt.
- På startsidan, när ingen modal eller annan intern vy är öppen, ska Tillbaka visa en tillgänglig bekräftelsedialog med **Avbryt** och **Avsluta appen**; avsluta bara efter uttrycklig bekräftelse.
- Säkerställ korrekt samspel med Androids gestnavigering, hårdvaruknapp, Expo Router/navigationsstack och återupptagning efter bakgrundsläge. Undvik dubbelregistreringar och oavsiktligt tappad formulärdata.
- Samla mindre UI/UX-fixar som konsekventa knappar, tillbakaindikatorer, modaler, tryckytor, safe area, små skärmar och stora textstorlekar. Behåll större visuell helhetsöversyn i fas 16.0.
- Testa på fysisk Android-enhet med flera skärmstorlekar och TalkBack. Bedöm behovet av ny native-build när implementationen är klar.
**Acceptans:** Tillbaka navigerar ett steg bakåt eller stänger översta modalen; från startsidan visas avslutsfrågan; Avbryt behåller appen öppen; inga oavsiktliga avslut eller förlorade registreringar.

## Fas 16.1 – Android-hemskärmswidgets
**Mål:** Användbara och snygga widgets på Android-hemskärmen utan att behöva öppna appen.
- Utred lämplig native/Expo-kompatibel widgetlösning, underhåll, Android-versioner och behov av ny utvecklings-/releasebuild innan implementation.
- Skapa minst en kompakt widget med dagens mål, registrerat antal och begriplig progressindikator; erbjud vid behov en större variant med kommande delmål, rökfri tid eller besparingar.
- Utred säkra snabbåtgärder för att registrera en cigarett eller öppna SOS; undvik oavsiktliga dubbelregistreringar och se till att gästläge fungerar.
- Håll widgeten uppdaterad vid lokala registreringar, omstart, datumbyte och rimliga bakgrundsuppdateringar utan onödig batteriförbrukning.
- Skydda känsliga uppgifter på hemskärmen; låt användaren välja vad som visas och hantera saknad data, utloggning och kontobyte.
- Testa storleksändring, ljus/mörkt tema där relevant, olika Android-versioner, tillgänglighet och verklig enhet.
**Acceptans:** Widgets kan läggas till och tas bort via Android, visar korrekta mål och registreringar, fungerar säkert utan nätverk och påverkar inte appens historik.

## Fas 16.2 – Google-inloggning med Firebase
**Mål:** Erbjud "Fortsätt med Google" som frivilligt alternativ till befintlig e-post/lösenord och gästläge.
- Kontrollera befintlig Firebase Authentication-implementation, appens Android package ID, SHA-1/SHA-256, OAuth-konfiguration och kompatibilitet med Expo/native-build innan kodändring.
- Aktivera Google som provider i Firebase och implementera Android Google Sign-In med tydliga avbrotts- och felmeddelanden.
- Hantera kontolänkning: användare med befintligt e-postkonto ska inte av misstag få ett separat konto eller förlora historik; kräv säker identitetsverifiering vid länkning.
- Säkerställ samma säkra Firestore-synk, behörigheter, utloggning, kontobyte och kontoradering som för övriga inloggningsmetoder.
- Behåll e-post/lösenord och gästläge som fullt fungerande alternativ; Google-inloggning får inte krävas.
- Testa på riktig Android-enhet, inklusive ny användare, återkommande användare, avbrutet flöde, saknade Google Play-tjänster, offline och felaktig konfiguration.
**Acceptans:** Google-inloggning fungerar på Android utan dubbla konton eller dataförlust, och övriga inloggningssätt fortsätter fungera.


### Fast checklista för fas 16.2 (8 × 4)

**1. Inventering (3/4)**
- [x] 1.1 Kartlägg Firebase Authentication
- [ ] 1.2 Kontrollera package ID och SHA-certifikat
- [x] 1.3 Dokumentera OAuth-beroenden
- [x] 1.4 Identifiera risker för befintliga konton

**2. Konfiguration (1/4)**
- [x] 2.1 Aktivera Google-provider
- [ ] 2.2 Konfigurera Android-inloggning
- [ ] 2.3 Skydda konfigurationsvärden
- [ ] 2.4 Verifiera native-beroenden

**3. Inloggningsflöde (3/4)**
- [x] 3.1 Lägg till Google-val
- [ ] 3.2 Hantera avbruten inloggning
- [x] 3.3 Visa begripliga svenska fel
- [x] 3.4 Hantera saknade Play-tjänster

**4. Kontolänkning (0/4)**
- [ ] 4.1 Identifiera befintligt e-postkonto
- [ ] 4.2 Kräv säker identitetsverifiering
- [ ] 4.3 Undvik dubbla användaridentiteter
- [ ] 4.4 Bevara befintlig historik

**5. Datasäkerhet (0/4)**
- [ ] 5.1 Återanvänd säker Firestore-synk
- [ ] 5.2 Verifiera utloggning och kontobyte
- [ ] 5.3 Verifiera kontoradering
- [ ] 5.4 Behåll gästläge oförändrat

**6. UX och tillgänglighet (1/4)**
- [ ] 6.1 Granska onboarding och profil
- [ ] 6.2 Granska laddning och felstatus
- [ ] 6.3 Granska TalkBack och tryckytor
- [x] 6.4 Behåll e-postinloggning som alternativ

**7. Tester (0/4)**
- [ ] 7.1 Testa nya och återkommande konton
- [ ] 7.2 Testa avbrutna flöden
- [ ] 7.3 Testa offline och felkonfiguration
- [ ] 7.4 Verifiera CI och Android-build

**8. Avslut (2/4)**
- [x] 8.1 Dokumentera Firebase-inställningar utan hemligheter
- [x] 8.2 Samla enhets-QA till fas 25
- [ ] 8.3 Verifiera slutlig grön CI
- [ ] 8.4 Merga fas-PR

**Verifierade delpunkter: 10/32 (31,3 %). Huvudpunkter: 0/8 (0 %).**

2.1 är avbockad efter användarens uttryckliga bekräftelse 2026-11-06 att Google-provider är aktiverad i Firebase Console. Native Android- och BrowserStack-workflows extraherar nu OAuth Web client ID från rätt Android-klient i google-services.json vid byggtid; faktisk build och certifikatverifiering återstår, därför hålls 2.2–2.4 öppna. 1.1, 1.3 och 1.4 avser verifierad repository-inventering. Användaren har bekräftat att både SHA-1 och SHA-256 har lagts till i Firebase. 1.2 är fortfarande öppen tills SHA-256 och relevanta signeringscertifikat (debug/release) samt kopplingen till rätt Android package ID har verifierats. 8.1 är dokumenterad i docs/PHASE_16_2_GOOGLE_SIGN_IN_AUDIT.md utan hemligheter; 8.2 är dokumenterad där med hänvisning till fas 25. 3.4 är avbockad på kod- och testnivå: Android-adaptern kontrollerar Play-tjänster före kontoval, stoppar vid fel och testerna är gröna i CI för 86ae692; fysisk Android-QA återstår. 3.3 är avbockad eftersom svenska felmeddelanden för avbrott, kontokonflikt, nätverk, Play-tjänster och konfigurationsfel nu är kopplade till useAccountFlow och båda CI-kontrollerna för 011821c är gröna. Det återstår att verifiera felvisningen på riktig Android i fas 25. 6.4 är avbockad eftersom befintliga e-postfunktioner och kontoåtgärder är kvar oförändrade i authService och useAccountFlow, och CI för 60dd628 är grön; enhetstest av båda inloggningssätten återstår. Google-ID-token kan nu skickas via useAccountFlow till Firebase. 3.1 är verifierad genom knappen i AccountScreen, kopplingen genom AccountSettingsRoutes och useSmokeLessSessionModel samt gröna CI-kontroller för 19b82a7. Knappen är inaktiv med svensk förklaring när EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID saknas. Onboarding, kontolänkning, fullständig OAuth-konfiguration och Android-build återstår; 3.2 hålls öppen tills avbrott testats i det kompletta användarflödet.

## Fas 16.4 – Helhetsgranskning av UI, Safe Area och Android-enheter
**Mål:** Hela appen ska vara användbar och visuellt sammanhållen på olika Android-telefoner, oavsett skärmstorlek, systemfält, tangentbord och tillgänglighetsinställningar.
- Inventera **samtliga skärmar, flikar, onboardingsteg, modaler, formulär, dialogs, bottennavigering, diagram och delningsförhandsvisningar** i en fast testmatris innan kodändringar.
- Använd konsekvent Safe Area-hantering (t.ex. `react-native-safe-area-context`) för statusfält, kamerahål/notch, skärmkanter, Androids gestfält och treknappsnavigering. Undvik dubbel padding och innehåll bakom systemfält.
- Verifiera tangentbordets öppning/stängning, fokus, scroll till aktiva fält, datumväljare och modaler utan att primära knappar döljs.
- Säkerställ att små och smala skärmar, större telefoner, olika bildförhållanden, rotering där appen stöder det, maximal systemtext och display scaling inte klipper text, siffror, knappar eller kort.
- Granska minst 48 dp tryckytor, kontrast, TalkBack-ordning/etiketter, felmeddelanden, laddningslägen och konsekventa tomlägen. Undvik oavsiktlig horisontell scroll och onödig vertikal scroll.
- Samordna med fas 16.3: Androids Tillbaka-gest, systemnavigering och stängning av modaler ska fungera ihop med Safe Area utan dubbla hanterare.
- Lägg till riktade automatiska tester där möjligt. Dokumentera skärmmatris och kvarstående enhetstester; utför slutlig fysisk Android-/BrowserStack-verifiering i fas 25.
**Avgränsning:** Detta är en **samlad granskning med tydlig slutpunkt**, inte en öppen serie kosmetiska småändringar. Endast blockerande problem eller avvikelser från den fastställda matrisen får utöka omfattningen. En PR för fasen, samlade ändringar och tester.
**Acceptans:** Alla inventerade vyer har granskats och kända Safe Area-/tangentbords-/klippningsproblem åtgärdats eller dokumenterats för slutlig Android-QA. Inga genomförda manuella tester påstås utan faktiskt resultat.

## Fas 16.5 – Personlig dashboard och anpassningsbar startsida
**Mål:** Visa relevant framsteg utan överbelastning.
- Låt användaren välja och ordna ett begränsat antal startsideskort, t.ex. dagens mål, röksug, rökfri tid, besparingar och kommande delmål.
- Erbjud användbara standardval, återställning till standard och enkel hantering av saknade värden.
- Spara val lokalt och synka bara om det passar befintlig profilmodell och integritetspolicy; undvik nya externa tjänster.
- Behåll tillgänglighet, god prestanda och minimal scroll även med maximal textstorlek.
**Acceptans:** Kort kan väljas och ordnas, sparas korrekt, och återställas utan att påverka historik eller plan.

## Fas 16.6 – Flexiblare planering och långsiktig målanpassning
**Mål:** Ge fler tydliga sätt att justera en plan utan att tidigare framsteg försvinner.
- Granska befintliga lägen för gradvis minskning, direktstopp och eget datum; undvik att duplicera redan färdiga funktioner.
- Förbättra förhandsvisning av måländringar och förklara hur takt, slutdatum och dagens riktvärde påverkas.
- Ge användaren val att behålla ett eget slutdatum eller låta planen räkna om datumet vid ändrade förutsättningar.
- Bevara registreringar, historik och säkra synk-/konfliktregler vid varje ändring.
**Acceptans:** Ändringar är begripliga, reversibla där möjligt och testade mot historik, datumgränser och synk.

## Fas 16.7 – Fördjupad statistik och personliga trender
**Mål:** Ge mer långsiktig överblick utan missvisande jämförelser.
- Utöka med jämförelser vecka mot vecka och månad mot månad, personliga rekord och relevanta trender för konsumtion, röksug och mål.
- Skilj på dagar utan registrering, uppskattade värden och verifierade registreringar; visa inga falska rökfria sviter.
- Anpassa diagram till små skärmar, stora texter, TalkBack och användarens valda dashboardkort.
- Håll beräkningarna lokala och effektiva, med automatiska regressionstester för planändringar och datumgränser.
**Acceptans:** Trender är begripliga och korrekta även vid saknade data och ändrade planer.

## Fas 17.0 – Delningsbild som matchar dagens framsteg
**Mål:** PNG-delningen ska återge samma visuella information och utseende som kortet ”Dagens framsteg” på startsidan, inte en separat grafisk tolkning.
- Använd samma framstegsberäkning, ordval, färgpalett, typografi, kortlayout och ringindikator som startsidan; håll en gemensam presentationsmodell så vyerna inte glider isär.
- Visa antal **kvar av dagsmål** som huvudvärde, förbrukad procent i en mindre ring och samma situationsanpassade stödtext. Nollmål, övertrasserat mål och stora värden ska hanteras begripligt.
- Exportera endast den avsedda kortytan som PNG utan appens systemfält, navigering, profilnamn, konto- eller historikuppgifter.
- Behåll uttrycklig förhandsvisning och användarinitierad delning; inga automatiska uppladdningar. Testa avbrott, upprepade tryck och uppdaterade registreringar medan förhandsvisningen är öppen.
- Lägg till automatiska regressionstester för gemensam presentationsmodell, känslig data, bildexport och tillståndsbyte; slutligt verkligt Android-delningstest sker i fas 25.
**Acceptans:** Förhandsvisning och PNG har samma utseende som startsidans framstegskort, med identiska värden för samma dagsdata. Ingen privat data läcker och ingen delning sker utan godkännande.

## Fas 18.0 – Personlig rökstoppsresa och rätt stöd i rätt fas
**Mål:** Stödet anpassas efter förberedelse, nedtrappning, stoppdag, tidig rökfrihet och långsiktigt underhåll utan att appen påstår sig veta mer än användaren registrerat.
- Definiera tydliga frivilliga faser utan att skriva över befintliga planer.
- Visa nästa konkreta steg, kort daglig avstämning och begriplig väg framåt.
- Låt användaren byta fas eller plan utan att förlora historik.
- Anpassa coach, startskärm och SOS efter användarens val och faktiska registreringar.
**Acceptans:** Funktionen är frivillig, fungerar offline där möjligt, bevarar historik och har automatiska tester samt tillgängliga svenska texter.

## Fas 19.0 – Röksug i stunden och personliga handlingsplaner
**Mål:** Gör SOS mer praktiskt och situationsanpassat, inte beroende av betald AI.
- Skapa valbara korta handlingsplaner för personliga triggers och riskstunder.
- Låt användaren spara vad som hjälpte och återanvända fungerande strategier.
- Erbjud ett diskret, lättillgängligt SOS-flöde som fungerar helt offline.
- Ge möjlighet att följa upp röksug utan krav på att registrera varje händelse.
**Acceptans:** Funktionen är frivillig, fungerar offline där möjligt, bevarar historik och har automatiska tester samt tillgängliga svenska texter.

## Fas 20.0 – Långsiktigt rökfri och återfallsprevention
**Mål:** Appen förblir användbar även när användaren inte längre röker.
- Skapa ett underhållsläge som fokuserar på rökfrihet i stället för cigarettbudget.
- Erbjud stöd vid enstaka cigaretter utan skuldbeläggning eller automatisk nollställning.
- Skapa frivilliga planer för risksituationer och långsiktig uppföljning.
- Låt användaren välja lägre notisfrekvens och behålla framsteg och historik.
**Acceptans:** Funktionen är frivillig, fungerar offline där möjligt, bevarar historik och har automatiska tester samt tillgängliga svenska texter.

## Fas 21.0 – Evidensbaserat stöd, nikotinläkemedel och vårdvägar
**Mål:** Gör det lättare att hitta välgrundade stödmetoder och professionell hjälp utan individuella medicinska löften.
- Granska och källbelägg innehåll mot aktuella svenska vård- och folkhälsokällor.
- Förklara generella alternativ som nikotinläkemedel och beteendestöd utan personlig doseringsrådgivning.
- Ge tydliga hänvisningar till svensk vård och stödlinjer, med verifierade länkar.
- Visa källor, uppdateringsdatum och när användaren bör kontakta vårdpersonal.
**Acceptans:** Funktionen är frivillig, fungerar offline där möjligt, bevarar historik och har automatiska tester samt tillgängliga svenska texter.

## Fas 22.0 – Varsamma påminnelser och tillgänglig motivation
**Mål:** Hjälp användaren att hålla fast vid sin plan utan stress eller notisöverflöd.
- Låt användaren välja vilka stödjande påminnelser som ska skickas och när.
- Erbjud frivilliga påminnelser inför egna identifierade risksituationer.
- Respektera tysta tider, avstängda notiser och användarens integritet.
- Verifiera att innehåll inte skuldbelägger, misstolkar saknade registreringar eller uppmuntrar övervakning.
**Acceptans:** Funktionen är frivillig, fungerar offline där möjligt, bevarar historik och har automatiska tester samt tillgängliga svenska texter.

## Fas 23.0 – Förenklad startsida och tydlig informationshierarki
**Mål:** En ny användare ska på några sekunder förstå dagens läge, kunna registrera och hitta SOS utan att överväldigas.
- Gör dagens framsteg till den enda dominerande informationsytan på startsidan; behåll en tydlig primär registreringsåtgärd och lättåtkomlig SOS.
- Minska duplicerade navigationskort när samma destination redan finns i bottennavigeringen. Flytta detaljerad statistik, längre coachtexter, historik och fördjupade kort till respektive vy eller valbar fördjupning.
- Behåll personlig motivation kort, relevant och frivilligt expanderbar. Visa inte långa stödtexter eller flera konkurrerande uppmaningar samtidigt.
- Hantera nollmål, överskridna mål, helt ny användare, tom historik och rökfri fas utan missvisande siffror eller skuldbeläggande budskap.
- Ge startsidan en tydlig visuell hierarki, rimlig skrollängd och konsekventa knappar. Samordna med den valbara dashboarden i fas 16.5 utan att duplicera implementation.
**Acceptans:** En ny användare kan identifiera dagens läge, registrera och öppna SOS utan instruktion; övrig information nås enkelt utan att fylla första skärmen.

## Fas 24.0 – Lättbegriplig onboarding och vägledd användning
**Mål:** Minska kognitiv belastning vid första starten och låta användaren komma igång med minsta nödvändiga information.
- Inventera befintlig onboarding och ta bort onödiga beslut, repetitiva förklaringar och långa texter utan att förlora väsentliga samtycken eller planval.
- Använd tydliga standardval och visa avancerade inställningar först när de behövs; förklara gradvis minskning, direktstopp och eget datum i vardagsspråk.
- Behåll gästläge och frivillig inloggning, med tydlig men kortfattad information om synk och risk för dataförlust.
- Lägg till diskreta, frivilliga förstagångstips för registrering, SOS, plan och statistik; de ska kunna stängas och inte återkomma störande.
- Kontrollera framåt-/bakåtnavigering, bevarande av inmatning, stora texter, TalkBack, tangentbord och Safe Area.
**Acceptans:** En förstagångsanvändare kan slutföra onboarding och göra sin första registrering utan att behöva förstå alla appens funktioner. Ingen kontoregistrering krävs.

## Distributionsbeslut 2026-11-16 – webbplats och GitHub först

**Aktuellt användarbeslut:** Smoke Less ska **inte publiceras på Google Play för tillfället**. Första distributionsvägen är en verifierad, fristående och signerad Android-APK via **GitHub Releases**, med nedladdning och releaseinformation på **wolfyslayer.online**. Expo EAS får användas för byggen och kompatibla Preview-OTA-uppdateringar; Expo-länkar är inte den avsedda publika APK-katalogen. Inga releaser eller OTA-publiceringar startas utan uttryckligt godkännande.

Detta beslut **ersätter äldre Google Play- och Expo-distributionsformuleringar** i fas 25, 29 och 30, inklusive deras historiska checklistor, men **ändrar inte deras verifierade delpunktsstatus**. Behåll varje fas befintliga PR och 8×4-checklista. Codex ska uppdatera respektive PR:s egna acceptanskriterier och dokumentation utan att skriva över pågående arbete eller markera ej körda tester som godkända.

- **Fas 25 / PR #173:** Slutför Android-QA, tvåenhetssynk, säker kontoradering, integritet, tillgänglighet, CI och releasegrind. Google Play Data safety, butiksmaterial och Play-publicering är inte blockerare för APK-kanalen; flytta till en framtida separat Play-fas. Rättvisande integritetspolicy, säker datahantering och fungerande raderingsväg kvarstår som blockerare.
- **Fas 29 / PR #181:** Verifiera riktig fristående signerad Preview-APK, stabil signeringsidentitet, GitHub Release med versionsmanifest/SHA-256 och korrekt, säker nedladdningslänk från webbplatsen. Preview/Production- och OTA-isolering måste hålla; kontrollera att releasepekaren uppdateras först efter verifierad artefakt. Publicera inte en tom eller obekräftad APK-länk.
- **Fas 30 / PR #182:** Slutpolera verklig APK-användarupplevelse: inga Metro-/dev-client-beroenden, fungerande installation/uppdatering, korrekta kontoflöden, support- och integritetslänkar, tillgängliga texter, notiser och offlinebeteende. Play Store-metadata kan vänta.
- **Webbplatsen / Smoke-less-website:** Visa bara en nedladdningsknapp när en verklig, verifierad GitHub Release och korrekt manifest finns. Länka till rätt APK, checksumma, versionsnoteringar, installationshjälp, support och integritet. Behåll säkert ej-tillgängligt läge tills dess.
- **Ordning och säkerhet:** Ingen ny funktion parallellt som duplicerar befintlig PR. Dokumentera beroenden mellan PR #173, #181 och #182; verifiera slutlig sammanslagen commit med relevant CI och Android-test före offentlig nedladdning. Signering, Firebase och kontoradering måste godkännas innan användardata riskeras.

**Lanseringsgrind:** Offentlig APK-distribution är ett separat uttryckligt användarbeslut efter tester, inte en automatisk följd av merge eller gröna CI.

## Fas 25.0 – Slutlig QA, säkerhet, integritet och APK-releasegrind
- Genomför uppskjutna manuella tester från tidigare faser, inklusive `docs/PHASE_8_ANDROID_ACCEPTANCE.md` (7.4, 8.1, 8.1a, 8.2), på riktiga Android-enheter och BrowserStack. Dokumentera PASS/FAIL, enhet, Android-version och testad commit.
- Verifiera full regression: onboarding, planer, SOS, historik, offline, gästläge, kontobyten, tvåenhetssynk och konflikter, notiser, tillgänglighet, TalkBack, stor text och små skärmar.
- Säkerställ gröna CI, native releasebygge och blockeringsfri slutacceptans innan publicering.
- Säker kontohantering, verifierad radering av konto och tillhörande data samt tydliga användarflöden.
- Granska Firebase-regler, serverfunktioner, datalagring, behörigheter och loggning.
- Färdigställ integritetspolicy, korrekt support- och raderingsinformation samt webbplatsens APK-installationshjälp. Google Play Data safety, butikstexter och butiksskärmbilder skjuts till eventuell framtida Play-fas.
- Bygg och testa signerad release; verifiera riktiga Android-enheter, notifieringar och inloggning.
- Säkerställ verifierad signerad APK, säker GitHub Release, korrekt webbplatslänk och obligatoriska integritets-/säkerhetskontroller före offentlig APK-distribution.
- Plan för uppföljning, buggrapportering och underhåll efter publicering.

## Fas 31.0 – Automatiserade Android-flödestester och regressionsskydd (PÅGÅR)

**Underlag från granskning 2026-11-15:** `main` har många Node-baserade domän-, synk-, migrations- och regeltester, men de granskade testerna och fas 25:s QA-underlag visar ännu inte ett färdigt automatiserat verkligt Android-end-to-end-flöde. PR #173 dokumenterar omfattande EJ KÖRDA manuella acceptansfall (onboarding, SOS, notiser, widgets, konto, tvåenhetssynk, radering, TalkBack). PR #175 ändrar ett stort antal UI-filer, vilket ökar regressionsrisken. Detta är ett testtäckningsbehov, inte ett påstående om att funktionerna är trasiga. **Syfte:** bygg ett litet men hållbart automatiserat E2E-röktest för releasekandidater och en pålitlig CI-matris, med manuella tester kvar där automation inte räcker. Undvik kostsam native-build per commit och undvik verkliga användarkonton.

**Gräns:** Efter fas 30.0 enligt roadmapen. En fas = en PR, 8 fasta huvudpunkter × 4 fasta delpunkter. Påbörja inte medan fas 25/27 är aktiv. Inga produktionsdriftsättningar, raderingar av verkliga konton eller publicering utan uttryckligt godkännande.

### Fas 31.0 – fast checklista (8 × 4 = 32)

**Status:** Förberedelser och snabba regressioner: 2/8 huvudpunkter (25 %), 20/32 delpunkter (62,5 %). Senaste 5712b4b har grön validate/rules; inget Android E2E-flöde kördes.

1. **Teststrategi och riskprioritering (4/4)**
   - [x] 1.1 Inventera testsviter, manuella fall och CI.
   - [x] 1.2 Välj Android E2E-verktyg efter Expo/native-kompatibilitet och kostnad.
   - [x] 1.3 Definiera deterministiska testdata och testkonton.
   - [x] 1.4 Dokumentera minsta releasekritiska flöden.
2. **Reproducerbar testmiljö (3/4)**
   - [x] 2.1 Isolera Firebase-emulator/testprojekt från produktion.
   - [x] 2.2 Definiera stabila installations-/återställningsrutiner.
   - [x] 2.3 Hantera testidentiteter och hemligheter säkert.
   - [ ] 2.4 Förbered APK/Android-testmiljö utan att bygga per commit.
3. **Onboarding och vardagsflöden (0/4)**
   - [ ] 3.1 Automatisera första start och gästläge.
   - [ ] 3.2 Automatisera plan och registrering.
   - [ ] 3.3 Automatisera historik och statistik.
   - [ ] 3.4 Automatisera SOS och återgång.
4. **Konto och dataintegritet (3/4)**
   - [ ] 4.1 Automatisera kontoinloggning med testidentitet där möjligt.
   - [x] 4.2 Testa gästmigrering och synkkonflikter utan produktionsdata.
   - [x] 4.3 Testa kontobyten och omstart.
   - [x] 4.4 Testa raderingsspärr och säkra återförsök i isolerad miljö.
5. **UI och tillgänglighet (3/4)**
   - [x] 5.1 Testa huvudnavigation och Android Tillbaka.
   - [x] 5.2 Testa ljus/mörk/system och sparat tema.
   - [ ] 5.3 Testa stora texter, fokus och grundläggande semantik.
   - [x] 5.4 Definiera manuella TalkBack- och visuella fall som inte kan automatiseras.
6. **Notiser, widget och OTA (4/4)**
   - [x] 6.1 Testa påminnelsekonfiguration och avstängning.
   - [x] 6.2 Testa widgetens opt-in och integritetsgräns.
   - [x] 6.3 Testa Preview-OTA kontra native-runtime-skydd.
   - [x] 6.4 Dokumentera vilka enhetsfall som kräver manuell kontroll.
7. **CI och rapportering (1/4)**
   - [x] 7.1 Kör snabba enhetstester på varje PR.
   - [ ] 7.2 Kör Android E2E vid releasekandidat eller manuellt val.
   - [ ] 7.3 Publicera anonymiserade testresultat och felrapporter.
   - [ ] 7.4 Säkerställ att röda releasekritiska tester blockerar release.
8. **Verifiering och leverans (2/4)**
   - [ ] 8.1 Verifiera testernas stabilitet och felsökningsbarhet.
   - [x] 8.2 Verifiera dataseparation och hemlighetsskydd.
   - [x] 8.3 Kontrollera båda obligatoriska CI och Android-buildbehov.
   - [ ] 8.4 Slutför PR med dokumenterad täckning och kvarstående manuella fall.

Evidens: PHASE_31_ANDROID_REGRESSION.md. TypeScript, 344 ordinarie + 10 storage + 6 migration PASS lokalt. 4.x/5.x/6.x verifieras av isolerade befintliga kodtester där markerat; ingen Google-/konto-/tema-/widget-/OTA-acceptans på Android påstås. Windows-köraren avvisade fysisk serial före alla ADB-anrop. Maestro och egen runner är inte verifierade.

---

## Fas 32.0 – Arkitektur, kodhälsa och långsiktigt underhåll (PÅGÅR)

**Underlag från granskning 2026-11-15:** `src/components/AppSessionView.tsx` är fortfarande en stor sessions-/navigationsvy på `main`, medan `useSmokeLessSessionModel.ts` samordnar många hooks och `AccountSettingsRoutes.tsx` kopplar samman flera kontovyer. PR #173 ändrar 71 filer och PR #175 ändrar 65 filer. Detta motiverar en riktad ansvarsfördelnings- och underhållsgranskning, men bevisar inte prestandafel eller att en stor omskrivning behövs. **Syfte:** minska framtida regressionsrisk och förenkla fortsatt utveckling utan att ändra användardata, funktioner eller gränssnitt i onödan. Inga abstraktioner utan konkret nytta.

**Gräns:** Efter fas 31.0 enligt roadmapen. En fas = en PR, 8 fasta huvudpunkter × 4 fasta delpunkter. Påbörja inte medan fas 25/27 är aktiv. Inga produktionsdriftsättningar, raderingar av verkliga konton eller publicering utan uttryckligt godkännande.

### Design V2

Kod finns för Hem, layoutredigeraren, Plan, Registrera och Statistik i PR #184. Översynen av övriga skärmar har börjat med Historik, Fördelar och SOS (6 av 9 V2-punkter påbörjade). Dagsmålet noll aktiverar den rökfria vyn även efter nedtrappning. Slutacceptans och Android-bilder återstår. [Separat V2-checklista](PROFILE_SETTINGS_REDESIGN.md#v2-acceptance-09-separate-from-prior-phase)

### Fas 32.0 – fast checklista (8 × 4 = 32)

**Status:** Kodmilstolpe: 6/8 huvudpunkter (75 %), 28/32 delpunkter (87,5 %). Isolerad säkerhets-CI grön på 3801bdb; nästa push inväntar CI. Prestandaprofilering och slutacceptans är öppna.

1. **Arkitektur- och beroendeinventering (4/4)**
   - [x] 1.1 Kartlägg komponenter, hooks, domän och lagringslager.
   - [x] 1.2 Identifiera överlappande ansvar och svårtestad kod.
   - [x] 1.3 Granska native/Expo-konfiguration och versionspolicy.
   - [x] 1.4 Prioritera endast belagda underhållsproblem.
2. **Sessions- och navigationsansvar (4/4)**
   - [x] 2.1 Separera ren presentationslogik från sessionsbeslut där lämpligt.
   - [x] 2.2 Minska onödig prop-drilling med tydliga gränssnitt.
   - [x] 2.3 Behåll Android Tillbaka och navigationens beteende.
   - [x] 2.4 Lägg till regressionstester före refaktorering.
3. **Datamodell och lagring (4/4)**
   - [x] 3.1 Dokumentera källa till sanning för gäst/konto/moln.
   - [x] 3.2 Verifiera migrerings- och konfliktregler.
   - [x] 3.3 Håll raderings- och retentionlogik tydligt avgränsad.
   - [x] 3.4 Säkra bakåtkompatibilitet och befintlig historik.
4. **Gemensamma komponenter och teman (4/4)**
   - [x] 4.1 Återanvänd UI-komponenter utan dubbel implementation.
   - [x] 4.2 Granska tema- och tillgänglighetstokens.
   - [x] 4.3 Standardisera fel-/laddningsstatus och meddelanden.
   - [x] 4.4 Undvik nya kopplingar mellan UI och Firebase.
5. **Testbarhet och prestanda (2/4)**
   - [ ] 5.1 Profilera endast mätbara flaskhalsar.
   - [ ] 5.2 Minska onödiga omrenderingar där de verifierats.
   - [x] 5.3 Stärk tester för kritiska gränssnitt.
   - [x] 5.4 Undvik nya beroenden utan motiverad nytta.
6. **Bygg- och versionshygien (4/4)**
   - [x] 6.1 Granska låsfil, versionspinning och Expo-kompatibilitet.
   - [x] 6.2 Separera dev/preview/production i config.
   - [x] 6.3 Dokumentera native-ändring kontra OTA-kompatibilitet.
   - [x] 6.4 Minimera långsamma och duplicerade CI-jobb.
7. **Dokumentation och överlämning (4/4)**
   - [x] 7.1 Synkronisera AI_WORKFLOW med faktisk fasordning.
   - [x] 7.2 Rensa motsägande gamla QA-fashänvisningar utan att tappa historik.
   - [x] 7.3 Dokumentera ansvar, drift och felsökningsvägar.
   - [x] 7.4 Gör nästa AI-session reproducerbar utan gissningar.
8. **Verifiering och leverans (2/4)**
   - [x] 8.1 Kör typkontroll och samtliga relevanta regressioner.
   - [x] 8.2 Verifiera konto/synk/radering med isolerade testdata.
   - [ ] 8.3 Verifiera båda obligatoriska CI och Android-buildbehov.
   - [ ] 8.4 Slutför PR endast med oförändrat beteende eller dokumenterad förbättring.

Evidens: PHASE_32_MAINTENANCE.md. Regressionstest rött före och grönt efter UID-/synkfasändringen. TypeScript, 348 ordinarie tester, 10 storage och 6 migration, webbexport och Expo-kompatibilitet kontrolleras före push. 8.2 verifierad med riktiga isolerade Auth/Firestore/Functions-emulatorer på 3801bdb; 8.3 inväntar nästa pushs senaste CI; inga riktiga konto-/Android-testresultat påstås. Native-build JA; användaren bygger senare.

---

## Fas 30.0 – Release Polish & Production Readiness (PLANERAD)

**Beslut 2026-11-15:** Smoke Less ska ha en särskild slutpoleringsfas som gör en riktig **release-build** professionell, konsekvent och trygg att publicera när användaren själv bestämmer. Detta är **inte** ett beslut om att publicera appen eller att aktivera automatiska produktionsreleaser. Fas 25:s tidigare QA-/säkerhetsgrind gäller fortfarande; fas 30 kompletterar den med slutlig produktionsupplevelse efter senare UI-, profil- och OTA-faser.

**Mål:** Inventera varje användarsynlig text, knapp, notis, dialog, felmeddelande och inställning. Ta bort, dölj eller omarbeta sådant som en vanlig användare inte behöver i en release-build: debug- och utvecklingsverktyg, råa tekniska fel, placeholdertexter, interna build-instruktioner, felaktiga `under utveckling`-påståenden och testgenvägar. Behåll nödvändiga support-, integritets-, konto- och dataåtgärder. Preview-/development-funktioner ska vara säkert avgränsade genom buildprofil och explicit konfiguration, inte endast visuellt gömda.

**Notiser och kommunikation:** Granska påminnelser, milstolpar, statusmeddelanden och Androids notiskanaler, behörighetsförfrågningar och inställningsvägar. Språket ska vara varmt, sakligt och icke-skuldbeläggande; undvik spam, dubletter, onödiga störningar, känsliga detaljer på låsskärmen och medicinska löften. Kontrollera schemaläggning, avstängning, tidzoner, omstart, bakgrundsläge och uppdateringar. En ny native-build kan behövas för ändringar av native-notiskanaler, behörigheter eller config plugins; rena text-/JS-ändringar kan vara OTA-kompatibla när runtime tillåter.

**Releasegräns:** Production-build får inte innehålla dev-client-beroende som kräver Metro, testnycklar, intern felsökningsinformation, Preview-OTA-kanal eller Preview-backend. Kontrollera appnamn, ikon, splash, versionsnummer, tillgänglighet, integritetstexter, felhantering, offline-läge, Google-inloggning, Firebase-synk, gästläge, widgets och databevarande. Signering och GitHub-/webbdistribution verifieras inför APK-release; Play Store-metadata skjuts upp. **Ingen publicering, utrullning eller automatisk release** utan separat uttryckligt godkännande.

**Ordning:** Planerad efter fas 29 för att kunna granska det färdiga Preview/Production-upplägget och UI från faserna 27–28. Om ordningen ändras krävs uttryckligt beslut. En fas = en PR, fast 8×4-checklista, verifierade tester och grön CI.

### Fas 30.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)

**Status:** Kodmilstolpe: 2/8 huvudpunkter (25 %), 19/32 delpunkter (59,375 %). Lokal verifiering PASS, senaste CI väntar. Fysisk acceptans och offentlig release är öppna.

1. **Release-inventering och kriterier (4/4)**
   - [x] 1.1 Inventera samtliga användarsynliga skärmar, dialoger, knappar och texter.
   - [x] 1.2 Inventera Preview-/development-specifika funktioner och buildflaggor.
   - [x] 1.3 Identifiera blockerande releaseproblem och fastställ acceptanskriterier.
   - [x] 1.4 Dokumentera vad som ska behållas, döljas, tas bort eller skrivas om.
2. **Texter och språkpolering (3/4)**
   - [x] 2.1 Ersätt debug-, placeholder- och utvecklingstexter med begripliga produkttexter.
   - [x] 2.2 Gör rubriker, hjälptexter och knappetiketter konsekventa och tydliga.
   - [ ] 2.3 Granska svenska formuleringar, stavning och icke-skuldbeläggande ton.
   - [x] 2.4 Granska fel-, tom-, laddnings- och offline-meddelanden.
3. **Knappar, flöden och release-UI (2/4)**
   - [x] 3.1 Ta bort eller villkorsstyr överflödiga test-/debug-knappar i Production.
   - [ ] 3.2 Säkerställ att alla synliga knappar har korrekt, fungerande handling.
   - [x] 3.3 Förbättra bekräftelser, avbrytande och återgång utan datarisk.
   - [ ] 3.4 Kontrollera konsekvent design, teman och tillgängliga tryckytor.
4. **Notiser och påminnelser (3/4)**
   - [x] 4.1 Inventera alla notiser, kanaler, triggers och behörighetsflöden.
   - [x] 4.2 Förbättra notistexter, ton, integritet och användarstyrning.
   - [x] 4.3 Förebygg dubletter och testa schemaläggning, avstängning och tidzoner.
   - [ ] 4.4 Kontrollera notisinteraktion, bakgrund, omstart och relevanta Android-versioner.
5. **Preview/Production-separation (2/4)**
   - [x] 5.1 Verifiera buildprofil, app-ID och OTA-kanal för Production.
   - [x] 5.2 Avgränsa utvecklingsverktyg, tekniska statusfält och testkonfiguration.
   - [ ] 5.3 Kontrollera produktions-Firebase, Google-inloggning och secrets.
   - [ ] 5.4 Kontrollera att inga Preview-data eller interna länkar läcker till Production.
6. **Visuell och funktionell slutpolering (1/4)**
   - [x] 6.1 Granska appnamn, ikon, splash, versionsvisning och branding.
   - [ ] 6.2 Granska navigation, Safe Area, tangentbord och stora textstorlekar.
   - [ ] 6.3 Granska onboarding, konto, synk, SOS, historik, widgets och offline-läge.
   - [ ] 6.4 Granska prestanda, felåterhämtning och begriplig statuskommunikation.
7. **Releasekontroller och dokumentation (4/4)**
   - [x] 7.1 Lägg till tester som upptäcker debug-/Preview-UI i Production.
   - [x] 7.2 Lägg till relevanta notis-, text- och navigationsregressionstester.
   - [x] 7.3 Dokumentera versionering, signering, OTA/native-gräns och rollback.
   - [x] 7.4 Förbered APK-releasechecklista, webbdistribution och installationsunderlag utan publicering.
8. **Verifiering och överlämning (0/4)**
   - [ ] 8.1 Kör TypeScript, relevanta tester och båda obligatoriska CI-kontrollerna.
   - [ ] 8.2 Verifiera fristående Preview och release-liknande Android-build på enhet.
   - [ ] 8.3 Kontrollera kontosäkerhet, databevarande, notiser och tillgänglighet.
   - [ ] 8.4 Slutför fasens PR och dokumentera kvarvarande releasehinder; invänta uttryckligt publiceringsbeslut.

Evidens och kvarstående grindar: PHASE_30_RELEASE_POLISH.md. TypeScript, 342 tester och webbexport PASS. Full språk-/knapp-/enhetsacceptans räknas inte från kodtester.

---

## Fas 29.0 – Fristående Preview APK och OTA-uppdateringar med Expo EAS (PLANERAD)

**Beslut 2026-11-15:** Användaren vill kunna installera en **fristående Android Preview APK som en egen app**, helt utan Metro/dev-server, och leverera kompatibla JavaScript-/asset-uppdateringar OTA till just Preview. Preview ska kunna installeras sida vid sida med produktionsappen och ha en egen uppdateringskanal, utan att oavsiktligt påverka produktion eller kontodata.

**Verifierat nuläge på `main` vid planering:** `app.json` har `android.package: com.smokeless.app` och `userInterfaceStyle: dark`, men ingen EAS Update-konfiguration. `eas.json` saknas och `expo-updates` finns inte i `package.json`. `expo-dev-client` är installerat och projektet använder Expo SDK 58, React Native Firebase, Google-inloggning, widgets och egna Android-config plugins. Detta är en planeringsinventering, inte ett genomfört bygge.

**Tekniska acceptanskrav:**
- EAS Build-profil för en **installationsbar, fristående Preview APK**, utan beroende av Metro eller dev-client-server; separat från development-builds.
- Separat Android application ID för Preview (exempelvis `com.smokeless.app.preview`, verifieras mot Firebase/Google OAuth-konfiguration), så Preview och produktion kan samexistera. Separera appnamn/ikonmarkering så de är lätta att skilja åt.
- EAS Update med separat `preview`-kanal och lämplig runtimeVersion-policy; OTA får inte levereras till inkompatibla native-versioner eller fel kanal.
- Tydlig och säker hantering av Firebase `google-services.json`, Google-inloggning, SHA-fingeravtryck, paket-ID, signeringscertifikat och miljövariabler för Preview. Inga hemligheter i Git eller loggar. Separat Firebase-projekt/miljö ska utredas och väljas utifrån dataseparation och kostnad; anta inte att ett ändrat paket-ID automatiskt isolerar backenddata.
- OTA gäller endast kompatibla JS-/asset-ändringar. Ändringar i native-plugins, Android-konfiguration, Firebase-moduler, widgets, behörigheter eller annan native-kod kräver **ny Android-build**.
- Dokumentera kommandon för Preview APK, installation och OTA-publicering samt hur användaren kontrollerar kanal, runtime och uppdateringsstatus. Publicera aldrig till produktion eller offentlig GitHub Release automatiskt utan uttryckligt godkännande.
- **Distribution via GitHub Releases (beslut 2026-11-16):** Preview-APK kan byggas med **Expo EAS Build**, men verifierad APK publiceras via GitHub Releases och länkas från wolfyslayer.online. EAS Update distribuerar OTA. EAS Build är en bygg-/distributionsväg, inte i sig en versionskatalog som appen automatiskt kan jämföra med; inför en separat betrodd versionsmanifestkälla eller release-endpoint för nya native-byggen, med verifierade nedladdningslänkar till aktuella Expo-artifakter och hantering av länkarnas livslängd. Utred eventuell EAS Hosting/annan lämplig stabil manifestvärd utifrån kostnad och åtkomst.
- **Inbyggd uppdateringskontroll:** Vid appstart (med rimlig frekvens) och via **Appinställningar → Sök efter uppdateringar** ska Preview kunna kontrollera både kompatibla OTA-uppdateringar och om en nyare native-build finns. Visa installerad version/buildnummer, senaste kontroll, status och ett begripligt uppdateringsmeddelande. Vid OTA: erbjud säker hämtning/aktivering eller tillämpa vid nästa start. Vid ny native-build: visa knapp till verifierad nedladdning/installationsflöde; Android måste godkänna installationen. Ingen tyst native-installation och inget påstående om att OTA kan uppgradera native-kod.
- **Versionsjämförelse och skydd:** Jämför paket-ID, plattform, native-buildnummer och runtimeVersion; undvik falska erbjudanden om äldre/inkompatibla byggen. Låt produktion följa Google Plays normala uppdateringsflöde när den distribueras där. Säkra manifest, URL:er och eventuell signering samt fel-/offlinehantering. Separata kanaler och länkar för Preview respektive Production.

- Bevara tidigare fasers funktioner, konton och historik. Ingen oavsiktlig överföring av användardata mellan Preview och produktion.

**Ordning:** Fas 29 är planerad efter fas 28. Eftersom en fristående testapp kan vara nyttig tidigare får prioriteten ändras endast efter uttryckligt beslut; pågående fas 25:s QA eller säkerhetsarbete ska inte störas. En fas = en PR med fast 8×4-checklista och obligatoriska CI-kontroller.

### Fas 29.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)

**Verifierad status på 3e04d30:** validate/rules/GitGuardian success. 6/8 huvudpunkter (75 %), 28/32 delpunkter (87,5 %). Ny dokumentationshead behöver egen grön CI. Lokal fristående Preview, Google-login och sida vid sida verifierade från senare fas; ingen EAS-/Release-/OTA-publicering körd.

1. **Inventering och riskbedömning (4/4)**
   - [x] 1.1 Inventera Expo SDK, config-plugins, Android-build och befintlig CI.
   - [x] 1.2 Inventera Firebase, Google-inloggning, SHA och signering.
   - [x] 1.3 Definiera Preview/Production-isolering och kostnadsram.
   - [x] 1.4 Dokumentera native-risker, säkerhet och acceptanskriterier.
2. **EAS-projekt och buildprofiler (3/4)**
   - [x] 2.1 Konfigurera EAS-projekt och versionshanterad `eas.json`.
   - [x] 2.2 Skapa fristående APK-profil för Preview utan Metro-beroende.
   - [x] 2.3 Behåll separat development-profil och säkra produktionsprofilen.
   - [ ] 2.4 Säkerställ reproducerbar Android-build och hantering av credentials.
3. **Separat Preview-app (4/4)**
   - [x] 3.1 Ge Preview eget Android application ID och tydligt namn.
   - [x] 3.2 Separera Preview-konfiguration utan att bryta produktion.
   - [x] 3.3 Säkerställ kompatibel Firebase/Google-inloggning för Preview.
   - [x] 3.4 Verifiera installation sida vid sida med produktionsappen.
4. **EAS Update och kanaler (4/4)**
   - [x] 4.1 Installera och konfigurera `expo-updates` kompatibelt med SDK.
   - [x] 4.2 Konfigurera `preview`-kanal och separat produktionskanal.
   - [x] 4.3 Välj runtimeVersion-strategi som skyddar native-kompatibilitet.
   - [x] 4.4 Verifiera att Preview inte kan få produktionsuppdateringar av misstag.
5. **OTA-upplevelse och återhämtning (4/4)**
   - [x] 5.1 Definiera kontroll vid start och via Appinställningar → Sök efter uppdateringar, samt när OTA hämtas och aktiveras.
   - [x] 5.2 Hantera offline-läge, utebliven uppdatering, omstart och tydlig versionsstatus.
   - [x] 5.3 Visa OTA-dialog respektive native-uppdateringsdialog med verifierad APK-länk, utan påtvingad dataförlust.
   - [x] 5.4 Dokumentera rollback/återställning, versionsmanifest, byggnummerjämförelse och Androids installationsgodkännande.
6. **GitHub Actions och arbetsflöde (4/4)**
   - [x] 6.1 Skapa säker manuell eller kontrollerad Preview-OTA-publicering samt versionsmanifest för EAS-byggda Preview-APK:er.
   - [x] 6.2 Skydda tokens, hemligheter och kanalval.
   - [x] 6.3 Undvik native-build vid rena JS-/asset-ändringar.
   - [x] 6.4 Dokumentera hur Codex använder arbetsflödet utan oavsiktlig release.
7. **Automatiska tester och dokumentation (4/4 på 3e04d30)**
   - [x] 7.1 Testa app-ID, kanaler, profiler och runtime-konfiguration.
   - [x] 7.2 Testa skydd mot fel kanal, fel miljö, felaktig native-version och opålitliga uppdateringslänkar.
   - [x] 7.3 Verifiera TypeScript, regressioner och båda CI-kontrollerna.
   - [x] 7.4 Dokumentera installations- och uppdateringskommandon för Windows.
8. **Android-acceptans och leverans (1/4)**
   - [x] 8.1 Installera fristående Preview APK utan dev-server.
   - [ ] 8.2 Verifiera verklig Preview OTA-uppdatering samt native-uppdateringsnotis och APK-installation på Android.
   - [ ] 8.3 Verifiera Firebase, Google-inloggning, widgets, synk och dataseparation.
   - [ ] 8.4 Slutför fasens PR efter verifierad CI och dokumenterad acceptans.

Verifiering: TypeScript och 344 ordinarie tester PASS, YAML för manuella workflows parsad, faktisk lokal APK läst med aapt/apksigner. Lokal Preview från senare fas innehåller fas 29 och är installerad utan Metro/rensning bredvid ordinarie app; användaren bekräftade Google-login. 2.4 (EAS-credentials/reproducerbarhet), 8.2 (verklig OTA/Release-uppgradering), 8.3 (samlad synk/widget/dataseparation) och 8.4 (slutlig PR) är öppna. Inga mocktester ersätter dessa grindar. Senaste CI-status hålls i PR. Se PHASE_29_PREVIEW_OTA.md.

---

## Fas 28.0 – Profil, kontohantering och organiserade inställningar (PLANERAD)

**Beslut 2026-11-15:** Profilskärmen ska få en tydlig informationsarkitektur där kontouppgifter, den personliga rökstoppsresan, appinställningar, data/synk och information om appen ligger på rätt plats. Nuvarande `ProfileScreen.tsx` blandar länkar till plan, historik, hälsa, konto, synk, appinställningar, SOS och delning. `SettingsScreen.tsx` innehåller både planinställningar och apprelaterade inställningar (widget och påminnelser). Denna fas ska lösa kategoriseringen och minska onödig scroll, inte bara döpa om rubriker.

**Föreslagen struktur (valideras genom inventering):**
- **Mitt konto:** inloggning, e-post, lösenord, kontosäkerhet och relevanta kontoflöden.
- **Min rökstoppsresa:** mål, plan, personlig utveckling och relevanta genvägar.
- **Appinställningar:** tema (Light/Dark/System från fas 27), påminnelser, Android-widget, appbeteende och andra appövergripande val.
- **Data och synkronisering:** molnstatus, gästdata, integritet och säkra dataåtgärder.
- **Om Smoke Less:** appversion, hjälp, källor och relevant information.

**Principer:** Undvik dubbla inställningar och döda länkar; behåll genvägar till viktiga funktioner där de hjälper användaren. Flytta inte känslig datalogik eller ändra Firebase-behörigheter bara för att organisera UI. Bevara gästläge, synk, historik, kontoradering och Android Tillbaka. Arbeta efter fas 27 så att temakomponenterna återanvänds. En PR per fas, fast 8×4-checklista, relevanta regressionstester och grön CI. Fas 25:s pågående QA ska inte störas.

### Fas 28.0 – fast planerad checklista (8 huvudpunkter × 4 delpunkter = 32)

**Status:** Planerad, ej påbörjad. 0/8 huvudpunkter, 0/32 delpunkter (0 %).

1. **Inventering och informationsarkitektur (0/4)**
   - [ ] 1.1 Inventera Profil, Inställningar, kontovyer och navigationsvägar.
   - [ ] 1.2 Kartlägg varje befintlig inställning, genväg och åtgärd till rätt kategori.
   - [ ] 1.3 Identifiera dubbleringar, otydliga etiketter och överflödig scroll.
   - [ ] 1.4 Dokumentera målnavigation och acceptanskriterier.
2. **Profilöversikt (0/4)**
   - [ ] 2.1 Skapa tydlig profilöversikt med kontostatus.
   - [ ] 2.2 Gruppera huvudkategorier med begriplig ordning.
   - [ ] 2.3 Bevara viktiga genvägar utan att överbelasta profilen.
   - [ ] 2.4 Verifiera gästläge och inloggat läge.
3. **Mitt konto (0/4)**
   - [ ] 3.1 Samla inloggning och kontoinformation.
   - [ ] 3.2 Samla säkerhets- och kontohanteringsåtgärder.
   - [ ] 3.3 Säkerställ korrekt återgång och tydliga bekräftelser.
   - [ ] 3.4 Regressionstesta kontoflöden utan att ändra autentiseringslogik.
4. **Appinställningar (0/4)**
   - [ ] 4.1 Samla tema, påminnelser och Android-widget.
   - [ ] 4.2 Flytta planrelaterade inställningar till relevant planvy.
   - [ ] 4.3 Strukturera övriga appövergripande inställningar utan dubblering.
   - [ ] 4.4 Verifiera att inställningarna sparas och återställs korrekt.
5. **Data, synk och integritet (0/4)**
   - [ ] 5.1 Samla molnstatus och synkinformation.
   - [ ] 5.2 Placera gästdata och datahantering med rätt förklaringar.
   - [ ] 5.3 Säkerställ tydlig väg till integritet och kontoradering där det finns stöd.
   - [ ] 5.4 Regressionstesta dataflöden och skydd mot oavsiktlig radering.
6. **Min resa, hjälp och delning (0/4)**
   - [ ] 6.1 Ordna plan, historik och framsteg efter användarens uppgift.
   - [ ] 6.2 Säkerställ lätt åtkomst till SOS och stöd.
   - [ ] 6.3 Placera delningsfunktioner i relevant sammanhang.
   - [ ] 6.4 Samla appinformation, version och hjälp på ett logiskt ställe.
7. **Visuell konsekvens och tillgänglighet (0/4)**
   - [ ] 7.1 Återanvänd fas 27:s designkomponenter och temastöd.
   - [ ] 7.2 Kontrollera läsordning, rubriker, roller och tryckytor.
   - [ ] 7.3 Kontrollera Safe Area, stor text och små skärmar.
   - [ ] 7.4 Kontrollera Android Tillbaka och navigering mellan kategorier.
8. **Tester och leverans (0/4)**
   - [ ] 8.1 Lägg till tester för navigation och kategoriindelning.
   - [ ] 8.2 Verifiera konto-, synk-, inställnings- och gästregressioner.
   - [ ] 8.3 Kontrollera båda CI-kontrollerna och Android-buildbehov.
   - [ ] 8.4 Merga fasens enda PR först efter verifierad acceptans.

---

## Fas 27.0 – Premium UI/UX-redesign och Light/Dark/System-teman (PLANERAD)

**Beslut 2026-11-15:** Användaren önskar en genomgripande, professionell och sammanhängande redesign av Smoke Less. Nuvarande gröna varumärkesidentitet är utgångspunkt, men layout, navigation, komponenter, typografi, spacing och färgnyanser får förändras när användbarheten och helhetsintrycket förbättras. Inför tre temaval: **Ljust**, **Mörkt** och **System** (systemtema som standard). Temat ska kunna växlas utan omstart, sparas säkert och fungera i onboarding, modaler, diagram, delningskort och systemfält.

**Ordning och avgränsning:** Starta inte redesignen medan fas 25:s säkerhets-/QA-arbete pågår. Bevara fas 26 som separat efterlanseringsfas; om designarbetet ska prioriteras före fas 26 krävs ett uttryckligt nytt beslut. En fas = en PR. Inga orelaterade Firebase-, datamodells- eller native-ändringar. Behåll gästläge, kontosynk, Google-inloggning, SOS, registrering, historik och alla befintliga kärnflöden. Försämra inte tillgänglighet eller prestanda. Utgå från en verklig inventering och enhetliga design-tokens; kopiera inte andra appar.

### Fas 27.0 – fast planerad checklista (8 huvudpunkter × 4 delpunkter = 32)

**Status:** Planerad, ej påbörjad. 0/8 huvudpunkter, 0/32 delpunkter (0 %). Följ `AI_WORKFLOW.md`; verifierad status får endast markeras efter implementation, relevanta tester och grön CI.

1. **Designgranskning och riktning (0/4)**
   - [ ] 1.1 Inventera samtliga skärmar och gemensamma UI-komponenter.
   - [ ] 1.2 Identifiera konkreta visuella och användbarhetsmässiga problem.
   - [ ] 1.3 Fastställ en sammanhängande premiumdesign med grön identitet som utgångspunkt.
   - [ ] 1.4 Dokumentera design-tokens, referensvyer och acceptanskriterier.
2. **Light/Dark Theme System (0/4)**
   - [ ] 2.1 Skapa semantiska färgtokens för ljust och mörkt tema.
   - [ ] 2.2 Inför Ljust, Mörkt och System med System som standard.
   - [ ] 2.3 Spara och återställ temaval utan att påverka kontodata.
   - [ ] 2.4 Anpassa statusfält, systemnavigation, modaler och diagram till valt tema.
3. **Startsida och dashboard (0/4)**
   - [ ] 3.1 Förbättra progresscirkel och dagens översikt.
   - [ ] 3.2 Omstrukturera kort, spacing och informationshierarki.
   - [ ] 3.3 Förbättra SOS och snabbregistrering utan extra steg.
   - [ ] 3.4 Verifiera dashboardens båda teman och olika skärmstorlekar.
4. **Navigation och gemensamma komponenter (0/4)**
   - [ ] 4.1 Modernisera navigation utan att bryta Android Tillbaka.
   - [ ] 4.2 Standardisera knappar, kort, formulär och återkoppling.
   - [ ] 4.3 Förbättra dialoger, datumväljare och överlägg.
   - [ ] 4.4 Inför konsekvent typografi, ikoner, avstånd och tryckytor.
5. **Övriga skärmar (0/4)**
   - [ ] 5.1 Förbättra plan och registrering.
   - [ ] 5.2 Förbättra statistik och historik.
   - [ ] 5.3 Förbättra profil, inställningar och fördelar.
   - [ ] 5.4 Förbättra onboarding och kontoflöden i båda teman.
6. **Responsivitet och tillgänglighet (0/4)**
   - [ ] 6.1 Kontrollera Safe Area och tangentbordsbeteende.
   - [ ] 6.2 Kontrollera stor text och varierande skärmstorlekar.
   - [ ] 6.3 Kontrollera kontrast och minst 48 dp tryckytor där möjligt.
   - [ ] 6.4 Kontrollera etiketter, roller, läsordning och temaväxling med hjälpmedel.
7. **Animationer och slutpolering (0/4)**
   - [ ] 7.1 Inför diskreta rörelser med respekt för reducerad rörelse.
   - [ ] 7.2 Förbättra laddnings-, tom- och fellägen.
   - [ ] 7.3 Granska prestanda och undvik onödiga omrenderingar.
   - [ ] 7.4 Kontrollera visuell konsekvens i alla huvudflöden.
8. **Tester och leverans (0/4)**
   - [ ] 8.1 Lägg till tester för temaval, lagring och systemtema.
   - [ ] 8.2 Regressionstesta befintliga kärnflöden och dataintegritet.
   - [ ] 8.3 Verifiera båda CI-kontrollerna och dokumentera Android-buildbehov.
   - [ ] 8.4 Slutför fasens PR efter verifierade acceptanskriterier.

---

## Fas 26.0 – Uppföljning och förbättringar efter lansering
- Etablera kostnadsmedveten hantering av buggrapporter, krascher och supportärenden utan onödig insamling av personuppgifter.
- Prioritera korrigeringar efter faktisk användarfeedback och Android-/Play-policyändringar; håll regressionstester och beroenden uppdaterade.
- Utvärdera frivilliga förbättringar av widgets, statistik, dashboard och språkstöd först efter stabil lansering.
- Varje ny större funktion får en avgränsad fas, fast checklista och egen PR enligt `AI_WORKFLOW.md`.

## Fasta checklistor för kommande faser

### Fas 16.1 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
**Status:** Planerad, 0/8 huvudpunkter och 0/32 delpunkter verifierade. Checklista fryses vid fasstart; nya idéer läggs i backlog i stället för att förlänga en aktiv fas.

1. [ ] **Inventering (0/4)**
   - [ ] 1.1 Verifiera Expo-/Android-kompatibel widgetlösning.
   - [ ] 1.2 Kartlägg datakällor och offlinekrav.
   - [ ] 1.3 Fastställ privacy-by-default för hemskärmen.
   - [ ] 1.4 Dokumentera native-build och testmatris.
2. [ ] **Widgetvyer (0/4)**
   - [ ] 2.1 Skapa kompakt dagens-mål-widget.
   - [ ] 2.2 Skapa större variant med valda värden.
   - [ ] 2.3 Hantera tomma värden och nollmål.
   - [ ] 2.4 Anpassa storlekar och tema.
3. [ ] **Datauppdatering (0/4)**
   - [ ] 3.1 Uppdatera efter registrering.
   - [ ] 3.2 Uppdatera vid datumbyte.
   - [ ] 3.3 Hantera omstart och bakgrund.
   - [ ] 3.4 Begränsa batteriförbrukning.
4. [ ] **Snabbåtgärder (0/4)**
   - [ ] 4.1 Öppna rätt vy från widget.
   - [ ] 4.2 Skydda mot dubbelregistrering.
   - [ ] 4.3 Hantera gästläge säkert.
   - [ ] 4.4 Verifiera navigationsvägar.
5. [ ] **Integritet (0/4)**
   - [ ] 5.1 Låt användaren välja synlig information.
   - [ ] 5.2 Hantera utloggning och kontobyte.
   - [ ] 5.3 Undvik personuppgifter som standard.
   - [ ] 5.4 Verifiera lokal dataseparering.
6. [ ] **Tillgänglighet (0/4)**
   - [ ] 6.1 Granska textskalning.
   - [ ] 6.2 Granska kontrast och tryckytor.
   - [ ] 6.3 Hantera olika widgetstorlekar.
   - [ ] 6.4 Dokumentera enhetstestfall.
7. [ ] **Tester (0/4)**
   - [ ] 7.1 Testa målberäkning.
   - [ ] 7.2 Testa uppdateringssignaler.
   - [ ] 7.3 Testa offline och kontobyte.
   - [ ] 7.4 Verifiera native-build och CI.
8. [ ] **Avslut (0/4)**
   - [ ] 8.1 Dokumentera implementation.
   - [ ] 8.2 Samla kvarvarande enhets-QA till fas 25.
   - [ ] 8.3 Verifiera slutlig grön CI.
   - [ ] 8.4 Merga fas-PR.

### Fas 16.2 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
**Android-acceptans 2026-11-06:** Användaren har bekräftat att korrekt debug-keystore löste Google OAuth-problemet. Samma befintliga konto fungerar med både e-post/lösenord och Google efter länkning, och historik, plan och statistik finns kvar efter utloggning och inloggning med båda metoderna. Detta verifierar den positiva kontolänkningsvägen på en fysisk Android-enhet; avbrutna flöden, felkonfiguration, kontokonflikter och kontoradering återstår att slutverifiera. PR #159 är fortfarande öppen. Kontoväljare, avbrutet flöde, kontolänkning och gästläge är testade på Android. Kontokonflikt och kontoraderingsskydd har kodbaserade regressionstester, men inte fullständiga Firebase-integrationstester. Båda CI-kontrollerna gröna på `23cb60e`. Offline- och OAuth-fel är täckta av simulerade regressionstester, inte fysisk offline-QA.


**Status:** Pågår, 4/8 huvudpunkter och 27/32 delpunkter verifierade. Checklista fryses vid fasstart; nya idéer läggs i backlog i stället för att förlänga en aktiv fas.

1. [x] **Inventering (4/4)**
   - [x] 1.1 Kartlägg Firebase Authentication.
   - [x] 1.2 Kontrollera package ID och SHA-certifikat.
   - [x] 1.3 Dokumentera OAuth-beroenden.
   - [x] 1.4 Identifiera risker för befintliga konton.
2. [x] **Konfiguration (4/4)**
   - [x] 2.1 Aktivera Google-provider (bekräftat genom fungerande Google/Firebase-inloggning på Android).
   - [x] 2.2 Konfigurera Android-inloggning.
   - [x] 2.3 Skydda konfigurationsvärden.
   - [x] 2.4 Verifiera native-beroenden.
3. [x] **Inloggningsflöde (4/4)**
   - [x] 3.1 Lägg till Google-val.
   - [x] 3.2 Hantera avbruten inloggning.
   - [x] 3.3 Visa begripliga svenska fel.
   - [x] 3.4 Hantera saknade Play-tjänster.
4. [x] **Kontolänkning (4/4)**
   - [x] 4.1 Identifiera befintligt e-postkonto.
   - [x] 4.2 Kräv säker identitetsverifiering.
   - [x] 4.3 Undvik dubbla användaridentiteter.
   - [x] 4.4 Bevara befintlig historik.
5. [ ] **Datasäkerhet (3/4)**
   - [x] 5.1 Återanvänd säker Firestore-synk.
   - [x] 5.2 Verifiera utloggning och kontobyte.
   - [ ] 5.3 Verifiera kontoradering (ej aktiverad; kräver separat säker implementering och Firebase-integrationstest, flyttas till senare säkerhets-/enhets-QA).
   - [x] 5.4 Behåll gästläge oförändrat.
6. [ ] **UX och tillgänglighet (3/4)**
   - [x] 6.1 Granska onboarding och profil.
   - [x] 6.2 Granska laddning och felstatus.
   - [ ] 6.3 Granska TalkBack och tryckytor (fysisk tillgänglighets-QA kvar till fas 25).
   - [x] 6.4 Behåll e-postinloggning som alternativ.
7. [ ] **Tester (3/4)**
   - [ ] 7.1 Testa nya och återkommande konton (återkommande konto verifierat; nyregistrering återstår i fas 25).
   - [x] 7.2 Testa avbrutna flöden.
   - [x] 7.3 Testa offline och felkonfiguration (simulerade felkoder; fysisk offline-QA återstår).
   - [x] 7.4 Verifiera CI och Android-build.
8. [ ] **Avslut (2/4)**
   - [x] 8.1 Dokumentera Firebase-inställningar utan hemligheter (`docs/PHASE_16_2_GOOGLE_AUTH_SETUP.md`).
   - [x] 8.2 Samla enhets-QA till fas 25.
   - [ ] 8.3 Verifiera slutlig grön CI (kräver gröna kontroller på sista committen).
   - [ ] 8.4 Merga fas-PR (efter grön CI; öppna QA-punkter ska förbli synliga).

### Fas 16.3 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
**Status:** Planerad, 0/8 huvudpunkter och 0/32 delpunkter verifierade. Checklista fryses vid fasstart; nya idéer läggs i backlog i stället för att förlänga en aktiv fas.

1. [ ] **Navigationsinventering (0/4)**
   - [ ] 1.1 Kartlägg Expo Router-stack.
   - [ ] 1.2 Kartlägg flikar och interna vyer.
   - [ ] 1.3 Kartlägg modaler och datumväljare.
   - [ ] 1.4 Dokumentera navigationskontrakt.
2. [ ] **System-Tillbaka (0/4)**
   - [ ] 2.1 Navigera bakåt i historiken.
   - [ ] 2.2 Stäng översta modal först.
   - [ ] 2.3 Undvik dubbelhanterare.
   - [ ] 2.4 Hantera Android-gestnavigering.
3. [ ] **Avsluta appen (0/4)**
   - [ ] 3.1 Visa bekräftelse på startsidan.
   - [ ] 3.2 Erbjud Avbryt.
   - [ ] 3.3 Avsluta endast efter bekräftelse.
   - [ ] 3.4 Gör dialogen tillgänglig.
4. [ ] **Formulärsäkerhet (0/4)**
   - [ ] 4.1 Skydda osparade ändringar.
   - [ ] 4.2 Hantera tangentbord och fokus.
   - [ ] 4.3 Avbryt SOS säkert.
   - [ ] 4.4 Bevara registreringar.
5. [ ] **Konsekvent UX (0/4)**
   - [ ] 5.1 Enhetliga tillbakaindikatorer.
   - [ ] 5.2 Samordna navigering och Safe Area.
   - [ ] 5.3 Granska modalers stängning.
   - [ ] 5.4 Granska återupptagning efter bakgrund.
6. [ ] **Tillgänglighet (0/4)**
   - [ ] 6.1 Verifiera fokusordning.
   - [ ] 6.2 Verifiera tillgängliga etiketter.
   - [ ] 6.3 Verifiera stora textstorlekar.
   - [ ] 6.4 Dokumentera gesttester.
7. [ ] **Tester (0/4)**
   - [ ] 7.1 Testa historikflöden.
   - [ ] 7.2 Testa modalprioritet.
   - [ ] 7.3 Testa avslutsdialog.
   - [ ] 7.4 Verifiera CI.
8. [ ] **Avslut (0/4)**
   - [ ] 8.1 Dokumentera navigationsbeslut.
   - [ ] 8.2 Samla enhets-QA till fas 25.
   - [ ] 8.3 Verifiera slutlig grön CI.
   - [ ] 8.4 Merga fas-PR.

### Fas 16.4 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)

**Slutlig statuskorrigering:** PR #161 är mergad (`07ff48c`). Verifierad fast checklista finns i `docs/PHASE_16_4_UI_SAFE_AREA.md`: 8/8 huvudpunkter och 32/32 delpunkter (100 %) på kod-/test-/dokumentationsnivå. Fysisk QA kvarstår i fas 25. Nedanstående äldre plantext skiljer sig i delpunkternas ordalydelse och är historisk, inte en andra aktiv checklista. Se `docs/CODEX_CONTINUATION.md` för aktuellt arbete.
**Status:** Planerad, 0/8 huvudpunkter och 0/32 delpunkter verifierade. Checklista fryses vid fasstart; nya idéer läggs i backlog i stället för att förlänga en aktiv fas.

1. [ ] **Fast skärminventering (0/4)**
   - [ ] 1.1 Lista samtliga skärmar och flikar.
   - [ ] 1.2 Lista modaler och formulär.
   - [ ] 1.3 Lista onboarding och delningsvyer.
   - [ ] 1.4 Fastställ skärm- och testmatris.
2. [ ] **Safe Area (0/4)**
   - [ ] 2.1 Hantera statusfält och kamerahål.
   - [ ] 2.2 Hantera gestfält och treknappsnavigering.
   - [ ] 2.3 Undvik dubbel insets-padding.
   - [ ] 2.4 Hantera bottennavigering konsekvent.
3. [ ] **Tangentbord och formulär (0/4)**
   - [ ] 3.1 Behåll aktiva fält synliga.
   - [ ] 3.2 Undvik knappar bakom tangentbord.
   - [ ] 3.3 Hantera datumväljare och modaler.
   - [ ] 3.4 Verifiera fokus vid öppning och stängning.
4. [ ] **Responsiv layout (0/4)**
   - [ ] 4.1 Granska smala skärmar.
   - [ ] 4.2 Granska stora skärmar och bildförhållanden.
   - [ ] 4.3 Granska maximal text- och skärmskalning.
   - [ ] 4.4 Undvik klippning och horisontell scroll.
5. [ ] **Tillgänglighet (0/4)**
   - [ ] 5.1 Granska 48 dp tryckytor.
   - [ ] 5.2 Granska TalkBack-etiketter och fokus.
   - [ ] 5.3 Granska kontrast och rubriker.
   - [ ] 5.4 Granska laddning och felstatus.
6. [ ] **Visuell konsekvens (0/4)**
   - [ ] 6.1 Samordna kort och knappar.
   - [ ] 6.2 Samordna spacing och typografi.
   - [ ] 6.3 Samordna tomlägen och modaler.
   - [ ] 6.4 Begränsa onödig scroll.
7. [ ] **Tester (0/4)**
   - [ ] 7.1 Automatisera relevanta layoutkontrakt.
   - [ ] 7.2 Dokumentera Android-testmatris.
   - [ ] 7.3 Verifiera relevanta komponenttester.
   - [ ] 7.4 Verifiera CI.
8. [ ] **Avslut (0/4)**
   - [ ] 8.1 Åtgärda inventerade blockerande avvikelser.
   - [ ] 8.2 Flytta fysisk enhets-QA till fas 25.
   - [ ] 8.3 Verifiera slutlig grön CI.
   - [ ] 8.4 Merga fas-PR utan kosmetisk scope creep.

### Fas 16.5 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
PR #162 merged as a3c53e8; 8/8 and 32/32. See docs/PHASE_16_5_DASHBOARD.md.

1. [x] **Dashboardinventering (4/4)**
   - [x] 1.1 Kartlägg befintliga kort.
   - [x] 1.2 Identifiera datakällor.
   - [x] 1.3 Fastställ standardlayout.
   - [x] 1.4 Fastställ integritetsgränser.
2. [x] **Anpassning (4/4)**
   - [x] 2.1 Välj synliga kort.
   - [x] 2.2 Ändra kortordning.
   - [x] 2.3 Återställ standard.
   - [x] 2.4 Hantera saknade värden.
3. [x] **Kortinnehåll (4/4)**
   - [x] 3.1 Dagens mål.
   - [x] 3.2 Rökfri tid och delmål.
   - [x] 3.3 Besparingar.
   - [x] 3.4 Röksug och framsteg.
4. [x] **Persistens (4/4)**
   - [x] 4.1 Spara lokala val.
   - [x] 4.2 Hantera gästläge.
   - [x] 4.3 Synka endast när säkert.
   - [x] 4.4 Hantera kontobyte.
5. [x] **Layout (4/4)**
   - [x] 5.1 Behåll överblick utan onödig scroll.
   - [x] 5.2 Stöd stora textstorlekar.
   - [x] 5.3 Stöd små skärmar.
   - [x] 5.4 Granska tillgänglighet.
6. [x] **Prestanda (4/4)**
   - [x] 6.1 Undvik onödiga omrenderingar.
   - [x] 6.2 Beräkna aggregat effektivt.
   - [x] 6.3 Hantera offline.
   - [x] 6.4 Hantera snabba registreringar.
7. [x] **Tester (4/4)**
   - [x] 7.1 Testa val och ordning.
   - [x] 7.2 Testa återställning.
   - [x] 7.3 Testa dataseparering.
   - [x] 7.4 Verifiera CI.
8. [x] **Avslut (4/4)**
   - [x] 8.1 Dokumentera standardval.
   - [x] 8.2 Samla enhets-QA till fas 25.
   - [x] 8.3 Verifiera slutlig grön CI.
   - [x] 8.4 Merga fas-PR.

### Fas 16.6 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
PR #163 merged as 525b07b: 8/8 and 32/32. See docs/PHASE_16_6_PLANNING.md.

1. [x] **Inventering (4/4)**
   - [x] 1.1 Kartlägg befintliga tre planlägen.
   - [x] 1.2 Kartlägg datum- och målberäkningar.
   - [x] 1.3 Kartlägg synk och historik.
   - [x] 1.4 Undvik dubbel implementation.
2. [x] **Måländring (4/4)**
   - [x] 2.1 Förhandsvisa nytt dagsmål.
   - [x] 2.2 Förhandsvisa ny takt.
   - [x] 2.3 Förhandsvisa stoppdatum.
   - [x] 2.4 Förklara konsekvenser tydligt.
3. [x] **Datumval (4/4)**
   - [x] 3.1 Behåll valt slutdatum vid behov.
   - [x] 3.2 Tillåt automatisk omräkning.
   - [x] 3.3 Hantera passerade datum.
   - [x] 3.4 Hantera lokala kalenderdagar.
4. [x] **Historik (4/4)**
   - [x] 4.1 Bevara cigarettregistreringar.
   - [x] 4.2 Bevara SOS och avstämningar.
   - [x] 4.3 Bevara ursprunglig start.
   - [x] 4.4 Undvik tyst överskrivning.
5. [x] **Kontosynk (4/4)**
   - [x] 5.1 Hantera gästläge.
   - [x] 5.2 Hantera revisionskonflikter.
   - [x] 5.3 Hantera offlineändringar.
   - [x] 5.4 Hantera kontobyte.
6. [x] **UX (4/4)**
   - [x] 6.1 Visa begriplig bekräftelse.
   - [x] 6.2 Erbjud avbryt.
   - [x] 6.3 Visa stödjande texter.
   - [x] 6.4 Granska tillgänglighet.
7. [x] **Tester (4/4)**
   - [x] 7.1 Testa alla planlägen.
   - [x] 7.2 Testa datumgränser.
   - [x] 7.3 Testa konfliktfall.
   - [x] 7.4 Verifiera CI.
8. [x] **Avslut (4/4)**
   - [x] 8.1 Dokumentera ändringskontrakt.
   - [x] 8.2 Samla enhets-QA till fas 25.
   - [x] 8.3 Verifiera slutlig grön CI.
   - [x] 8.4 Merga fas-PR.

### Fas 16.7 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
PR #164 merged as 1781333: 8/8 and 32/32. See docs/PHASE_16_7_TRENDS.md.

1. [x] **Statistikinventering (4/4)**
   - [x] 1.1 Kartlägg befintliga diagram.
   - [x] 1.2 Kartlägg beräkningskällor.
   - [x] 1.3 Identifiera saknade-data-fall.
   - [x] 1.4 Fastställ korrekta definitioner.
2. [x] **Jämförelser (4/4)**
   - [x] 2.1 Vecka mot vecka.
   - [x] 2.2 Månad mot månad.
   - [x] 2.3 Visa planmål mot registreringar.
   - [x] 2.4 Förklara jämförelseperioder.
3. [x] **Trender (4/4)**
   - [x] 3.1 Visa konsumtionstrend.
   - [x] 3.2 Visa röksugstrend.
   - [x] 3.3 Visa personliga rekord.
   - [x] 3.4 Undvik missvisande sviter.
4. [x] **Datakvalitet (4/4)**
   - [x] 4.1 Skilj saknad data från noll.
   - [x] 4.2 Skilj fakta från uppskattning.
   - [x] 4.3 Hantera ändrade planer.
   - [x] 4.4 Hantera tidszon och datumgräns.
5. [x] **Presentation (4/4)**
   - [x] 5.1 Stöd små skärmar.
   - [x] 5.2 Stöd stora texter.
   - [x] 5.3 Gör diagram TalkBack-läsbara.
   - [x] 5.4 Samordna dashboard.
6. [x] **Prestanda (4/4)**
   - [x] 6.1 Beräkna lokalt.
   - [x] 6.2 Undvik upprepade tunga aggregat.
   - [x] 6.3 Hantera lång historik.
   - [x] 6.4 Fungera offline.
7. [x] **Tester (4/4)**
   - [x] 7.1 Testa jämförelser.
   - [x] 7.2 Testa saknade data.
   - [x] 7.3 Testa datumgränser.
   - [x] 7.4 Verifiera CI.
8. [x] **Avslut (4/4)**
   - [x] 8.1 Dokumentera statistikdefinitioner.
   - [x] 8.2 Samla enhets-QA till fas 25.
   - [x] 8.3 Verifiera slutlig grön CI.
   - [x] 8.4 Merga fas-PR.

### Fas 17.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
PR #165 merged as 0fdd4b1: 8/8 and 32/32. See docs/PHASE_17_SHARE_PROGRESS.md.

1. [x] **Visuell inventering (4/4)**
   - [x] 1.1 Jämför startsidans kort och delningskort.
   - [x] 1.2 Fastställ gemensam layout och färger.
   - [x] 1.3 Fastställ typografi och ringstorlek.
   - [x] 1.4 Dokumentera exempeldata.
2. [x] **Gemensam datamodell (4/4)**
   - [x] 2.1 Beräkna kvar av mål.
   - [x] 2.2 Beräkna använd procent.
   - [x] 2.3 Hantera nollmål.
   - [x] 2.4 Hantera överskridet mål.
3. [x] **Bildlayout (4/4)**
   - [x] 3.1 Matcha startsidans huvudvärde.
   - [x] 3.2 Matcha mindre ring till höger.
   - [x] 3.3 Matcha rubrik och stödtext.
   - [x] 3.4 Behåll delningsytan fristående.
4. [x] **Export (4/4)**
   - [x] 4.1 Generera PNG av kortytan.
   - [x] 4.2 Behåll förhandsvisning.
   - [x] 4.3 Dela endast på uttrycklig åtgärd.
   - [x] 4.4 Hantera fel och avbrott.
5. [x] **Integritet (4/4)**
   - [x] 5.1 Uteslut kontoidentifierare.
   - [x] 5.2 Uteslut detaljerad historik.
   - [x] 5.3 Undvik automatisk uppladdning.
   - [x] 5.4 Förhindra gammal bild efter dataändring.
6. [x] **Tillgänglighet (4/4)**
   - [x] 6.1 Tydliga svenska knapptexter.
   - [x] 6.2 Förhandsvisning med etiketter.
   - [x] 6.3 Tillräckliga tryckytor.
   - [x] 6.4 Hantera stora textstorlekar.
7. [x] **Tester (4/4)**
   - [x] 7.1 Testa delad beräkningslogik.
   - [x] 7.2 Testa nollmål och överskridande.
   - [x] 7.3 Testa exportens integritetsgränser.
   - [x] 7.4 Verifiera CI.
8. [x] **Avslut (4/4)**
   - [x] 8.1 Dokumentera visuell acceptans.
   - [x] 8.2 Samla native-delningstest till fas 25.
   - [x] 8.3 Verifiera slutlig grön CI.
   - [x] 8.4 Merga fas-PR.

### Fas 18.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
PR #166 merged as 2857e3f: 8/8 and 32/32. See docs/PHASE_18_JOURNEY.md.

1. [x] **Inventering och avgränsning (4/4)**
   - [x] 1.1 Inventera befintliga funktioner och undvik duplicering.
   - [x] 1.2 Dokumentera användarbehov och begränsningar.
   - [x] 1.3 Fastställ acceptanskriterier.
   - [x] 1.4 Fastställ risker och testmatris.
2. [x] **Datamodell och integritet (4/4)**
   - [x] 2.1 Definiera minsta nödvändiga datamängd.
   - [x] 2.2 Skydda gäst- och kontodata.
   - [x] 2.3 Bevara tidigare historik.
   - [x] 2.4 Verifiera bakåtkompatibilitet.
3. [x] **Grundflöde (4/4)**
   - [x] 3.1 Implementera fasens huvudflöde.
   - [x] 3.2 Hantera tomma och felaktiga värden.
   - [x] 3.3 Hantera avbrott och återstart.
   - [x] 3.4 Säkerställ tydliga användarval.
4. [x] **Personalisering (4/4)**
   - [x] 4.1 Anpassa till användarens uttryckliga val.
   - [x] 4.2 Behåll säkra standardinställningar.
   - [x] 4.3 Undvik skuldbeläggande formuleringar.
   - [x] 4.4 Gör anpassning frivillig och reversibel.
5. [x] **Offline och synk (4/4)**
   - [x] 5.1 Fungera utan nätverk när möjligt.
   - [x] 5.2 Hantera inloggning och utloggning.
   - [x] 5.3 Undvik synkkonflikter och dataförlust.
   - [x] 5.4 Undvik nya kostsamma beroenden.
6. [x] **Tillgänglighet och svenska texter (4/4)**
   - [x] 6.1 Använd tydlig svenska.
   - [x] 6.2 Granska TalkBack och fokus.
   - [x] 6.3 Granska små skärmar och stor text.
   - [x] 6.4 Granska tryckytor och kontrast.
7. [x] **Automatiska tester och CI (4/4)**
   - [x] 7.1 Testa centrala domänfall.
   - [x] 7.2 Testa fel- och avbrottsfall.
   - [x] 7.3 Testa integritet och dataseparering.
   - [x] 7.4 Verifiera obligatorisk CI.
8. [x] **Slutverifiering och merge (4/4)**
   - [x] 8.1 Dokumentera genomförd acceptans.
   - [x] 8.2 Samla kvarstående fysisk enhets-QA i fas 25.
   - [x] 8.3 Verifiera grön CI på slutlig commit.
   - [x] 8.4 Merga fas-PR.

### Fas 19.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
**Status:** Planerad, 0/8 huvudpunkter och 0/32 delpunkter verifierade. Anpassa detaljer före fasstart, inte genom löpande scope creep.

1. [ ] **Inventering och avgränsning (0/4)**
   - [ ] 1.1 Inventera befintliga funktioner och undvik duplicering.
   - [ ] 1.2 Dokumentera användarbehov och begränsningar.
   - [ ] 1.3 Fastställ acceptanskriterier.
   - [ ] 1.4 Fastställ risker och testmatris.
2. [ ] **Datamodell och integritet (0/4)**
   - [ ] 2.1 Definiera minsta nödvändiga datamängd.
   - [ ] 2.2 Skydda gäst- och kontodata.
   - [ ] 2.3 Bevara tidigare historik.
   - [ ] 2.4 Verifiera bakåtkompatibilitet.
3. [ ] **Grundflöde (0/4)**
   - [ ] 3.1 Implementera fasens huvudflöde.
   - [ ] 3.2 Hantera tomma och felaktiga värden.
   - [ ] 3.3 Hantera avbrott och återstart.
   - [ ] 3.4 Säkerställ tydliga användarval.
4. [ ] **Personalisering (0/4)**
   - [ ] 4.1 Anpassa till användarens uttryckliga val.
   - [ ] 4.2 Behåll säkra standardinställningar.
   - [ ] 4.3 Undvik skuldbeläggande formuleringar.
   - [ ] 4.4 Gör anpassning frivillig och reversibel.
5. [ ] **Offline och synk (0/4)**
   - [ ] 5.1 Fungera utan nätverk när möjligt.
   - [ ] 5.2 Hantera inloggning och utloggning.
   - [ ] 5.3 Undvik synkkonflikter och dataförlust.
   - [ ] 5.4 Undvik nya kostsamma beroenden.
6. [ ] **Tillgänglighet och svenska texter (0/4)**
   - [ ] 6.1 Använd tydlig svenska.
   - [ ] 6.2 Granska TalkBack och fokus.
   - [ ] 6.3 Granska små skärmar och stor text.
   - [ ] 6.4 Granska tryckytor och kontrast.
7. [ ] **Automatiska tester och CI (0/4)**
   - [ ] 7.1 Testa centrala domänfall.
   - [ ] 7.2 Testa fel- och avbrottsfall.
   - [ ] 7.3 Testa integritet och dataseparering.
   - [ ] 7.4 Verifiera obligatorisk CI.
8. [ ] **Slutverifiering och merge (0/4)**
   - [ ] 8.1 Dokumentera genomförd acceptans.
   - [ ] 8.2 Samla kvarstående fysisk enhets-QA i fas 25.
   - [ ] 8.3 Verifiera grön CI på slutlig commit.
   - [ ] 8.4 Merga fas-PR.

### Fas 20.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
**Status:** Planerad, 0/8 huvudpunkter och 0/32 delpunkter verifierade. Anpassa detaljer före fasstart, inte genom löpande scope creep.

1. [ ] **Inventering och avgränsning (0/4)**
   - [ ] 1.1 Inventera befintliga funktioner och undvik duplicering.
   - [ ] 1.2 Dokumentera användarbehov och begränsningar.
   - [ ] 1.3 Fastställ acceptanskriterier.
   - [ ] 1.4 Fastställ risker och testmatris.
2. [ ] **Datamodell och integritet (0/4)**
   - [ ] 2.1 Definiera minsta nödvändiga datamängd.
   - [ ] 2.2 Skydda gäst- och kontodata.
   - [ ] 2.3 Bevara tidigare historik.
   - [ ] 2.4 Verifiera bakåtkompatibilitet.
3. [ ] **Grundflöde (0/4)**
   - [ ] 3.1 Implementera fasens huvudflöde.
   - [ ] 3.2 Hantera tomma och felaktiga värden.
   - [ ] 3.3 Hantera avbrott och återstart.
   - [ ] 3.4 Säkerställ tydliga användarval.
4. [ ] **Personalisering (0/4)**
   - [ ] 4.1 Anpassa till användarens uttryckliga val.
   - [ ] 4.2 Behåll säkra standardinställningar.
   - [ ] 4.3 Undvik skuldbeläggande formuleringar.
   - [ ] 4.4 Gör anpassning frivillig och reversibel.
5. [ ] **Offline och synk (0/4)**
   - [ ] 5.1 Fungera utan nätverk när möjligt.
   - [ ] 5.2 Hantera inloggning och utloggning.
   - [ ] 5.3 Undvik synkkonflikter och dataförlust.
   - [ ] 5.4 Undvik nya kostsamma beroenden.
6. [ ] **Tillgänglighet och svenska texter (0/4)**
   - [ ] 6.1 Använd tydlig svenska.
   - [ ] 6.2 Granska TalkBack och fokus.
   - [ ] 6.3 Granska små skärmar och stor text.
   - [ ] 6.4 Granska tryckytor och kontrast.
7. [ ] **Automatiska tester och CI (0/4)**
   - [ ] 7.1 Testa centrala domänfall.
   - [ ] 7.2 Testa fel- och avbrottsfall.
   - [ ] 7.3 Testa integritet och dataseparering.
   - [ ] 7.4 Verifiera obligatorisk CI.
8. [ ] **Slutverifiering och merge (0/4)**
   - [ ] 8.1 Dokumentera genomförd acceptans.
   - [ ] 8.2 Samla kvarstående fysisk enhets-QA i fas 25.
   - [ ] 8.3 Verifiera grön CI på slutlig commit.
   - [ ] 8.4 Merga fas-PR.

### Fas 21.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
**Status:** Mergad i PR #169 som `70a2295`, head `694b888` med gron validate/rules. 8/8 och 32/32 (100 %) pa kod-/test-/dokumentationsniva; fysisk QA kvar i fas 25.

## Ändringskontrakt och källgräns

## Genomförd acceptans

1177:s rökstopp, läkemedel och graviditet samt Sluta-röka-linjens kontaktväg granskades 2026-11-15. Texterna är korta egna sammanfattningar utan doser eller effektlöften. Förmåners tidigare statiska dag-/vecka-/månadskort togs bort eftersom de inte visade verifierade individuella framsteg. Besparingskortet är bevarat. Ämnesval är tillfälliga och frivilliga; inget hälsofält, lagring, auth- eller synkanrop tillkommer. Källor är bokstavliga HTTPS-adresser utan parametrar. Misslyckat öppnande fångas och adressen går att kopiera. Befintligt kunskapstest uppdaterades och lades till ordinarie CI-svit (det ingick tidigare inte i npm test).

TypeScript och 202 tester (186 ordinarie, 10 storage, 6 migration) passerar lokalt. Källgranskning, datamodell, URL-fel och UI-kontrakt verifierade; fysisk läsordning, maximal text och extern webbläsarhantering är inte utförda och ligger kvar i fas 25. Ingen Android-build krävs för dessa JS-/textändringar.

Granska befintliga kunskapstexter och ersätt/komplettera med korta svenska sammanfattningar om beteendestöd, generella nikotinläkemedel och vårdvägar. Inga personliga doser, preparatval eller medicinska löften. Särskilda situationer (under 18, graviditet/amning) hänvisas till vårdpersonal. Inget hälsotillstånd ska samlas in eller härledas från historik.

Verifiera aktuella primärkällor före textändring: 1177:s Hjälp att sluta röka, Läkemedel för att sluta röka och nikotin/graviditet samt Sluta-röka-linjens egen kontaktsida. Visa källor och kontroll­datum i appen; läsbar innehållskopia fungerar offline, externa länkar öppnas endast av användaren. Testa källkopplingar, whitelist för URL:er, inga personuppgifter i länkar och säkra fel-/tomlägen. Fysisk läsordning/länkhantering granskas i fas 25.

1. [x] **Inventering och avgränsning (4/4)**
   - [x] 1.1 Inventera befintliga funktioner och undvik duplicering.
   - [x] 1.2 Dokumentera användarbehov och begränsningar.
   - [x] 1.3 Fastställ acceptanskriterier.
   - [x] 1.4 Fastställ risker och testmatris.
2. [x] **Datamodell och integritet (4/4)**
   - [x] 2.1 Definiera minsta nödvändiga datamängd.
   - [x] 2.2 Skydda gäst- och kontodata.
   - [x] 2.3 Bevara tidigare historik.
   - [x] 2.4 Verifiera bakåtkompatibilitet.
3. [x] **Grundflöde (4/4)**
   - [x] 3.1 Implementera fasens huvudflöde.
   - [x] 3.2 Hantera tomma och felaktiga värden.
   - [x] 3.3 Hantera avbrott och återstart.
   - [x] 3.4 Säkerställ tydliga användarval.
4. [x] **Personalisering (4/4)**
   - [x] 4.1 Anpassa till användarens uttryckliga val.
   - [x] 4.2 Behåll säkra standardinställningar.
   - [x] 4.3 Undvik skuldbeläggande formuleringar.
   - [x] 4.4 Gör anpassning frivillig och reversibel.
5. [x] **Offline och synk (4/4)**
   - [x] 5.1 Fungera utan nätverk när möjligt.
   - [x] 5.2 Hantera inloggning och utloggning.
   - [x] 5.3 Undvik synkkonflikter och dataförlust.
   - [x] 5.4 Undvik nya kostsamma beroenden.
6. [x] **Tillgänglighet och svenska texter (4/4)**
   - [x] 6.1 Använd tydlig svenska.
   - [x] 6.2 Granska TalkBack och fokus.
   - [x] 6.3 Granska små skärmar och stor text.
   - [x] 6.4 Granska tryckytor och kontrast.
7. [x] **Automatiska tester och CI (4/4)**
   - [x] 7.1 Testa centrala domänfall.
   - [x] 7.2 Testa fel- och avbrottsfall.
   - [x] 7.3 Testa integritet och dataseparering.
   - [x] 7.4 Verifiera obligatorisk CI.
8. [x] **Slutverifiering och merge (4/4)**
   - [x] 8.1 Dokumentera genomförd acceptans.
   - [x] 8.2 Samla kvarstående fysisk enhets-QA i fas 25.
   - [x] 8.3 Verifiera grön CI på slutlig commit.
   - [x] 8.4 Merga fas-PR.


### Fas 22.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)

## Ändringskontrakt

Bygg vidare på installerade Expo-notiser. Två frivilliga typer: avstämning (dagligen/veckovis måndag) och förberedelse inför risksituation (dagligen vid självvald tid, utan att spara situationstext). Tysta tider sparas lokalt; blockera aktivering om någon vald tid ligger inom fönstret. Generisk låsskärmstext utan plan, antal, hälsodata eller kontouppgifter. Inga automatiska tillståndsfrågor eller molnanrop. Befintligt önskemål/tid/frekvens läses bakåtkompatibelt. Ändrade tider kräver uttrycklig aktivering.

Använd en serialiserad schemaläggare med stabila identifierare och städning av äldre sparat ID. Hantera dubbeltryck, nekad behörighet, lagringsfel och delvis misslyckad schemaläggning. Nya inställningar är enhetslokala och neutrala över kontobyten, utan historikändring. Faktisk notisleverans, omstart, tidszonsbyte och Android-behörighet provas i fas 25; koda och testa gränserna nu.
**Status:** Mergad i PR #170 som `577558d`, head `377fb72` med gron validate/rules. 8/8 och 32/32 (100 %); fysisk QA kvar i fas 25.

## Genomförd acceptans och återstående enhetsprov

Befintlig notis-UI har ersatts av en återanvändbar komponent och en serialiserad tjänst. Valen är enhetslokala utan profil/historik. Äldre tid, frekvens och önskemål migreras; äldre meddelanden stängs av och kräver uttrycklig återaktivering. Stabila ID:n för två frivilliga typer undviker dubblering. Partiell schemaläggning städas vid fel; avstängningsfel visas och kan återförsökas. Ingen behörighetsfråga vid läsning. Låsskärmstexterna innehåller inte rökning, registreringar eller vald plan; appnamnet kan visas och detta förklaras.

Tysta tider har explicit start/slut, inklusive nattövergång och helt tyst dygn. Aktivering inom fönstret nekas. Formulärändringar blir inte aktiva förrän användaren sparar/aktiverar; tydlig status visas. Avstängning finns även efter läsfel. Svenska fel, 48 dp-ytor, expanderbara val, flexibla fält och status med polite live region granskade i kod. TypeScript och 208 tester passerar (192 ordinarie, 10 storage, 6 migration).

Inte utfört: faktisk leverans efter omstart, Androids tillstånd/batteriinställningar, tidszonsbyte, TalkBack och maximal text. Dessa kräver riktig enhet i fas 25. Ingen ny native-konfiguration eller beroende; ingen ny Android-build behövs för denna JS-ändring.

1. [x] **Inventering och avgränsning (4/4)**
   - [x] 1.1 Inventera befintliga funktioner och undvik duplicering.
   - [x] 1.2 Dokumentera användarbehov och begränsningar.
   - [x] 1.3 Fastställ acceptanskriterier.
   - [x] 1.4 Fastställ risker och testmatris.
2. [x] **Datamodell och integritet (4/4)**
   - [x] 2.1 Definiera minsta nödvändiga datamängd.
   - [x] 2.2 Skydda gäst- och kontodata.
   - [x] 2.3 Bevara tidigare historik.
   - [x] 2.4 Verifiera bakåtkompatibilitet.
3. [x] **Grundflöde (4/4)**
   - [x] 3.1 Implementera fasens huvudflöde.
   - [x] 3.2 Hantera tomma och felaktiga värden.
   - [x] 3.3 Hantera avbrott och återstart.
   - [x] 3.4 Säkerställ tydliga användarval.
4. [x] **Personalisering (4/4)**
   - [x] 4.1 Anpassa till användarens uttryckliga val.
   - [x] 4.2 Behåll säkra standardinställningar.
   - [x] 4.3 Undvik skuldbeläggande formuleringar.
   - [x] 4.4 Gör anpassning frivillig och reversibel.
5. [x] **Offline och synk (4/4)**
   - [x] 5.1 Fungera utan nätverk när möjligt.
   - [x] 5.2 Hantera inloggning och utloggning.
   - [x] 5.3 Undvik synkkonflikter och dataförlust.
   - [x] 5.4 Undvik nya kostsamma beroenden.
6. [x] **Tillgänglighet och svenska texter (4/4)**
   - [x] 6.1 Använd tydlig svenska.
   - [x] 6.2 Granska TalkBack och fokus.
   - [x] 6.3 Granska små skärmar och stor text.
   - [x] 6.4 Granska tryckytor och kontrast.
7. [x] **Automatiska tester och CI (4/4)**
   - [x] 7.1 Testa centrala domänfall.
   - [x] 7.2 Testa fel- och avbrottsfall.
   - [x] 7.3 Testa integritet och dataseparering.
   - [x] 7.4 Verifiera obligatorisk CI.
8. [x] **Slutverifiering och merge (4/4)**
   - [x] 8.1 Dokumentera genomförd acceptans.
   - [x] 8.2 Samla kvarstående fysisk enhets-QA i fas 25.
   - [x] 8.3 Verifiera grön CI på slutlig commit.
   - [x] 8.4 Merga fas-PR.

### Fas 23.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)

## Ändringskontrakt

Visa valt dagskort först, följt av två tydliga åtgärder: Registrera och SOS. Ta bort duplicerade plan-/loggkort; destinationerna finns kvar i navigationen och i fördjupningen. Behåll dashboardens sparade val och ordning för övriga kort i en valbar utfällning. Dagskortet visas först när det är valt; dolt val respekteras. Anpassningsreglaget och övriga kort behöver inte fylla första skärmen. En kort stödtext och avstämning är kvar; resestöd, längre coach och återfallsstöd samlas bakom tydlig utfällning. Rökfri underhållsvy ersätter dagskort och ska inte dubblera avstämningen.

Ingen historik, plan, auth eller lagringsmodell ändras. Granska nollmål, ny användare, över mål, ofullständig avstämning och underhållsläge. Fysisk skrollängd, maximal text och TalkBack verifieras i fas 25; kod- och renderstruktur provas nu. Inga native-beroenden.
**Status:** Mergad i PR #171 som `3a05bfc`, head `163a1eb` med grön validate/rules. 8/8 och 32/32 (100 %); fysisk QA kvar i fas 25.

## Genomförd acceptans

Valt dagskort eller underhållskort visas före Registrera och SOS. Min plan/Min logg har tagits bort som duplicerade snabbkort men destinationerna finns kvar. Dashboardens övriga kort och editor finns bakom en 48 dp-utfällning; sparad ordning bevaras där, liksom dolt dagskort. Långa resestöd-/coach-/återfallstexter och statistiklänk finns bakom Stöd och fördjupning. Kort uppmuntran och avstämning finns kvar utan dubblering i underhållsläge. Ofullständig avstämning förblir möjlig att bekräfta. Framtida röksug samma dag utesluts också från coachen. Kontoidentitet återställer öppet fördjupningsläge.

Faktiska React-renderingar med plattformsadapter verifierar ordning, kollapsade detaljer, noll/över mål, dolt dagskort, ofullständig avstämning och underhåll utan dubbel avstämning. TypeScript och 212 tester passerar (196 ordinarie, 10 storage, 6 migration). Ingen ändring av plan, historik, auth, synk eller nya beroenden. Native Android-build behövs inte. Flexibla radbredder, brytande text och dynamisk SVG granskas statiskt; fysisk skrollängd, liten skärm, TalkBack och maximal text ligger kvar i fas 25. Renderstrukturtest ersätter inte dessa enhetsprov.

1. [x] **Inventering och användarmål (4/4)**
   - [x] 1.1 Kartlägg befintliga skärmar och flöden.
   - [x] 1.2 Identifiera information som konkurrerar om uppmärksamhet.
   - [x] 1.3 Definiera tre viktigaste förstagångsuppgifter.
   - [x] 1.4 Fastställ acceptanskriterier och avgränsning.
2. [x] **Informationshierarki (4/4)**
   - [x] 2.1 Definiera tydligt huvudfokus.
   - [x] 2.2 Flytta sekundär information till rätt vy.
   - [x] 2.3 Ta bort duplicerade navigationsvägar.
   - [x] 2.4 Behåll åtkomst till fördjupning.
3. [x] **Primära användarflöden (4/4)**
   - [x] 3.1 Gör registrering tydlig.
   - [x] 3.2 Gör SOS lätt att hitta.
   - [x] 3.3 Gör planval lätt att förstå.
   - [x] 3.4 Visa nästa relevanta steg.
4. [x] **Tillstånd och innehåll (4/4)**
   - [x] 4.1 Hantera helt ny användare.
   - [x] 4.2 Hantera tom historik och nollmål.
   - [x] 4.3 Hantera svår dag utan skuldbeläggning.
   - [x] 4.4 Använd korta begripliga svenska texter.
5. [x] **Visuell design (4/4)**
   - [x] 5.1 Använd konsekvent typografi.
   - [x] 5.2 Behåll tydlig knapphierarki.
   - [x] 5.3 Begränsa skroll och visuell täthet.
   - [x] 5.4 Granska olika skärmstorlekar.
6. [x] **Tillgänglighet och kontroll (4/4)**
   - [x] 6.1 Granska TalkBack-ordning.
   - [x] 6.2 Granska stora textstorlekar.
   - [x] 6.3 Granska tryckytor och kontrast.
   - [x] 6.4 Gör hjälp och tips frivilliga.
7. [x] **Tester (4/4)**
   - [x] 7.1 Testa huvudflöden och tillstånd.
   - [x] 7.2 Testa databevarande och gästläge.
   - [x] 7.3 Testa navigering och avbrott.
   - [x] 7.4 Verifiera CI på aktuell commit.
8. [x] **Avslut (4/4)**
   - [x] 8.1 Dokumentera genomförd acceptans.
   - [x] 8.2 Flytta bred fysisk enhets-QA till fas 25.
   - [x] 8.3 Verifiera slutlig grön CI.
   - [x] 8.4 Merga fas-PR.

### Fas 24.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)

## Ändringskontrakt

Behåll fyra steg, alla tre planvägar, gästläge och befintlig frivillig kontoanslutning. Ersätt automatiskt växlande välkomsttext med stabil kort introduktion. Basnivå anges uttryckligen; paketstorlek 20 och pris 0 är öppet redovisade standardvärden i frivillig ekonomidel. Lugn standardtakt med valbar annan takt. Validera fält innan nästa steg; behåll inmatning vid Tillbaka. Ingen befintlig historik får raderas när profil skapas. Kontoval och synkförklaring ska finnas kvar.

Lägg diskreta valbara tips i registrering, SOS, plan och statistik med Läsa/stänga och Visa inte igen. Endast avvisade tips-ID:n sparas lokalt per gäst/konto via befintlig preferenstjänst; aldrig registreringar eller medicinska slutsatser. Fel vid sparning ska vara återförsökbara. Tips ska inte täcka innehåll eller registrera något. Verifiera nollnivå, tomma/ogiltiga tal, datum, data-/kontoisolering, bakåtnavigering och frivillig hjälp. Fysisk TalkBack/tangentbord/Safe Area kvar i fas 25.
**Status:** Lokala kontroller passerar. 1/8 huvudpunkter (12,5 %) och 6/32 delpunkter (18,75 %); kodpunkter inväntar CI.

## Genomförd acceptans

Fyra steg och alla planval är kvar. Välkomsttexten roterar inte längre och stor logobild visas bara på första steget. Lugn standardtakt kan ändras via utfällning. Endast basnivå behöver anges; frivillig ekonomidel har öppna standarder (20 per paket, pris 0 utan besparing). Tidigare exempelpris 85 används inte som om det vore användarens eget. Tomma tal och exponent-/hexformat accepteras inte som verkliga uppgifter. Nollnivå och nollpris stöds. Fel före nästa steg visas på svenska; Tillbaka behåller värden. Stegindikator har tillgängligt värde och radioval använder checked.

Profilskapandet har ändrats från ersättning av hela Data med EMPTY till en funktion som bevarar historik och inte ersätter befintlig profil. Konto-/gästval, synkförklaring och samtyckesflöde är kvar. Fyra diskreta utfällbara tips finns i respektive register-/SOS-/plan-/statistikvy. Endast avvisade ID:n sparas per identitet; sparfel visas med återförsök. Inga registreringar eller molnanrop skapas av tips.

TypeScript och 218 tester passerar (202 ordinarie, 10 storage, 6 migration). Testar talgränser, datum, oförändrade historikreferenser, oförändrad befintlig plan, preferensisolering och faktiska knapphanterare för framåt/bakåt. Fysisk TalkBack, stora texter, tangentbord, Safe Area och små skärmar kvarstår i fas 25. Kodgranskning av flexibel layout och 48 dp ersätter inte enhetsprov. Ingen ny Android-build behövs för JS-ändringarna.

1. [x] **Inventering och användarmål (4/4)**
   - [x] 1.1 Kartlägg befintliga skärmar och flöden.
   - [x] 1.2 Identifiera information som konkurrerar om uppmärksamhet.
   - [x] 1.3 Definiera tre viktigaste förstagångsuppgifter.
   - [x] 1.4 Fastställ acceptanskriterier och avgränsning.
2. [ ] **Informationshierarki (0/4)**
   - [ ] 2.1 Definiera tydligt huvudfokus.
   - [ ] 2.2 Flytta sekundär information till rätt vy.
   - [ ] 2.3 Ta bort duplicerade navigationsvägar.
   - [ ] 2.4 Behåll åtkomst till fördjupning.
3. [ ] **Primära användarflöden (0/4)**
   - [ ] 3.1 Gör registrering tydlig.
   - [ ] 3.2 Gör SOS lätt att hitta.
   - [ ] 3.3 Gör planval lätt att förstå.
   - [ ] 3.4 Visa nästa relevanta steg.
4. [ ] **Tillstånd och innehåll (0/4)**
   - [ ] 4.1 Hantera helt ny användare.
   - [ ] 4.2 Hantera tom historik och nollmål.
   - [ ] 4.3 Hantera svår dag utan skuldbeläggning.
   - [ ] 4.4 Använd korta begripliga svenska texter.
5. [ ] **Visuell design (0/4)**
   - [ ] 5.1 Använd konsekvent typografi.
   - [ ] 5.2 Behåll tydlig knapphierarki.
   - [ ] 5.3 Begränsa skroll och visuell täthet.
   - [ ] 5.4 Granska olika skärmstorlekar.
6. [ ] **Tillgänglighet och kontroll (0/4)**
   - [ ] 6.1 Granska TalkBack-ordning.
   - [ ] 6.2 Granska stora textstorlekar.
   - [ ] 6.3 Granska tryckytor och kontrast.
   - [ ] 6.4 Gör hjälp och tips frivilliga.
7. [ ] **Tester (0/4)**
   - [ ] 7.1 Testa huvudflöden och tillstånd.
   - [ ] 7.2 Testa databevarande och gästläge.
   - [ ] 7.3 Testa navigering och avbrott.
   - [ ] 7.4 Verifiera CI på aktuell commit.
8. [ ] **Avslut (2/4)**
   - [x] 8.1 Dokumentera genomförd acceptans.
   - [x] 8.2 Flytta bred fysisk enhets-QA till fas 25.
   - [ ] 8.3 Verifiera slutlig grön CI.
   - [ ] 8.4 Merga fas-PR.

### Fas 25.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
**Status:** Planerad, 0/8 huvudpunkter och 0/32 delpunkter verifierade. Checklista fryses vid fasstart; nya idéer läggs i backlog i stället för att förlänga en aktiv fas.

1. [ ] **Testplan (0/4)**
   - [ ] 1.1 Samla uppskjutna testfall från faser 8–17.
   - [ ] 1.2 Fastställ enhetsmatris.
   - [ ] 1.3 Dokumentera PASS/FAIL och testad commit.
   - [ ] 1.4 Prioritera blockerande fel.
2. [ ] **Android-regression (0/4)**
   - [ ] 2.1 Testa onboarding och planer.
   - [ ] 2.2 Testa SOS, historik och statistik.
   - [ ] 2.3 Testa PNG-delning och widgets.
   - [ ] 2.4 Testa Google-inloggning och notiser.
3. [ ] **Enheter och tillgänglighet (0/4)**
   - [ ] 3.1 Testa Safe Area och systemfält.
   - [ ] 3.2 Testa små/stora skärmar och text.
   - [ ] 3.3 Testa TalkBack och tangentbord.
   - [ ] 3.4 Testa navigering och avslutsdialog.
4. [ ] **Synk och integritet (0/4)**
   - [ ] 4.1 Testa offline och gästläge.
   - [ ] 4.2 Testa tvåenhetssynk och konflikter.
   - [ ] 4.3 Testa kontobyten.
   - [ ] 4.4 Testa kontoradering.
5. [ ] **Säkerhet (0/4)**
   - [ ] 5.1 Granska Firestore-regler.
   - [ ] 5.2 Verifiera negativa behörighetstester.
   - [ ] 5.3 Granska datalagring och loggar.
   - [ ] 5.4 Åtgärda blockerande säkerhetsfel.
6. [ ] **Play Store (0/4)**
   - [ ] 6.1 Färdigställ integritetspolicy.
   - [ ] 6.2 Färdigställ Data safety.
   - [ ] 6.3 Färdigställ butikstexter och skärmbilder.
   - [ ] 6.4 Verifiera aktuell Play-policy.
7. [ ] **Release (0/4)**
   - [ ] 7.1 Bygg signerad release.
   - [ ] 7.2 Verifiera release på Android.
   - [ ] 7.3 Verifiera alla obligatoriska CI.
   - [ ] 7.4 Säkerställ support och återställningsplan.
8. [ ] **Avslut (0/4)**
   - [ ] 8.1 Dokumentera slutacceptans.
   - [ ] 8.2 Åtgärda blockerande regressioner.
   - [ ] 8.3 Verifiera godkända releasegrindar.
   - [ ] 8.4 Publicera först efter uttryckligt lanseringsbeslut.

### Fas 26.0 – fast checklista (8 huvudpunkter × 4 delpunkter = 32)
**Status:** Planerad, 0/8 huvudpunkter och 0/32 delpunkter verifierade. Checklista fryses vid fasstart; nya idéer läggs i backlog i stället för att förlänga en aktiv fas.

1. [ ] **Driftinventering (0/4)**
   - [ ] 1.1 Samla feedbackkanaler.
   - [ ] 1.2 Fastställ supportansvar.
   - [ ] 1.3 Fastställ kostnadsgränser.
   - [ ] 1.4 Fastställ integritetspolicy för felrapporter.
2. [ ] **Stabilitet (0/4)**
   - [ ] 2.1 Prioritera reproducerbara buggar.
   - [ ] 2.2 Följ upp krascher integritetssäkert.
   - [ ] 2.3 Verifiera regressioner.
   - [ ] 2.4 Håll releasekanal uppdaterad.
3. [ ] **Användarfeedback (0/4)**
   - [ ] 3.1 Samla förbättringsförslag.
   - [ ] 3.2 Prioritera tillgänglighet.
   - [ ] 3.3 Prioritera verkliga användarproblem.
   - [ ] 3.4 Undvik onödiga notiser.
4. [ ] **Androidunderhåll (0/4)**
   - [ ] 4.1 Uppdatera beroenden säkert.
   - [ ] 4.2 Följ Android-policy.
   - [ ] 4.3 Följ Play Store-policy.
   - [ ] 4.4 Verifiera ny releasebuild.
5. [ ] **Framtida funktioner (0/4)**
   - [ ] 5.1 Utvärdera widgetförbättringar.
   - [ ] 5.2 Utvärdera dashboard.
   - [ ] 5.3 Utvärdera språkstöd.
   - [ ] 5.4 Utred AI endast med kostnads-/integritetsbeslut.
6. [ ] **Dataskydd (0/4)**
   - [ ] 6.1 Granska loggning.
   - [ ] 6.2 Granska kontoradering.
   - [ ] 6.3 Granska synk.
   - [ ] 6.4 Verifiera dataminimering.
7. [ ] **Tester (0/4)**
   - [ ] 7.1 Kör regression per release.
   - [ ] 7.2 Verifiera CI.
   - [ ] 7.3 Verifiera relevanta enheter.
   - [ ] 7.4 Dokumentera release notes.
8. [ ] **Avslut (0/4)**
   - [ ] 8.1 Sammanfatta första underhållscykeln.
   - [ ] 8.2 Prioritera nästa roadmap.
   - [ ] 8.3 Verifiera slutlig grön CI.
   - [ ] 8.4 Merga fas-PR.

## UX- och kvalitetskrav som gäller samtliga kommande faser
**Syfte:** En komplett app ska upplevas enkel, inte innehålla flest möjliga funktioner. Detta är tvärgående acceptanskrav inom befintliga faser, inte nya öppna checklistpunkter eller extra PR:er.

### Första minuten och tydlig återkoppling (faser 23–24)
- En ny användare ska förstå vad appen hjälper till med, hur dagens mål fungerar och var registrering/SOS finns utan att läsa långa instruktioner.
- Visa en tydlig och omedelbar bekräftelse efter registrering, ångring och sparad planändring; undvik dubbla tryck och osäkerhet om något sparats.
- Använd korta, konsekventa ord för **registrerat idag**, **kvar av dagsmålet**, **rökfri tid** och **uppskattade besparingar**. Förklara siffror vid behov utan att överbelasta startsidan.
- Ha begripliga tomlägen när användaren ännu inte har data. Visa inte diagram eller coachinsikter som antyder att saknade registreringar betyder noll cigaretter.
- Visa bara en tydlig primär åtgärd per vy; sekundära alternativ får vara tillgängliga men visuellt underordnade.

### Förtroende, kontroll och tillförlitlighet (faser 16.4, 18–22 och 25)
- Allt användaren registrerar ska få begriplig sparstatus; fel vid lokal lagring eller molnsynk får inte döljas bakom ett skenbart lyckat resultat.
- Bekräfta destruktiva handlingar och erbjud ångra där det är säkert. Inga oavsiktliga dubbla registreringar, förlorade formulärvärden eller tysta överskrivningar.
- Förklara skillnaden mellan **lokalt sparat** och **synkat till konto** utan att kräva konto för kärnfunktionerna.
- Behåll appens viktigaste funktioner offline. När nätverk saknas ska användaren förstå vad som fungerar och vad som väntar på synk.
- Alla påminnelser, tips och anpassningar ska vara frivilliga, gå att stänga av och respektera användarens val. Undvik notisstress och skuldskapande streaks.
- Före lansering: kontrollera tillgängliga stödvägar, källor, medicinska begränsningar och tydliga integritetsval. Appen får inte utlova garanterat rökstopp.

### Tillgänglig enkelhet (faser 16.4, 23–25)
- Minimera antal tryck för vanliga uppgifter: registrera, ångra, öppna SOS och se dagens mål.
- Samma ikon, knapptext och interaktionsmönster ska betyda samma sak i hela appen.
- Stöd Androids tillbaka-gest, Safe Area, tangentbord, små skärmar, stora textstorlekar och TalkBack utan att gömma kritiska knappar.
- Testa både ny användare, användare som trappar ned och användare som redan är rökfri. Låt stödet ändra fokus utan att tvinga fram ny onboarding.
- Följ upp kvalitetsmålet med tydliga scenariotester i fas 25: första registrering, akut röksug, planändring, offline, återfall och återgång efter längre uppehåll.

### Prioriteringsregel för nya idéer
- **P0:** säkerhet, dataintegritet, trasiga kärnflöden och vilseledande information – åtgärdas före merge.
- **P1:** användbarhet som direkt påverkar rökstoppsresan, tillgänglighet eller begriplighet – planeras i befintlig relevant fas.
- **P2:** extra visualiseringar, animationer, avancerade inställningar och kosmetik – först när kärnupplevelsen är stabil.
- Lägg inte till nya faser eller utöka fasta 8×4-checklistor för små förbättringar. Registrera nya idéer i backlog och avgör om de verkligen motiverar en separat fas.

## Princip för kommande faser
- Fasordning: 16.1 → 16.2 → 16.3 → 16.4 → 16.5 → 16.6 → 16.7 → 17.0 (delningskort) → 18.0–22.0 (beteendestöd och långsiktig rökfrihet) → 23.0 (förenklad startsida) → 24.0 (vägledd onboarding) → 25.0 (slutlig QA/Play) → 26.0 (efter lansering) → 27.0 (premium UI/UX och teman) → 28.0 (profil och organiserade inställningar) → 29.0 (fristående Preview och OTA) → 30.0 (releasepolering) → 31.0 (Android E2E) → 32.0 (arkitektur och underhåll).
- En fas = en PR med **fast åttapunktschecklista och fyra fasta delpunkter per huvudpunkt** (32 totalt). Räkna bara verifierat klart efter relevanta tester och CI.
- Ändra inte fasens mål eller nämnare under arbetet utan uttryckligt beslut. Nya önskemål läggs i kommande fas eller backlog. Samla relaterade förbättringar i meningsfulla commits; undvik en PR per småfix.
- Fas 25 är den slutliga manuella Android-/BrowserStack-/TalkBack-/Safe Area- och säkerhetsgrinden. Blockerande säkerhets- och datafel får aldrig skjutas upp.
- Förbered gärna faser i en samlad roadmap-PR, men påbörja inte flera parallella funktions-PR:er.

## Hur AI ska använda denna fil
1. Läs `AI_WORKFLOW.md` och denna masterplan, kontrollera aktiv PR, senaste commit och CI.
2. Fortsätt **enbart i den aktiva fasens PR**. Följ dess fasta checklista och dokumentera commits.
3. Efter användarens bekräftelse om grönt CI: gör nästa relevanta commit **innan** du rapporterar ny checklista.
4. Uppdatera fasstatus här först när fasen är klar, verifierad och mergad. För ändringar i omfattning: dokumentera beslut och skäl i git.
5. Behåll denna fil i repot även när chattar byts ut, så att nästa AI kan fortsätta utan att gissa.

### Fas 13.0 – inventering av befintligt stöd

- `src/screens/BenefitsScreen.tsx`: sparade pengar och generella milstolpar, men ingen faktabaserad kunskapsbank eller källhänvisning ännu.
- `src/screens/SOSScreen.tsx` och `src/data/sosIdeas.ts`: korta, praktiska råd om röksug och vanor; dessa ska återanvändas utan att skapa motstridiga instruktioner.
- `src/screens/HomeScreen.tsx` och `src/screens/PlanScreen.tsx`: stöd efter svåra dagar och anpassning av nedtrappning finns redan.
- Nästa steg: skapa en tydlig svensk kunskapsdel med sakliga, källbelagda texter och separata, verifierade stödresurser. Undvik medicinska löften, kontokrav och extern spårning.

### Fas 13.0 – slutgranskning

- Kunskap om nikotinberoende, röksug, abstinens och svåra dagar finns i befintliga fördelar-skärmen.
- 1177 och Sluta-röka-linjen nås via externa HTTPS-länkar; inga individuella registreringar ingår i länkarnas URL:er.
- Informationen är allmän och innehåller en tydlig medicinsk begränsning; externa uppgifter och öppettider bör kontrolleras vid behov.
- Inget konto, nya behörigheter eller nya native-paket krävs för att läsa innehållet.
- Automatiska tester för innehåll, länkar, tillgänglighet och kontofri åtkomst finns i `tests/knowledgeContent.test.cjs`.
- CI var grön för `e0124d7`; denna dokumentationsändring kräver ny grön CI före merge. Bred manuell Android-QA kvarstår i fas 25.

### Fas 14.0 – inventering av befintlig coach

- `src/screens/HomeScreen.tsx`: dagsberoende uppmuntran, stöd vid överskridet mål, historikbevarande råd och sammanställning av självrapporterade röksugstriggers. Råden bygger redan på lokala uppgifter, men triggeranalysen visas bara vid en svår dag.
- `src/screens/SOSScreen.tsx` och `src/data/sosIdeas.ts`: praktiska tips för stress, måltider, sociala situationer och vanor samt stöd för att utvärdera hur hjälpsam en strategi var.
- `src/screens/PlanScreen.tsx`: stöd för att ändra takt, fortsätta eller starta om en nedtrappning utan att förlora historik.
- `src/screens/BenefitsScreen.tsx`: allmän kunskap och svenska stödresurser, inte personliga behandlingsråd.
- Nästa steg: samla begränsad, transparent lokal coachlogik som kan använda tidigare självrapporterade röksug och hjälpsamma strategier utan att göra medicinska förutsägelser. Behåll generiska råd när data saknas och undvik att upprepa känslig information i notiser.

### Fas 15.0 – inventering och integritetsgränser

- `src/screens/ProfileScreen.tsx` visar kontostatus och lokal resa; inga offentliga profiler eller sociala flöden finns i den granskade skärmen.
- `src/screens/SettingsScreen.tsx` hanterar lokala påminnelser och planinställningar, inte social delning.
- Befintlig molnsynk och konto är för personlig data, inte ett socialt nätverk. Ny delning får aldrig utgå från att inloggning innebär samtycke till publicering.
- Välj en kontofri, frivillig funktion först: användaren kan själv skapa en neutral stödtext och uttryckligen dela den via telefonens delningsfunktion, utan automatiskt infogade rökregistreringar, mål, datum, kontoidentifierare eller historik.
- Undvik serverlagring, kontakter, nya molnregler, sociala flöden och pushmeddelanden till tredje part i denna fas. Granska text, avbrytbarhet, tillgänglighet och regressionstester innan merge.
- En äldre profilgenväg nämner fortfarande JSON-kopia; detta är en separat konsekvens av tidigare beslut att inte använda JSON-backup och bör rättas i lämpligt UI-steg.

### Fas 15.0 – beslut: säker och frivillig delning

1. **Ingen automatisk delning.** Endast ett uttryckligt tryck på knappen `Dela ett stödmeddelande` får öppna telefonens vanliga delningsdialog. Ingen kontakt eller mottagare väljs av appen.
2. **Förvald text utan persondata.** Texten ska vara generell och positiv, utan namn, e-post, rökvanor, antal cigaretter, datum, mål, SOS-historik eller andra användaruppgifter. Texten får granskas i systemets delningsdialog innan mottagaren väljs.
3. **Kontofri och frivillig.** Funktionen ska vara tillgänglig i gästläge, utan Firebase-inloggning, kontakter-behörighet eller ny backend. Avbrytande får inte ändra appens data.
4. **Ingen spårning.** Inga analytics-händelser, delningsloggar, nya push-notiser eller externa AI-tjänster. Appen ska inte kunna se vem som tar emot meddelandet.
5. **Tydlig avsändare och gräns.** Gränssnittet ska förklara att användaren väljer mottagare och att meddelandet lämnar appen först efter användarens eget val. Delningsappen kan ha egna integritetsvillkor.
6. **Testkrav.** Automatiska tester ska säkerställa att den förvalda texten är statisk, att den inte interpolerar användardata och att funktionen inte kräver konto. Androids delningsdialog testas manuellt i fas 25.

### Fas 16.0 – första gränssnittsinventering

- `src/screens/ProfileScreen.tsx`: profilens snabbåtkomst visar fortfarande `Säkerhetskopiering`, `Molnstatus och JSON-kopia` och `Exportera och skydda din historik`, trots beslutet att inte använda JSON-export som säkerhetskopia. Detta ska rättas så att genvägen beskriver kontosynk, inte export.
- `src/screens/ProfileScreen.tsx`: den nya frivilliga delningsfunktionen har explicit tryckhändelse, skärmläsaretikett och informativ text; kontrollera layout med stor text i fas 25.
- `src/screens/SettingsScreen.tsx`: påminnelseinställningar hanterar sparad tid, behörighet och schemalagd notis. Vid polering ska asynkrona statusuppdateringar och feltexter kontrolleras utan att ändra schemaläggningens logik.
- `src/screens/HomeScreen.tsx`: hemvyn innehåller dagsprogression och personliga coachråd. Kontrollera beräkningskostnad/omrendering innan optimering; undvik prestandaändringar utan belägg.
- Nästa konkreta åtgärd: rätta den föråldrade profilgenvägen, därefter skärmläsar-/textstorleksgranskning och riktade tester.

### Fas 16.0 – uppdaterat delningsmål (användarönskemål)

- Ersätt den generiska uppmuntringsdelningen med **frivillig delning av dagens framsteg som en snygg bild, liknande en skärmbild**, med kort positiv text om att det går bra. Bilden ska vara ett separat utformat delningskort, inte en skärmbild av hela appen.
- Visa en **förhandsgranskning** och låt användaren välja att dela eller avbryta. Dela endast dagens framsteg som användaren uttryckligen godkänner; inga namn, e-postadresser, historik, kontouppgifter eller andra skärmelement ska följa med.
- Undvik överdrivna hälsopåståenden. Anpassa positiv text till faktiska framsteg; även en svårare dag ska få ett respektfullt, icke-skuldbeläggande budskap.
- Utred lämplig befintlig bildgenerering/delning i Expo och om ett native-beroende eller Android-rebuild krävs innan implementation. Lägg till tester för valda fält och frivilligt samtycke. Androids systemdelning och bildformat testas manuellt i fas 25.
- Denna ändring ersätter den tidigare planen om enbart neutral textdelning; tidigare fas 15 förblir avslutad, och vidareutvecklingen sker i fas 16.0.

### Fas 16.0 – teknisk inventering av delningsbild

- Befintliga beroenden inkluderar `react-native-svg` men **inte** `react-native-view-shot`, `expo-sharing` eller `expo-file-system` i `package.json`. `Share.share` i React Native delar text/URL, inte en renderad vy som PNG på Android.
- För en verklig delbar bild bör ett separat, dataavgränsat React Native-kort renderas och fångas till PNG via `react-native-view-shot`; delning av bildfilen bör ske via `expo-sharing` med ett temporärt URI. Kontrollera versioner som stöds av installerad Expo SDK 58 före tillägg och låt CI avgöra TypeScript/Metro-kompatibilitet.
- Nya native-moduler kräver **ny Android development build** efter installation. Den befintliga `Share.share`-funktionen får ligga kvar tills bilddelning fungerar, så att ingen trasig knapp släpps.
- Delningskortets datamodell ska vara explicit begränsad till dagens antal och dagens mål, med kort neutral/positiv text baserad på dessa värden. Användaren ska kunna förhandsgranska, godkänna och avbryta. Ingen skärmbild av hela skärmen och inga namn, e-postadresser eller historik.
- Testa rena formatteringsfunktioner med gränsfall (0, över målet, ogiltiga mål), avbrytande, samt att endast godkända fält används i bildkortet. Verifiera bildexport och Android-delning manuellt i fas 25.

### Fas 16.0 – huvudchecklista och kvarstående acceptans (PR #156)

Fasens **åtta fasta huvudpunkter** återges här utan att ändra nämnaren eller hitta på retroaktiva delpunkter. En numrerad underchecklista fastställdes inte när fasen startade; detta är en avvikelse från `AI_WORKFLOW.md` och delpunktsprocent redovisas därför inte som verifierad. PR-beskrivningen ska ha samma status.

1. [x] Aktivera fas 16 efter fas 15.
2. [x] Inventera gränssnitt och prestandarisker.
3. [ ] Slutgranska navigering och användartexter. Profilens synkgenväg och tryckyta till planen har förbättrats, men helhetsgranskningen är inte dokumenterat klar.
4. [ ] Slutgranska skärmläsare, stora textstorlekar och tryckytor. Profil och PNG-flöde har förbättrats; manuell Android-verifiering flyttas till fas 25.
5. [ ] Slutgranska onödiga omrenderingar och responsivitet. SVG-kortet är memoiserat och profilens snabbgenvägar är stabila; granskning av övriga skärmar återstår.
6. [ ] Slutgranska språk och felmeddelanden. Svenska delnings- och synktexter är justerade; övriga skärmar återstår.
7. [x] Automatiska regressionstester för PNG-delning och integritet.
8. [ ] Slutlig CI-verifiering och merge.

**Verifierat:** 3/8 huvudpunkter (37,5 %). **Delpunkter:** inte mätbara utan tidigare fastställd underchecklista; skapa inte en ny nämnare utan uttryckligt beslut. Senaste verifierade gröna commit före denna dokumentationsuppdatering: `34c1e5e` (båda CI-workflows).

**Fas 17, manuellt på Android:** PNG-export och systemdelning efter ny native-build med `expo-sharing`, TalkBack, maximal systemtextstorlek, olika skärmstorlekar och fullständig regressionskontroll. Inga manuella tester är markerade godkända. Säkerhetskritiska blockerare får inte skjutas upp.

### Fas 16.0 – verifieringsläge inför slutgranskning

- CI för `406d620` är grön i båda obligatoriska arbetsflödena (`Validate Smoke Less 6` och `Firestore rules emulator`). Detta verifierar automatiska tester och byggets kontroller, **inte** Androids faktiska bilddelning.
- Profilens synkgenväg beskriver nu kontosynk utan JSON-backup. Delningskortet har svenska instruktioner, anpassad layout, skärmläsaretikett, felstatus och memoiserad SVG-rendering.
- Bildexporten har skydd mot ändrade dagsvärden, gammal export och förhandsgranskning som stängts eller öppnats igen under ett väntande asynkront anrop. Tillhörande regressionstester finns i `tests/dailyShareCard.test.cjs`.
- **Kvar:** Kontrollera faktisk PNG-export och systemdelning på Android med en ny native-build eftersom `expo-sharing` tillkommit. Bred manuell TalkBack-/stor-text-/enhetsregression är fortsatt öppen i fas 25.0 enligt teststrategin.
- Fas 16.0 markeras inte mergad i statusöversikten förrän PR #156 är avslutad och dess sista commit har grön CI.

### Fas 16.0 – samlad teknisk slutgranskning efter commit 23a4234

- **Navigering och texter (punkt 3, öppen):** Profilens planrad och snabbgenvägar har fulla tryckytor och korrekta synktexter. Hemvyns snabbknappar, statistikgenväg och dagliga avstämning har tydliga tillgänglighetsetiketter. Kvar är en sammanhållen kontroll av andra skärmars navigering och användartexter.
- **Tillgänglighet (punkt 4, öppen):** TalkBack-etiketter och status för PNG-export, påminnelser och hemvyn är förbättrade; hemvyns statistikgenväg har minst 48 dp tryckyta. Layouten för dagens framsteg och rubrik kan brytas vid smala skärmar. Faktisk TalkBack- och maximal textstorleks-QA på Android görs i fas 25, inte som ett påstått genomfört test här.
- **Prestanda och responsivitet (punkt 5, öppen):** Hemvyn sammanställer röksugshistoriken i en enda genomgång, och PNG-kortet är memoiserat. Renderfasens ref-mutationer i profilens PNG-flöde är borttagna. Kvar är slutlig genomgång av övriga skärmars renderbeteende och layout.
- **Språk och felmeddelanden (punkt 6, öppen):** Svenska fel- och statusmeddelanden för PNG-delning och påminnelser har förbättrats; ett sent delningsfel visas inte efter att förhandsgranskningen stängts. Kvar är granskning av andra skärmars meddelanden.
- **Verifieringsgräns:** Gröna GitHub-kontroller på `23a4234` verifierar automatiska kontroller, inte native-delning på Android. Native-build och manuell enhetstestning följer efter merge i fas 25. Inga öppna huvudpunkter markeras klara utan återstående kodgranskning.


**Riktad QA 2026-11-16:** Två syntetiska konton har provats i signerad Preview build 3: Android-inloggning, avböjd gästkopiering, separat onboarding/historik, molnsparning och B:s kallstart. Kanonisk serverjämförelse visar A oförändrat vid B:s andra skrivning. Se PHASE_25_QA_RESULTS.md för avgränsningar. Native kontoradering, tvåenhetsmatris och offentlig distributionsacceptans kvarstår; fasta checklistor ändras inte.

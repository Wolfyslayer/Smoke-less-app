# Smoke Less – produktrevision och prioriterad mikro-roadmap

Datum: 2026-12-03. Status: **planeringsunderlag, inga nya funktioner implementerade**. Ägarens beställning: inventera app och öppna PR:er, förbättra befintliga funktioner före onödig expansion, matcha den nya Smoke Less-webbplatsen, behåll progresscirkeln och den uppskattade profilen, gör anpassningen av Hem bättre och håll varje fas liten för att hushålla med AI-usage.

**Ägarbeslut 2026-12-03 (senare än revisionen):** Ägaren arbetar redan med en redesign av appen. Fas 33.1–33.6 pausas som separat utvecklingsuppdrag och är inte i den aktiva körordningen. Designkontraktet och tidigare fynd sparas som referens, inte som en beställning att göra om designen igen. Inga parallella design-PR:er. Efter redesignen granskas aktuell kod och endast kvarvarande funktionella brister återaktiveras (fast progressring, kortordning, sparning/återhämtning m.m.). Övriga fasers visuella delar är också villkorade: återanvänd den nya designen och gör bara funktionella ändringar eller rätta verifierade fel. Faser som helt uppfylls av redesignen tas ur aktiv backlog med evidens; de markeras inte som klara utan verifiering. Säkerhet, integration, dataintegritet och releasegrindar kvarstår.

## 1. Källor, omfattning och begränsningar

- [main 94a4760](https://github.com/Wolfyslayer/Smoke-less-app/tree/94a47600cfe3cb20380f91b3f18ceaea414e36cf) och [integrerad kandidat 87100e3](https://github.com/Wolfyslayer/Smoke-less-app/tree/87100e3e1cc02e01122cc94996290cf66e53fcf5): fullständiga rekursiva filträd (ej trunkerade), riktad läsning av centrala skärmar, routes, modell, dashboard, registrering, navigation, tema, notiser, releasekonfiguration och testkörningens skript.
- Alla åtta öppna PR:ers metadata, beskrivningar och filändringslistor; jämförelse mellan main, #184 och build 3; tidigare acceptansunderlag i CODEX_CONTINUATION, AI_WORKFLOW och MASTER_ROADMAP. PR-beskrivningar är rapporterad evidens, inte nya egna testresultat.
- Webbdesign: [webb-main acd8d3e](https://github.com/Wolfyslayer/Smoke-less-website/tree/acd8d3e1a44b4c4b7b8a476f79bdd9ae9be6e727), src/app-inspired.css, src/styles.css, src/ui-geometry.css. Färgerna överlappar redan appens tokens; layout och komponentkomposition måste alltså förändras, inte bara paletten.
- Granskning på GitHub, inte full rad-för-rad säkerhetsrevision eller körning av appen. Lokal kloning var inte tillgänglig. Inte alla enskilda test-, server-, plugin- och diff-filer har lästs i sin helhet. Inga nya tester, emulatorprov, produktionskontroller eller visuella skärmbilder har utförts. När ett fynd är en hypotes eller ett förslag anges det uttryckligen.
- Båda obligatoriska workflows (Validate Smoke Less 6, Firestore rules emulator) rapporterade success på exakt 87100e3 vid läsning. Detta intygar inte fysisk QA eller denna dokumentations-PR:s CI. Verifiera igen innan arbete.

## 2. Versionsläget – P0

#184 är 81 commits före och 2 efter main; jämförelsen visar 266 ändrade filer. Main-only-ändringarna från gemensam bas 1bc291d är scripts/private-beta-ota.cjs och tests/privateBetaOtaPublication.test.cjs. Bevara dem uttryckligen och testa OTA-regression. Build 3-källan daca540 är förfader till #184 (64 commits bakom, 129 ändrade filer). Ingen blind squash av hela kedjan eller merge av historisk buildbranch.

| PR | Head vid revision | Bas | Ansvar / kvar |
|---|---|---|---|
| [#173](https://github.com/Wolfyslayer/Smoke-less-app/pull/173) | 12c6087 | main | Fas 25 säkerhet/radering; lokal tvåenhetsevidens men produktionsserver, full kandidatmatris, policy och releasegrind öppna |
| [#175](https://github.com/Wolfyslayer/Smoke-less-app/pull/175) | c7e3c3e | fas 25 | Fas 27 teman/design; delvis kodklar, fysisk visuell/tillgänglighetsacceptans öppen; ny ägarfeedback ersätter tidigare visuellt mål |
| [#180](https://github.com/Wolfyslayer/Smoke-less-app/pull/180) | d230f37 | fas 27 | Fas 28 profil; bevara godkänd design; kontrollera back/safe area, ej slutgodkänd |
| [#181](https://github.com/Wolfyslayer/Smoke-less-app/pull/181) | 724d0b5 | fas 28 | Fas 29 distribution, signering, OTA, webb; kvarstående EAS/native/releasegrindar |
| [#182](https://github.com/Wolfyslayer/Smoke-less-app/pull/182) | 755923b | fas 29 | Fas 30 widgetar och polish; verklig release-/enhetsacceptans öppen |
| [#183](https://github.com/Wolfyslayer/Smoke-less-app/pull/183) | a424eb5 | fas 30 | Fas 31 isolerat Maestro-skript; verklig runner/E2E ej verifierad |
| [#184](https://github.com/Wolfyslayer/Smoke-less-app/pull/184) | 87100e3 | fas 31 | Fas 32 integration, senare UI, notiser/feedback, underhåll; profilering och slutacceptans återstår |
| [#186](https://github.com/Wolfyslayer/Smoke-less-app/pull/186) | daca540 | main | Preview build 3:s historiska källgren; bevara immutable ref/proveniens, inte ny funktion eller lämplig bas |

#184:s PR-beskrivning dokumenterar 2026-12-02 test av Preview 1.0.0 build 5: push när appen var stängd, tryck öppnade rätt ändringslogg, uppdatering med omstart och bevarat konto/plan/historik. Detta är värdefull rapporterad evidens för just den kandidaten, inte godkännande av samtliga Android-fall. Fas 32:s tidigare 6/8 och 29/32 ändras inte av denna revision.

**Integrationsbeslut:** använd befintliga ansvariga PR:er för gamla faser. Kartlägg hur kedjan kan integreras utan att förlora senare ändringar. Ändra inte gamla checklistors nämnare, stäng/merga inte gamla PR:er som klara utan deras godkännande. Bevara build 3 och 5:s signering och proveniens. När en gemensam grön kodbas finns, basera nya mikro-PR:er på den (main när säkert integrerad; annars uttryckligt beslutad kandidatbas med beroenden). Planerings-PR mot main medför ingen integration i sig. För inte in produktionsdata i QA.

## 3. Funktionsinventering

Status: B = befintlig implementation sedd i filträd/kod; V = befintlig men acceptans eller förbättring kvar; F = förslag, inte påstående om befintlig funktion. Ingen markering betyder automatiskt färdig release.

| Område | Befintligt (B) | Förbättring / gap / risk |
|---|---|---|
| Hem | Dagsmål/progressring, tid sedan senaste registrering, besparing, veckodata, röksug, delmål, SOS, registrering, coach och avstämning | V: ring kan döljas/ersättas; valda kort syns inte konsekvent; ny struktur och enklare personalisering |
| Plan | Tre planvägar (direkt, gradvis, datum), tempo, nästa delmål, ändrat dagsmål, 7/14-dagars vy, omstart med historik | V: visa dagens handling först, tydligare skillnad mål/utfall; regression datum, ändringar och synk |
| Registrering | Registrera nu, valfri känsla/trigger, hoppa över, dagens historik, ångra; 600 ms busy-spärr | F: komplettera missad registrering med tid/datum; säker ångra/ändra, inte genom oavsiktlig dubbelregistrering |
| Historik | Registreringar med datum/tid, borttagning med bekräftelse, bekräftat rökfria dagar | F: datumgrupper, periodfilter, visa tidigare val, bättre långa listor, säker korrigering |
| SOS | Andningsövning, vibration, tvåminuterspaus, råd, trigger, intensitet före/efter, hjälpsam strategi, personlig handlingsplan | V: omedelbar enkel tillgång, tydliga primära handlingar, avbrott och bakgrund, reducerad rörelse, offline |
| Statistik | Vecka/period, mått, besparingar, bekräftade dagar, hälsa, milstolpar, triggers, strategier, personliga trender | V: förenkla överblick och diagram; markera saknad registrering kontra bekräftat noll, undvik felaktig historisk planjämförelse |
| Motivation/resa | Coach från egna data, personlig resa, milstolpar, återfallsprevention, underhåll, framstegsbild/PNG, generell delning | V: samla i rätt sammanhang, överblick av nästa steg; F: frivilliga personliga skäl att sluta, endast om nyttan bekräftas |
| Daglig avstämning | Checkin, SmokeFreeCheckin, checkinSync, bekräftelse och bekräftat rökfria dagar | V: synlig status och korrigering; test av samma dag, midnatt, sen registrering och synk |
| Kunskap/fördelar | Evidensstöd, kunskap, hälsa och besparingsförklaringar, svenska stödvägar | V: kvalitetssäkra källor, datum, hjälplänkar, begriplighet och offlineåtkomst; inga medicinska garantier |
| Onboarding | Tre metoder, startvärden, kostnad, konto eller gäst, återkommande inloggning, Google-handoff, vägledning | V: kortare steg, sammanfattning, rätt tillbaka/avbryt och bibehållen inmatning |
| Profil och navigation | Profilöversikt med kategoriindelning, kontostatus, resa, app/data/om, SOS; fem huvudflikar | V: bevara ägarens uppskattade profil; förbättra bara gemensamma detaljer eller faktiska fel; tillgänglig tillbaka/safe area |
| Konto | Firebase e-post/lösenord, verifiering, återställning, Google, koppling, utloggning, kontosäkerhet | V: kontolänkning/avbrott/offline/återautentisering och isolering; policy för lösenord bedöms separat |
| Data och synk | Gästlagring, kontoscopad lokal data, molnsynk, konflikt/merge, kontroll, säker återhämtning | V: tydlig status/offline/retry, tvåenhetstest, korrektioner får inte återuppstå via additiv synk |
| Kontoradering | Server/callable, lås, recovery, native lifecycle och QA-hjälp i kandidat; avstängningsflagga | P0: verifiera faktiskt deployat backend/regler, full acceptans och integritet innan aktivering. Ingen manuell JSON-backup/export/import återinförs |
| Appinställningar | Ljust/mörkt/system, notisinställningar, widget, uppdateringar och feedback, separata kategorier | V: konsekventa switchar, begripliga fel, tema/systemfält; bevara opt-in |
| Notiser | Avstämning, risksituationer, master/tysta tider, Preview push, uppdateringsrouting | V: fysisk tillförlitlighet, kanalstatus, opt-out, omstart/tidzon; aktuell push-evidens finns, inte ny implementation från noll |
| Widget | Fyra varianter rapporterade, dagsdata opt-in, registrering/SOS-genväg | V: faktisk enhetsmatris, dagsbyte, gäst/utloggning, storlek, sekretess; native bara om nödvändigt |
| Uppdatering | Preview-manifest, kompatibilitet, checksum/signatur, release/OTA, ändringslogg och säkra omstarter | V: exakt kandidat, verifierad webbdistribution, rollback, separerade miljöer och oförändrad data |
| Feedback och support | BetaFeedbackSettings, BetaCodeRequest, submitBetaReport, AboutScreen | V: kontrollera behörighet, minimerat innehåll, sändfel, verklig supportväg; ingen bakgrundsinsamling av hälsodata |
| Drift och kvalitet | CI, regeltester, automatiskt testurval i kandidat, Maestro guest-smoke, native-/release-skript | V: slutför riktade E2E, profilera, dokumentera återställning; inte anta fysisk QA från enhetstester |

## 4. Konkreta kodfynd och prioritet

**P0 (blockerar säker integration eller offentlig release):**
- F01: versionssplit enligt avsnitt 2. Main har OTA-förändringar som måste föras över. Käll-PR:er och samlingsgren innehåller överlappande ansvar.
- F02: config/apkReleaseReadiness.json på kandidaten har publicReleaseApproved=false, candidate=null och alla uppräknade godkännandeflaggor false (privacy, support/deletion, native deletion, two-device, accessibility, retention/recovery). src/accountDeletionConfig.ts är flaggstyrd. Detta är avsiktliga spärrar, inte buggar som ska tas bort för att få release. Tidigare tillfälligt gemensam Firebase mellan Preview/Production är inte verklig dataseparation; ny separat miljö kräver beslut, och QA använder isolerade syntetiska data.
- F03: #183 har förberett Maestro men ingen verifierad verklig E2E/runner enligt PR:n. #184:s checklistor saknar faktisk profilering och slutacceptans. Slutför existerande fasgrindar utan att duplicera dem.

**P1 (hög nytta för kärnan och ägarens uttryckliga krav):**
- F04: [DashboardOverview](https://github.com/Wolfyslayer/Smoke-less-app/blob/87100e3e1cc02e01122cc94996290cf66e53fcf5/src/components/DashboardOverview.tsx) villkorar goalCard på valbart goal. HomeScreen skickar dessutom maintenancePanel i stället för DailyProgressShareArtwork när panelen finns. Ringens plats och synlighet måste garanteras i alla planlägen (även mål 0; annan begriplig ringsemantik, ingen division med noll). Underhållsstöd separat, inte på bekostnad av ringen.
- F05: samma DashboardOverview renderar endast time/savings/cravings i stängd översikt; progress och milestone finns i den expanderade vyn. goal renderas alltid före andra val och ordningen respekteras därmed inte globalt. Editor är en separat expander inuti anpassningen. Valda kort ska vara synliga på Hem utan att behöva öppna editorn; fast ring och fasta snabbåtgärder separeras från valbara kort.
- F06: [DashboardEditor](https://github.com/Wolfyslayer/Smoke-less-app/blob/87100e3e1cc02e01122cc94996290cf66e53fcf5/src/components/DashboardEditor.tsx) har Upp/Ned och textbaserade växlar. [dashboardPreferences](https://github.com/Wolfyslayer/Smoke-less-app/blob/87100e3e1cc02e01122cc94996290cf66e53fcf5/src/dashboardPreferences.ts) har redan versionsfält, normalisering och skrivkö per identitet. [useDashboardPreferences](https://github.com/Wolfyslayer/Smoke-less-app/blob/87100e3e1cc02e01122cc94996290cf66e53fcf5/src/hooks/useDashboardPreferences.ts) sparar optimistiskt och visar fel men erbjuder ingen explicit retry-knapp; läsfel lämnar ready=false. Förbättra editor med riktiga switchar, förhandsvisning, lättbegriplig ordning, återställning, sparstatus och explicit retry; behåll lokal kontoisolering och migrera v1 utan förlust. Ingen synk av layout utan separat beslut.
- F07: themeTokens.ts och webbens app-inspired.css delar redan petrol/mint (#00151b, #35edac). Ändra hierarki, ytor, visuellt djup, CTA:er och sidhuvud snarare än en till färgmigrering. Profilens uppskattade grupper bevaras som referens. Native-komponenter, inte WebView eller web-CSS inklistrad. Undvik tung dekoration.
- F08: [useCigaretteRegistration](https://github.com/Wolfyslayer/Smoke-less-app/blob/87100e3e1cc02e01122cc94996290cf66e53fcf5/src/hooks/useCigaretteRegistration.ts) anropar addCigaretteEntry, som alltid använder aktuell tid. [HistoryScreen](https://github.com/Wolfyslayer/Smoke-less-app/blob/87100e3e1cc02e01122cc94996290cf66e53fcf5/src/screens/HistoryScreen.tsx) mappar alla poster utan periodfilter; visar tid/datum och delete, ingen edit. Missad registrering och korrigering är ett reellt funktionellt gap i dessa vägar. Innan ändring: kontrollera cloud-schema/synk, borttagnings-/konfliktsemantik, avstämningar och om statistik behöver räknas om. Föreslå ingen osäker lokal-only korrigering för konton.
- F09: domain.ts:s savings använder hela inkluderade kalenderdagar från ursprunglig start och drar av hittills registrerade poster. Det kan ge en hög preliminär besparing tidigt på dagen eller vid utebliven registrering. Befintliga etiketter säger uppskattning. Granska transparent beräkning, inte utge uppskattning för faktiska kronor; ändra endast efter test av historik och delningsbild/widget där berörda.
- F10: Notiser har numera master, kategorier och permission refresh i ReminderSettings; äldre NOTIFICATION_RELIABILITY:s ursprungliga observation är delvis inaktuell. Verifiera verklig effektiv status, reboot, tysta tider, in-flight push och opt-out i stället för att bygga om från gammal dokumentation.
- F11: huvudlistan på main/package.json är explicit medan kandidatens scripts/run-tests.cjs upptäcker testsviter. Bevara kandidatens automatiska upptäckt och separata emulator/storage/migration-grindar. Inga onödiga beroenden eller CI-kringgåenden.

**P2:** förbättrad kunskapsnavigation, personliga skäl och åtkomlig historik, längre trendvisualisering, användbar stödtext, tillgänglighets- och prestandapolering. Delningsbild, coach, milstolpar och widgets finns redan. Fler funktioner först när vardagsflöden är stabila.

**P3 / inte nu:** betald AI-coach, öppet community, serverlagring av layout, iOS/Google Play, betalvägg, fler hälsopåståenden, fler nikotinprodukter som egen spårningsmodell. Kräver separat produktbeslut, integritet/kostnadsbedömning; användaren ska inte behöva konto för kärnappen.

## 5. Designkontrakt (referens för pågående redesign, ingen separat implementation nu)

- Webbens visuella riktning: djup petrolbakgrund, mintaccent, mjuka upphöjda ytor, tunna kontrasterande kanter, avsiktliga primära/sekundära knappar, stark rubrikhierarki och diskret nordisk naturdekor om den inte försämrar läsbarhet/prestanda. Använd befintliga themeTokens och designTokens som grund; inga hårdkodade färger i varje skärm. Light/Dark/System fullt fungerande, ingen tvingad mörk design. Native typografi som motsvarar webbens proportioner; inga nya fontberoenden utan nytta.
- Hem: kompakt varumärkes-/dagsrubrik, fast progressring med dagens verkliga antal/mål och tillgänglig text, Registrera + SOS snabbt åtkomliga, därefter användarens valda kort i faktisk ordning, sedan relevanta stöd/avstämning. Progressring ska inte gå att dölja. Vid nollmål visa korrekt rökstoppsläge utan att antyda att noll registreringar = verifierat rökfri.
- Anpassning: en tydlig ingång, visuella switchar och flytta upp/ned (drag/drop endast om tillgängligt alternativ och kostnad är motiverade), förhandsvisning eller direkt tydlig återkoppling, återställ standard med möjlighet att avbryta, fel och retry, fungerar utan konto och efter omstart. Inte duplicera samma kort i två olika översikter.
- Profil: bevara kategorier, struktur och utseende; ändra endast verkliga brister och delade komponenter med jämförande screenshots.
- Allt: minst 48 dp primära tryckytor, Safe Area, tangentbord, stora texter, TalkBack, kontrast, reducerad rörelse, tydlig tom/fel/laddningsstatus. Bevara Android-back, modaler, Google-inloggning, synk och andra befintliga handlers. Ingen webbläsarkopia.
- Visuell acceptans: före/efter-bilder från samma syntetiska data på verklig Android/emulator, ljus och mörk, normal/stor text. Jämför med faktiskt senaste webb-CSS/preview. Ägaren godkänner designriktningen innan en större mängd skärmar ändras.

## 6. Prioriterad exekveringsordning: små faser

Fas 25–32 har redan egna fasta checklistor och PR:er. Rader A1–A6 nedan är små **arbetspass inom befintliga PR:er**, inte nya PR:er eller ersättning av deras 8×4-checklistor. Design får fortsätta på säker integrerad kandidat innan hela releaseacceptansen är klar, men inte förbi ett känt blockerande data-/säkerhetsfel. Offentlig release sist.

### A – säkra basen (P0)

| Pass | Ägare | Tre avgränsade kontroller |
|---|---|---|
| A1 | #184 | [ ] Läs aktuella heads/CI och inventera överlapp; [ ] förena main-only OTA-fix med kandidat utan regression; [ ] dokumentera vald kodbas, diff och gröna grindar |
| A2 | #173 | [ ] Bekräfta faktisk backend-/regelversion med isolerad QA; [ ] verifiera raderingslås, retry och tvåenhetsskydd; [ ] dokumentera kvarstående produktionsgrind (ingen aktivering utan beslut) |
| A3 | #184/#173 | [ ] Kontrollera konto/plan/historik på exakt kandidat; [ ] offline, gäst/kontobyte, synkkonflikt; [ ] anteckna testad build och verkliga resultat |
| A4 | #181 | [ ] Kartlägg Preview build 5 vs aktuellt head och immutable build 3; [ ] säkerställ OTA/manifest kompatibilitet och rollback; [ ] kontrollera webbkontrakt och distributionsgrind |
| A5 | #183 | [ ] Förbered disponibel emulator/runner; [ ] kör verklig guest-smoke; [ ] spara anonymiserad PASS/FAIL, bygg inte onödigt |
| A6 | #184 | [ ] Mät uppstart/scroll/rendering; [ ] avgränsa endast belagda flaskhalsar; [ ] dokumentera före/efter eller att ingen ändring motiveras |

### B – nya mikro-faser (P1 först)

**Aktiv ordning:** A1 och relevanta säkerhets-/integrationspass först. Därefter 34.3 (förstudie för missad registrering), 34.4, 34.5 och 34.6 om motsvarande funktioner saknas i den omdesignade kodbasen. Fas 33 är pausad i sin helhet tills redesignen är klar och kontrollerad. 34.1 och rent visuella delar av 34.2, 35–39 genomförs inte parallellt med redesignen; behåll endast funktionella/testbara behov efter ny kontroll. Fas-ID:n bevaras för spårbarhet.

En mikro-fas har normalt **2 huvudpunkter × 3 delpunkter = 6**, en PR, ett tydligt resultat, normalt ett sammanhängande kod+test-commit. 0/2 huvudpunkter och 0/6 delpunkter vid start. Tabellens respektive A/B-cell är en huvudpunkt med tre fasta delpunkter; kopiera in i fasens PR innan implementation, med individuella checkboxar. Gemensam slutgrind gäller varje fas utöver respektive 6 delpunkter (CI och verklig verifiering krävs för att räkna dem). Om något växer, avgränsa innan implementation eller föreslå ny mikro-fas, inte öka checklistan tyst. Prioritet P0 akut före övrigt; P1 före P2. Inga faser nedan är påbörjade.

| Fas | Prioritet / mål | A: implementation (0/3) | B: verifiering (0/3) |
|---|---|---|---|
| 33.1 | PAUSAD – P1 vid kvarstående behov: Webbmatchad designgrund | definiera webb/app-tokenmap; uppdatera en gemensam yta/knapp/rubrikfamilj; behåll profilens layout | light/dark/system; kontrast/48dp/stor text; visuellt före/efter och godkänd riktning |
| 33.2 | PAUSAD – P1 vid kvarstående behov: Hem: fast ring | separera ring från valbara kort; underhåll/avstämning separat; hantera mål 0/över mål/saknad data | ring kan ej döljas; båda planlägen + data ändras live; delningsbild/widget ej regressiva |
| 33.3 | PAUSAD – P1 vid kvarstående behov: Hem: visuell komposition | ny kompakt hero/rubrik; registrera och SOS tydliga direkt; stöd placeras utan dubblering | skärmbilder båda teman; liten skärm/stor text; befintliga navigationshandlers |
| 33.4 | PAUSAD – P1 vid kvarstående behov: Hem: layoutmodell | skilj fasta och valbara kort; migrera v1 och respektera ordning; rendera alla valda kort i stängd Hem | test gamla/ogiltiga/tomma val; separat gäst/konto; snabb registrering ändrar värden rätt |
| 33.5 | PAUSAD – P1 vid kvarstående behov: Hem: editor | en tydlig anpassningsvy; switchar/flytta upp-ned/förhandsvisning; återställ standard med säker avbryt | användbar ordning och kortval; TalkBack/stora texter; inga dubbla expanderade kort |
| 33.6 | PAUSAD – P1 vid kvarstående behov: Hem: spara/återhämtning | synlig sparstatus; explicit retry vid läs-/skrivfel; skydda snabba ändringar/UID-byte | omstart och kontobyte; felinjektion och retry; regression radering/lagringsnyckel |
| 34.1 | P1 Gemensam navigation/header | samordna rubriker och bottom nav; korrekt markerad destination/sekundärvyer; behåll back och modalprioritet | Android gest/knapp; liten/stor text/safe area; profilregression |
| 34.2 | P1 Registrering – vardagsdesign | tydlig dagens översikt; snabb registrering med valfria frågor; lättbegriplig ångra/feedback | dubbeltryck/avbryt; offline och omstart; statistik/avstämning uppdateras |
| 34.3 | P1 Missad registrering – förstudie | kartlägg datum/UID/schema; granska sync/delete/konflikt; bestäm säkert datakontrakt | syntetiska datumfall; dokumenterad tvåenhetssemantik; besluta om separat säkerhets-PR behövs |
| 34.4 | P1 Missad registrering – funktion | välj datum/tid (ej framtid); spara med korrekt ID/validering; uppdatera berörda avstämningar | midnatt/DST och gamla datum; gäst/konto; tvåenhetssynk med förstudie godkänd |
| 34.5 | P1 Historik – läsbarhet | gruppera efter datum; enkla periodfilter; visa känsla/trigger när tillgängligt | tom/lång historik; korrekt total och filter; TalkBack och scrollprestanda |
| 34.6 | P1 Korrigera registrering | efter godkänt datakontrakt: ändra tid/val eller säker borttagning; tydlig bekräftelse; omräkning/avstämning | ingen återuppstånden post; konflikt/offline/tvåenhet; behåll annan historik |
| 35.1 | P1 Planöversikt | ny dagsmåls-/nästa-steg-layout; kommande mål tydligt; skilj plan och faktisk konsumtion | tre planmetoder; nollmål och passerat datum; screenshots i båda teman |
| 35.2 | P1 Planändring | förenkla metod/takt/datum/dagsmål; förhandsvisa konsekvens; säker bekräftelse/avbryt | tidigare historik bevarad; upprepade planändringar; kontosynk och DST |
| 35.3 | P1 Daglig avstämning | visa ej avstämd/bekräftad/rökfri; enkel korrigering; tydlig koppling till registrering | sen cigarett och midnatt; offline/synk; inga falskt rökfria dagar |
| 36.1 | P1 SOS akutvy | övning främst; separera paus/tips från formulär; tydlig start/stopp | bakgrund/avbrott/återgång; vibration/reducerad rörelse; SOS åtkomlig offline |
| 36.2 | P1 SOS uppföljning | förenkla intensitet/trigger/strategi; bevara valfrihet; samla handlingsplan | sparning och avbryt; rätt coach/trenddata; TalkBack och ingen dubbellogg |
| 37.1 | P1 Statistik – översikt | tydliga primära mått; läsbar periodväljare; tillgängligt diagram med textalternativ | inga data/saknad dag/äkta noll; datumgränser; små skärmar/båda teman |
| 37.2 | P1 Besparingar och mått | förklara uppskattning; granska partiell dag/saknade data; gemensam beräkningskälla om ändring krävs | test baseline/pris/omplanering; jämför Hem/statistik/delning; förlustfri bakåtkompatibilitet |
| 37.3 | P2 Trender och milstolpar | förenkla fördjupning; separera trigger/strategi och rekord; förklara datagrund | små urval; korrekt period/historik; icke-skuldbeläggande språk |
| 38.1 | P1 Onboarding | omstrukturera visuella steg; tydlig metod- och startpunkt; kompakt sammanfattning | tre metoder; avbryt/tillbaka/validering; tangentbord/stora texter |
| 38.2 | P1 Konto – användarflöde | tydligt val gäst/återkommande; återanvänd authmodal; begriplig verifiering/reset/linking | Google och e-post; avbrott/offline; ingen dubblettkonto/överskrivning |
| 38.3 | P1 Data- och synkstatus | skilj offline/väntar/synkat/fel; lättåtkomlig retry; tydlig gästvarning | tvåenhet/kontobyte; felåterhämtning; ingen exponering av annan kontodata |
| 39.1 | P2 Profil/sekundärvyer | bevara ProfilOverview; justera endast delade UI-avvikelser; ordna inställningarnas detaljer | före/efter profil; alla destinationer; tema och back |
| 39.2 | P2 Kunskap/fördelar | tydlig ämnesstruktur; kortare läsbara kort; verifiera källor och svenska stödvägar | käll-/datumkontroll; offline och länkfel; inga medicinska garantier |
| 39.3 | P2 Resa/motivation | strukturera nästa steg; förenkla milstolpar/återfall; samordna delningsförhandsvisning | historik kvar efter återfall; PNG motsvarar val; delning frivillig |
| 39.4 | P2 Personliga skäl (villkorad) | bekräfta produktnytta först; frivilligt privat fält; lätt radera/ändra utan planpåverkan | gäst/konto datakontrakt; offline; ingen känslig data i notis/widget utan uttryckligt val |

### C – slutför release, befintliga PR:er (P0 före offentlig release)

Dessa är acceptanspass inom tidigare faser; kör en i taget. Om en ny funktion ovan påverkar ett redan testat område, kör om just det fallet på slutkandidaten. Bred regression kan ligga sist, men riktad riskkritisk QA kan inte skjutas upp.

| Pass | Ägare | Tre avgränsade kontroller |
|---|---|---|
| C1 | #182/#184 | [ ] Notiskategorier/behörighet; [ ] avstängning/master/tysta tider/reboot och DST; [ ] push kallstart/korrekt changelog och inga dubbla larm |
| C2 | #182 | [ ] Alla fyra widgetar på Android; [ ] mål/dagsbyte/opt-out/kontobyte; [ ] verifiera snabbåtgärd, storlekar och sekretess |
| C3 | #173/#175/#180 | [ ] TalkBack och fokus; [ ] kontrast, stor text/safe area/tangentbord; [ ] back, modaler och alla viktiga skärmar |
| C4 | #183 | [ ] E2E onboarding/plan/registrera; [ ] historik/statistik/SOS; [ ] separat konto-/synkregression med syntetiska identiteter |
| C5 | #184 | [ ] Profilera slutkandidat; [ ] åtgärda bara mätbara problem; [ ] dokumentera mätvärden och felåterhämtning |
| C6 | #173 | [ ] Integritet/policy/retention, support och raderingsväg; [ ] separat miljö eller uttryckligt riskbeslut; [ ] säkerhetsgrindar och verklig raderingsacceptans |
| C7 | #181/#182 | [ ] signerad exakt APK/OTA-kandidat med hash/runtime; [ ] uppgradering/rollback och data bevarad; [ ] verifierad webbdistribution, feedback- och supportflöde |
| C8 | #173/#181/#182/#184 | [ ] full releasekandidatmatris; [ ] checklista/CI/proveniens och integration slutgodkänd; [ ] uttryckligt beslut innan offentlig publicering |

Efter lansering: befintlig fas 26 (feedback och förbättringar) först när användare och riktig evidens finns. Hantera P2-faser som inte ryms före release där, inte som en evig releaseblockerare.

## 7. AI-workflow-tillägg – resurssnåla sessioner

Ägarens nya instruktion om små faser motiverar det nya mikroformatet; redan öppna fasers fasta checklistor och verifierade procent behålls. MASTER_ROADMAP och AI_WORKFLOW:s säkerhets- och CI-grindar gäller fortsatt. För nya faser i avsnitt B gäller 2×3 i stället för att rutinmässigt lägga 32 delpunkter i en enda fas.

1. Läs denna plan, AI_WORKFLOW, relevant befintlig fasdokumentation, senaste PR-head/CI och endast berörda källfiler först. Vid ny session läs senast skrivna överlämning, inte hela repot igen.
2. En mikro-fas åt gången. En enda PR per ny fas; befintligt ansvar i gammal PR. Sikta på ett avgränsat användarflöde eller en risk. Normalt en sammanhängande kod+test-commit, inga extra refaktorer eller beroendeuppgraderingar.
3. Kör riktade tester och typecheck när kod ändras; verifiera båda obligatoriska CI på senaste commit. Behåll fulla CI-/säkerhetsgrindar. Inga påhittade resultat. Räkna huvudpunkten först när alla tre delpunkter verifierats.
4. Rapportera efter commit: PR/SHA, huvudpunkter x/2 och procent, delpunkter y/6 och procent, respektive checkbox, tester/CI, Ny Android-build JA/NEJ och varför, öppna grindar. Vid gammal fas rapporteras dess ursprungliga nämnare.
5. Vid usage-/tidsgräns: skriv kort beständig checkpoint med fas-ID, branch, SHA, ändrade filer, testkommando/resultat, CI och exakt nästa delpunkt. Inga nya faser eller checklistpunkter i onödan; inget påstående om automatisk bakgrundskörning.
6. Avsluta och merga endast efter verifierade acceptanskrav och korrekt bas. Vid grön CI fortsätt enligt tidigare beslut inom godkänd omfattning; om enheten, behörigheten eller användarens release-/designbeslut krävs, dokumentera hindret. Inga nya Android-byggen, OTA, deploy eller release utan aktuellt godkännande.
7. Native-byggen samlas när möjligt; design/JS/TS normalt inget nytt native-buildbehov om kompatibel runtime, men test krävs. Ändra inte Firestore-regler, secrets, auth, signering eller publiceringsflaggor i en UI-fas.
8. Checkpoint-format:
   - Fas / mål / prioritet:
   - PR / bas / head:
   - Huvudpunkter / delpunkter:
   - Tester / CI / Android-build:
   - Faktiskt kvar / blockerare:
   - Nästa konkreta åtgärd:

## 8. Startinstruktion

Börja med A1 på en säker gemensam kodbas, utan att störa ägarens pågående redesign. Kontrollera aktuella heads och eventuellt parallellt designarbete innan integration; skriv inte över det. Slutför relevanta P0-pass inom befintliga PR:er. När redesignens kod är tillgänglig, gör en riktad kontroll av tidigare fynd och funktioner. Starta inte fas 33 eller andra rena designuppgifter. Nästa prioriterade nya funktionsfas är 34.3 (förstudie för efterhandsregistrering) om behovet kvarstår, därefter 34.4–34.6. Prioritera därefter kvarvarande funktionella förbättringar i Plan, avstämning, SOS, Statistik, konto och data. Slutför befintliga PR-grindar enligt A/C och behåll det som redan fungerar. Denna revision avser enbart dokumentation; ändrar inte status på gamla PR:er eller releasebehörighet.

# Fas 25 – QA-protokoll

Datum: 2026-11-15. Källbas för enhetsproven: `3f3d63e` (samma JS-korrigeringar som provades lokalt inför commit). Obligatoriska CI är gröna på denna commit. Senare städ-/gästlagringsändringar har automatiska tester men har inte körts destruktivt på telefonen. **Detta är inte slutacceptans.**

## Enhetsmatris

| Miljö | Faktiskt tillgänglig | Användning |
|---|---|---|
| A024, Android 17, 1260×2800, 480 dpi, gestnavigering | Ja, USB/ADB | Befintlig utvecklingsbuild 6.0.0, versionCode 1, target 36; installerad 2026-11-06. Aktuell JS via Metro/USB. Ingen ominstallation eller datarensning. |
| Samma A024, textskala 1,8 efter omstart | Ja | Begränsad visuell granskning av startsida/SVG/navigation. Återställd till ursprungliga 1,0. Inte maximal text eller full regression. |
| Liten Android-skärm, treknappsnavigering och äldre API | Nej | Krävs före slutacceptans; emulator/BrowserStack eller separat testenhet. |
| Andra enheten med samma testkonto | Nej | Krävs för samtidighet, offlinekonflikter och radering utan återuppladdning. |
| Signerad produktionskandidat | Nej | Utvecklingsbuild och JS-omladdning ersätter inte releaseprov. |

## Genomförda riktade prov

| ID | Utfall | Faktisk observation och begränsning |
|---|---|---|
| DEVICE-01 | PASS | Appen laddar aktuell JS via USB/Metro utan startkrasch. Befintlig historik rensas inte. |
| DEVICE-02 | PASS | Startsida: dagskort, Registrera och SOS synliga. Dubblerat introduktionskort togs bort efter observation. |
| DEVICE-03 | PASS | Registreringsdialog öppnad och stängd med Android Tillbaka. Inget sparat eller hoppat över som skulle skapa en cigarett. |
| DEVICE-04 | PASS efter korrigering | SOS hade inställningar före hjälpen. Efter korrigering visas andningsövning först; personlig plan är valbar längre ned. Inget röksug sparat. |
| DEVICE-05 | PASS | Profilens SVG-förhandsvisning kan öppnas och PNG förberedas. Faktisk cachefil avläst: PNG 680×426, 35732 byte. Visuell jämförelse mot samma dagskort utan namn/kontouppgifter. Endast det aktuella dataläget provat. |
| DEVICE-06 | PASS | Androids systemdelningsdialog öppnas för PNG och avbryts med Tillbaka. Ingen mottagare vald, inget skickat. |
| DEVICE-07 | BEGRÄNSAT PASS | Textskala 1,8 efter full omstart: dagskortet växer och ringen staplas utan observerad klippning. Live-konfigurationsbyte, maximal text och andra vyer återstår. |
| DEVICE-08 | PASS | Android Tillbaka från Hem visar avslutsbekräftelse; Avbryt återgår till appen. System-/tredjepartsöverlägg tog initialt fokus, så provet gjordes om med Smoke Less bekräftat i förgrunden. |
| AUTO-01 | PASS | `3f3d63e`: TypeScript och 265 ordinarie tester, 10 storage, 6 migration samt 9 emulatorfall (290 totalt). Efter ytterligare skydd för äldre kopior/gästlagring: 272 ordinarie tester; total 297 med samma separata sviter. Nya slutliga CI krävs efter push. |
| AUTO-02 | PASS | Nio Firestore-regeltester mot lokal emulator, projekt `smokeless-rules-test`. Anonym/annan användare, otillåtna fält, revisioner, hårdradering och raderingslås provas. Ingen produktionsdata används. |
| AUTO-03 | PASS | 21 mockade server-/återhämtningstester: ordning, delvisa fel, färsk auth, okänd data, lease och återförsök. Inte en driftsatt klient/server-integration. |
| BUILD-01 | AVBRUTET | Fristående QA-workflow 43740485924 är cancelled. Användaren har beslutat att själv ordna bygge senare. Starta inga ytterligare byggen nu; inget nytt APK-resultat har godkänts. |
| AUTO-04 | PASS | Tre riktiga callable-integrationstest i Auth + Firestore + Functions, enbart `demo-smokeless-qa`: full egen radering med annat konto bevarat, nekad obehörig/UID-styrd begäran och stopp vid okänd nästlad data. Lokalt Node 24; CI verifierar Node 22. |

Senaste lokala raderingsmilstolpe: TypeScript, 297 ordinarie tester (inklusive 21 servermockar), 10 storage, 6 migration, 9 regler och 3 integration = **325 fall**. Ingen fysisk radering, native-cacheacceptans, API-aktivering eller produktionsradering ingår i detta resultat. Releaseflaggan är avstängd.

CI-verifiering: `1a413ad` har grön validate/rules. Jobbstegen visar att både regler och de tre callable-integrationerna faktiskt kördes och passerade med Node 22. Befintlig telefonprocess svarar efter JS-ändringarna utan ReactNativeJS-/AndroidRuntime-fel i det riktade loggutdraget; detta är ingen ersättning för de ej körda nativa raderingsfallen.

## Efterföljande driftsatt serverprov

Efter uttryckligt användargodkännande är serverdelen nu driftsatt och provad i `smoke-less-75efa`/`europe-west1`. Fakturering var redan aktiv; ingen betalplansändring gjordes. Befintliga granskade Firestore-regler driftsattes före funktionen och tillbakalästes med exakt matchning. Två nya syntetiska konton verifierade egen radering, kontoisolering, nekad återuppladdning med gammal token och idempotent återförsök; båda testkontona städades via egen callable. Två serverägda säkerhetslås behålls. Inga befintliga konton eller telefondata raderades. Appflaggan förblir avstängd; native-/tvåenhetsacceptans, extern väg, support och retention återstår. Se `ACCOUNT_DELETION_DEPLOYMENT.md`. Fasstatus är oförändrad 1/8 och 8/32.

## Lokala emulatorprov från fas 32

Resultaten gäller respektive testad APK och konfiguration. De kan återanvändas som riktad evidens för fas 25.

| Fas 25 | Verifierat lokalt | Återstår |
|---|---|---|
| 2.2–2.3 | Preview build 4 behöll två historikposter vid uppgradering. Fyra widgetar provades i launchern, inklusive genvägar och opt-in för dagsvärden. Tidigare DEVICE-05/06 täcker PNG och systemdelning i ett dataläge. | Bred historik-/statistik- och SOS-regression, övriga PNG-fall samt widgetarnas nya UI, midnatt och kontobyte. |
| 2.4 | Syntetisk inloggning bevarades vid uppgradering. | Ny Google-inloggning och leverans/interaktion för notiser på kandidaten. |
| 4.1–4.4 | Två lokala Android-emulatorer med debug/Metro och isolerad Firebase verifierade riktad online-/offlinesynk, raderingsspärr mot återuppladdning, automatisk omstart och återhämtning efter partiellt fel. Gästhistorik och kontrollkonto bevarades i dokumenterade prov. | Full matris för gäst/offline, konflikter, kontobyten, lagringsfel och widgetstädning, extern raderingsväg samt slutacceptans på fristående kandidat. |
| 7.1–7.2 | Signerad fristående Preview build 4 från `be6c969`: signatur, uppgradering från build 3 och kallstart utan Metro verifierade. | Slutlig signerad releasekandidat och acceptans av den nyare byggversionen. Build 5 saknar slutfört protokoll i fas 32 på `4dc8539`. |

- [Preview build 4 – APK-identitet och emulatorprov](https://github.com/Wolfyslayer/Smoke-less-app/blob/4dc8539/docs/PREVIEW_BUILD_4_QA.md)
- [Tvåemulatorprov och återhämtning efter partiellt fel](ACCOUNT_DELETION_TWO_DEVICE_QA.md)

## Kvarvarande obligatoriska prov

Listan visar kompletteringar till dokumenterade riktade prov:

- Ny onboarding för alla tre planvägar, första registrering, planändring, bakåt/framåt och tom eller ogiltig inmatning på isolerad installation.
- Nollmål, över mål, bekräftad rökfrihet, motstridig avstämning, lång historik och underhållsläge. SOS-timer, intensitet, hjälpsamhetsval, sparning och handlingsplaner efter omstart.
- Ny Google-inloggning och e-postflöde. Notisbehörighet, faktisk daglig/veckovis/riskleverans, tysta tider, omstart och tidszonsbyte.
- Widgetarnas nya utseende och funktion, uppdatering vid midnatt och kontobyte. PNG för noll/över mål, fel/avbrott, maximal text och värdeändring under export.
- TalkBack, tangentbord, maximal text, liten skärm, treknappsnavigering, Safe Area och systemfält på fler konfigurationer.
- Komplettera gäst/offline med sparning och omstart, kontobyten, tvåenhetskonflikter, lagringsfel och widgetstädning. Verifiera extern raderingsväg och återstående avbrotts-/utloggningsfall.
- Dokumentera installation eller uppgradering, bevarad data, kallstart utan Metro och acceptans på den slutliga signerade kandidaten.

Detaljer från `PHASE_8_ANDROID_ACCEPTANCE.md` (7.4, 8.1, 8.1a, 8.2), `FINAL_PHASE_ACCESSIBILITY.md` och fas 16.4–24:s enhetsbegränsningar ingår i denna grind. Privata skärmbilder, konton, mottagarlistor och enhets-ID:n ska inte checkas in som QA-underlag.

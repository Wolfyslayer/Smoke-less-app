# Smoke Less V2 – Android-acceptans för PR #184

Testad 3 december 2026 på `feat/phase-32-maintenance`, commit `37c44333c33e883e0a42326788b2892918df9cf3`. PR: https://github.com/Wolfyslayer/Smoke-less-app/pull/184. PR är fortfarande öppen. Ingen merge eller OTA-publicering gjordes.

## Build och automatiska tester

- Ny lokal Preview-APK byggdes från committen. Paket `com.smokeless.app.preview`, version `1.0.0` (versionCode 5). SHA-256: `15C793F7A805BA1EF7130AB6251EC13F6CDB200F78C3D666B23F7E8F7FDE0D61`. APK:n är 101 970 407 byte och ingår inte i denna dokumentationscommit eller någon publicerad release.
- `npm ci`, `npm run typecheck`, `npm test` (423 tester), `npm run test:storage` (10) och `npm run test:migration` (6) passerade. Gradle `assembleRelease` passerade efter att genererad keystore-alias rättats till Preview-certifikatets `android`. Ingen spårad appkod eller byggkonfiguration ändrades för testen.
- Senaste `validate`, `rules` och GitGuardian på PR-committen passerade. GitHub visar också äldre misslyckade körningar; dessa är inte de senaste körningarna.
- Maestro-CLI saknas lokalt, så det skriptade Android-E2E-flödet kördes inte.

## Emulator och bildpar

`SmokeLess_QA`, Android 17, 1080 × 2400, fontskala 1,0. Förebilderna togs på tidigare installerad Preview build 4 med befintligt testkonto; samma emulator och appdata användes efter `adb install -r` av den nya APK:n. Efter uppgraderingen fanns kontot och de två tidigare historikposterna kvar. Tidbaserade värden skiljer sig naturligt mellan bilderna.

| Vy | Före | Efter |
| --- | --- | --- |
| Hem | [före](android-before.png) | [efter](android-after.png) |
| Plan | [före](android-before-plan.png) | [efter](android-after-plan.png) |
| Registrera | [före](android-before-register.png) | [efter](android-after-register.png) |
| Statistik | [före](android-before-stats.png) | [efter](android-after-stats.png) |
| Profil | [före](android-before-profile.png) | [efter](android-after-profile.png) |
| Hemredigerare | [före](android-before-editor.png) | [efter](android-after-editor.png) |

## Fler Android-bilder

- Hemredigerare: [nedre del](android-after-editor-lower.png), [sparad ordning på Hem](android-after-editor-saved-home.png), [efter omstart](android-after-editor-restart.png), [kastbekräftelse efter rullning](android-after-editor-discard-scrolled.png).
- Övriga skärmar: [historik](android-after-history.png), [inställningar](android-after-settings.png), [registreringsdialog](android-after-register-modal.png), [SOS](android-after-sos.png) och [avslutad SOS-övning](android-after-sos-stopped.png).
- Teman och text: [ljust Hem](android-after-light-home.png) och [1,8× text](android-after-large-text-home.png).
- Ny körning 4 december 2026: [Hem](android-live-37c4433-home.png) och [Plan](android-live-37c4433-plan.png). Installerad `base.apk` hämtades från emulatorn och dess SHA-256 matchade den byggda APK:n ovan. `com.smokeless.app.preview/.MainActivity` var aktiv.

## Kontroller på uppgraderad installation

- Nollmål visar en permanent framstegscirkel och en uttrycklig rökfri avstämning. Plan öppnar den rökfria planen. Registrera visar avstämning, cigarettregistrering, SOS och historik. Statistik skiljer bekräftade rökfria dagar från frånvaro av registreringar.
- Redigeraren läste gamla kortval. Flytt av kort sparades, syntes på Hem och fanns kvar efter tvångsstopp och omstart. Ursprunglig ordning återställdes efter kontrollen. Android Back med osparad ändring visade en kastbekräftelse.
- Ljust tema fungerade och tidigare mörkt tema återställdes. SOS startade och kunde stoppas. Registreringsdialogen kunde stängas med Android Back utan att skapa en post.
- Vid 1,8× textstorlek staplades framstegskortet och avstämningsknappen var synlig. Systemets textstorlek återställdes till 1,0.

## Nytt gästflöde

På separat AVD `SmokeLess_QA_Secondary` installerades samma APK rent. [Onboarding](android-after-onboarding.png) slutfördes som gäst i nedtrappningsläge med startnivå 10/dag. [Hem](android-after-guest-reduce-home.png), [Plan](android-after-guest-reduce-plan.png), [Registrera](android-after-guest-reduce-register.png) och [Statistik](android-after-guest-reduce-stats.png) visade rätt läge och mål. En syntetisk cigarettregistrering uppdaterade antalet till 1 och dagens historik ([bild](android-after-guest-offline-registered.png)). Efter omstart med både wifi och mobildata avstängda fanns den kvar och Hem visade 9 kvar ([bild](android-after-guest-restart-offline.png)). Bekräftad ångring återställde antal och historik till 0 ([bild](android-after-guest-undo.png)). Nätet återställdes. Själva skrivningen gjordes medan mobildata ännu var på, så skrivning helt offline är inte verifierad.

## Fynd och kvarstående acceptans

1. **Redigerarens kastbekräftelse är svår att nå.** När Android Back används med osparad ändring läggs frågan längst ned i den långa rullvyn. På den aktuella skärmen syns bara rubrik och början av knappen; användaren måste rulla vidare. [Skärmbild](android-after-editor-discard.png). Koden lägger frågan sist i `ScrollView` i `src/components/DashboardEditor.tsx` kring rad 90.
2. **Fliktext bryts vid stor text.** Vid 1,8× fontskala delas ”Registrera” mitt i ordet i bottennavigeringen. [Skärmbild](android-after-large-text-home.png).

Systemtema kunde inte isoleras eftersom appens val var uttryckligen mörkt. Maximal skärmstorlek, TalkBack, tangentbord, fel vid sparning, fullständig offline-skrivning, kontobyte och synk mellan enheter återstår. Ägarens visuella godkännande återstår enligt V2-checklistan. Därför uppdaterades inget `0/9`-acceptanstal i repositoryt.

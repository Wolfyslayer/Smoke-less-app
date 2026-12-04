# Smoke Less V2 – nytt Android-test av PR #184

Testat 4 december 2026 på appcommit `1d5586b913b87f883b89c4c798b0dcbb1c4be079`. Detta är en riktad kontroll av de två fynden i [föregående acceptansprotokoll](../android-v2-37c4433/README.md). Ingen appkod ändrades under omtestet.

## Build och regression

- Preview-APK byggd lokalt med `APP_VARIANT=preview` och `:app:assembleRelease`: **PASS**. Paket `com.smokeless.app.preview`, version `1.0.0` (versionCode 5). APK SHA-256: `274A6F6F48AF69614A64A93FF9377D881A1B31429FAC9E445F4377BD8F6F8015`. Den installerade `base.apk` hämtades tillbaka från emulatorn och hade samma SHA-256.
- `npm run typecheck`: **PASS**. `npm test`: **424/424**. `npm run test:storage`: **10/10**. `npm run test:migration`: **6/6**.
- Senaste `validate`, `rules` och GitGuardian för appcommitten passerade innan omtestet.

## Emulator

AVD `SmokeLess_QA`, Android 17, 1080 × 2400. APK:n installerades med `adb install -r` ovanpå den tidigare Preview-installationen. `firstInstallTime` förblev 16 november 2026; befintlig testlayout och data fanns kvar. Wifi och mobildata var avstängda när appen startades för UI-kontrollen, så den inbyggda APK-koden användes. Nätet återställdes efteråt.

| Kontroll | Resultat | Bild |
| --- | --- | --- |
| 1,8× textstorlek på Hem | **PASS.** Fliken visar hela ”Logga” på en rad. | [Hem](android-retest-1d5586b-large-text-home.png) |
| Tryck på ”Logga” | **PASS.** Registrera öppnades, med full skärmrubrik. | [Registrera](android-retest-1d5586b-large-text-register.png) |
| Android Back med ändrad hem-layout | **PASS.** Kastbekräftelsen öppnades centrerad med båda knapparna helt synliga. | [Bekräftelse](android-retest-1d5586b-editor-discard.png) |
| Fortsätt redigera, Back igen och kasta | **PASS.** Båda valen gick att trycka på. Hem öppnades med den tidigare sparade kortordningen. | [Efter kast](android-retest-1d5586b-editor-discard-result.png) |
| Återställ standardlayout | **PASS.** Även denna bekräftelse öppnades centrerad med båda knapparna helt synliga. Återställning avbröts utan att ändra sparad layout. | [Återställningsfråga](android-retest-1d5586b-editor-reset.png) |
| Normal textstorlek | **PASS.** Fliken visar fortfarande ”Registrera”. Fontskalan återställdes till 1,0. | [Hem](android-retest-1d5586b-home.png) |

Detta omtest verifierar de två tidigare UI-fynden på emulatorn. Det ersätter inte kvarstående V2-acceptans för TalkBack, maximal skärmstorlek, systemtema, komplett offline-skrivning, kontobyte, synk eller ägarens visuella godkännande. Ingen merge eller OTA-publicering gjordes. APK:n lades inte i repositoryt eller en offentlig release.

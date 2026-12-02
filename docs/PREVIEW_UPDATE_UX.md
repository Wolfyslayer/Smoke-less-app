# Preview OTA update UX

Owner request: notify when updates are available, show the exact changelog in a custom modal after manual checking, offer Installera uppdatering / Senare, download and automatically reload after explicit installation. Continue in PR #184 (candidate branch), not main; main owns private OTA publication workflow (#193–195).

## Candidate status

- The in-app Android APK option opens the approved beta portal at `/download`. The app no longer checks the legacy public APK manifest. The portal remains responsible for authorization and signed downloads.
- The OTA dialog uses the offered update ID, displays an explicit unavailable state for missing release notes, and waits for durable session data before requesting an Expo reload. Physical Preview acceptance is pending.
- The exact changelog migration is in website PR #58. Production migration, push subscriptions and end-to-end rollout are pending.

## Original audit and constraints
- `src/updates/previewUpdateService.ts` currently discards the OTA manifest and only retains a boolean; download deliberately defers activation until next launch. Native client uses expo-updates and AsyncStorage; preview-only identity guard must remain. `config/buildVariants.cjs` uses fingerprint runtime and checkAutomatically NEVER. Do not change runtime or native dependencies unnecessarily.
- Main's `scripts/private-beta-ota.cjs` records group ID, runtime, commit and notes in `beta_ota_updates` after EAS publication. Verify a trustworthy exact update-ID-to-group mapping (Android update ID, not merely newest changelog or runtime); if needed extend publication and a least-privilege read endpoint in a separate website PR. No service credentials in client. Never present unrelated notes. Missing notes: explicit unavailable state, retry; no fabricated changelog.
- Existing native APK manifest uses old GitHub release URL; do not make private R2 APKs public or bypass beta authorization. New native APK must use approved website download flow, not OTA reload.

## Acceptance (0/8 verified end to end)
1. Preserve exact manifest identity and compatible Preview-only guard; handle rollback separately.
2. Bind notes to exact Android OTA identity; validate bounded text, runtime, channel and project; safe unavailable state.
3. Reuse existing startup check if present; add foreground/resume checks with throttling, single flight and retry. Local notification only when app executes a check, not guaranteed when killed. Respect OS permission, no repeated permission prompts, independent preference and persistent deduplication by update ID. Do not override reminder notification handlers. Owner subsequently requested closed-app delivery: plan server-originated visible push notifications for published updates; retain local checks as fallback. See NOTIFICATION_RELIABILITY.md.
4. Manual search opens themed accessible scrollable modal with actual notes and Installera uppdatering / Senare. Notification tap opens same offer when safe. No interruption of onboarding, SOS, registration, auth, deletion or other modal.
5. On explicit install, verify offer still matches fetched update, block double taps, show progress and errors. If changed, show new offer and require confirmation. Do not silently activate another update. Verify persistence/queued writes and safe session state before reloadAsync; handle failed reload with retry without refetch. No forced restart or data clearing.
6. Preserve private APK download and runtime checks; explain native install requires Android confirmation and cannot be auto-installed as OTA.
7. Automated tests for dedupe, denied permission, manual check, stale/missing notes, mismatched manifest, download/reload failure, rollback, unsafe session, offline and existing reminder behavior. Typecheck and both required CI checks on final commit.
8. Physical Preview acceptance: actual published compatible update, server push while app is swiped away, local fallback, correct modal, Later, install and automatic reload, unchanged history/account/settings. Confirm installed update ID. No production release without approval. Use runtime preflight to decide whether new APK is needed; no claim of OTA compatibility before preflight.

No production deployment, migration or OTA publication authorized by this document. Keep current phase 32 checklist unchanged; this is a separate feature acceptance checklist within candidate work.

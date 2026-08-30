# AYUSH CARE migration TODO

- [x] Migrate the completed AYUSH CARE frontend, shared modules, server routes, services, tests, and production metadata.
- [x] Preserve multilingual patient kiosk support for English, Hindi, Bengali, Tamil, and Telugu.
- [x] Preserve consent-first workflow, revocation states, kiosk inactivity reset, and synthetic-data safeguards.
- [x] Preserve clinician review, provenance labels, prescription flow, Health Locker, facility dashboard, and Admin workspace.
- [x] Preserve server authorization contracts and fail-closed production/provider environment checks.
- [x] Preserve updated AYUSH CARE document title and description metadata.
- [x] Run typecheck, unit tests, production build, and golden-path smoke test.
- [x] Review managed preview routes and responsive experience.
- [x] Save one deployment-ready checkpoint for user publishing.
- [x] Review the migrated managed preview at mobile, tablet, and desktop widths for the public, kiosk, login, and Admin routes.
- [x] Review the migrated managed preview landing route (/) at desktop, tablet, and mobile widths and capture successful evidence.
- [x] Re-run the failed desktop screenshot/check for / in the managed project before marking responsive review complete.

## Native-language department and appointment localization

- [x] Add centralized department localization for English, Hindi, Bengali, Tamil, and Telugu with English fallback.
- [x] Localize patient-facing appointment labels, instructions, statuses, confirmations, errors, empty states, and help text.
- [x] Localize tests, doctor specialties, appointment types, hospital services, and preparation instructions through stable internal IDs.
- [x] Localize calendar month/day/date/time labels and availability states using the selected patient language.
- [x] Preserve selected language through appointment, intake, token, Health Locker, and confirmation surfaces.
- [x] Add local-language department search that maps all supported labels and common terms to stable department IDs.
- [x] Add Admin translation-management foundations for departments, tests, specialties, appointment types, services, and instructions.
- [x] Add automated coverage for all five languages, search, specialty, test, calendar, confirmation, error, empty, voice-language, accessibility, and regression flows.

## Localization gap corrections

- [x] Localize remaining patient-facing appointment, locker, consent, token, facility labels, and facility options so non-English journeys do not leak English copy.
- [x] Add stable-ID localization registries for appointment types, hospital services, specialties, tests, and preparation instructions.
- [x] Extend Admin translation management beyond departments to tests, specialties, appointment types, services, and instructions.
- [x] Implement localized booking controls with localized date option labels, month/day display, time labels, and availability states.
- [x] Add per-language department synonym/common-term aliases and test them through stable IDs.
- [x] Add automated coverage for localized confirmation, empty, error, and accessibility/layout safety paths across long Indic-script strings.

## Final localization quality pass

- [x] Localize remaining Locker, Consent, Token, and appointment continuity status/timestamp/explanatory strings, including last-action and granted labels.
- [x] Replace hardcoded booking date values with stable localized date-option records and explicit localized month/day/date presentation.
- [x] Add explicit tests for confirmation messages, empty department results, error states, accessibility labels, and long Indic-script layout safety.

## Final patient-copy and verification corrections

- [x] Localize Token fallback/status strings, Locker explanatory/integrity copy, and remaining Consent/appointment downstream copy in all supported languages.
- [x] Add explicit invalid-token, empty-search, unavailable-slot, and upload/error localization assertions.
- [x] Add rendered accessibility/layout checks for long Indic labels, including accessible names, touch-target minimums, and no horizontal overflow at mobile width.

## Final downstream handoff correction

- [x] Localize the intake-to-token success toast and audit remaining downstream patient notifications for English leakage.
- [x] Re-run a non-English patient path through token, Health Locker, Consent, and appointment continuity surfaces and verify localized visible text.

## Final patient notification audit

- [x] Replace remaining non-English-path patient toast/status strings with centralized localized copy.
- [x] Assert Bengali handoff, token, Locker, Consent, voice/error, and confirmation notifications in the browser smoke flow.

## Final global notification verification

- [x] Localize kiosk expiry, reset, and other global patient notification strings with selected-language copy.
- [x] Add browser assertions that explicitly trigger Bengali appointment confirmation, voice fallback, upload/error, and downstream success notifications.
- [x] Re-run the complete Bengali non-English browser verification after those notification assertions pass.

## Final offline and upload-error correction

- [x] Localize the patient-facing offline banner explanation, pending/synced status, and reconnect/offline actions in all supported languages.
- [x] Add a real patient-facing Bengali upload-error interaction and browser assertion for unsupported document files.
- [x] Re-run the full Bengali patient smoke flow after the offline and upload-error corrections.

## Deployment startup guard correction

- [x] Make synthetic demo mode start in production without live ASR, TTS, or OCR providers.
- [x] Preserve fail-closed startup when live provider mode is explicitly enabled without all required providers.
- [x] Add regression tests for demo-mode and live-provider-mode startup configuration behavior.
- [x] Run typecheck, tests, production build, and deployment-oriented startup verification.
- [x] Save a recovery checkpoint after the deployment fix is verified.

## Stale deployment revision follow-up

- [x] Ensure the next managed deployment uses the corrected startup-guard checkpoint rather than the prior failing revision.
- [x] Verify the new deployment revision starts successfully and no longer reports missing-provider startup failure.

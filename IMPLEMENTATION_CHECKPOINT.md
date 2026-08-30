# AYUSH CARE implementation checkpoint

## Scope completed

The supplied AYUSH CARE MVP was updated without replacing the validated golden path. The work focused on the highest-value production-readiness gaps that could be implemented safely inside the current application: consistent multilingual patient intake, explicit Admin navigation, server-side authorization seams, kiosk session hygiene, safer speech and document handling, and fail-closed deployment configuration.

| Area | Completed change | Current boundary |
|---|---|---|
| Patient kiosk | Added centralized English, Hindi, Bengali, Tamil, and Telugu copy for entry, consent, navigation, answer modes, and common intake controls. | Clinical content that has no approved translation remains explicitly reviewable rather than being invented. |
| Consent | Preserved consent-first gating, added localized consent states, revocation copy, timestamps, and no-capture messaging. | Consent is persisted in the current demo/session model; production consent evidence must be stored in the authorized backend. |
| Voice | Added locale-aware browser speech recognition and a confidence threshold that asks patients to repeat unclear speech. | Browser speech recognition remains a sandbox adapter; production ASR/TTS provider wiring is not enabled. |
| Documents | Added PDF/image type validation, a 10 MB limit, and a visible synthetic-review notice. | The demo does not upload or OCR document bytes into a production record. |
| Authorization | Added encounter-scoped shared contracts, a reusable server authorization service, denial-by-default checks, and protected AI summary access. | The current login remains synthetic and must be replaced by real institutional authentication before deployment. |
| Admin | Added an explicit Admin route alias and a de-identified configuration/security workspace covering organizations, facilities, roles, languages, modules, integrations, and audit posture. | Controls are intentionally read-only demo affordances until backed by real persistence and audited server mutations. |
| Kiosk recovery | Added inactivity reset behavior for the dedicated kiosk route and verified that stale role/draft state is cleared. | The timeout is client-side; production kiosks should also use managed device/session policy. |
| Deployment safety | Added explicit deployment/provider modes and production checks for synthetic data, ASR, TTS, OCR, database, and session secret configuration. | Production configuration is intentionally fail-closed until those dependencies are supplied. |

## Verification

The application was checked with the following commands after implementation:

| Check | Result |
|---|---|
| `pnpm check` | Passed with no TypeScript errors. |
| `pnpm test` | Passed: 8 test files and 22 tests. |
| `pnpm build` | Passed for the Vite client and bundled server. The existing analytics placeholder and bundle-size warnings remain non-blocking. |
| `node scripts/golden-path-smoke.mjs` | Passed end to end, including Bengali duration choices, patient consent, encounter-token handoff, doctor review, prescription, report verification, Health Locker, facility dashboard, and Admin dashboard. |
| Browser review | Confirmed the AYUSH CARE document title, Admin workspace, configuration/security panels, and Bengali kiosk labels render correctly. |

## Explicit production boundary

This repository remains a **synthetic demonstration**, not a deployable clinical system. It does not claim to provide real ABHA/Aadhaar authentication, OTP delivery, OCR, external lab exchange, production ASR/TTS, live hospital integration, clinical decision support, or autonomous triage. The UI continues to mark AI output as draft, editable, provenance-aware, and subject to clinician verification. The next production phase should connect the authorization service to real identity and organization records, persist encounters and consent server-side, add encrypted object storage and malware scanning for documents, configure approved language providers, and complete clinical, security, accessibility, privacy, and regulatory validation.

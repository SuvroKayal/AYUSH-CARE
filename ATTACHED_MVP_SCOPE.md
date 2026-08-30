# AYUSH CARE Attached MVP Scope

## Upgrade now in the prototype

The prototype now adds a kiosk-first patient entry with self-service, caregiver, and staff-assisted modes; five patient-facing language choices; consent before patient data capture; large-text preference; help, repeat, not-sure, and prefer-not-to-answer controls; real browser speech capture with locale mapping; deterministic complaint branching; patient-friendly AYUSH routine fields; provenance labels; offline synthetic draft persistence; and the existing clinician verification, report, locker, consent, and facility journey.

## Simulated for judging

The mock login, synthetic appointment catalog, curated document extraction, clinician queue, AI-assisted phrasing, facility aggregates, and Health Locker records are intentionally simulated. They demonstrate the contracts and safety boundaries without representing real patient data or production integrations.

## Deferred beyond this SIH MVP

Production ABHA/ABDM authentication, real OCR and document ingestion, real speech-to-text service integration, multilingual translation management, database-backed cross-device kiosk recovery, FHIR/NDHM interoperability, production consent registry, role-based organization administration, and clinical validation are not represented as complete production capabilities.

## Safety boundary

No field is silently invented. Patient responses are marked as patient reported, document values remain unverified until clinician confirmation, AI phrasing remains editable, red-flag rules explain their trigger and route clinician attention, and all screens show synthetic-data and non-diagnostic language.

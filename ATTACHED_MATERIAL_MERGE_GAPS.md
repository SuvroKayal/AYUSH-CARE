# AYUSH CARE Attached-Material Merge Analysis

## Executive decision

The two attached documents are strongly aligned with the existing AYUSH CARE direction, but they describe a production healthcare platform while the repository is currently a validated synthetic demonstration. The safe merge strategy is to preserve the tested phased golden path, strengthen the shared contracts and backend boundaries, and clearly separate implemented demo behavior from capabilities that require real identity, tenant data, clinical validation, security review, or external integrations.

## Compatible requirements to implement now

The current repository can safely support stronger role-specific navigation, a dedicated kiosk entry, explicit patient confirmation before token generation, opaque synthetic encounter tokens, richer complaint branching, language-aware answer metadata, provider interfaces, provenance fields, versioned clinical summary states, audit-event contracts, safe configuration flags, and additional authorization-focused tests. These changes preserve the existing patient, doctor, facility, authority, consent, offline, Health Locker, document, and report screens.

## Conflicts and boundaries

| Requirement from attachments | Current state | Merge decision |
| --- | --- | --- |
| Login-first experience | The public landing page remains at `/`, with mock role selection at `/login`. | Preserve the public landing page for the SIH demo, but keep `/login` as the only workflow entry and label role selection as sandbox authentication. Production identity must come from the server session. |
| Server-side RBAC and tenant isolation | The demo route guard uses synthetic client session state; Manus OAuth exists in the template but no domain tenant model is active. | Add typed server authorization contracts and tests without pretending the current demo is production RBAC. Keep client guards as UX only. |
| Patient/Hospital/Admin role split | Current demo roles are patient, doctor, facility, and authority. | Preserve compatibility aliases in the demo and add explicit `hospital_admin` / `system_admin` domain roles in shared contracts. Do not expose global admin controls through the existing demo route until backed by server authorization. |
| Clinical source of truth in database | Current workflow state is synthetic client/session state. | Do not silently migrate demo data into a fake medical source of truth. Add backend schema and procedures only where an end-to-end authenticated implementation can be validated; keep demo mode visibly synthetic. |
| Full multilingual experience | Language selection exists, but some patient-facing choices and helper text remain English. | Implement a shared translation registry and same-language option labels for the supported demo languages; retain English fallback only when a translation is unavailable and show the fallback state during development. |
| Real OCR/ASR/TTS/ABDM/HIS/FHIR | Provider abstractions exist partially; real credentials and official endpoints are unavailable. | Add typed adapter interfaces and explicit DEMO/SANDBOX/PRODUCTION modes. Never claim a mock exchange is production-connected. |
| Kiosk timeout and hardware providers | Kiosk styling and offline draft behavior exist; automatic timeout and hardware abstractions are incomplete. | Add a dedicated `/kiosk` entry and inactivity reset for temporary synthetic state. Keep scanner, printer, camera, and microphone as provider contracts with browser/mock implementations. |
| Clinical safety | Deterministic red flags, clinician verification, missing markers, and consent-first entry exist. | Extend rules and audit states while preserving non-diagnostic language. High-risk cases must remain staff/clinician-gated. |
| Token generation | The demo has a synthetic staged flow but does not yet expose a complete persisted encounter/token service. | Add an opaque, collision-resistant demo token contract and idempotent submission tests; label the implementation as sandbox until persisted backend encounters are active. |

## Production-readiness classification

| Classification | AYUSH CARE interpretation |
| --- | --- |
| IMPLEMENTED | Tested synthetic UX, deterministic intake, provenance display, consent-first entry, clinician verification, red flags, offline draft helper, Health Locker, dashboards, and phased route flow. |
| SANDBOX | Manus OAuth-backed project shell, synthetic seeded roles, demo token/session behavior, browser speech recognition, mock document extraction, and resettable golden-path smoke tests. |
| MOCK | Demo role picker, curated document extraction values, seeded analytics, demo integrations, and browser-only patient session persistence. |
| EXTERNAL SERVICE REQUIRED | Production OTP, clinical-grade ASR/TTS/OCR, ABDM exchange, HIS integration, FHIR exchange endpoint, malware scanning, real notifications, and managed tenant persistence. |
| CLINICAL VALIDATION REQUIRED | Complaint question registry, red-flag coverage, AYUSH mappings, patient wording, clinician workflow, and any clinical summary output. |
| SECURITY REVIEW REQUIRED | Tenant isolation, object-level authorization, secrets, retention, audit policy, threat modeling, and production deployment configuration. |

## Highest-value merge order

The implementation should first make the language and answer registry consistent, then add kiosk reset and token/confirmation contracts, then strengthen server-side role and tenant authorization seams, then add adapter interfaces and audit/versioning contracts. Each change must have focused tests and must not weaken the existing golden-path smoke test. Real production integrations should remain disabled unless their credentials, official endpoints, and validation responsibilities are supplied.

## Acceptance rule

The project must not be described as a fully production-ready clinical platform until authenticated server-side RBAC, tenant-isolated database persistence, secure private document storage, real provider configuration, audit/retention controls, clinical validation, security review, and production deployment checks are complete. The next checkpoint should be described as a production-oriented synthetic prototype unless those conditions are met.

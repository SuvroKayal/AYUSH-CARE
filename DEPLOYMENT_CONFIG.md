# AYUSH CARE Deployment Configuration

The current checkpoint is a **synthetic demo/sandbox**. Provider integrations are intentionally not enabled and no real credentials are stored in the repository.

| Configuration | Demo default | Production requirement |
| --- | --- | --- |
| `AYUSHCARE_ENV` | `demo` | `production` only after clinical and security review |
| AI / ASR / TTS / OCR | `DEMO` browser or fixture behavior | Configured provider adapters and server-managed secrets |
| ABDM / FHIR / HIS | Not connected | Official current endpoints, consent authorization, transaction references, and audit records |
| Database | Template-backed project database | Tenant-isolated schema with foreign keys, indexes, transactions, and retention policy |
| Documents | Synthetic references and curated extraction | Private object storage, randomized keys, signed URLs, validation, size limits, and malware scanning |
| Authentication | Manus session plus clearly labeled demo role picker | Production identity/OTP/MFA provider, secure session lifecycle, rate limiting, and server-side RBAC |
| Analytics | De-identified synthetic aggregates | Measured operational metrics with no PHI in general analytics or logs |

Secrets must be added through the project’s managed secret configuration, never committed to `.env`, `.env.example`, source code, or browser storage. Production must disable demo accounts, synthetic records, mock exchange success, and fake provider success unless a separate test environment explicitly enables them.

## Required production checks

Before a production deployment, configure and validate `DATABASE_URL`, session secrets, provider credentials, storage configuration, official integration endpoints, allowlisted CORS, secure headers/CSP, request limits, audit retention, and error/metrics sinks. Run the authorization, patient-isolation, tenant-isolation, token-uniqueness, consent, provenance, upload-security, integration-adapter, offline-recovery, build, and deployment checks in the release environment.

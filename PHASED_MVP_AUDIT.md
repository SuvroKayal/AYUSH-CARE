# AYUCARE Phased MVP Audit

## Current foundation

The project is a Manus full-stack React 19/Vite application using Tailwind 4, Express, tRPC, Drizzle, and built-in Manus OAuth. The active application route is defined in `client/src/App.tsx` with the main experience in `client/src/pages/Home.tsx`; the starter also provides `DashboardLayout`, `AIChatBox`, shared UI primitives, and the `useAuth` hook. The existing implementation is a single-page prototype with role tabs and local component state rather than a connected route/state machine.

The backend currently exposes the starter system and authentication procedures through `server/routers.ts`. Database access is centralized in `server/db.ts`, with the starter `users` table in `drizzle/schema.ts`. The project already contains shared deterministic AYUCARE helpers for intake questions, case-sheet provenance, red-flag evaluation, prescription hashing, offline draft merging, synthetic fixtures, and unit tests in `server/ayucare.test.ts`. The current test suite has passed typecheck and six unit tests.

## Current gaps against the requested golden path

| Golden-path stage | Current state | Decision |
|---|---|---|
| Landing | Polished landing/hero is present | Preserve visual language; add real CTAs |
| Login | Role tabs act as development navigation | Replace primary entry with mock login route and demo role selection |
| Appointment | Not yet represented as a connected state | Add appointment selection and confirmation before intake |
| AI intake | Present as local component state | Preserve, but make it appointment-scoped and branching |
| Doctor review | Present as a visual workspace | Preserve layout; connect to shared case state |
| Consultation | Implied by doctor actions only | Add explicit consultation state and completion action |
| Prescription/report | Prescription controls are present; document flow is partial | Add explicit signed prescription/report state and review markers |
| Health Locker | Timeline is present | Connect timeline entries to the golden-path state |
| Consent | Mentioned visually but not actionable | Add consent step with clear mock/synthetic wording |
| Facility dashboard | Present with seeded aggregate visuals | Preserve and connect completion metrics to demo state |

## Refactor constraints

Do not rewrite the visual system or remove the existing deterministic helpers. Build a small route-aware state machine around the existing experience. Keep all identity, appointment, document, and clinical values synthetic. Use local state plus local storage for the demo golden path first; introduce database procedures only after the client flow is stable and tested. Each phase must have a focused test and a browser check before the next phase starts.

## Phase order

Phase 2 will implement landing, mock login, and appointment confirmation. Phase 3 will connect appointment completion to the patient intake and draft case sheet. Phase 4 will add explicit doctor review, consultation completion, and prescription/report state. Phase 5 will connect Health Locker, consent, offline sync, and facility dashboard metrics. Phase 6 will run the complete browser regression and save the next checkpoint.

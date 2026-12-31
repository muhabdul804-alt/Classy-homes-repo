# Classy Homes implementation reconciliation — working evidence record

Branch: implementation/remaining-website-pages
Scope: public website, De Rawlings acquisition journey, tracking, CRM and Dashboard.
Status: OPEN. This is an evidence ledger, not a source amendment or a launch approval.

## Verified implementation changes

| Requirement | Evidence | Status |
|---|---|---|
| About service cards reach Services anchors (CPD-006) | src/pages/AboutPage.tsx; commit 6791186. All five current About cards have matching Services anchors. | Implemented; browser verification pending |
| Acquisition first/last touch survives internal navigation (CPD-039) | src/lib/tracking.ts; commits a90ec58, a457c56; supabase/functions/track-event/index.ts commit f2beeaa | Implemented; edge integration verification pending |
| GDE accordion accessible control/panel relationship | src/pages/GdePage.tsx; commit 1bdf2b2 | Implemented; manual keyboard/screen-reader verification pending |
| Canonical legacy property thank-you redirect | src/App.tsx; commit 3ca4aaa | Implemented; regression verification required on final head |
| Premature GDE property entry event removed | src/pages/GdePage.tsx and src/pages/PropertyPage.tsx; commits 5b38831 and 2cec528 | Implemented; final event audit pending |

## Explicit source discrepancies

| ID | Finding | Required resolution |
|---|---|---|
| CPD-009 | Homepage currently has five service cards. Services has six categories. Homepage package v1.7 and Services v1.0 describe broader service taxonomy. | Reconcile exact Homepage public copy and destinations through controlled source revision; do not fabricate a sixth card. |
| CPD-012–014 | GDE has eight source-backed cards (CH-COPY-1034–1041). No individual rent/lease card. Property and inspection form are purchase-oriented. Services v1.0 requires leasing experience, GDE situation identification and inspection intent. | Recover exact governing wording/field definition or issue controlled source amendment. Implement client and server together; do not bypass qualification by changing labels alone. |
| CPD-015 / CPD-020 | Buyer approved source references /properties; project decision retains /gde and defers /properties. | Record controlled source amendment to Buyer route and shared footer/navigation; do not silently treat both routes as active. |
| CPD-028–030 / CPD-039 | Client now sends separate first and last attribution. Edge function stores first once per journey and updates last. | Verify concurrent events, consent revocation, new acquisition touches, DB constraints and actual dashboard reporting. |
| CPD-032–034 | Seller CRM and dashboard mappings require independent source-to-schema audit. | Inventory governing original documents, map actual tables/RPCs, role policies and reporting outputs. |
| CPD-025 | Conversion requires confirmed lead creation, not interaction or thank-you view. | Verify all assessment endpoints, deduplication, failure/retry and dashboard conversion calculations. |

## Current code evidence

- GDE: src/content/gde.ts, src/pages/GdePage.tsx.
- Property: src/content/property.ts, src/content/inspection-form.ts, src/components/InspectionModal.tsx.
- Tracking: src/lib/tracking.ts, supabase/functions/track-event/index.ts.
- Property lead capture: src/lib/leads.ts, supabase/functions/submit-lead/index.ts.
- Contact assessment: supabase/functions/contact-assessment/index.ts.
- CRM: src/lib/crm.ts and Supabase migrations/RLS.
- Routes: src/App.tsx.
- Source decision register: docs/CH-DEC-001_Integrated_Cross-Page_Decision_Register_v0.1_DRAFT.md.

## Remaining acceptance gates

1. Compare all rendered public copy and interactive states against the governing source packages.
2. Resolve the leasing and Homepage source discrepancies without inventing public copy.
3. Complete event-by-event frontend/backend/database/dashboard mapping, including zero-PII boundaries.
4. Verify Buyer, Seller, Contact and inspection lead creation, source/purpose mapping, deduplication and status transitions.
5. Verify RLS, Manager/Admin boundaries, audit history and dashboard calculations against original architecture records.
6. Run final-head build, typecheck, browser regression, database migration and endpoint tests.
7. Perform keyboard/focus and manual screen-reader checks; verify live review deployment matches final commit.
8. Keep production activation, authentic media, external notification credentials and legal approval separately identified.

CI success is not source-conformance or deployment evidence. No row may be marked complete without its corresponding verification.

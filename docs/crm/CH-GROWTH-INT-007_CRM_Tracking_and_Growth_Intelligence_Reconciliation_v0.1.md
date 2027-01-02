# CH-GROWTH-INT-007 — CRM, Tracking and Growth Intelligence Reconciliation

**Version:** 0.1  
**Status:** Implementation evidence record — not a final cross-page tracking approval  
**Date:** 2 January 2027  
**Base:** PR #15 head `af599731d41d8bf832631ea151907a5c6b9ee76f`

## 1. Authority set and provenance

The original Classy Homes handoff is the thirteen-file set, not a second set of thirteen CRM documents:

- DOC-001–DOC-005 in `docs/classy-homes/governing/`
- SRC-001–SRC-005 in `docs/classy-homes/original-sources/`
- CH-FINAL-QA-001
- handoff manifest
- root SHA256SUMS

Canonical governing releases recovered from the Library:
- DOC-001 v1.2 — historical source archive.
- DOC-002 v1.1 — exact copy and publication status.
- DOC-003 v1.1 — decisions, corrections and supersession.
- DOC-004 v1.4 — implementation requirements and acceptance.
- DOC-005 v1.3 — execution control and sequencing.

The final QA report records PASS WITH CONTROLLED EXCEPTION, including the Copy-ID-to-placement map that must be built against actual page/component placements before publication. It also records source integrity and the five-source archive manifest. This is not production or launch approval.

Original architecture evidence recovered from SRC-004 and SRC-005 includes the nine connected operating-system layers, shared visitor/session/journey identity, multi-touch attribution, three-way data separation, append-only event/status/audit histories, no-guess identity resolution, the five-level dashboard, and the distinction between public acquisition producers and internal CRM/analytics consumers.

## 2. Five-level Growth Intelligence acceptance model

The architecture's five levels are:

1. **Campaign Performance** — platform, campaign, objective, spend, impressions, reach, clicks, CTR, CPC and CPM (platform-reported), separately displayed from internal visits, leads, inspections, opportunities, closed transactions and revenue (internal).
2. **Motivation and Creative Performance** — campaign/ad-set/ad/creative/messaging motivation, engagement, landing behaviour, conversion, lead quality and opportunity progression. Advertising motivation must not be inferred from the visitor's self-declared GDE situation.
3. **Funnel Progression** — journey entry, GDE, property engagement, form starts/progression/submissions, WhatsApp/telephone handoffs, lead progression, inspections, opportunities and transactions. Clicks/handoffs are not proof of completed offline actions.
4. **Individual Lead Profiles** — source, journey, property interest, declared intent, observed engagement, form responses, conversations, status, inspection/opportunity/follow-up history and actual outcomes. Facts, observations, self-declarations and hypotheses must remain distinct.
5. **Individual Journey Timeline** — chronological append-only first arrival, attribution, GDE/property interactions, CTA/handoff events, form activity, lead creation, contact attempts, conversations, inspections, offers, negotiations and transactions.

The dashboard reads authoritative records; it must not create duplicate CRM or operational records. Behavioural events, PII-bearing CRM records and operational outcomes remain separate.

## 3. Page-level tracking source inventory recovered

| Page | Tracking source | Recovered status | Key boundary |
|---|---|---|---|
| Homepage | TRACK-HOME-001 v1.1 | Approved; present in Homepage package v1.7 | Visitor intent/context may support authorised lead handlers; downstream outcomes inform learning; browsing alone is not qualification. |
| About | TRACK-001 v1.0 | Approved in About package v2.0 | Measure page/section/CTA and onward journey; no separate enquiry queue. |
| Services | TRACK-SERVICES-001 v0.2 | Approved in Services package v1.2 | Distinguish popup open, service selection, qualification progression, successful submission and qualified outcomes; popup open is not a lead. |
| Buyer | TRACK-BUYER-001 v1.0 | Approved/locked in Buyer package | Successful persisted Buyer Assessment is primary conversion; thank-you view is confirmation only; preserve CTA origin and acquisition source; no PII/sensitive assessment data in analytics. |
| Seller | TRACK-SELLER-001 v0.2 | Complete review edition, pending final approval | Page-level measurement requirements only; provider, global event dictionary, CRM mapping and dashboard architecture deferred. Do not treat as approved. |
| Contact | TRACK-CONTACT-001 v0.1 | Approved; included in Contact package v0.7 and retained in v1.2 correction | Shared service qualification, attribution persistence, submission semantics and reporting; global system integration remains cross-page work. |
| GDE / De Rawlings | Original source and implementation tracking requirements | Source requirements exist; global reconciliation remains open | Preserve existing GDE/property event taxonomy and inspection journey; no event-to-offline-outcome assumptions. |

The matrix is a source inventory, not a claim that all page event dictionaries have been reconciled into one approved global dictionary. Exact standalone/cumulative package control remains governed by each current approved package and DOC-003.

## 4. Current database and implementation evidence

QA Supabase project inspected read-only on 2 January 2027.

Observed event storage:
- `public.tracking_events`: `id`, `event_name`, `visitor_id`, `journey_id`, `event_data` JSONB, `occurred_at`, `received_at`.
- `public.journeys`: `id`, `visitor_id`, `journey_key`, `started_at`, `last_activity_at`, `entry_path`, `gde_entry`.
- `public.attribution_touches`: `id`, `journey_id`, `touch_type`, UTM source/medium/campaign/content/term, referrer, landing path and capture timestamp. QA read-only count at this pass: 8 touch rows, 6 visitors, 0 consent_records rows.
- Sample event metadata includes event ID, consent flag, interaction sequence, journey type, navigation source, property and situation identifiers. The sample does not establish a complete platform campaign/ad/creative/motivation registry or full multi-touch attribution model. The UTM touch table does provide source/medium/campaign/content/term values that can be reported as recorded attribution labels; it does not prove platform spend, ad delivery, creative identity or tested motivation.
- `public.crm_lead_records` stores Buyer/Seller/Contact canonical qualification identity and source context separately from De Rawlings `public.leads`.
- `public.opportunities` and `public.opportunity_stage_history` are separate from the De Rawlings eight-status lead lifecycle.
- `public.follow_up_tasks` supports both De Rawlings `lead_id` and qualification `crm_lead_id`, mutually exclusive under PR #15.

Existing Growth Intelligence code had headings for all five levels, but the implementation did not expose an individual journey timeline and clearly marked platform/creative data unavailable. The follow-on UI change adds a journey selector and chronological event display using the existing `tracking_events.journey_id` and event timestamp. It also reads `attribution_touches` to display UTM source/medium/campaign touch counts and UTM content labels, while clearly stating that these are internal attribution records—not platform metrics or verified creative/motivation results. Funnel display is a raw-event count view and is not a unique-person conversion calculation.

## 5. CRM operational workflow reconciliation

The following implementations are present in the existing internal workspace branch and/or current CRM implementation chain:

- Staff assignment picker via `assignable_staff()` and follow-up creation/completion via server-side RPCs.
- Contact candidate discovery from shared identity keys; candidate overlap is not proof of identity. Verified merge requires method, evidence reference and reason through a server-side RPC.
- Opportunity creation and manually editable seven-stage opportunity progression; stage changes are recorded in `opportunity_stage_history`.
- Opportunity stage history is displayed in the workflow UI.
- Transaction completion remains deferred; no transaction model or automatic legal-transfer implication is introduced.
- Qualification CRM now has separate Buyer/Seller/Contact canonical records, reviewed contact association and audit history, unified contact profile, and qualification-linked interaction/follow-up records.
- De Rawlings `public.leads` remains its own eight-status lifecycle.

Opportunity stages recorded in the existing implementation: Qualified; Inspection scheduled; Inspected; Offer/negotiation; Transaction progressing; Closed-won; Closed-lost. The owner has explicitly directed that authorised staff be able to manually correct stages, including reopening. The currently documented implementation keeps opportunity management Admin-only; Manager authority is not inferred from Manager lead-status permissions.

## 6. UI/accessibility work in this pass

- Admin Control Center and Manager Workspace section navigation now has an accessible navigation label, pressed-state semantics for the selected section button, and visible keyboard focus styling.
- Growth Intelligence now presents the five levels with explicit source/metric boundaries and a selectable chronological journey-event timeline.
- No PII-bearing event payload is rendered in the timeline.
- These are source changes, not a completed browser accessibility certification. Keyboard, screen-reader and populated-record browser verification must still be run against the new PR head.

## 7. Unclosed items

1. Full global event dictionary and per-event parameter/identity/dedupe/consent/retention rules must be reconciled from all page tracking sources and the original architecture; do not infer the missing provider/attribution fields.
2. Platform campaign metrics and creative/motivation joins are not currently connected. Campaign/ad-set/ad/creative registry and verified platform data integration remain unimplemented.
3. End-to-end attribution persistence from first/last touch through journey, submission, canonical CRM record and downstream outcome remains incomplete.
4. Level 4 must eventually aggregate qualification profiles and verified journey context without exposing sensitive form responses to analytics.
5. Funnel conversion denominators, unique visitor/session rules, abandonment windows and cross-device identity are not to be invented; they need source-backed global reconciliation.
6. Seller TRACK v0.2 remains pending final approval.
7. Populated Admin/Manager browser tests, responsive/keyboard/focus/form checks and manual screen-reader verification remain outstanding.
8. QA currently contains limited data; synthetic acceptance tests must be rollback-only or browser-mocked. Do not retain synthetic records.

## 8. Verification and release boundary

This document records source/code/database evidence and implementation gaps. It does not authorise production migration, external ad-platform connections, email activation, deployment, publication or merging. All PRs in the CRM stack remain subject to their own CI and integration review.

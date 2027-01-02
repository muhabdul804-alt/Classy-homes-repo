# CH-CRM-INT-001 — Canonical Assessment-to-CRM Lead Integration Decision

**Version:** v0.1  
**Status:** DRAFT — technical recommendation for owner decision; not an approved schema or migration  
**Prepared:** 2 January 2027  
**Baseline:** main `5feda9cfd1916436eb1ad1468f88e0e673bc164d`  
**Scope:** Buyer, Seller and Contact assessment-to-CRM conversion. De Rawlings inspection remains a separate existing lead lifecycle.

## 1. Why this decision is required

The current application correctly persists separate assessment records, but those records are not yet linked to canonical CRM lead records. A successful form receipt, notification, queue entry or thank-you view must not be described as canonical CRM lead creation.

Read-only QA database inspection confirms:
- Buyer submissions are stored in `public.buyer_assessments`, idempotent by `submission_key`.
- Seller submissions are stored in `public.seller_assessments`, idempotent by `idempotency_key`; ordinary/distress context and acquisition context are preserved.
- Contact submissions are stored in `public.contact_assessment_submissions`, idempotent by `request_id`; service, service category, purpose, property context, subtype, answers and source context are retained.
- The assessment tables do not currently contain a `lead_id` relationship to the CRM.
- `public.leads` is the De Rawlings inspection lifecycle. Its source constraint currently permits only `Website inspection request` and `Manual registration`; its eight exact statuses and transition rules are locked.
- Buyer and Seller have separate human-review tables and notification outboxes. Contact has separate intake, review/notification and conversion-outbox structures.

## 2. Governing constraints

1. Keep Buyer, Seller, Contact and De Rawlings inspection as distinct conversion journeys and retain each assessment as the authoritative detailed submission record.
2. Do not widen or repurpose the De Rawlings `public.leads` source/status model for Buyer, Seller or Contact.
3. Preserve the exact eight De Rawlings statuses and their transition matrix.
4. Do not copy Buyer status, email, booking or review behaviour into Seller or Contact.
5. Preserve ordinary/distress context and the original page, section, CTA and acquisition context independently.
6. Do not treat visitor/session/event identifiers as person or lead identifiers.
7. Do not auto-merge contacts on matching phone or email. Matching may create candidates; merge requires authorised verification and history.
8. Do not send PII, raw assessment answers, property addresses or free text to analytics.
9. Do not invent purpose IDs, CRM statuses, status transitions, assignment rules, event names, retention periods or business lifecycle outcomes.
10. Notification delivery and analytics failures must not undo an already committed canonical CRM record.

These constraints are grounded in DOC-003 D-014–D-020, DOC-004 REQ-012–REQ-017, DOC-005 Phases 2, 4 and 7, CH-DEC-001 WCD-023–WCD-050 and CPD-020–CPD-030, and the approved Buyer/Seller/Contact packages.

## 3. Recommended architecture (proposal only)

### 3.1 Preserve the existing De Rawlings lead table

Keep `public.leads` as the De Rawlings inspection-specific lead record. Do not add Buyer/Seller/Contact source values or reuse its inspection statuses.

### 3.2 Add a distinct canonical CRM lead record for non-inspection assessments

**Recommendation for owner decision:** create a separate canonical record type (working name: `public.crm_lead_records`) for Buyer, Seller and Contact submissions. Each record would:
- Have one stable canonical CRM ID.
- Link to a `public.contacts` record.
- Store a controlled journey/source discriminator (Buyer, Seller or Contact).
- Store the exact source assessment type and source assessment UUID.
- Preserve source/CTA/acquisition context separately from journey intent.
- Preserve journey-specific purpose/context fields without collapsing Buyer, Seller and Contact qualification.
- Enforce one canonical record per source assessment with a unique source-type/source-ID pair.
- Be created atomically with the successful assessment submission, or through a transactional, retry-safe conversion operation that cannot create duplicates.
- Retain an immutable source reference to the full assessment; do not copy all raw answers into analytics or flatten them into a generic record.

This is a proposed separate record type, not a decision to widen `public.leads`. It would be the canonical CRM intake/lead identity for these journeys while their detailed assessment rows remain authoritative source records.

### 3.3 Do not introduce an unapproved lifecycle

The proposed record deliberately has **no new business status or transition matrix** in this draft. Existing assessment review markers remain review workflow metadata, not a substitute for canonical lead status. A status field and any transition rules must be added only after the owner approves a source-backed mapping. This avoids inventing a generic "New", "Qualified" or "Open" status.

### 3.4 Contact association and identity

A submission may create a distinct contact record and link it to the canonical record. Existing contact matches must be surfaced as candidates only. Do not reuse or merge a contact solely because an email address or phone number matches. Any future merge remains an authorised, audited operation.

### 3.5 Analytics and notifications

- Keep notification outboxes separate from canonical record creation.
- Emit a canonical `lead_created` conversion only after the canonical CRM record is committed and the relevant consent/event rules permit it.
- A CTA click, assessment open, receipt ID or thank-you page view is not a lead-created event.
- The current Contact `contact_conversion_outbox` is populated by an assessment-insert trigger and stores the event name `lead_created`, although no canonical CRM lead linkage exists. This is a semantic discrepancy to correct as part of the approved integration: do not report it as verified canonical lead creation.
- Do not change the global event dictionary or consent model in isolation from the cross-page integration decision.

## 4. Source-to-record mapping that can be preserved now

| Journey | Authoritative source record | Context that must remain distinct | Canonical linkage |
|---|---|---|---|
| Buyer | `buyer_assessments.id` | `pathway` (normal/distress), answers, CTA origin, acquisition context, consent | Not yet implemented |
| Seller | `seller_assessments.id` | `context` (ordinary/distress), origin, source context, privacy acknowledgement and marketing consent | Not yet implemented |
| Contact | `contact_assessment_submissions.id` | selected service/purpose, service category, property context, subtype, source context, consent | Not yet implemented |
| De Rawlings inspection | Existing `leads.id` | inspection request, development and eight-status inspection lifecycle | Existing canonical record; preserve unchanged |

## 5. Decisions required before database implementation

| Decision | Recommendation | Status |
|---|---|---|
| Canonical record model for Buyer/Seller/Contact | Separate `crm_lead_records` table; do not repurpose De Rawlings `leads` | Owner decision required |
| Source discriminator values | Buyer, Seller, Contact, each with a source-assessment UUID | Proposed; owner confirmation required |
| Purpose/subtype mapping | Preserve source-native values and map only where an approved controlled vocabulary exists | Exact mapping unresolved |
| Initial CRM status and transitions | No new status until a controlled status map is approved | Unresolved; do not invent |
| Contact creation/matching | Create/link without auto-merge; duplicate candidates only | Existing identity principle governs |
| Assessment-to-record atomicity | Transactional RPC conversion, unique source reference, idempotent retry | Technical recommendation |
| Dashboard counts | Report persisted assessments, canonical records and qualified outcomes separately | Metric definitions require approval |
| Contact `lead_created` event | Trigger only from committed canonical record creation, subject to consent | Corrective requirement; event integration pending |

## 6. Implementation and acceptance plan after decision

1. Record the owner-approved canonical record type, source discriminator, purpose/subtype mapping and status policy in a controlled decision amendment.
2. Add one migration with RLS enabled, restricted grants, unique source linkage, foreign keys and auditable provenance. No DELETE policy.
3. Update each submission RPC so a successful new submission creates exactly one canonical record in the same transaction; an idempotent retry returns the existing assessment and canonical IDs, and a conflicting retry fails without creating another record.
4. Create/link contact records without automatic identity merging; preserve candidate matches for authorised review.
5. Update Admin CRM views/queues to display the canonical record alongside its source assessment, with separate Buyer/Seller/Contact context and existing capability checks.
6. Correct conversion reporting so a submission, canonical lead creation, human review, qualification and downstream business outcome are separately counted.
7. Add rollback-only SQL tests for first submission, retry, conflicting retry, concurrent retry, source uniqueness, RLS, unauthorised access, no cross-journey contamination, no automatic contact merge, and notification/analytics failure isolation.
8. Run migration replay, advisors, typecheck, lint, endpoint tests, journey-specific browser regressions and full CRM permission tests.

## 7. Explicit non-changes

This proposal does not:
- Change the De Rawlings eight-status lifecycle.
- Merge Buyer, Seller and Contact forms or assessment records.
- Treat Seller as a Buyer variant.
- Create opportunity or transaction stages.
- Define qualification scoring or automatically qualify/reject submissions.
- Activate production endpoints, notification delivery, analytics providers or external services.
- Change public copy, publish, deploy or create a ZIP.

## 8. Approval boundary

This document is a technical recommendation prepared from the actual repository, QA schema and governing sources. It is not an approved schema, migration or status map. No database changes should be applied until the owner decides the canonical record model and confirms the unresolved mapping fields above. The rest of the technical implementation can then proceed without reopening the page-level assessment designs.

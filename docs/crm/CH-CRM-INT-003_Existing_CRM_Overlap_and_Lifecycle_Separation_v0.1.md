# CH-CRM-INT-003 — Existing CRM overlap and lifecycle separation audit

**Version:** 0.1  
**Status:** Reconciliation record / next-step design  
**Date:** 2 January 2027  
**Scope:** Existing Admin Control Center, Manager Workspace, CRM core schema, Buyer/Seller assessment queues, Contact assessment intake and PR #12 qualification CRM.

## 1. Executive finding

The new qualification CRM is not a duplicate implementation of the existing De Rawlings lead workflow. It is an additive, source-specific layer for Buyer, Seller and Contact assessment submissions, which previously persisted in their own assessment tables and were presented through separate review queues.

There is, however, an intentional conceptual overlap in the word **lead**: the platform already has a `public.leads` table, while PR #12 adds `public.crm_lead_records`. These tables must remain clearly distinguished by responsibility and connected deliberately in the future wider CRM architecture. They must not silently become two competing sources of truth for the same operational record.

## 2. What already existed before PR #12

| Existing component | Actual responsibility | What it is not |
|---|---|---|
| `public.contacts` | Shared person/contact directory, identity keys and explicit contact-merge history | Not a qualification record or business opportunity |
| `public.leads` | De Rawlings inspection/acquisition lifecycle and manual registration, with its exact eight approved statuses | Not a generic Buyer/Seller/Contact assessment pipeline |
| `public.lead_status_history` | Append-only history for the De Rawlings eight-status lead workflow | Not the history table for every Classy Homes journey |
| `public.enquiries` / `enquiry_interests` | Enquiry detail associated with the De Rawlings lead model | Not Buyer/Seller assessment storage |
| `public.interactions` | Recorded staff/customer interactions linked to contacts and optionally De Rawlings leads | Not an assessment submission |
| `public.opportunities` and related workflow | Existing opportunity foundation/UI; the current dashboard still treats wider opportunities/transactions as not yet operational where workflow is unapproved | Not an approved universal Buyer/Seller status matrix |
| Buyer assessment queue | Read/review view over `buyer_assessments` plus `buyer_assessment_reviews` | Not a canonical CRM lead or a Buyer business pipeline |
| Seller assessment queue | Read/review view over `seller_assessments` plus `seller_assessment_reviews` | Not a canonical CRM lead or a Seller business pipeline |
| Contact assessment intake | Source-specific persisted Contact submission and intake status | Not the shared Contacts directory or a fully mapped Contact lifecycle |

The screenshot provided by the owner shows the pre-PR #12 navigation: Leads & Enquiries, Buyer Assessments, Seller Assessments, Contacts and Opportunities. These are distinct modules/queues. PR #12 replaces the Buyer and Seller assessment-queue content with their canonical qualification CRM views and adds Contact CRM. The separate Leads & Enquiries and Contacts Directory views remain.

## 3. What PR #12 adds

`public.crm_lead_records` is a cross-qualification canonical index for Buyer, Seller and Contact assessment submissions. It has one unique source mapping per (`source_type`, `source_record_id`), a stable CRM reference, context/provenance fields, a nullable reviewed contact association and a separate business-status slot.

The original assessment tables remain the source of truth for full submitted answers, source-specific context, consent and submission idempotency. The new index does not copy or replace the detailed assessment payload.

`public.crm_lead_status_history` is the proposed shared append-only history foundation for future qualification business-status transitions. It is not a replacement for De Rawlings `public.lead_status_history`.

No De Rawlings lead is currently copied into `crm_lead_records`, and no Buyer/Seller/Contact assessment is copied into `public.leads`. This is intentional for the current scope but leaves a future cross-platform identity/profile integration task.

## 4. Overlap assessment and risk

### No duplicate source record today

- Buyer/Seller/Contact source rows live in their own assessment tables.
- The prior Buyer/Seller tabs were review queues, not rows in `public.leads`.
- The new CRM index references those source rows; it does not duplicate their answer payloads.
- The De Rawlings `public.leads` table remains unchanged.
- Existing Contacts and Opportunities modules remain separate.

### Risks to resolve before describing the whole CRM as unified

1. **Shared contact association:** `crm_lead_records.contact_id` is nullable and is not automatically populated. The new qualification tabs display submitted contact details but do not yet provide a reviewed association workflow into `public.contacts`. Do not infer identity from matching email/phone or create duplicate contact records silently.
2. **De Rawlings inclusion in a global lead profile:** De Rawlings leads remain in their existing operational table and are not yet linked into the new cross-qualification index. A future profile architecture should relate them without duplicating status ownership.
3. **Opportunity relationship:** The current opportunity module is not yet a fully approved and operational downstream pipeline for all qualification types. Do not automatically create opportunities from assessments.
4. **Interactions and follow-ups:** Existing interactions are linked to `contacts` and optionally De Rawlings `leads`. A future activity model must support assessment-derived leads after a reviewed contact association without losing source provenance.
5. **Terminology:** UI labels must distinguish De Rawlings Leads & Enquiries from Buyer/Seller/Contact Qualification CRM. Avoid presenting the existing eight statuses as universal.

## 5. Source-governed lifecycle architecture

SRC-004 requires connected but distinct operating layers, forbids duplicate sources of truth and specifically says not to force every workflow into one status field. It distinguishes initial enquiry, qualification, inspection, opportunity progression, offer/negotiation, transaction completion, Seller acquisition and referral management. It also preserves the exact De Rawlings eight-status workflow.

Therefore the correct architecture is layered:

- **Source submission/intake:** whether a submission was received and persisted; source-native and idempotent.
- **Human qualification/review:** whether staff have reviewed the submission and what internal review outcome was reached.
- **Business journey:** what stage the person/service relationship has actually reached, using source-specific approved statuses.
- **Opportunity/transaction:** downstream business records created only when the relevant process and relationship are established.
- **Contact identity/profile:** the person record and their related journeys, with explicit provenance and reviewed identity association.

These are related facts, not interchangeable status values.

## 6. Status governance findings

### Buyer

The approved Buyer conversion specification describes human-review outcomes:
- Suitable for a Property Discovery Call / further discussion.
- Clarification required before determining a suitable next step.
- Not presently suitable to pursue, with a reason recorded.

It explicitly describes these as internal workflow labels, not promises or automated rejection rules. They are review outcomes, not a complete business lifecycle or approved transition matrix.

### Seller

The approved Seller package describes possible human-review outcomes:
- Suitable for clarification/discussion.
- More information required.
- Relevant ordinary Seller direction.
- Relevant distress Seller direction.
- Redirect to another service/professional.
- Not presently suitable with a recorded reason.

The Seller package explicitly labels these **not CRM statuses** and defers exact CRM fields/statuses and integration. These must not be copied into `business_status` as though the package approved them.

### Contact

Contact has a source-native intake status in `contact_assessment_submissions` (currently received/triaged/closed). This is an intake/review state, not a general business lifecycle. Contact purposes/service contexts differ, so downstream business progression must not be inferred from the intake status.

### Existing De Rawlings

Its eight statuses and legal transition matrix remain implemented in `public.leads` and `public.lead_status_history`. They are property-inspection/acquisition-specific and must remain so.

## 7. Next implementation sequence

1. Keep the current source-specific tabs and two-table layout; do not add a second copy of the existing De Rawlings lead queue.
2. Correct terminology in the UI: show review/intake state separately from business lifecycle status. Do not call an empty/unassigned business status a qualification outcome.
3. Build a reviewed contact-association workflow: search/select an existing contact or create a new contact after staff review, preserve source provenance, and record who linked it and when. No automatic merge or silent identity matching.
4. Derive a proposed Buyer review-outcome model from the Buyer specification and a separate Seller review-outcome model from the Seller package. Store these separately from business status. Contact's existing intake state remains source-owned.
5. Define the actual downstream business lifecycle per source only after the documented service/engagement milestones and transition owners are reconciled. A status change must reflect an observed or manually confirmed business event, not a form answer or website event.
6. Connect approved downstream opportunities, activities and journey timelines to the canonical lead/contact relationship without copying their source records.
7. Consider a shared global CRM lead profile that can reference De Rawlings leads and qualification CRM records while each source retains its own lifecycle owner. Do not migrate or duplicate De Rawlings rows merely to make navigation look uniform.
8. Add role-based dashboard tests and profile/association/transition audit tests before enabling mutations.

## 8. Current status

- PR #12 provides the canonical qualification index and Buyer/Seller/Contact dashboard tabs.
- The QA schema has been applied and the source triggers/list RPC tested.
- The current Admin/Manager dashboard already had Contacts, De Rawlings Leads & Enquiries, Buyer/Seller review queues and an Opportunities foundation. PR #12 reuses the Buyer/Seller navigation slots rather than adding duplicate copies of those queues; Contact CRM is the new qualification view.
- The CRM is not yet a fully unified contact/opportunity/timeline system. The contact association, global profile, and source-specific lifecycle design remain the next integration tasks.
- No production schema changes, deployment or ZIP were created.

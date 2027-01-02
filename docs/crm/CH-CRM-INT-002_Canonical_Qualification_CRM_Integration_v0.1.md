# CH-CRM-INT-002 — Canonical qualification CRM integration and dashboard layout

**Version:** 0.1  
**Status:** Implementation record — QA environment applied; status matrices remain open  
**Date:** 2 January 2027  
**Owner direction:** Approved in conversation on 2 January 2027  
**Related sources:** SRC-004 CRM & Growth Intelligence Operating System Architecture (lines 4,843–5,338); SRC-005 Master Technical Architecture and supporting CRM/Manager specifications; CH-DOC-003; CH-DOC-004; Buyer and Seller source packages; Contact package.

## 1. Correct source-package interpretation

The original thirteen-file handoff is the preserved project package, not a separate set of thirteen CRM documents:

- DOC-001–DOC-005: five governing documents.
- SRC-001–SRC-005: five original source files.
- Final QA report: one.
- Handoff manifest: one.
- SHA-256 integrity record: one.

Total: thirteen files. The repository's `docs/classy-homes/DOCUMENT_INDEX.md` records the 13/13 inventory and verified hashes. References in later working records to an additional thirteen Dashboard/CRM source documents are a mistaken interpretation and must not be used as a dependency or implementation blocker.

The CRM and Growth Intelligence architecture is contained in the governing documents and original source prompts, particularly SRC-004's CRM/Growth Intelligence Operating System Architecture and SRC-005's Master Technical Architecture and supporting access/manager specifications. Those sources have been retrieved and used for this implementation.

## 2. Architecture approved by the owner

The owner approved a canonical assessment-to-CRM lead model for Buyer, Seller and Contact qualification submissions, with a distinct tab for each qualification type in both Admin Control Center and Manager Workspace.

Each tab has two table sections:

### Section A — Lead information

A single row per canonical lead, presenting the lead reference and available source information, including:
- Name and contact detail from the source assessment.
- Purpose, service context and subtype.
- Acquisition/source context.
- Received timestamp.
- Expandable source-native qualification answers.

### Section B — Business status and transition tracking

A corresponding row for each lead, presenting:
- Current business status.
- Qualification review state, shown separately from business status.
- Last business-status update.
- Transition availability for that qualification type.

Buyer, Seller and Contact remain distinct qualification tabs and source-native journeys. They share canonical lead identity and dashboard presentation, but they do not inherit one another's form fields, statuses, booking rules, email workflows or business assumptions.

## 3. Data model implemented

### `public.crm_lead_records`

One canonical CRM record per successful Buyer, Seller or Contact assessment submission.

- `id`: stable canonical lead UUID.
- `reference`: unique human-readable CRM reference.
- `source_type`: Buyer, Seller or Contact assessment discriminator.
- `source_record_id`: original source assessment UUID.
- `contact_id`: nullable reviewed association to a shared contact.
- `purpose_id`, `service_context`, `lead_subtype`, `source_context`: source-mapped context.
- `business_status`: nullable until the relevant source-specific status model is approved.
- Status update metadata and timestamps.

Unique constraint on (`source_type`, `source_record_id`) prevents duplicate canonical records. The source assessment remains authoritative for its detailed answers and consent data; the CRM record is the canonical cross-journey lead identity and index.

### `public.crm_lead_status_history`

Append-oriented status history foundation, linked to the canonical CRM lead. Direct authenticated writes are not granted. Status updates must later be performed through capability-checked server-side operations that validate the applicable source-specific transition matrix and append history.

### Source mapping

| Source | Purpose | Service context | Subtype |
|---|---|---|---|
| Buyer | `property_buying` or `distress_property_buying` | `property_buying` | Existing Buyer pathway |
| Seller | `property_selling` or `distress_property_selling` | `property_selling` | `ordinary` or `distress` |
| Contact | Existing `purpose_id` | Existing service category/service | Existing `lead_subtype` |

The canonical model does not automatically merge contacts by email or phone. `contact_id` remains null until a reviewed identity association is made with appropriate evidence. Multiple enquiries from one person remain distinct source records and can later be related to a contact without losing their individual journey context.

De Rawlings `public.leads` remains untouched. Its eight approved inspection-specific statuses are not copied into Buyer, Seller or Contact.

## 4. Source-specific status boundary

The original architecture explicitly warns against forcing every workflow into one status field. It distinguishes the De Rawlings eight-status lead workflow from wider initial enquiry, qualification, inspection, opportunity, seller acquisition, offer/negotiation and transaction workflows.

The Buyer package identifies possible downstream business outcomes as reporting categories, not approved CRM statuses or automated decision rules. The Seller package explicitly defers exact CRM fields/statuses and requires human review; its possible human-review outcomes are not CRM statuses. Contact requirements require status governance but do not define a complete shared status matrix.

The owner has approved the presentation architecture: a separate status table within each Buyer, Seller and Contact tab. The exact status labels and legal transitions for each source are not silently invented by this implementation. Accordingly:
- The second table is present for every lead.
- Qualification review state is visible and remains distinct from business progression.
- Business status is currently unassigned where no approved source-specific status exists.
- Transition controls remain unavailable until the three source-specific matrices are derived from the controlling sources and owner-approved.
- No De Rawlings status or generic sales pipeline is reused as a shortcut.

This is a remaining status-definition task, not a blocker to canonical lead creation or the two-table dashboard structure.

## 5. Security and integrity

- RLS is enabled on both new tables.
- Read access is capability-gated by `has_cap('lead.view')`.
- No authenticated insert, update or delete policies are created.
- The source-to-canonical trigger runs within the source submission transaction, so successful assessment persistence and canonical record creation are atomic.
- Unique source mapping makes canonical creation idempotent.
- The staff listing RPC verifies an authenticated session and `lead.view`, and is executable by authenticated staff only.
- No public/anonymous execution grant is provided.
- Notification or analytics processing remains separate from the canonical record write.
- Contact identity is not guessed or automatically merged.

## 6. QA environment implementation and evidence

The canonical schema, source triggers, historical backfill and staff listing RPC were applied to the QA Supabase project only.

Evidence gathered:
- Confirmed the canonical table and status-history table exist with RLS enabled.
- Confirmed both tables have only capability-gated SELECT policies; no DELETE policy exists.
- Confirmed authenticated execution is granted to the staff listing RPC; PUBLIC and anon execution are revoked.
- Ran synthetic Buyer, Seller and Contact source inserts inside a transaction and rolled the transaction back. Each source generated the correct canonical source discriminator and context mapping; no test records were retained.
- Ran the listing RPC under a simulated authorised staff identity; it executed successfully and returned zero records, consistent with the empty QA assessment tables.
- QA assessment tables currently contain zero Buyer, Seller and Contact rows, so there are no historical production-like records to backfill in this QA environment.
- No production Supabase migration, production configuration, deployment or publication was performed.

A first RPC ordering issue was found during the transaction test and corrected in a follow-up migration using positional ordering for the UNION result. The corrected RPC was then re-tested successfully.

## 7. Frontend implementation

The Admin Control Center and Manager Workspace now expose:
- Buyer CRM
- Seller CRM
- Contact CRM

Each tab uses the same source-aware table component, while querying only its own qualification source. The component presents the lead-information table first and the business-status/transition table second. Existing Buyer/Seller review actions are retained and are not presented as business lifecycle transitions. Contact source status is displayed as recorded by its source table.

The previous De Rawlings Leads & Enquiries panel remains separate and unchanged.

## 8. Remaining work

1. Define and approve Buyer business-status matrix and transitions.
2. Define and approve Seller business-status matrix and transitions.
3. Define and approve Contact business-status matrix and transitions, accounting for distinct service purposes.
4. Implement capability-checked status mutation RPCs and append-only status history after those matrices are settled.
5. Add table-level filters, search, sorting, pagination and per-lead detail/profile views as required by the wider CRM architecture.
6. Reconcile the Growth Intelligence five-level dashboard, event dictionary, attribution and outcome reporting with the existing tracking specifications.
7. Run full CI, rendered admin browser tests, role-based access tests, migration checks and RLS/security regression tests.

**Current disposition:** Canonical assessment-to-CRM lead mapping and the two-table Buyer/Seller/Contact dashboard structure are implemented on the working branch; the schema is applied to QA only. Source-specific business status matrices and transition controls remain intentionally unactivated. No ZIP or deployment was created.

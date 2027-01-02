# CH-CRM-INT-005 — Unified Contact Profile Read Model

**Version:** 0.1  
**Status:** Implemented in application UI / QA access verified  
**Date:** 2 January 2027  
**Parent:** CH-CRM-INT-004

## 1. Purpose

The shared Contacts directory now opens a unified profile for an individual contact. The profile brings together records that are already explicitly linked to that contact, without copying source data into a new master record or collapsing separate business journeys.

The same profile component is available from the Admin Control Center and Manager Workspace.

## 2. Profile sections

1. **Contact identity summary** — existing shared contact name, email, phone, preferred channel and creation date.
2. **Qualification journeys** — Buyer, Seller and Contact canonical qualification records linked through `crm_lead_records.contact_id`. Shows canonical reference, source type, source assessment identifier, purpose, service context, subtype, business status and received date.
3. **De Rawlings / inspection journeys** — existing `public.leads` records linked through `leads.contact_id`. Shows the existing lead reference, source, development and eight-status lifecycle.
4. **Interaction history** — existing `interactions` rows for the contact, including type, summary, timestamp and the De Rawlings lead reference where `lead_id` is present.
5. **Follow-up tasks** — existing `follow_up_tasks` rows for the contact, including task, due date, status and linked De Rawlings lead reference where present.
6. **Contact association history** — audited qualification-lead associations, including action, timestamp, lead reference, previous contact identifier and optional reason.

## 3. Provenance and lifecycle boundaries

- The profile is a read-only aggregation surface; it does not rewrite or duplicate source records.
- Buyer, Seller and Contact qualification records remain separate source types with their own assessment data and review state.
- De Rawlings remains in the existing `public.leads` inspection lifecycle. Its eight statuses and source constraint are unchanged.
- Contact associations remain explicit staff decisions. No identity is inferred from matching email or phone.
- Existing interactions and follow-up tasks remain contact-level and/or De Rawlings lead-linked according to their current schema. The profile labels that relationship rather than implying that a task or interaction is linked to a Buyer/Seller qualification record.
- Qualification-specific interaction/follow-up linkage is not added in this pass. It requires a separately designed extension to the activity model and should not be simulated by overloading the existing De Rawlings `lead_id`.

## 4. Access and implementation

The panel uses existing RLS-protected tables:
- `contacts`
- `crm_lead_records`
- `leads`
- `interactions`
- `follow_up_tasks`
- `crm_lead_contact_association_history`

No new database objects or grants were introduced in this pass. Queries are scoped to the selected contact ID, and each underlying table retains its current RLS policies. The profile handles partial read failures separately and offers retry.

## 5. QA evidence

In the QA Supabase project, executed a rollback-only query as the authorised Admin identity against all six underlying tables, scoped to a test contact. The authenticated role could read the contact and related De Rawlings/follow-up records; empty qualification, interaction and association-history sets returned successfully. This confirms the required table access and RLS path without changing any records.

No live qualification or interaction data was available for a full populated-profile visual test in QA. Browser testing, keyboard/screen-reader review and populated-record screenshots remain release checks.

## 6. Next integration step

The next CRM phase should add source-aware activity and follow-up linkage for Buyer, Seller and Contact qualification leads. It must:
- allow an activity/task to reference either a De Rawlings lead or a canonical qualification lead (never an ambiguous cross-source identifier);
- preserve the required contact association and source provenance;
- retain existing De Rawlings workflows and current data;
- define staff capabilities and status/assignment rules;
- migrate existing records without reclassifying or losing their current relationships;
- update the shared profile and Admin/Manager workflows with tests for both source families.

No business-status transition model, opportunity/transaction workflow, production migration, deployment or ZIP creation is included here.

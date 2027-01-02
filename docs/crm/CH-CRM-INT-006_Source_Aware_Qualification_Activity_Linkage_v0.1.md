# CH-CRM-INT-006 — Source-aware qualification activity and follow-up linkage
Version: 0.1 · Draft implementation record · 2 January 2027

## Purpose
Extend existing interaction and follow-up records so staff can attach them to a Buyer, Seller or Contact qualification lead without reusing the De Rawlings inspection `lead_id`.

## Data model
- Adds nullable `crm_lead_id` foreign keys to `interactions` and `follow_up_tasks`.
- Keeps `contact_id` as the shared contact association.
- Enforces mutual exclusion between the existing De Rawlings `lead_id` and the new qualification `crm_lead_id`.
- A database trigger verifies that the qualification lead is associated with the same contact on the activity/task row.
- Existing contact-only and De Rawlings-linked records are not rewritten.

## Follow-up creation
Adds `create_crm_lead_followup`, requiring an authenticated staff member with `interaction.record`, an eligible assigned staff member, a real qualification lead, and a contact ID that matches the lead's reviewed contact association. The function creates an explicitly qualification-linked task.

## Preserved boundaries
- Does not change the De Rawlings `public.leads` lifecycle or its existing follow-up RPC.
- Does not invent Buyer/Seller/Contact business statuses.
- Does not auto-associate contacts, merge identities, or copy source assessment details.
- Does not create a global status model.
- QA only; no production migration or deployment.

## Verification still required
- Apply migration to QA and verify schema, RLS/grants and trigger behavior.
- Rollback-only tests: valid qualification-linked interaction and follow-up; mismatched contact rejected; dual lead IDs rejected; unlinked and De Rawlings records remain valid; unauthorized follow-up creation rejected.
- Build/typecheck and CI.
- Populated-profile browser, keyboard and screen-reader checks.

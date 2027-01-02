# CH-CRM-INT-004 — Reviewed contact association implementation

**Version:** 0.1  
**Status:** Implemented in QA / PR review  
**Date:** 2 January 2027  
**Parent:** CH-CRM-INT-003

## 1. Implemented capability

Buyer, Seller and Contact qualification leads can now be associated with the shared `public.contacts` directory through an explicit staff action.

The action supports:
- Search existing active contacts by name, email or phone.
- Review the returned contact details and explicitly select one.
- Create a new contact after staff review, with a required name and optional email, phone and preferred contact method.
- Reassociate a lead with another contact when an earlier association needs correction.
- Record an optional reason/note for the association.

The UI is present in the shared `QualificationCRMTab` used by both Admin Control Center and Manager Workspace.

## 2. Source and identity integrity

- The original Buyer/Seller/Contact assessment row is unchanged.
- The canonical qualification lead remains linked to its original source assessment.
- Contact association is a separate nullable relationship.
- No contact is automatically created from a form submission.
- No identity key is added or marked verified by this workflow.
- No automatic email/phone matching, merge, or identity assertion occurs.
- Merged contacts are excluded from search and cannot be selected as the active target.
- A contact may be associated with multiple qualification leads.
- Reassociation does not delete or rewrite the previous contact or source record.

## 3. Audit trail and permissions

The new append-only `crm_lead_contact_association_history` records:
- Qualification lead.
- Previous contact, if any.
- Selected/created contact.
- Action (existing association, new contact creation + association, reassociation).
- Authenticated staff actor.
- Optional reason.
- Timestamp.

The association history has RLS enabled, with staff read access gated by `lead.view`. Direct authenticated writes are revoked; changes occur through the security-definer RPC.

The search RPC requires both `lead.view` and `contact.view`. The association RPC requires `lead.view`, then `contact.view` for selecting an existing contact or `contact.create` for creating a new one. These capabilities are present for the existing Admin and Manager roles. No delete operation is exposed.

## 4. QA evidence

Applied the migration to the QA Supabase project only.

Verified:
- Both RPCs exist after migration.
- Association history table has RLS enabled.
- Authenticated role has SELECT only on the association history table; direct writes are not granted.
- Rollback-only integration test executed as the authorised Admin identity:
  - Create a synthetic CRM lead.
  - Create a contact through the RPC and associate it.
  - Find the newly created contact through the search RPC.
  - Associate a second synthetic CRM lead with that existing contact.
  - Assert both CRM lead associations and both audit events.
  - Roll back all synthetic rows and contact data.

No test contact, qualification lead, or association event was retained.

## 5. Remaining CRM integration

This closes the first reviewed contact-association implementation step, not the whole unified CRM profile.

Still required:
1. Render the associated contact's profile/context alongside all related qualification and De Rawlings records without duplicating source data.
2. Connect interactions and follow-ups to qualification leads through their reviewed contact relationship while retaining source provenance.
3. Define source-specific qualification/business lifecycle models and transition ownership.
4. Connect approved downstream opportunities/transactions only when actual operating milestones occur.
5. Add authenticated Admin/Manager browser and keyboard/screen-reader verification.

No De Rawlings lead/status migration, production database change, publication or ZIP creation was performed.

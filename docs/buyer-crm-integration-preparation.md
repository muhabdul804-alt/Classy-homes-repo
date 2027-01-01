# Buyer CRM integration preparation

The repository already contains a Classy Homes Supabase CRM with contacts, leads, enquiries and interactions. The existing leads workflow is explicitly De Rawlings inspection-specific; Buyer assessments must not be inserted into that workflow or given its inspection statuses.

The Buyer assessment table is the authoritative enquiry record. Next CRM implementation should expose Buyer assessments through a dedicated internal CRM queue with capability-based access, preserve the original assessment ID, CTA, acquisition context and consent, and add human-owned review status separately from notification delivery. Contact matching must follow the existing candidate-only identity rules; never auto-merge or overwrite contacts. No booking callback or automatic status change is assumed.

Test matrix: new enquiry, duplicate submission, candidate contact match, no auto-merge, role access, consent separation, attribution retention, notification failure visibility, and no De Rawlings lead creation. External CRM integration is not assumed.

# Contact implementation status and verification boundary

## Implemented in repository
- Dedicated enquiry intake schema and service-only idempotent RPC, transactional notification and conversion outboxes.
- Staged edge endpoint with origin check, Turnstile verification, payload limits, service validation through SQL and duplicate conflict handling.
- Assessment client with retry-preserving state, challenge reset, review editing, optional budget fields, usable contact validation, and confirmed-only thank-you navigation.
- Direct thank-you entry displays no success; same-session refresh retains confirmed state without creating another lead.
- Server conversion outbox is generated once on insertion, never by thank-you page view.

## Still blocked
- No migration has been applied, no edge function deployed, no endpoint or challenge key activated. Verify SQL and edge code in isolated QA before enabling.
- The existing tracking endpoint is explicitly De Rawlings/property-specific. Do not send Contact events through it unchanged. Reconcile event schema, consent and attribution in the cross-page integration session. No analytics dispatch is enabled.
- Notification outbox is not a delivery worker. Configure verified sender, monitored reply-to, internal recipient, provider, retry/bounce/suppression and delivery status before claiming email functionality.
- The current server summary is a conservative placeholder, not the full approved evidence-linked qualification interpretation. Complete hypothesis evidence/confidence/limitations and advisory recommendation rules before internal email activation.
- Verify canonical CRM purpose/category IDs, privacy acknowledgement, data retention/access/deletion, rate limiting, verified contact channels and FAQ/office facts.
- Execute browser/mobile/accessibility, functional, duplicate/retry, email and tracking QA against the locked package. Passing CI is not end-to-end acceptance.

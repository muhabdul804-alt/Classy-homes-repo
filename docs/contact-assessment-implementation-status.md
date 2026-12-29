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

## QA deployment update — 2026-12-29
- Contact intake, outbox, category-on-insert, trigger privilege and rate-limit migrations applied to the dedicated Classy Homes QA project.
- Transactional SQL tests passed for idempotency, conflicting retries, email/phone notification eligibility, conversion outbox, De Rawlings leasing attribution, category mapping, rate-limit rejection and reset. Test records rolled back; no leads or outbox records remained.
- Contact tables have RLS enabled and deny public table access; intake RPC is service-role only. Trigger functions cannot be invoked by public roles.
- QA edge function deployed with JWT verification disabled intentionally for anonymous intake; application-level origin, Turnstile, fail-closed configuration and atomic rate limiting remain mandatory. Submissions remain disabled pending QA secrets and explicit activation. Rate limit is five requests per client per ten minutes, keyed by a peppered network identifier; raw identifiers are not stored.
- The rate-limit bucket cleanup/retention job is not configured. Do not claim full operational privacy completion.
- Browser-level HTTP verification remains outstanding; local execution environment could not resolve the QA endpoint. CI, responsive, accessibility and functional acceptance remain outstanding.
- Email delivery, approved qualification interpretation, canonical CRM reconciliation, analytics dispatch, privacy/retention review and verified contact content remain outstanding.

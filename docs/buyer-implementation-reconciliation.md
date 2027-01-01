# Buyer implementation reconciliation — QA checkpoint

Branch: implementation/remaining-website-pages

## Source authority
COPY-BUYER-001 v1.1, approved 26 December 2026, is the controlling public copy. The source package authorises documentation, not publication or operational claims.

## Implemented
- Buyer page uses the canonical /services/buyer-page route and dedicated thank-you route.
- General and distress assessment pathways share one form; conditional questions and unknown budget/price controls are retained.
- Original CTA, actual selected pathway and first-touch acquisition data remain separate.
- Acquisition is session-scoped and allowlisted; query strings, free-text search terms and personal form data are excluded.
- Client submission is disabled unless explicitly enabled and supplied with public Turnstile key, approved privacy URL/version/acknowledgement. Server activation remains independently gated.
- Review retains a stable idempotency key for an unchanged payload and only redirects after server receipt.
- Public page remains noindex.

## Public copy audit
Compared implemented BuyerPage sections and FAQ with COPY-BUYER-001 v1.1 source pages 36–43. Existing prose, eight process steps, eleven FAQs and risk boundaries follow the controlling copy. Heading capitalisation and paragraph grouping are presentational. Review CTA and direct WhatsApp/call CTAs are intentionally not linked because verified destinations were not established. No testimonials, legal guarantees or operational promises were invented.

## Still blocked / not deployed
- Approved privacy notice URL, version and acknowledgement text.
- Approved Turnstile site/secret keys, origin allowlist and rate-limit configuration.
- Notification delivery uses the repository's documented Resend dependency; worker, scheduler, outbox leases, bounded retry and uncertainty handling are implemented. Sender/reply-to, authorised internal recipient, approved final email copy, Resend credentials and Calendly URL remain unverified.
- Internal Classy Homes CRM is the intended integration target; dedicated Buyer assessment review queue and capability-gated RPCs are implemented. No De Rawlings inspection lead is created. Retention/access policy and operational activation remain pending.
- QA database migrations and transactional outbox lease/retry checks completed. Live QA submission, real notification delivery, Calendly booking, duplicate/concurrent integration verification and production activation remain pending.
- Automated browser/accessibility regression runs cover the Buyer page; final manual rendered visual/copy review and verified destinations remain pending.

Do not enable either frontend or server submission flag until the full approved configuration and end-to-end QA are available.

## Notification and internal CRM implementation
- Protected scheduled worker processes one outbox item per invocation and is disabled by default.
- Buyer confirmation is restricted to assessment reference and Calendly link; internal notification contains the full assessment, attribution and consent metadata.
- Resend uses a stable idempotency key; only explicit rate-limit rejection is automatically retried. Uncertain delivery is marked failed for manual reconciliation.
- Admin and Manager can access the dedicated Buyer assessment queue through existing lead-view capability; review requires lead-advance capability and records the reviewer. The queue is separate from De Rawlings inspection leads.
- QA database verified claim, retry, stale-lease rejection, RLS and unauthorised queue access. No production flag, scheduler or email was activated.

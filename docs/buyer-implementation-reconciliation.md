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
- Notification provider, sender/reply-to, authorised internal recipient, approved final email copy and Calendly URL.
- CRM provider/mapping, retention and access policy.
- Live QA submission, notification delivery, duplicate/concurrent integration verification and production activation.
- Final visual, accessibility and copy QA against rendered page and verified destinations.

Do not enable either frontend or server submission flag until the full approved configuration and end-to-end QA are available.

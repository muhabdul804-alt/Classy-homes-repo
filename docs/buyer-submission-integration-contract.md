# Buyer submission integration contract (QA preparation)

Status: BLOCKED FOR ACTIVATION. No public endpoint, notification or CRM is enabled by this document.

## Authority and data
CONV-BUYER-001 v1.1 requires one authoritative enquiry, two Classy Homes-authored submission emails (internal full assessment and buyer confirmation with Calendly), human review and separate CTA/acquisition attribution. Missing property or budget precision must not disqualify. Not-yet-defined is valid. No additional automated buyer follow-up.

## Required secure implementation
1. Server-only endpoint; HTTPS, explicit origin allowlist, request-size limits, rate limiting and bot protection; reject unknown fields, validate active branch and required contact fields on server.
2. Require an approved, published privacy notice and exact version; store consent timestamp/version separately from optional marketing consent. Do not infer consent from a prechecked box.
3. Generate a stable idempotency key per submission attempt. Persist enquiry and exactly two outbox rows atomically in a privileged transaction. Duplicate requests return the existing receipt without creating new outbox rows. Do not expose full assessment or personal data in response, logs or analytics.
4. Internal delivery only to authorised recipient over approved secure channel. Buyer email contains only receipt and configured Calendly booking URL; no internal assessment content. Provider credentials remain server-side.
5. Outbox worker must use provider idempotency, bounded retries, failure monitoring and manual reconciliation for uncertain delivery; never automatically resend a buyer message without checking provider status.
6. CRM mapping requires approved system, field mapping, deduplication and owner. Do not assume booking callbacks or status transitions.
7. QA: branch matrix, malformed input, duplicate concurrent requests, unauthorized origins, privacy version mismatch, outbox rollback, delivery failure/retry, booking URL, CRM mapping, no PII in analytics/logs, and browser accessibility.

## Outstanding external decisions
Privacy wording/version, authorised recipient, sender identity/domain, delivery provider and credentials, Calendly URL and ownership, CRM provider/mapping, retention/access/deletion, rate limits and operational escalation. Do not activate until approved and verified.

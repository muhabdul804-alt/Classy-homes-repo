# Contact assessment release gate

Repository implementation is staged. Do not set CONTACT_SUBMISSIONS_ENABLED or VITE_CONTACT_SUBMISSION_URL until QA deployment, schema review, anti-abuse controls, verified monitoring and privacy review are complete.

## Server
- Dedicated intake table, no public RLS access; service-role-only idempotent RPC. The outbox is transactional with lead creation. Duplicate request IDs with identical content return the same receipt and created=false; changed content is rejected.
- Turnstile verification and exact origin allowlist are mandatory. Configure CONTACT_ALLOWED_ORIGIN, TURNSTILE_SECRET_KEY and VITE_CONTACT_TURNSTILE_SITE_KEY in the QA environment. Add edge-level rate limiting before activation.
- Notification delivery worker/provider is not configured. Outbox records pending messages; verify monitored sender, reply-to, internal recipient and provider before enabling dispatch. Delivery must never reverse lead creation.
- purpose_id is provisional pending CRM reconciliation. Do not insert general enquiries into the inspection leads table.
- Attribution and analytics must follow the existing consent system. Existing trackEvent is De Rawlings-specific and must not be reused unchanged. No PII in analytics. Reconcile canonical event names and server conversion source before activation.
- Verify privacy acknowledgement, retention, access, deletion and audit controls before production.
## QA checklist
1. General and service-preselected entries; all 11 paths; optional and conditional questions; edit/back/review; keyboard/mobile.
2. Invalid contact, failed challenge, network error, retry same ID, double click, changed retry payload, refresh/direct thank-you.
3. Confirm one lead and one notification row per eligible message; no notification for phone-only enquiry; failure does not reverse lead.
4. Verify source, category, purpose, De Rawlings leasing subtype, consent and first/last touch without analytics PII.
5. Verify approved prospect/internal/thank-you copy and email delivery using monitored test inboxes.
6. Record build, lint, typecheck, browser/mobile/accessibility, operational and CRM evidence separately.

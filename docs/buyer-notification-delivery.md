# Buyer notification and Calendly QA preparation

Worker is disabled by default. It requires a protected POST, claims one outbox row, uses provider idempotency and status lookup, and never automatically retries ambiguous delivery. Expired leases require manual reconciliation. Explicit not-sent responses can retry up to three attempts. No customer data is returned or logged.

Required configuration: BUYER_NOTIFICATION_ENABLED, BUYER_NOTIFICATION_WORKER_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, BUYER_EMAIL_SENDER, BUYER_INTERNAL_RECIPIENT, BUYER_CALENDLY_URL, BUYER_INTERNAL_SUBJECT, BUYER_INTERNAL_BODY, BUYER_CONFIRMATION_SUBJECT, BUYER_CONFIRMATION_BODY.

Provider: Resend, consistent with the existing Admin Control Center's documented email dependency. The worker uses a stable provider idempotency key. Only an explicit rate-limit response is retryable; validation rejection, conflict, server errors and network uncertainty are not automatically resent. Resend idempotency keys have a 24-hour retention window. Approved templates only. Buyer template allows {{assessment_id}} and {{calendly_url}}; internal template allows {{assessment_id}} and {{assessment_json}}. Calendly must be an approved HTTPS calendly.com booking URL.

No scheduler, provider, real email or booking link is activated. Before activation, test Resend delivery, approved copy, booking destination, retry behavior and manual reconciliation.

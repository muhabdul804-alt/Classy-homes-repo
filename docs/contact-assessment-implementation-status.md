# Contact implementation and acceptance status

## Implemented and verified in isolated QA
- Shared five-step assessment, eleven service paths, service preselection, retry-preserving client, confirmed-only success route and direct-entry guard.
- QA migrations for intake, idempotency, notification/conversion outboxes, category mapping, restricted RPCs and atomic rate limiting. Rollback tests verified duplicate, conflict, notification eligibility, conversion, De Rawlings mapping and rate-limit reset. No test leads retained.
- QA Edge Function deployed (version 6), with origin, Turnstile, rate limiting, approved service/question validation, required-answer checks, structured-choice validation and canonical retry hashing. Public submission remains disabled until required configuration is present.
- Notification lease/retry migration applied to QA. Rollback regression verified exclusive leases, rejection of wrong tokens, backoff, retry, successful completion and no reclaim of sent messages. A disabled QA notification worker is staged with a Resend adapter (the existing email-record schema uses resend_id), approved Contact templates, provider idempotency and bounded requests. Provider choice and operational configuration are not verified; no delivery was activated. Template CI is pending after a dependency-install fix.
- Contact-specific attribution and analytics are consent-gated. Withdrawal clears stored attribution and identifiers; no Contact conversion is sent to the De Rawlings tracking endpoint.
- Server summary stores bounded prospect-reported evidence and the approved buyer hypothesis example only. Other paths remain manual-review, not scored or inferred.
- Contact browser regression passed on commit `e536c862ed69e765b46a792fbfdaeb4e3f41b862` (run `52487219644`), covering general entry, all eleven service paths, consultancy conditional visibility/removal, mobile/desktop layout, review and direct thank-you guard. Website Quality also passed (run `52487221429`), including TypeScript and production build. Keyboard validation and step-focus regression coverage was added subsequently and requires its own CI result. These tests are not a live submission test.
- Verified-safe public copy remains implemented; unverified contact channels, office details, FAQs and WhatsApp are withheld.

## Final acceptance remains open
1. Run and inspect the browser CI result; execute keyboard, screen-reader and visual checks. Run a controlled QA end-to-end submission with approved Turnstile/origin/endpoint configuration, duplicate/retry and failure tests. Do not activate production from this checklist.
2. Notification outbox has tested lease/retry primitives but no configured delivery worker. Provider, verified sender, monitored reply-to and internal recipient require operational confirmation. Verify actual delivery, retries, suppression and failure visibility.
3. CRM canonical mapping, full hypothesis coverage and global analytics/consent/retention rules belong to the deferred cross-page integration design. Contact does not claim these are complete. Preserve no-PII analytics and confirmed-lead-only conversion semantics.
4. Legal/privacy review must establish acknowledgement wording, lawful basis, retention/deletion/access and operational ownership. Do not invent wording or retention periods.
5. Homepage/About handoffs and global navigation/footer remain cross-page dependencies; wire only source-authorised CTAs after the shared journey is verified. Verified business facts and FAQ answers require owner evidence before publication.
6. Final acceptance requires evidence for the full Contact page, assessment, CRM/notification workflow, tracking and SEO. Static build or QA deployment alone is not completion.

## Source authority
Contact package v1.1 FINAL APPROVED — LOCKED, CONV-CONTACT-001, COPY-CONTACT-002, TRACK-CONTACT-001 and QA-CONTACT-001. Package approval is not operational, publication or launch approval.

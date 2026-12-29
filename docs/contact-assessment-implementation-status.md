# Contact implementation and acceptance status

## Implemented and verified in isolated QA
- Shared five-step assessment, eleven service paths, service preselection, retry-preserving client, confirmed-only success route and direct-entry guard.
- QA migrations for intake, idempotency, notification/conversion outboxes, category mapping, restricted RPCs and atomic rate limiting. Rollback tests verified duplicate, conflict, notification eligibility, conversion, De Rawlings mapping and rate-limit reset. No test leads retained.
- QA Edge Function deployed (version 6), with origin, Turnstile, rate limiting, approved service/question validation, required-answer checks, structured-choice validation and canonical retry hashing. Public submission remains disabled until required configuration is present.
- Notification lease/retry migration applied to QA. Rollback regression verified exclusive leases, rejection of wrong tokens, backoff, retry, successful completion and no reclaim of sent messages. A disabled QA notification worker is staged with a Resend adapter (the existing email-record schema uses resend_id), approved Contact templates, provider idempotency and bounded requests. Provider choice and operational configuration are not verified; no delivery was activated. Template CI passed after the dependency-install fix (run `52489336405`).
- Contact-specific attribution and analytics are consent-gated. QA migration `202612290008` suppresses server conversion outbox creation without explicit analytics consent; rollback regression passed for true, false and missing consent. Withdrawal clears stored attribution and identifiers; no Contact conversion is sent to the De Rawlings tracking endpoint.
- Server summary stores bounded prospect-reported evidence and the approved buyer hypothesis example only. Other paths remain manual-review, not scored or inferred.
- Contact browser regression, Website Quality and notification template CI passed on commit `bf49a0273338da55ba3428a5895a4557acd71a1f` (runs `52489336630`, `52489336445`, `52489336405`). Browser coverage includes keyboard validation and focus, general entry, all eleven service paths, consultancy conditional visibility/removal, mobile/desktop layout, review and direct thank-you guard. These tests are not a live submission test.
- Verified-safe public copy remains implemented; unverified contact channels, office details, FAQs and WhatsApp are withheld.

## Final acceptance remains open
1. Execute remaining manual screen-reader and visual checks; automated accessible-name coverage has been expanded. Run a controlled QA end-to-end submission with approved Turnstile/origin/endpoint configuration, duplicate/retry and failure tests. Do not activate production from this checklist.
2. Notification outbox has tested lease/retry primitives and a deployed but disabled delivery worker; no configured delivery provider or schedule is verified. Provider, verified sender, monitored reply-to and internal recipient require operational confirmation. Verify actual delivery, retries, suppression and failure visibility.
3. CRM review found that the existing leads table is inspection-specific (De Rawlings statuses, source and development defaults). General Contact submissions must not be inserted there or automatically merged into contacts; canonical CRM mapping remains deferred. Full hypothesis coverage and global analytics/consent/retention rules belong to the deferred cross-page integration design. Contact does not claim these are complete. Preserve no-PII analytics and confirmed-lead-only conversion semantics.
4. Legal/privacy review must establish acknowledgement wording, lawful basis, retention/deletion/access and operational ownership. Do not invent wording or retention periods.
5. Homepage/About handoffs and global navigation/footer remain cross-page dependencies; wire only source-authorised CTAs after the shared journey is verified. Verified business facts and FAQ answers require owner evidence before publication.
6. Final acceptance requires evidence for the full Contact page, assessment, CRM/notification workflow, tracking and SEO. Static build or QA deployment alone is not completion.

## Source authority
Contact package v1.1 FINAL APPROVED — LOCKED, CONV-CONTACT-001, COPY-CONTACT-002, TRACK-CONTACT-001 and QA-CONTACT-001. Package approval is not operational, publication or launch approval.

## Latest QA verification
- Confirmed both QA Edge Functions are deployed: intake v6 and notifications v2.
- QA database has zero submission, notification and conversion rows after isolated tests.
- Direct HTTP verification from the current execution environment was blocked by DNS resolution. No live endpoint or delivery claim is made.

## Independent check update
- Client rechecks current consent at submission instead of using page-load attribution after withdrawal. Review edit buttons have distinct accessible names; stale supplementary Other text is not shown for changed selections.
- QA database consent gate tested in a rolled-back transaction. Live analytics dispatch remains unverified.
- Privacy/retention decisions remain owner/legal review: no invented retention period, acknowledgement wording, or deletion policy. No new public privacy copy was introduced.

## Subsequent independent verification
- All three CI workflows passed on `ff6284135be218a76dbca37c4836e3ada557f563`: browser `52490996527`, Website Quality `52490996589`, notification tests `52490996518`.
- Added desktop/mobile screenshot capture and CI artifact retention for later visual review. Added automated question-label checks and stale supplementary-answer regression. Latest CI remains pending.
- Fixed stale supplementary text when changing a structured choice; old explanations are discarded rather than carried into a different answer.
- The locked Contact source reserves canonical CRM, consent, privacy, retention and provider decisions for the later cross-page integration session and requires direct review of the original thirteen Dashboard/CRM documents. No provisional mapping is treated as approved.

## Visual evidence review
- Downloaded and inspected all six desktop/mobile screenshots from successful browser run `52492137454` (artifact `18133295656`). No obvious horizontal clipping or missing content was observed at 390px and 1280px in the captured states. This is a static screenshot review, not assistive-technology testing.
- Found crowded review answers and insufficient normal-text contrast in the original primary red (#E52B32, 4.45:1 against white). Updated Contact primary actions to the existing darker brand red (#C41E24, approximately 5.90:1 against white), strengthened eyebrow text, and separated review questions, answers and edit controls. Added a browser contrast assertion. Re-run and fresh screenshots are required before marking these changes verified.

## Automated accessibility follow-up
- Browser runs `52492784593` and `52492760697` failed in the newly added contrast assertion, not the Contact UI: the RGB parser contained an over-escaped digit regex. Fixed in `d0f92a0983bfcec183af0a12013674204c26b742`; rerun pending at the time of this entry.
- Added pinned axe-core WCAG A/AA checks for desktop and mobile Contact landing and assessment review states, with JSON reports retained alongside screenshots. These checks do not replace manual screen-reader testing; fresh CI results are required before acceptance.

- Fresh verification on commit `ec2756c5a671f6cd08dbfdc445e77db57cdd9eff`: Contact browser regression `52494483244`, Website Quality `52494483374`, and notification tests `52494483361` all passed. The browser job completed the pinned axe-core checks for desktop/mobile Contact landing and assessment review, the contrast assertion, keyboard and focus regressions, and uploaded evidence artifact `18133422832`. These are automated WCAG checks, not a manual screen-reader audit or live submission/delivery verification.

## Consolidated independent review
- Inspected fresh desktop/mobile Contact landing, assessment entry and review screenshots from artifact `18133422832`; no obvious clipping or layout regression was found in the captured states. Four retained axe reports contained zero violations. This is not a manual screen-reader test.
- Identified and corrected a notification edge case: an abandoned fifth attempt could remain indefinitely in `processing`. QA migration `202612290009` marks expired exhausted leases as `failed` with a visible error code. Rolled-back QA regression passed; the claim RPC remains unavailable to anon/authenticated roles and the QA outbox is empty. Added the same regression to the repository test suite. Dispatch remains disabled; no provider delivery or schedule was activated.

- Consolidated CI on `52d8e388005c71bb7c4e61550bd23d8d322de8d6`: browser `52496002365`, notification `52496002221`, and Website Quality `52496002282` all passed. Added a separate isolated browser regression for unconfirmed responses, retry idempotency and confirmed-only navigation using synthetic data and intercepted network requests. This mock is not a real Turnstile, database, email or CRM test; its CI result remains pending.

## Latest consolidated Contact pass
- All three workflows passed on `e284ca6f9858a8e51903ab569a18e6e8976a239e`: browser `52497117936`, Website Quality `52497118073`, notification tests `52497118044`. The isolated mocked regression therefore passed unconfirmed-response rejection, retry idempotency, confirmed-only navigation and direct-route protection; no real network or submission was exercised.
- Aligned client text limits with server bounds: 1,000 characters per answer including any Other explanation, 200 for name, 320 for contact. Added mocked coverage for the general unsure journey, current consent withdrawal, absence of attribution without consent and absence of contact details from confirmation storage. Fresh CI for these additions is pending.

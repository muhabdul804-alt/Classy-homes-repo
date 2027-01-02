# Classy Homes implementation reconciliation — working evidence record

Branch: implementation/remaining-website-pages
Scope: public website, De Rawlings acquisition journey, tracking, CRM and Dashboard.
Status: OPEN. This is an evidence ledger, not a source amendment or a launch approval.

## Verified implementation changes

| Requirement | Evidence | Status |
|---|---|---|
| About service cards reach Services anchors (CPD-006) | src/pages/AboutPage.tsx; commit 6791186. All five current About cards have matching Services anchors. | Implemented; browser verification pending |
| Acquisition first/last touch survives internal navigation (CPD-039) | src/lib/tracking.ts; commits a90ec58, a457c56, 6b43439, 0124ff8; supabase/functions/track-event/index.ts commits f2beeaa, dd36d42, da48f2e; migration 20261231100000_tracking_idempotency.sql | Implemented on branch; migration and edge deployment/integration verification pending |
| GDE accordion accessible control/panel relationship | src/pages/GdePage.tsx; commit 1bdf2b2 | Implemented; manual keyboard/screen-reader verification pending |
| Canonical legacy property thank-you redirect | src/App.tsx; commit 3ca4aaa | Implemented; regression verification required on final head |
| Premature GDE property entry event removed | src/pages/GdePage.tsx and src/pages/PropertyPage.tsx; commits 5b38831 and 2cec528 | Implemented; final event audit pending |

## Tracking hardening — QA evidence (31 December 2026)

- Baseline ledger commit 6c8c31e: all eight GitHub workflows passed, including database migration verification.
- QA project kcxpovmwipgbhfczphsj: read-only schema inspection confirmed unique visitor_key and journey_key constraints; attribution_touches lacked a journey/touch uniqueness constraint and tracking_events lacked event-ID uniqueness.
- Read-only duplicate preflight returned zero duplicate journey/touch pairs, zero duplicate non-null event IDs and zero invalid touch types.
- Migration 20261231100000 adds unique attribution touch and event-ID indexes. It has not been applied to QA or production by this pass.
- Edge changes use atomic first/last touch upserts, tolerate concurrent journey creation, validate event UUIDs, and treat duplicate event inserts as successful idempotent retries. Navigation referrers are reduced to same-origin paths or external origins; query strings and fragments are not retained.
- Client changes prevent repeated campaign navigation from overwriting acquisition context and clear the acquisition signature when analytics consent is withdrawn.
- Remaining: deploy migration before the revised edge function, verify real concurrent requests and duplicate retries, inspect consent withdrawal/regrant behavior, and reconcile dashboard conversion reporting. Do not deploy this edge revision ahead of the migration.

## QA tracking deployment and cross-workstream audit (31 December 2026)

- Applied tracking_idempotency to isolated QA project kcxpovmwipgbhfczphsj; verified both unique indexes directly in pg_indexes.
- Deployed track-event QA version 2 with JWT verification disabled, matching existing config.toml and anonymous consent-gated client. Retrieved deployed function metadata and source.
- Rollback-only SQL smoke test: first touch remained immutable, last touch updated, duplicate event ID raised unique_violation. No synthetic test rows retained.
- HTTP endpoint smoke test not executed: available container DNS could not resolve the Supabase hostname. Database and deployment verification are not equivalent to an HTTP integration pass.
- GitHub commit 83979d677a5caee1d0228d13fd050c1bae582f1a: all eight workflows passed.
- Homepage route audit: all five current service-card anchors exist on Services (property-sales-acquisition, property-development-smart-homes, property-facility-management, property-investment-land-banking, real-estate-consultancy). Exact source-copy reconciliation remains open: current card labels differ from previously recorded Homepage v1.7 service-card wording; do not infer approval from route validity.
- Seller QA schema: seller_assessments retains context, answers, origin and source_context; review and notification tables link by assessment_id. CRM queue/dashboard field-level acceptance remains open against governing package.
- Conversion audit: Contact requires confirmed=true and a receipt before navigation; inspection requires result.ok and reference before submission event/thank-you redirect; Buyer requires successful HTTP response and received=true. Seller previously accepted any successful HTTP response even if no reference was returned; corrected in commit 73778a4 to require a non-empty reference before emitting success. Full endpoint-to-lead proof remains open for Buyer, Seller and Contact.
- QA database architecture finding: buyer, seller and contact submission RPCs persist assessment/submission records and notification outboxes, not rows in public.leads. Seller/Buyer/Contact tables have no lead_id foreign key. public.leads source constraint only permits Website inspection request and Manual registration; its statuses are inspection lifecycle statuses. Therefore the canonical lead-creation conversion boundary is not currently implemented for these three journeys. Do not label receipt/assessment creation as canonical lead conversion or silently widen the leads source/status model. Reconcile approved CRM architecture and introduce explicit lead linkage, source taxonomy and atomic idempotent conversion before claiming closure.
- Leasing source conflict remains open: approved Services letting service and De Rawlings proposed leasing arrangement exist, but DOC-002 only supports the existing corporate GDE card's acquiring-or-leasing wording. Individual tenant card, property leasing section and inspection qualification intent still require controlled source amendment; do not invent public copy.

## Public-copy reconciliation — 31 December 2026, follow-up

- Read approved COPY-HOME-001 v1.2 from Classy_Homes_Homepage_Source_Document_Package_v1.7.docx, section Property Solutions Built Around What You Need. All five implemented Homepage service-card titles, descriptions and CTA labels match the approved source verbatim and in order. No Homepage copy change was necessary. Current five destinations resolve to valid Services section IDs; the package's anchor names were explicitly pending final route/anchor confirmation, so no invalid source URLs were copied.
- Read DOC-002 v1.1, CH-COPY-1033–1042. Programmatic comparison of all eight GDE cards found every narrative paragraph and CTA identical to source; the only eight differences were title capitalization. Changed all eight titles to the uppercase wording in DOC-002 (commit eabcd3d). Introduction and skip wording also match.
- Added scripts/verify-public-copy.test.mjs with source-derived fixtures for all eight GDE cards and five Homepage service cards. Static verification workflow now runs these tests (commits 7e0110a, 1893b5a, 3b62bd8). Await latest workflow result; no claim of test pass until CI confirms.
- This closes the identified Homepage service-card copy discrepancy and GDE title-case discrepancy at source level, subject to final rendered browser verification.

## Follow-up gate closure — 31 December 2026

- GitHub Actions for a005cbdb8b4fac22de0e8e3b527a8d3e85104d15: all eight workflows completed successfully (Seller regression, Website quality, Contact notification tests, Static verification, Buyer browser regression, Buyer submission endpoint tests, Database migration verification, Contact browser regression).
- Approved Services v1.0 CONV/TRACK source directly inspected. De Rawlings leasing is locked as purpose_id=property_letting, property_context=de_rawlings, lead_subtype=de_rawlings_leasing; inspection and leasing are distinct purposes. The Services source specifies property-aware Property Letting entry.
- Services De Rawlings leasing CTAs previously entered the purchase-oriented property journey. Changed both to /contact/assessment with preselected property_letting, property=de_rawlings, origin/section/CTA context. Contact assessment already preserves property_context and contact-assessment endpoint derives de_rawlings_leasing server-side. No new public copy was invented. Commits 2f0187a, 49f2f8d, 17bcc56, bad477d. Browser/endpoint persistence verification remains required.
- DOC-002 contains exactly eight GDE cards and no individual tenant/leasing card. Retain the approved eight-card structure; do not invent a ninth card. Services leasing now enters the distinct qualification path without misclassifying it as purchase inspection.
- Tracking endpoint validation hardening: UUID v4 visitor/session/journey/event identifiers, bounded attribution strings, timestamp/sequence validation, no database error details exposed to clients. Property tracking uses approved static context labels and stage IDs; GDE situation IDs remain restricted to CH-COPY-1034–1041. Commits 11b6cb4, ba5ad64, 893d1aa, d826325, 722d801, 4f0df12, 5d8a525, 69bcfee, 250872e, 2d1b7b2. This supersedes the earlier over-restrictive GDE-only situation validation; property and inspection context are explicitly preserved. Static verification for tracking validation commit 2d1b7b2 passed. Deployed QA track-event version 3 with index.ts and validation.ts; retrieved active version 3 and both files. Contact-assessment QA version 7 source matches repository exactly. HTTP request verification remains unavailable in this environment; no production deployment performed.
- Seller source v1.0 explicitly defers exact CRM fields/statuses and dashboard mapping to cross-page governance. Contact and Buyer sources require backend-confirmed lead creation. Current separate assessment queues are not proven to be canonical CRM leads. Do not invent a unified schema or claim conversion closure without the governing CRM data model and operational integration decision.

## Assessment persistence and conversion-boundary verification — QA

- Executed rollback-only synthetic QA tests against submit_buyer_assessment, submit_seller_assessment and submit_contact_assessment. Each returned a non-null persisted assessment ID, duplicate submission returned the same ID, and exactly one assessment row existed. Contact duplicate returned created=false. The transaction was rolled back; no synthetic records retained.
- Contact leasing test confirmed purpose_id=property_letting, property_context=de_rawlings and lead_subtype=de_rawlings_leasing. Initial direct-RPC test omitted lead_subtype and failed the classification assertion; this was a test-fixture omission, not an endpoint defect. The deployed contact-assessment endpoint derives and supplies the subtype server-side; rerun with the complete endpoint-equivalent source passed.
- This proves durable assessment-record creation and idempotency as the backend-confirmed submission boundary. It does NOT prove canonical CRM lead creation: Buyer, Seller and Contact records remain separate assessment tables with no verified canonical leads linkage. Do not equate receipt IDs with CRM lead IDs or count thank-you views as leads.
- Current master technical architecture distinguishes enquiry, lead, qualification and opportunity records; exact cross-page assessment-to-CRM mapping and Seller status taxonomy remain deferred in the Seller approved package. Further CRM schema changes require the governing cross-page mapping decision.

## CI and CRM access-control cross-check — follow-up

- Commit 732c6c830c136d1d07475387477db32abcc234f8: seven of eight workflows passed; Database migration verification failed before starting Supabase because setup-cli could not resolve latest release due to GitHub API rate limit.
- Corrected .github/workflows/database-verification.yml to pin Supabase CLI 2.39.2 rather than latest (commit 44332a8). This removes latest-release API resolution dependency; migration replay result must still be verified.
- QA schema confirms leads is an inspection-specific lifecycle: source limited to Website inspection request/Manual registration; status limited to eight inspection lifecycle values; required contact linkage. Buyer, Seller and Contact assessment tables have distinct records and no lead_id.
- QA RLS enabled on all four tables and seller reviews. Buyer/Seller/Contact assessments and seller reviews grant no anon SELECT/INSERT. Leads has table-level anon grants but policies restrict SELECT/INSERT/UPDATE to authenticated capability holders (lead.view/create/advance/close); no anon policy found. Do not infer public access from grants alone.
- Executed rollback-only QA query under anon role: SELECT count(*) from public.leads returned zero visible rows. This confirms RLS hides current leads from anon; no public data was exposed.
- Approved Seller tracking and Contact package confirm CRM/dashboard translation is reserved for canonical cross-page governance; do not silently reinterpret assessment IDs as inspection leads.

## Explicit source discrepancies

| ID | Finding | Required resolution |
|---|---|---|
| CPD-009 | Homepage currently has five service cards. Services has six categories. Homepage package v1.7 and Services v1.0 describe broader service taxonomy. | Reconcile exact Homepage public copy and destinations through controlled source revision; do not fabricate a sixth card. |
| CPD-012–014 | GDE has eight source-backed cards (CH-COPY-1034–1041). No individual rent/lease card. Property and inspection form are purchase-oriented. Services v1.0 requires leasing experience, GDE situation identification and inspection intent. | Recover exact governing wording/field definition or issue controlled source amendment. Implement client and server together; do not bypass qualification by changing labels alone. |
| CPD-015 / CPD-020 | Buyer approved source references /properties; project decision retains /gde and defers /properties. | Record controlled source amendment to Buyer route and shared footer/navigation; do not silently treat both routes as active. |
| CPD-028–030 / CPD-039 | Client now sends separate first and last attribution. Edge function stores first once per journey and updates last. | Verify deployed migration/edge ordering, concurrent events, consent revocation, new acquisition touches and actual dashboard reporting. |
| CPD-032–034 | Seller CRM and dashboard mappings require independent source-to-schema audit. | Inventory governing original documents, map actual tables/RPCs, role policies and reporting outputs. |
| CPD-025 | Conversion requires confirmed lead creation, not interaction or thank-you view. | Verify all assessment endpoints, deduplication, failure/retry and dashboard conversion calculations. |

## Current code evidence

- GDE: src/content/gde.ts, src/pages/GdePage.tsx.
- Property: src/content/property.ts, src/content/inspection-form.ts, src/components/InspectionModal.tsx.
- Tracking: src/lib/tracking.ts, supabase/functions/track-event/index.ts.
- Property lead capture: src/lib/leads.ts, supabase/functions/submit-lead/index.ts.
- Contact assessment: supabase/functions/contact-assessment/index.ts.
- CRM: src/lib/crm.ts and Supabase migrations/RLS.
- Routes: src/App.tsx.
- Source decision register: docs/CH-DEC-001_Integrated_Cross-Page_Decision_Register_v0.1_DRAFT.md.

## Remaining acceptance gates

1. Compare all rendered public copy and interactive states against the governing source packages.
2. Resolve the leasing and Homepage source discrepancies without inventing public copy.
3. Complete event-by-event frontend/backend/database/dashboard mapping, including zero-PII boundaries.
4. Verify Buyer, Seller, Contact and inspection lead creation, source/purpose mapping, deduplication and status transitions.
5. Verify RLS, Manager/Admin boundaries, audit history and dashboard calculations against original architecture records.
6. Run final-head build, typecheck, browser regression, database migration and endpoint tests.
7. Perform keyboard/focus and manual screen-reader checks; verify live review deployment matches final commit.
8. Keep production activation, authentic media, external notification credentials and legal approval separately identified.

CI success is not source-conformance or deployment evidence. No row may be marked complete without its corresponding verification.

## Backend conversion-boundary reconciliation — 31 December 2026

- Buyer and Seller submissions persist to their own idempotent assessment records and staff queues; Contact persists to its dedicated submission table/outbox. None has an approved canonical `leads` mapping or lead lifecycle. De Rawlings inspection requests alone use `capture_inspection_atomic` to create the inspection-specific contact/lead/enquiry/inspection records. Do not merge these paths or count their receipts as business conversions.
- Contact's consent-gated outbox previously defaulted to `lead_created`, although its source row is an assessment submission and no canonical lead is created. New migration `20261231111000_contact_assessment_event_semantics.sql` renames the outbox and emits `assessment_submitted`; unsent legacy entries are relabeled while dispatched history is retained. This is a measurement classification correction, not a CRM lead mapping.
- Inspection submission payloads previously created and attached visitor/journey identifiers regardless of analytics consent. The client now attaches only the journey key when consent is currently granted, and the endpoint rejects malformed non-UUID journey keys. No visitor identifier is sent by that form.
- Tracking now validates and stores the analytics policy version and decision timestamp alongside the event, and idempotently persists the analytics/marketing decision records. Attribution values that look like email or telephone contact details are excluded before tracking persistence.
- Dashboard evidence: Growth Intelligence groups raw behavioral event names and explicitly says these are not unique visitors or conversion rates; lead counts remain a separate inspection-specific operational set. No global lead/conversion dashboard mapping is authorized pending the cross-page CRM decision and legal/privacy policy review.
- QA migration replay, rollback SQL tests, endpoint HTTP integration, tracking consent withdrawal at the server, and external analytics dispatch remain unverified; no migration/function was deployed by this change.

## Backend operational reporting and recovery verification — 31 December 2026

- Added `get_submission_operational_summary()` in migration `20261231112000_submission_reporting_summary.sql`. It reports persisted inspection, Buyer, Seller and Contact record counts from their authoritative tables and separately aggregates each pathway's notification state. It returns no customer fields and requires the existing Admin-only `attribution.view` capability.
- Growth Intelligence now presents the four source record types separately from behavioral event counts and explicitly states that these receipts are not global business conversions. Inspection suppressed notification placeholders are reported separately; Seller `uncertain` delivery is surfaced distinctly. The aggregate does not create or infer CRM lead mappings or conversion definitions.
- Added `supabase/tests/submission_operational_summary.sql` to verify per-pathway receipt/outbox counts, inspection classification, anonymous denial and Manager denial; added `supabase/tests/buyer_seller_notification_recovery.sql` to verify retry backoff, successful settlement, expired Buyer lease reconciliation and Seller lease uncertainty. Both are rollback-only and use synthetic values.
- No public copy, layout, content source, production deployment, credential or external provider was changed/activated. No tracking-event count is used as a submission or conversion count.
- Local Docker PostgreSQL execution of all seven SQL files under `supabase/tests/` passed, including the two new rollback-only suites. Local `npm run typecheck`, `npm run lint` and `npm run build` passed; lint and build retain existing unrelated warnings. `npm run lint` reported four pre-existing warnings; build reported existing chunk/dynamic-import warnings.
- Remaining: PR-triggered checks are still `action_required` with no jobs; workflow-run approval endpoint rejected the available permission because the runs are not fork PRs or queued by the Actions bot. Repository Actions configuration could not be inspected with the available API permission. CI is not claimed passed. No Supabase CLI was installed, so local database validation used the already-running local Supabase PostgreSQL container rather than a clean `supabase db reset`.
- Consent withdrawal/purge behavior for persisted server-side consent and historical identifiers remains a policy decision; preserve existing consent-gated browser behavior and do not invent a retention rule. Canonical CRM mapping for Buyer, Seller and Contact, business-conversion definitions, service credentials/legal approval and deployment remain externally/business-decision dependent. No production changes were made.


## Services copy extension preview — 1 January 2027

- Updated `src/pages/ServicesPage.tsx` to preview the proposed v0.3 service copy extension while retaining the approved v0.2 customer-situation headlines, supporting paragraphs, consideration bullets and CTA labels.
- Added service-specific approach, risk/check and intended-outcome content for all eleven service blocks. Added a page-level explanation of the intended Royal Treatment customer experience, risk-aware decision-making and Transaction Assurance Framework, plus a six-stage service process that explicitly distinguishes existing-source exploration from conditional paid discovery.
- Corrected De Rawlings leasing copy back to the approved conditional language; removed the unsupported statement that the property is available for lease from the Services page.
- Added regression coverage for the eleven service-specific content blocks, page-level differentiators, process sequence and conditional leasing language. Latest head `71e81fc8a8c106bd7407649f8431c2e1ca0af584`: all nine workflows passed. Contact browser audit passed 28 route/viewport combinations.
- The v0.3 extension is still a draft for owner review. The page implementation is a preview only. No production deployment, management adoption of CH-OPS-001, final evidence approval or final copy approval is implied.


## Services v0.3 approval and identity-filter implementation — 1 January 2027

- Owner approved COPY-SERVICES-001 v0.3. Complete v0.2 customer-facing baseline preserved in the new approved v0.3 source; v0.3 additions include service-specific approach, risks/checks, desired outcomes, page-level positioning, six-stage process, evidence register, WCD-002 identity filter and controlled operational/heading reconciliation.
- New authoritative source: `docs/services/COPY-SERVICES-001_v0.3_APPROVED.md`. Earlier extension draft is retained as a historical review artifact and marked superseded by the approved source.
- Implemented distinct Solution / Convenience / Experience copy for all eleven service blocks in `src/pages/ServicesPage.tsx`; each filter is service-specific and does not assert unverified delivery capacity.
- Applied approved SEO/QA semantics: page title remains H1 and all eleven customer-situation headlines are H1; service-name eyebrow retained. Screen-reader/manual semantic verification remains open.
- Buyer/Seller visible-link and action corrections: explicit `.text-link` class for text links; Seller page action buttons use shared `.btn-primary` / `.btn-ghost` treatments; CSS now enforces red primary actions and underlined/high-contrast links. Browser verification still required.
- Perry's CH-OPS-001 adoption decision is not inferred. The 19 business questions remain open; paid discovery remains conditional and no pricing, expenditure authority, SLA, staffing or service coverage claim is approved.
- Deployed Netlify SHA is not established. Branch remains separate from production; no merge or production deployment was performed by this pass.


## Services v0.3 implementation — final CI evidence (1 January 2027)

Code/test head: `d312e1fd4df6d89879723bf2855cca3e6f4de224` (subsequent commits changed only reconciliation ledgers/documentation).

All nine GitHub Actions workflows passed on this code head:
- Static verification — PASS (includes `npm run typecheck`, lint and build; existing non-blocking lint/build warnings remain in unrelated modules).
- Website quality — PASS.
- SEO rendered verification — PASS.
- Buyer browser regression — PASS.
- Seller regression — PASS.
- Contact browser regression — PASS, including the public-copy rendered audit after updating the H1 acceptance logic to match the approved Services requirement (page H1 plus eleven service H1 headlines).
- Buyer submission endpoint tests — PASS.
- Contact notification tests — PASS.
- Database migration verification — PASS.

The first test iteration exposed a TypeScript union issue because two service records lacked the identity object; all eleven service records were corrected to carry the same identity shape. The next rendered audit exposed an obsolete one-H1 global assertion; the audit now expects 12 H1s on Services only and one H1 on other public routes, and confirms eleven article-level service H1s. Final run passed. No production deploy or merge is implied by CI success.

Buyer and Seller link/action classes were checked in source: all eight Seller buttons and all five Buyer buttons now have explicit classes; Seller and Buyer text links use the explicit underlined/high-contrast `.text-link` treatment. Browser tests passed, but live Netlify verification remains open.


## Public journey copy review implementation — 1 January 2027

Implemented owner-authorised editorial consolidation across Home, About, Buyer, Seller, Contact, Services and De Rawlings. Detailed findings and route-by-route sequence are recorded in docs/copy-review/CH-PUBLIC-JOURNEY-COPY-REVIEW-001_v1.0.md.

- Home: goal-led journey selector replaces duplicate service/journey cards; empty trust, separate risk and experience sections removed; concise 3-stage process; six Royal Treatment principles summarised with About as the canonical explanation; hero secondary buttons explicitly styled and browser assertions added.
- About: company identity now leads; Group/founder follows; philosophy merged into Royal Treatment; duplicate risk block removed; company/transaction CTAs aligned to visitor intent.
- Buyer: repeated decision/risk sections merged; active property opportunities moved earlier; process reduced to six stages; repeated principles list removed in favour of buyer-specific summary.
- Seller: decision/authority/risk copy consolidated; process reduced to five stages; urgent-sale and assessment copy shortened; general reviews labelled as general feedback, not sale proof.
- Contact: direct WhatsApp and telephone routes plus one structured assessment route; office and next-step sections; focused FAQs; redundant closing CTA removed.
- Services: v0.3 baseline preserved; v0.4 editorial review draft reduces page-level repetition and simplifies process copy; v0.4 remains review-only.
- De Rawlings: property information now precedes buyer-fit filter; availability precedes purchase pricing; maintenance separated; conditional lease wording; duplicate FAQs removed; page version tagged v1.1 review.
- GDE, Contact Assessment, Thank You and legal pages reviewed; GDE/form flow retained; legal copy not changed without counsel.

Media implementation correction (Pass 3): the owner-provided `public/overview-gallery #111.png` is the replacement image for the De Rawlings Smart Home **Solar installation** feature card, not gallery item 11. It is preserved under its original filename in `public/`; because the literal `#` filename did not decode reliably in the rendered browser audit, an identical URL-safe public alias `public/overview-gallery-111.png` was added and the feature card references that alias. The image was removed from the gallery list. The gallery remains responsive (two items per phone slide; four per desktop slide).

Verification status: regression assertions added for media placement, responsive gallery card count/columns, page section order, CTA/links and Homepage hero computed button styles. CI and rendered browser results must be recorded against the final code head; production deployment SHA, live comparison and manual screen-reader checks remain open.


## Confirmation and fallback copy corrections — 1 January 2027

- Buyer Thank You no longer promises an email booking link while email notification delivery and Calendly activation remain external verification items. It explains that the team will review the assessment and confirm the next step using the details supplied; the page explicitly does not confirm a booking.
- Contact Assessment Thank You directs additional context to the confirmed WhatsApp/telephone options on Contact.
- Generic 404 primary action now returns to Homepage, not the GDE property journey.


Buyer booking correction (Pass 3): the user had already supplied separate Calendly links. The Buyer link `https://calendly.com/classy_homes/property-buyer-discovery-call` is now exposed as “Book Your Property Discovery Call” on the successful Buyer confirmation page and is the default URL used by the Buyer notification worker when `BUYER_CALENDLY_URL` is not set. The Seller link `https://calendly.com/classy_homes/property-seller-discovery-call` is exposed after a successful Seller Assessment. Email delivery still depends on the external Resend/worker secrets and activation; the links themselves are no longer missing from implementation.

## Pass 3 — implementation reconciliation and verification evidence (1 January 2027)

**Verified code head:** `8507f62ecb93f49289967f66a49e6e986ca0e023` on `implementation/remaining-website-pages`.

### Corrective reconciliation completed
- Corrected the De Rawlings media mapping: `public/overview-gallery #111.png` belongs in the Solar installation feature card, not as gallery photograph 11. Preserved the original filename and added identical URL-safe alias `public/overview-gallery-111.png` for reliable browser serving; the feature card references the alias.
- Corrected the prior Buyer booking assumption. The user had already provided separate Buyer and Seller Calendly URLs. Buyer confirmation page now offers the Buyer Discovery Call booking link; the Buyer notification worker defaults to that supplied URL if `BUYER_CALENDLY_URL` is not set. Seller Assessment success now offers the separate Seller Discovery Call link.
- Corrected Buyer source attribution validation to accept the actual `assessment_section` CTA emitted by the Buyer Assessment opener; this had otherwise been rejected by the submission endpoint.
- Corrected browser regression expectations to match the six-section About structure after the Pass 2 consolidation, the current Contact metadata and the current page copy.
- The public browser audit ignores only expected `ERR_ABORTED` media requests caused by route navigation; it still verifies local media URLs and posters return HTTP 200 and all local images decode.

### Automated verification — all nine relevant workflows passed on the verified code head
- Static Verification — passed: approved-copy regression suite, typecheck, lint and production build.
- Website Quality — passed.
- Buyer browser regression — passed.
- Seller regression — passed.
- Contact browser regression — passed, including privacy/consent/withdrawal checks, rendered public-copy audit and mocked Contact submission confirmation/retry test.
- SEO rendered verification — passed.
- Database migration verification — passed, including isolated local Supabase startup, migration chain application and rollback-only SQL regression suites.
- Buyer submission endpoint tests — passed.
- Contact notification tests — passed.

**Rendered desktop/mobile audit:** 28 route/viewport combinations passed (14 public routes at 390px and 1280px). The audit checked rendered section order, heading counts, unique IDs, internal routes, links, popup form behaviour and validation, media references, image decoding, responsive layout, and axe WCAG 2.1 A/AA checks. Contact browser output explicitly reported: “Rendered public copy audit passed for 28 route/viewport combinations.”

**Evidence artifacts:** GitHub Actions run `53189451403` produced `public-copy-rendered-audit` and `contact-browser-evidence` artifacts. Other workflow run IDs on this head: Static Verification `53189451324`; Website Quality `53189451289`; Buyer browser `53189451287`; Seller `53189451340`; SEO `53189451355`; migrations `53189451320`; Buyer endpoint `53189451293`; Contact notifications `53189451311`.

### Verification boundaries still open
- These browser checks ran against the CI-built local preview, not the deployed Netlify production site. No deployment was performed in this pass, so production deployment SHA and live-site comparison are not asserted.
- The audit confirms local image decoding and local media source/poster availability. It does not certify playback of Google Drive embeds; those remain dependent on external file permissions, Google's player behaviour and visitor network.
- Manual screen-reader verification remains a human QA step. Keyboard and popup interaction checks are included in the browser regressions, but they do not replace a manual screen-reader pass.
- Email notification delivery still requires the external Resend credentials, worker secret, sender/recipient settings and production activation. The Buyer/Seller booking URLs are now correctly wired in the code.


## Pass 4 — owner-direction corrections and final integration work (1 January 2027)

The following implementation corrections were made on `release/pass4-integration-2027-01-01` after the initial integration snapshot. They supersede the earlier Pass 4 candidate description where inconsistent.

- GDE hero now uses the static property-tour thumbnail; the guided-tour video remains on the De Rawlings property page.
- Implemented the owner-directed CPD-013 GDE leasing situation card, in addition to the eight DOC-002 cards. The new copy is separately identified as CPD-013 and does not overwrite the DOC-002 baseline.
- Updated De Rawlings and Services letting language to state that the property is available for lease subject to a suitable offer and agreed terms. Updated the primary CTA to “Contact us directly to make an offer”, retained the WhatsApp-first handoff and routed the secondary CTA to `/services#property-letting`.
- Changed the property gallery to four visible cards in a two-column grid at mobile and desktop widths. Corrected the media note to identify the first five items as videos. `overview-gallery-111.png` remains the solar feature alias, not gallery item 11.
- Added an intent-aware leasing path to the existing five-stage inspection modal. Leasing visitors receive leasing-specific choices and a required requirements field; purchase funding, price and buyer-role questions are not shown or required for them. The server validates the leasing branch separately and stores `lease_requirements` in the existing JSON answer payload; no new database column was introduced.
- Updated rendered and static regression expectations for the gallery, GDE, letting CTA, privacy indexing and inspection leasing path.
- Removed the Privacy Policy page-level `noindex` directive. Removed the internal notification sender address and the public “awaiting counsel” caveat from Terms; the public Contact page is now the route for questions. Updated the Terms revision date.
- Corrected CH-REC-001 and CH-DEC-001: the original handoff is 13 files total (DOC-001–005, SRC-001–005, final QA report, manifest and integrity record), all present in the repository. There is no separate thirteen-document CRM/Dashboard source upload set. The real canonical CRM conversion gap remains open and must be reconciled against the governing docs and approved page packages.
- Corrected the production/accessibility evidence record to distinguish the owner-confirmed inspection inbox `classyroofing.co@gmail.com` from actual secret configuration and successful email delivery. Corrected stale media-uncommitted statements.

### Verification state

- On the earlier integration head `bd021dfd1af54acdab336ecaf1d678d67f37ab5b`, all nine PR workflows passed and the 28 route/viewport rendered audit passed.
- The new corrections triggered a fresh nine-check PR run. The first static run on the updated tree identified two stale assertions in `scripts/verify-public-copy.test.mjs` (old `/services` link and reading GDE card copy from the page component rather than its content module). Both assertions were corrected in commit `aac1bd4b87829fc1f4512864ff57213662ca1886`.
- **Do not reuse the earlier nine-of-nine pass as verification of the corrected tree.** Await and record all nine checks against the final PR head. Any further failure must be fixed and rerun.

### Remaining release and architecture gates

- Canonical CRM lead conversion for Buyer, Seller and Contact is not closed; intake/outbox receipts are not canonical lead records. Reconcile approved architecture and implement source-authorised atomic linkage/mapping.
- Services v1.3 cumulative package is still required to incorporate approved COPY-SERVICES-001 v0.3 while preserving v1.2 and v0.4 review draft. About v2.0 stale QA heading and CH-OPS-001 proposed/approved filename/status require controlled document correction.
- Exact PR-head Netlify deploy preview and live-site comparison are not yet evidenced.
- Manual keyboard and screen-reader acceptance remains outstanding.
- Production email/provider configuration and actual notification delivery remain external activation gates.
- PR #5 remains open and unmerged; production launch is not approved by this ledger.


## Pass 4 — independent Buyer/Seller journey and media audit follow-through (2 January 2027)

- Added `docs/copy-review/CH-BUYER-SELLER-JOURNEY-REVIEW-002_v1.0.md`, an independent target-market review of the Buyer and Seller journeys, and cross-referenced it from the existing public-page review.
- Buyer: consolidated the three repeated decision/criteria/risk sections; removed repeated Royal Treatment and distress-assessment lists; shortened fit copy; preserved the eight-stage process and qualified additional discovery scope/costs and service capability.
- Seller: consolidated the three repeated decision/representation/risk sections; removed repeated Royal Treatment and transaction-risk explanations; shortened suitability copy; moved distress selling ahead of the general Seller Assessment and removed the duplicate distress CTA section.
- About remains the detailed canonical location for the six Royal Treatment principles and Transaction Assurance Framework. Buyer and Seller now apply these ideas in audience-specific language.
- The owner-directed media implementation is as recorded in the CH-DEC-001 media amendment: the solar image is the Solar installation feature asset; Homepage and GDE use the guided property-tour video; De Rawlings uses the Buyer hero image; mobile gallery uses two items per slide and desktop four.
- Updated public-copy tests to verify the eight-stage Buyer process, Buyer/Seller section ordering, the current hero/media assignments and the responsive gallery. Updated the rendered audit to treat Chromium ERR_ABORTED requests during route navigation as cancellation noise; the current page's image decoding and local media HTTP checks remain mandatory.
- PR #10 contains the Buyer/Seller implementation and review artifacts. It remains open pending full CI and the existing pre-publication deploy-preview review gate.


## 2 January 2027 — Post-merge verification and CRM conversion findings

- PR #10 was merged and closed on 2 January 2027. Merge commit: `5feda9cfd1916436eb1ad1468f88e0e673bc164d`. The earlier Pass 5 statement that it remained open/unmerged is historical and superseded.
- The main-branch production build workflow `53281388509` completed successfully against the exact merge commit. It passed TypeScript typecheck, Vite production build and static Netlify artifact packaging. This is build evidence, not a live deployment.
- Read-only QA schema inspection (project `kcxpovmwipgbhfczphsj`) confirmed the current separation: Buyer `buyer_assessments`, Seller `seller_assessments`, Contact `contact_assessment_submissions`, and De Rawlings inspection lifecycle `leads`. The latter's source check only permits Website inspection request and Manual registration, and its statuses are the eight De Rawlings inspection statuses.
- No `lead_id` relationship was found on the Buyer, Seller or Contact submission tables. Receipt/assessment creation must not be described as canonical CRM lead creation. Do not force these journeys into the De Rawlings inspection status model.
- Buyer, Seller and Contact submissions need a distinct typed CRM intake association with atomic idempotent creation, provenance, consent handling, and verified identity rules. A schema/RPC implementation and regression suite have not yet been applied; the current QA inspection is read-only. This item remains open rather than being represented as implemented.
- External deployment, production functions/secrets, live form persistence, notification delivery, Calendly event availability, Google Drive playback and manual screen-reader verification remain separate checks.

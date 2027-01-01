# Public copy reconciliation ledger — 31 December 2026

Scope: implementation/remaining-website-pages. Baseline verified: 7827df613bdc3f5e02964c66b8b088696397d93b (8/8 push workflows). This ledger records implementation inventory, not source approval.

| Group | Inspected implementation | Governing source | Closure |
|---|---|---|---|
| De Rawlings | property.ts: development facts, hero, suitability, overview, features, location, configurations, pricing, investment, why Classy Homes, inspection, availability, FAQs, final conversion, referral | CH-DOC-002 v1.1 archive; original source precedence required | Open: exact paragraph comparison and 14-section rendered order |
| Homepage | 14 rendered section identifiers from hero through final CTA | COPY-HOME-001 v1.2; PAGE-HOME-001 v1.1; later v1.7 package located | Open: approved baseline has 13 sections; suitability/risk/process additions require controlled reconciliation |
| Buyer | FAQ, decision, criteria, risks, principles, process, assessment | COPY-BUYER-001 v1.1, locked package | Open: newly added FAQ wording and all sections require source comparison |
| Seller | sections, assessment, distress, FAQ, final CTA | locked Seller package | Open: compare all copy and FAQ additions |
| Services | category/service inventory, process, FAQ, final CTA | latest Services package to verify | Open: compare all copy |
| About | dynamic section and stage arrays | About package | Open: compare all copy |
| Contact | six approved sections plus new FAQ | COPY-CONTACT-001 v0.1 | Open: FAQ explicitly authorized, full source comparison |
| GDE | introduction, eight situation cards, CTA | CH-DOC-002 and GDE package | Open: exact copy and route comparison |
| Privacy | 12 numbered sections | governing legal source not established in this pass | Open: legal approval |
| Terms | 13 numbered sections | governing legal source not established in this pass | Open: legal approval |
| Thank-you | reference, next steps, preferences, assistance | CH-DOC-002 / thank-you source | Open: exact copy and conditional states |
| Cross-page | routes, CTA destinations, service names | CH-DEC-001 and WCD/CPD register | Open: full reconciliation |

CI is not source conformance. Do not mark pages closed until source version, exact text, omissions, deviations, authorized additions, rendered order and CTA destinations are verified. Newly authored FAQ copy is an authorized direction, not silently treated as verbatim approved source. No production or main changes.

## Source-comparison pass 31 December 2026

| Group | Comparison evidence | Result |
|---|---|---|
| De Rawlings | DOC-002 CH-COPY-0677 onward, supplied complete property copy: 12 numbered source sections, including hero, buyer identity, overview, features, location, configurations, pricing, investment, assurance, inspection, availability and FAQs. Implementation includes separately authorized referral section. | Section inventory compared. Buyer identity has been superseded by user-directed suitability framing. Exact paragraph and placement comparison remains open; supplied archive wording is not uniformly approved. |
| Homepage | Package v1.7 contains COPY-HOME-001 v1.2. Compared hero, trust, journeys, services, property discovery, why, reviews, experience, founder, location, FAQ, closing and footer inventory. Implementation adds suitability, risk and process sections. | Structural difference confirmed. Additions are user-directed, not silently attributed to COPY-HOME-001. Exact copy audit remains open. |
| Buyer | COPY-BUYER-001 v1.1 contains 13 public sections and 11 approved FAQ entries. Implementation contains those 13 sections and 11 FAQ entries plus two user-authorized FAQs. Source FAQ wording for no matching property, fees, distress and legal boundaries checked against implementation. | FAQ inventory and selected exact wording reconciled; full body audit remains open. |
| Seller | Locked package v1.0 incorporates COPY-SELLER-001 v0.3. Compared 14-role order, ordinary/distress separation, eight-stage process and nine proposed FAQ entries. Source comparison found four wording deviations: proposed human-contact wording, decision-control bridge, distress-process heading and closing CTA punctuation. Restored source-qualified process wording, distress heading and closing CTA at ed9ab204. The decision-control bridge is explicitly pending owner review in COPY-SELLER-001 v0.3 and is withheld at 3796356 after the static publication-boundary test caught its premature inclusion. Source-marked internal release annotations remain non-public. Two user-authorized additional FAQs remain separately attributed. | Structural inventory reconciled. Source explicitly labels process and FAQ release conditions; do not classify as operational verification. Full exact copy remains open. |
| Services | Package v0.9 incorporates approved COPY-SERVICES-001 v0.2. Compared six categories, individual service headings and all seven approved FAQ entries. Implementation has the seven source FAQs plus one user-authorized combined-service FAQ. | FAQ wording matches source. Full category/service copy remains open. |
| About | Current implementation includes dynamic section/stage arrays and user-directed risk philosophy. | Source inventory established; exact comparison pending. |
| GDE | Eight situation cards and introduction/CTA landmarks identified. | Exact copy and route comparison pending. |
| Legal | Privacy has 12 numbered sections; Terms has 13. | Structure inventoried only; governing legal approval remains open. |
| Thank-you | Reference, next steps, preferences and assistance identified. | Conditional state and exact copy comparison pending. |

Source comparison is not approval of publication or operational readiness. Do not infer that a source archive's supplied wording has final authority where its status is explicitly qualified.

## Interrupted public-copy continuation — 31 December 2026

Resumed on the implementation branch. Contact: restored source office address, normal hours and seventh FAQ topic. Buyer: restored source paragraph boundaries in FAQs, process and assessment. About: restored transaction assurance CTA. Homepage: restored omitted five-area Transaction Assurance Framework explanation and four founder narrative paragraphs. Seller: restored source hero section title. Regression tests added and corrected to match the source-backed Contact hours and Buyer literal paragraph separators.

Additional source comparison: all 49 qualifying GDE strings and all 113 About content strings checked were found in the respective sources. De Rawlings: 190 of 205 qualifying strings were found in the inspected DOC-002 archive range; 15 require provenance reconciliation, including user-directed suitability framing. These are string-presence checks, not proof of full paragraph fidelity or publication approval. Seller pending-owner-review copy remains withheld; legal governing approval remains unresolved. No production deployment was performed.


## Source-level public-copy closure pass — 31 December 2026

Baseline: implementation/remaining-website-pages after commit 183053d. This pass compares implementation source against the controlling page-copy packages and DOC-002, rather than treating CI or route validity as copy approval.

### Governing sources used

- Homepage: Classy_Homes_Homepage_Source_Document_Package_v1.7, COPY-HOME-001 v1.2, pages 11–20.
- Buyer: Classy_Homes_Buyer_Page_Source_Document_Package_v1.0_APPROVED_LOCKED, COPY-BUYER-001 v1.1, pages 36–44.
- About: Classy_Homes_About_Page_Final_Source_Document_Package_v2, COPY-001 v1.0, pages 13–18.
- Services: Classy_Homes_Services_Page_Source_Document_Package_v1.0_FINAL_LOCKED, COPY-SERVICES-001 v0.2, pages 19–25.
- Seller: Classy_Homes_Seller_Source_Document_Package_v1.0_APPROVED_LOCKED, COPY-SELLER-001 v0.3, pages 10–18, and CONV-SELLER-001 v0.3, pages 19–25.
- Contact: Classy_Homes_Contact_Page_Source_Document_Package_v1.1_FINAL_APPROVED_LOCKED, COPY-CONTACT-001 v0.1, pages 36–39.
- GDE, De Rawlings, inspection and inspection thank-you: CH-DOC-002 v1.1, SRC-003 complete property copy and SRC-004 GDE/inspection copy blocks.
- Privacy/Terms: CH-LEGAL-001 v1.0 remains an implementation draft record, not an approved legal copy source.

### Corrections completed

| Page | Correction | Evidence |
|---|---|---|
| Homepage | Restored the two source FAQ answers that had been paraphrased: “available property listings on our website” and “our available properties.” | HomePage.tsx; COPY-HOME-001 v1.2, FAQ section; commit 8f07e82 |
| Buyer regression | Corrected the static regression to evaluate actual newline separators after parsing the Buyer process data. The previous test incorrectly split on literal backslash-n text and falsely reported one paragraph. | scripts/verify-public-copy.test.mjs; commit dd71dd6 |
| De Rawlings | Restored the maintenance FAQ paragraph verbatim: stated ₦250,000 per month, named services and the source instruction to confirm scope/application/additional charges. | property.ts; CH-COPY-0987; commit a731141 |
| Inspection form | Restored source straight-apostrophe punctuation in the two inspection guidance sentences. | inspection-form.ts; DOC-002 SRC-004 inspection copy; commit d642ddc |
| Regression coverage | Added exact Homepage FAQ and De Rawlings maintenance/inspection wording checks. | scripts/verify-public-copy.test.mjs; commits 7586329 and 183053d |

### Source-to-implementation disposition

| Page | Result |
|---|---|
| Homepage | Source service cards, hero/body, founder, assurance, location, source FAQs and closing copy compared. Two paraphrased source FAQ answers corrected. Three additional suitability/risk/service-overlap FAQs and the suitability/risk/process sections remain separately attributed to later owner direction; they are not falsely labelled as COPY-HOME-001 v1.2 text. |
| Buyer | Controlling source body and 11 source FAQs compared. The additional paid-discovery paragraph and two cost/inspection FAQs are later owner-directed additions, preserved separately from COPY-BUYER-001 v1.1. Buyer process paragraph boundaries are now regression-tested using parsed data. |
| About | All 81 qualifying public-copy strings checked against COPY-001 v1.0 were found. Service-card labels, Royal Treatment, Transaction Assurance, founder and CTA wording are source-aligned. Later risk-philosophy implementation remains separately attributable to the preserved cross-page direction. |
| Services | Source service bodies, considerations, seven FAQs and closing copy compared. The additional combined-service FAQ is separately attributed to owner direction. SEO metadata is an implementation snippet candidate, not represented as approved final SEO copy. |
| Seller | Source copy and section architecture compared. The pending owner-review decision-control paragraph remains withheld, as required by the source publication boundary. Two additional FAQs remain separately attributed. Form wording follows the CONV field/branch specification rather than being mislabelled as verbatim COPY-SELLER-001 text. |
| Contact | Seven source FAQ topics, surrounding page copy, office address/hours and shared assessment CTAs compared. The seven FAQ answers are separately drafted under the source’s explicit instruction to confirm final answers; they are not falsely attributed to COPY-CONTACT-001. Unverified operational channels/directions remain unpublished. |
| GDE | All 42 qualifying content strings checked against DOC-002 matched; eight cards and their order remain source-backed. |
| De Rawlings | All source-backed property strings checked against DOC-002 matched after the maintenance correction. The 16 suitability/risk strings remain separately attributed to the preserved owner-directed cross-page strategy. |
| Inspection form | Source-backed guidance, stage labels and option punctuation reconciled; no source paragraph is silently replaced by the later suitability copy. |
| Inspection thank-you | CH-COPY-1052/1053 wording, labels, preferences and conditional reference rendering checked against DOC-002. The source remains recommended/pending-confirmation copy, not represented as independently approved publication copy. |
| Privacy/Terms | Existing pages retain explicit working-draft and noindex status under CH-LEGAL-001. No legal approval, retention period or provider fact is inferred from implementation. |

### Completion boundary

The implementation copy corrections identified in this pass are complete. Source-level comparison is not a substitute for rendered-browser, screen-reader, operational-channel, legal or deployment verification. The following are deliberately not marked as copy-implementation defects: legal publication approval, authentic media/review verification, final SEO approval, production deployment and externally confirmed operating details. The source package’s pending-owner-review Seller wording remains withheld rather than published by inference.


## Rendered-page audit closure — 31 December 2026

Implementation head: d50b95684dff8f72bf4abfc73832e266685bb52c.

Added `scripts/public-copy-browser-audit.mjs` and integrated it into the Contact browser workflow. The audit passed in Chromium against the implementation-branch preview at 390px and 1280px: 14 public route states × two viewports. It verifies one H1, unique rendered IDs, internal route validity, no /properties route, page-error absence, accordion/FAQ interaction, and captures full-page screenshots and rendered-text evidence.

Exact source-data checks in the browser cover the complete About section headings and paragraphs, all eight GDE situation narratives and CTAs, the De Rawlings hero and fourteen-section order, inspection intro and all five form stages, review/edit value preservation without submission, and inspection thank-you source copy plus reference-bound conditional preferences. Direct Buyer and Contact confirmation routes do not fabricate successful submissions. Privacy and Terms retain visible working-draft/legal-review notices, noindex and 12/13 section inventories. Seller pending-owner-review copy remains unpublished. The existing static source-copy regression suite also passed on this head.

The audit exposed two audit-fixture defects, not public-copy defects: Homepage FAQ decorative icons were initially included in text matching, and the inspection intro button was initially mistaken for the stage-one Continue button. Both fixtures were corrected against the rendered accessibility/source contracts before the passing run. No public copy was changed or invented in this rendered audit pass.

Source authority boundary: the source-level corrections already recorded above are implemented. This browser evidence does not certify standalone-versus-cumulative package equivalence where the current standalone source set is unavailable. The 25 December integrity audit records missing standalone Homepage/About source sets, the Services v1.0 condensed CONV section and stale footer, and Contact opening/QA control metadata discrepancies. These are controlled-document integrity and cross-page governance items, not a basis to rewrite public copy or implement condensed conversion requirements. Seller pending-owner-review text, legal approval, authentic media/reviews, final SEO, live deployment, external services and manual screen-reader checks remain separate release boundaries. No main or production deployment occurred.


## Services copy extension — 1 January 2027

- Reopened the latest Services package, including v1.2 integrity correction, and inspected the approved PAGE-SERVICES-001 v1.0, COPY-SERVICES-001 v0.2, UX-SERVICES-001 v0.1, CONV-SERVICES-001 v0.2 and TRACK-SERVICES-001 v0.2 source content.
- Reviewed the original v0.1 working package and the later approved v0.2 copy. The earlier package contains the richer service content blueprint and service-level research directions, but no earlier complete unapproved COPY-SERVICES-001 draft was recovered. The approved v0.2 copy is materially shorter than the original strategic content architecture; this is a source-scope divergence, not evidence of a lost full copy draft.
- Created `docs/services/COPY-SERVICES-001_v0.3_EXTENSION_DRAFT.md` as a controlled extension draft for owner review. It preserves v0.2 as the approved baseline and adds eleven service-specific approach / risk-and-check / intended-outcome blocks, a page-level Customer Experience / Risk-Aware Decisions / Transaction Experience section, a six-stage Our Process extension, and an internal evidence register.
- Restored De Rawlings leasing wording in the Services implementation to the conditional wording in COPY-SERVICES-001 v0.2. The Services page must not state that De Rawlings is currently available for lease until the source conflict is resolved through controlled source amendment.
- The implementation branch contains a preview of the v0.3 additions. The draft remains unapproved and does not authorise production publication or convert CH-OPS-001 paid discovery into an adopted operating service.
- Service-specific identity filters carried by WCD-002, service-specific proof, semantic heading requirements and operational adoption remain explicit reconciliation items; they have not been silently marked approved.
- Final tested head for this extension pass: `71e81fc8a8c106bd7407649f8431c2e1ca0af584`. All nine CI workflows passed, including Static verification, Website quality, SEO rendered verification, Buyer browser regression, Seller regression, Contact browser regression, submission/notification tests and database migration verification. Rendered public-copy audit passed 28 route/viewport combinations. CI verifies the implementation branch; it does not approve copy or establish production deployment.


## Services COPY-SERVICES-001 v0.3 — owner approval 1 January 2027

The owner approved the Services extension. The complete v0.3 approved source is `docs/services/COPY-SERVICES-001_v0.3_APPROVED.md`; the full v0.2 baseline is preserved within it, with all v0.3 additions and the controlled reconciliations for WCD-002, proof, heading semantics and CH-OPS-001. Public-copy source reconciliation for Services now has an approved target. WCD-002 is confirmed across the approved Buyer source (Solution / Convenience / Experience), the approved Seller source (suitable outcome / Convenience / Experience) and all eleven Services blocks in v0.3. No Buyer/Seller wording change was needed to preserve their distinct customer logic. Final rendered/browser verification and other open cross-page copy-audit items remain tracked separately.


### WCD-002 and final rendered-copy CI — 1 January 2027

Source reconciliation confirms the Buyer source uses explicit Solution / Convenience / Experience identity statements; Seller uses “suitable outcome” as its solution dimension alongside Convenience and Experience; Services v0.3 now implements a distinct three-part filter for each of the eleven services. The cross-page identity-filter decision is implemented without changing the existing approved Buyer/Seller copy. All nine CI workflows passed on code head `d312e1fd4df6d89879723bf2855cca3e6f4de224`, including the rendered Services heading audit and Contact browser audit. Netlify production/review deployment is not verified; branch code is not evidence of a published deploy.


## Public page copy-flow reconciliation — 1 January 2027

The new editorial review pass and current implementation are recorded in docs/copy-review/CH-PUBLIC-JOURNEY-COPY-REVIEW-001_v1.0.md. The Home/About/Buyer/Seller/Contact/De Rawlings revisions are tagged as review drafts on the implementation branch. Services v0.3 remains approved; v0.4 is an extension draft preserving the full v0.3 baseline and is not approved.

The WCD-002 Solution / Convenience / Experience filter remains specific to the relevant audience/service. Full Royal Treatment explanation is canonical on About; Home and Buyer now summarise it to avoid repeating the full six-principle content. Seller keeps the principles in a concise seller-specific statement. Services retains the eleven service-specific identity filters.


### Confirmation and fallback journey review — 1 January 2027

Buyer Thank You copy distinguishes successful assessment submission from a confirmed appointment and now offers the user-provided Buyer Discovery Call booking link directly. The Seller Assessment success state offers the separate user-provided Seller Discovery Call link. Email delivery remains conditional on the external notification worker configuration and activation. Contact Assessment Thank You directs additional context to confirmed Contact channels. The generic 404 page now routes to Homepage.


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

# CH-PUBLIC-JOURNEY-COPY-REVIEW-001 — PUBLIC PAGE FLOW & COPY REVIEW

**Version:** v1.0  
**Status:** Implemented editorial review draft on implementation/remaining-website-pages; owner review remains open  
**Date:** 1 January 2027  
**Scope:** Public page structure, customer journeys, section-to-section handoffs, CTA intent, copy repetition, customer-language clarity and the three identity thresholds: Solution, Convenience and Experience.

## 1. Review standard

Each section should do one clear job and answer the visitor's next reasonable question. The sequence should move from intent to useful information, confidence and a relevant next action. A section should not introduce a new idea without a clear bridge from the preceding section. Repeated explanations should be consolidated or kept in the one place where they are most useful.

The three identity thresholds are treated as:
- **Solution:** Does this help the visitor reach an outcome that fits their actual need?
- **Convenience:** Does it reduce avoidable effort and make responsibilities or next steps clearer?
- **Experience:** Does it make the customer feel understood, respected, informed and supported?

The thresholds are not interchangeable labels. Their language remains specific to the customer journey and service.

## 2. Page-by-page findings and implementation

### Homepage — /
**Previous issue:** Multiple sections repeated the same value proposition. The trust section was largely an empty bridge; separate Services and Journeys cards repeated similar customer intentions; the Risk and Experience sections repeated the three-pillar and process explanations. The page was text-heavy and some CTAs repeated the same destination without adding a new decision.

**New progression:** Hero → customer journeys → featured property → why Classy Homes → identity/suitability → three-step process → reviews → founder → location → FAQs → final CTA.

**Implemented:**
- Removed the empty trust section.
- Consolidated the duplicated service-category and customer-journey cards into one goal-led journey selector, with a direct Services link.
- Removed the standalone risk and experience sections; the relevant ideas now live in the concise Why Classy Homes and How We Work sections.
- Shortened hero, featured-property, review, founder, location and closing copy.
- Reduced the Homepage process to three clear stages: tell us what you need, review the options, agree the next step.
- Retained the Solution / Convenience / Experience suitability section.
- Kept the full six-principle Royal Treatment explanation on About; the Homepage now summarises it and links to About rather than repeating the full cards.
- Removed a duplicate Explore All Properties action from the featured-property section.
- Corrected the hero secondary buttons to transparent, white-label outline actions, with a browser regression assertion for computed colours and visible text.

### About — /about
**Previous issue:** The page opened with a home/lifestyle statement, while a later section directly answered the visitor's likely question: who Classy Homes is and what the company does. The general philosophy and Royal Treatment sections repeated customer-experience ideas. The Transaction Assurance explanation repeated a separate risk-management block, and the first section's Explore Properties CTA did not match the About-page intent.

**New progression:** Company overview → Group context and founder → Royal Treatment → Transaction Assurance Framework → future vision → home/lifestyle brand statement → contact CTA.

**Implemented:**
- Moved the former third section (company overview) to the top and made it the H1.
- Moved the Group/founder context immediately after the company overview.
- Merged the general experience philosophy into the Royal Treatment section; the six principles now have one canonical detailed explanation on About.
- Removed the duplicate risk-management block and shortened the framework explanation.
- Removed the first-section CTA so the company overview can introduce the organisation and its services without prematurely switching to a transaction.
- Changed the framework-section CTA to a relevant conversation with the team.
- Simplified the final CTA to Explore Our Services and Contact Our Team, removing buyer/seller/property-specific actions from the company-story close.
- Preserved the original home/lifestyle brand statement later in the page, where it now acts as an emotional brand close rather than the opening answer to a company-research visit.

### Services — /services
**Previous issue:** The page-level Why Classy Homes cards repeated the service-specific identity filters and service-level approach/risk/outcome material. The six-stage process used long explanatory paragraphs that repeated detail already present within service blocks.

**Implemented as an editorial review draft:**
- Kept all eleven service blocks, service-specific Solution / Convenience / Experience filters, considerations, approach, risks/checks, intended outcomes and CTA destinations.
- Changed the repeated per-service eyebrow from Why Classy Homes to Our Approach.
- Replaced the long page-level Why Classy Homes cards with a short global explanation of Customer Experience, Risk-Aware Decisions and Transaction Experience.
- Simplified the six process stages while preserving the distinction between existing-source work, optional additional discovery, agreed scope/costs and work that can proceed only after agreement.
- Created docs/services/COPY-SERVICES-001_v0.4_REVIEW_DRAFT.md, which preserves the complete approved v0.3 baseline verbatim and records the proposed v0.4 changes. v0.3 remains the approved source until v0.4 is approved.

### Buyer — /services/buyer-page
**Previous issue:** The Real Property-Buying Decision, What Makes a Sound Decision and Property Decision Risk sections repeated the same questions. The full six-principle Royal Treatment list was also repeated from About.

**Implemented:**
- Merged the decision criteria and risk questions into one property-decision section.
- Moved Active Property Opportunities immediately after the decision section so buyers can see the current opportunity before reading the detailed process.
- Reduced the buying process from eight long stages to six clearer stages.
- Replaced the repeated six-principle list with a short buyer-specific Royal Treatment explanation.
- Shortened the assessment introduction and removed repeated process explanation.
- Changed the final CTA to Speak With Classy Homes for visitors who still have questions, while keeping the assessment as the main conversion action.
- Kept the Buyer assessment as a popup and retained its existing attribution and form controls.

### Seller — /services/seller-page
**Previous issue:** The initial decision, representation and risk sections overlapped with the later Seller Experience section. The process and urgent-sale copy also explained several ideas more than once.

**Implemented:**
- Consolidated the initial selling-decision, authority, offer and transaction-risk content into one section.
- Simplified the selling process to five clear stages.
- Combined the Seller Experience, risk-aware and transaction ideas into one concise section without presenting proposed procedures as established operating standards.
- Shortened the distress-sale explanation and assessment introduction.
- Clarified that Google reviews are general customer experiences, not proof of a particular sale or guaranteed outcome.
- Kept the Seller assessment as a popup and preserved its validation, privacy and submission controls.

### Contact — /contact
**Previous issue:** Multiple sections repeated the same enquiry invitation, while the section promising ways to contact the company did not present the direct contact routes clearly.

**New progression:** Contact intent → direct channels → office details → what happens next → focused FAQs.

**Implemented:**
- Consolidated the repeated enquiry handoffs into one clear route.
- Added direct WhatsApp and telephone actions plus a structured enquiry-form route. The internal form sender address is not presented as a public contact email.
- Kept the assessment as the structured enquiry path.
- Kept office address and visiting hours in one location.
- Reduced the FAQ set to five questions that answer actual contact uncertainty.
- Removed the redundant closing CTA section.

### GDE — /gde
**Disposition:** The eight situation cards and their approved copy remain source-controlled. The page continues to function as a decision gateway: choose a situation or skip, then proceed to the single De Rawlings property page. No copy changes were needed for the reviewed journey.

### De Rawlings — /gde/de-rawlings
**Previous issue:** Buyer suitability appeared before the property had been explained. Availability appeared after inspection, even though it affects the purchase decision. Purchase pricing and ongoing maintenance were combined. Some FAQ questions repeated information already explained in the page, and leasing wording was not consistent with the controlled conditional position.

**New progression:** Hero → overview → gallery → features → location → configurations → current availability → purchase packages/payment → ongoing maintenance → conditional leasing → investment → buyer fit → Why Classy Homes/Transaction Assurance → inspection → referral → FAQs → final conversion.

**Implemented:**
- Moved Buyer Identity/Suitability after the visitor has seen the property, configurations, availability and investment information.
- Moved availability before purchase pricing.
- Separated ongoing maintenance from purchase packages and payment.
- Simplified the overview to avoid repeating the feature, configuration and purchase-package sections.
- Clarified the availability statement: three of Units 003–006 are currently offered for purchase; the fourth may be retained as a third utility apartment if not allocated to a buyer.
- Reconciled leasing copy to the conditional wording: a leasing arrangement is being considered, subject to suitability and agreed terms. The older owner-direction wording and later controlled copy conflict remain recorded; no unconditional availability claim is made.
- Removed duplicate FAQ questions already answered in the main feature and inspection sections.
- Preserved the inspection CTA hierarchy and the separate referral journey.
- Corrected media assignment: `/solar-installation%20pic.png` is the image used by the **Solar installation** feature accordion. Visual inspection confirms it shows the De Rawlings development from above, including the rooftop installation. The separate `/overview-gallery%20%23111.png` remains gallery item 11; it is not the solar feature asset.
- The earlier review statement that the committed image belonged in gallery item 11 and had not replaced the solar feature image was incorrect. The source mapping was already correct; the regression assertion and review record have now been corrected to match it.

### Contact assessment and Thank You — /contact/assessment, /thank-you
**Disposition:** Reviewed as conversion/confirmation steps rather than marketing pages. The assessment remains a staged qualification journey, with service-specific questions, validation and submission controls. The Buyer Thank You page no longer promises an email booking link before delivery configuration is verified; it says the team will review the submission and confirm the next step using the supplied contact details, and makes clear that this page does not confirm a booking. The Contact Assessment Thank You page directs additional context to the confirmed WhatsApp/telephone routes. The generic 404 page now returns visitors to the Homepage rather than sending every visitor into the property guided-entry journey.

### Privacy and Terms — /privacy-policy, /terms-of-use
**Disposition:** Reviewed for visitor clarity and operational consistency. No legal wording was rewritten in this editorial pass. Privacy content includes operational statements that must remain accurate to the actual submission/notification configuration. Terms still require Nigerian legal counsel's review of the applicable law, jurisdiction and consumer-rights language before the legal page can be treated as final. Legal language was not invented or silently approved.

## 3. Media changes included in this review

- Homepage hero background now uses Property tour video.mp4, autoplay muted, looped and inline, with the existing tour thumbnail as poster/fallback.
- GDE hero uses the same guided-tour video and poster/fallback.
- De Rawlings hero background uses the Buyer page hero image.
- Gallery item 11 remains the separate `overview-gallery #111.png` asset; it is not the solar feature image.
- Mobile gallery shows two full-width items per slide in a single-column/two-row layout; desktop retains four items per slide in two columns.
- Embedded Google Drive playback remains dependent on Drive sharing permissions, network conditions and Google's iframe/player restrictions. The layout change gives the mobile player more usable space; it cannot override Google's access restrictions.

## 4. Controlled boundaries and remaining review items

1. **Solar feature image:** Source mapping is now reconciled: the solar feature accordion uses `solar-installation pic.png`; gallery item 11 remains a separate asset. The earlier contrary interpretation in this review record was corrected.
2. **Google Drive embeds:** Confirm every embedded file is shared as Anyone with the link — Viewer and test playback on actual mobile devices. Responsive layout alone cannot fix a Drive permission or embedding restriction.
3. **Service proof:** No service-specific case studies, statistics, testimonials, capacity, SLAs, credentials or returns are invented. Add evidence only when source, permission and claim relevance are verified.
4. **CH-OPS-001:** Perry/management operational adoption remains open. Paid discovery, pricing, expenditure authority, refunds, staffing, capacity, partners and reporting must not be represented as adopted.
5. **Legal review:** Terms require Nigerian legal counsel review; legal copy was not improvised.
6. **External dependencies:** Production secrets, form delivery, notification configuration and other owner-controlled external settings remain separate.
7. **Release verification:** CI, rendered browser audit, live deployment SHA, manual keyboard and screen-reader checks remain release evidence, not assumed complete from source edits.

## 5. Version and approval status

This document records an owner-authorised editorial review and implementation pass. The working branch contains the proposed copy and structure changes. It does not by itself approve every revised copy source for production. The Services v0.3 approved baseline remains intact; the v0.4 extension is a review draft. Other page revisions are tagged in source as review drafts where version metadata is present. Final publication authority remains subject to the owner's review and the relevant external/legal dependencies.


## 5. Pass 2 — editorial reconciliation across public pages (1 January 2027)

**Review method:** Each page was assessed against its visitor's arrival intent, the question sequence between sections, dominant idea, repeated explanation, CTA readiness, customer-language clarity and opportunities to shorten copy without dropping qualifications. Approved source packages and DOC-002/DOC-003 remain intact; this is an implementation-side owner-directed editorial revision, not an unrecorded rewrite of the governing source documents.

### Homepage — / 
**Visitor intent:** Identify what Classy Homes does, choose a relevant property/service journey, or explore the current featured opportunity.

- The hero now has one clear brand proposition and three differentiated next steps: structured enquiry, De Rawlings discovery and WhatsApp.
- Journey selection precedes featured property discovery; this is the correct broad-to-specific progression.
- The former detailed Transaction Assurance explanation overlapped with the About framework and De Rawlings purchase-assurance detail. The Homepage now retains a short contextual reference and points to About for the full framework.
- The suitability section and three-step process remain separate: one helps visitors self-select; the other explains what happens after contact. They are not merged.
- Homepage FAQ wording was corrected to refer to De Rawlings and the current guided property experience rather than suggesting a general property-listings catalogue. The “how do I get started” answer was aligned with the current single featured property route.
- The process CTA remains as a contextual mid-page action; hero and final CTAs serve different points in the visitor journey.

### About — /about
**Visitor intent:** Understand who Classy Homes is, what connects it to Classy Group, what customer treatment means, and how its transaction framework is intended to work.

- The company overview remains first, followed by Group context, Royal Treatment, Transaction Assurance and future vision.
- The separate “Your home should feel like it belongs to you” section repeated the Feeling of Royalty explanation already established in the Royal Treatment section. Its four paragraphs were moved into that section as the customer-facing application; the duplicate top-level section was removed.
- The six principles remain presented together once. The Transaction Assurance section remains distinct because it explains a concrete transaction framework rather than the general customer philosophy.
- Final service/contact CTAs remain after the brand explanation rather than interrupting the introduction.

### Buyer — /services/buyer-page
**Visitor intent:** Understand the buying decision, available route, support boundaries and how to start an assessment.

- Decision criteria, active property opportunity, Classy Homes approach, buyer-fit explanation and six-stage process serve different questions and remain distinct.
- The active-opportunities link uses /gde, consistent with the decision to defer /properties.
- The Buyer Assessment remains the primary conversion and is presented as a popup; the final “Speak With Classy Homes” action remains a lower-commitment alternative.
- A material contradiction was corrected in the FAQ: it previously promised a confirmation email containing a booking link, while the actual confirmation page and unactivated delivery configuration do not support that promise. It now says the team will review and contact the visitor using the details supplied; it does not imply a call or booking is already confirmed.
- The FAQ still answers practical questions about costs, independent advice and distress buying; it does not replace the detailed six-stage process.

### Seller — /services/seller-page
**Visitor intent:** Understand whether the property and sale circumstances can be discussed, what the agency may support, and how to begin.

- The five-stage selling approach, Seller Experience and Responsibilities/Decision Control sections are retained separately. The first explains sequence; the second describes intended treatment and transaction boundaries; the third helps the visitor assess fit. Their overlap is thematic, not duplicate purpose.
- Distress property selling remains a distinct pathway because urgency changes the information and decisions that need attention.
- The Seller Assessment is the primary action; WhatsApp/Contact is the lower-commitment route. Submission and service-capability qualifications remain.
- No sale-speed, price, buyer, representation or legal outcome is promised.

### Services — /services
**Visitor intent:** Identify the relevant service and understand what it includes, what needs checking and what the next step may involve.

- The service categories and eleven service blocks remain distinct; merging them would obscure materially different customer situations and qualification logic.
- Service-specific suitability, approach, risks/checks and intended outcomes are retained within each service. The page-level three principles explain the common operating philosophy; the six-stage process explains sequence. They serve different jobs and are not merged.
- The general enquiry CTA remains the primary next step; the De Rawlings leasing reference stays conditional and does not claim an active unconditional letting service.
- Detailed service and assessment questions remain on their respective journeys rather than being expanded into a generic Services form.

### Contact — /contact
**Visitor intent:** Find a direct channel, locate the office, or submit a structured enquiry.

- The page order (enquiry introduction → channels → office → next steps → FAQs) answers these needs in a practical order.
- The office FAQ repeated the office-hours section. Its answer was shortened to retain the useful visit-first confirmation instruction without repeating the hours already displayed above.
- WhatsApp, telephone and the structured enquiry assessment remain separate routes for different visitor preferences. The internal sender address is not exposed as a public email contact.
- The three-step next-step explanation remains because it explains what follows an enquiry; the FAQs address specific concerns rather than duplicating the whole sequence.

### GDE — /gde
**Visitor intent:** Select the situation that best describes why the visitor is exploring De Rawlings, or skip the guide.

- The introduction, situation cards and skip action remain a short optional decision aid. Each card has a distinct audience and concern, so the narratives are not collapsed into one generic pitch.
- All cards lead to the same property destination by design; the selected situation is retained for journey context.
- The GDE copy remains mapped to its DOC-002 Copy IDs and was not paraphrased in this pass.

### De Rawlings — /gde/de-rawlings
**Visitor intent:** Understand the actual property, its features/location/configurations, current availability, purchase arrangements, possible investment use and how to inspect it.

- The approved property-information progression remains: hero/overview/gallery/features/location/configurations/availability/purchase packages/maintenance/conditional leasing/investment/buyer fit/transaction assurance/inspection/referral/FAQs/final conversion. Financial, maintenance and conditional leasing information remain separate because each answers a different decision.
- The maintenance section no longer repeats the Airbnb/shortlet after-sales-support statement. That topic remains under the investment/support section, where it belongs.
- The Transaction Assurance introduction no longer repeats the detailed risk-management and transaction-process explanations that immediately follow in its dedicated cards/process section. It now introduces the three-part framework; the detailed content remains in the relevant expandable explanations.
- Availability, price/packages, maintenance and investment remain distinct. They are related but should not be merged: availability answers what may be purchased, packages answer what is included and paid for, maintenance answers ongoing costs/responsibilities, and investment explains possible owner-led use.
- FAQs remain a quick-reference layer. They must not introduce a different price, availability, leasing or property specification from the body sections.
- The primary action remains Book an Inspection; WhatsApp and other enquiry actions are supporting routes. Conditional leasing wording remains qualified.

### Privacy Policy and Terms of Use — /privacy-policy, /terms-of-use
**Visitor intent:** Understand information handling and website/property-enquiry terms.

- The content was reviewed for consistency with current forms, human review, submission status and non-guaranteed outcomes.
- No legal clauses were shortened or merged in this editorial pass. Any change to legal rights, lawful bases, retention, liability, jurisdiction or consumer language must be controlled through the legal-review process. Terms remain subject to Nigerian legal counsel review; Privacy statements must continue to match the actual production configuration.

### Pass 2 changes implemented
- Homepage current-property FAQ and getting-started answers aligned to De Rawlings and the /gde route.
- Homepage Transaction Assurance copy reduced to a contextual reference, with the detailed framework left on About.
- About's duplicate Feeling of Royalty section consolidated into the main Royal Treatment section without deleting its substantive paragraphs.
- Buyer FAQ booking-email promise removed and aligned to the actual post-submission contact behaviour.
- Contact office FAQ shortened to remove repeated office-hours wording.
- De Rawlings maintenance and Transaction Assurance introductions shortened to remove repeated investment/support and transaction-detail explanations.
- Static regression assertions updated to cover these changes.

**Authority boundary:** This pass does not overwrite or silently revise the approved cumulative source packages or DOC-002. The source-code changes are owner-directed editorial implementation revisions and must be carried into the next controlled page-package revision/approval record. Legal copy was not altered. No unsupported operating claims were introduced.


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


## Pass 4 — independent Buyer/Seller journey analysis (2 January 2027)

The additional target-market review and the structural changes that followed are recorded in **CH-BUYER-SELLER-JOURNEY-REVIEW-002 v1.0**. This pass specifically reassesses the restored Buyer and Seller structures from local family/professional, relocating/diaspora/investor, ordinary seller, existing-offer seller and time-constrained seller perspectives. It consolidates repeated decision/risk sections, removes repeated Royal Treatment lists from Buyer and Seller in favour of the canonical About explanation, reduces duplicated distress-pathway content, tightens customer language and preserves conditional capability boundaries.

The new review is an editorial implementation proposal. It does not replace DOC-002, DOC-003 or the approved Buyer/Seller page packages. The corresponding implementation and regression changes are in the controlled Buyer/Seller journey PR.


## 2 January 2027 — Post-merge audit status correction

- PR #10 is merged into `main` at `5feda9cfd1916436eb1ad1468f88e0e673bc164d`; the Buyer/Seller journey review artifact and implementation are now part of the main baseline.
- The current review document is an editorial/structural audit, not a complete paragraph-by-paragraph reconciliation of every public page against every controlling standalone package and DOC-002 Copy ID. Its earlier Pass 2 and Buyer/Seller findings remain useful implementation evidence but must not be presented as a completed full source-copy audit.
- A controlled final copy pass must compare the current rendered/source implementation against the applicable approved package and exact DOC-002 Copy IDs, including section order, every paragraph, CTA labels/destinations, approved additions and publication boundaries. It must retain the difference between approved source copy and later editorial review proposals.
- No further public-copy text was changed in this addendum; it corrects audit status only.

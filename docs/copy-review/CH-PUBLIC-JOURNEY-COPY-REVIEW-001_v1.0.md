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

# Classy Homes — website dependency and reconciliation register

Status: Open — implementation handoff; not a launch acceptance record.
Branch: `implementation/remaining-website-pages`
Review date: 2026-12-29

## Purpose and rules

Track unfinished cross-page, operational, content, analytics and asset dependencies while individual pages are built. Do not publish a dead route, placeholder CTA, unverified claim or simulated conversion. When a destination or shared component becomes available, reconcile every affected page in this register together, test the complete handoff, and record the commit and evidence before closing an item.

Source authority: current approved page package and its controlled revisions; do not substitute historical baselines. Homepage: PAGE-HOME-001 v1.1, COPY-HOME-001 v1.2, UX-HOME-001 v1.0, CONV-HOME-001 v1.0, TRACK-HOME-001 v1.1, SEO-HOME-001 v1.1, QA-HOME-001 v1.1 (Homepage Source Document Package v1.7). About: final source package v2, especially CONV-001 v1.0 and TRACK-001 v1.0. Contact package v0.4 explicitly identifies CONV-CONTACT-001 as not started; recheck current source before implementation.

## Open dependencies

| ID | Affected pages / element | Dependency / current evidence | Required reconciliation / closure test | Status |
|---|---|---|---|---|
| DEP-001 | Homepage hero, services section, property discovery, experience, location, FAQ, final CTA; About supporting contact CTA; future Services and Contact | Shared general-service qualification popup is not implemented. Contact is its primary home and owns the detailed progressive qualification experience. Homepage, About and Services are entry points; Buyer, Seller and De Rawlings retain distinct mechanisms. | Reopen current Contact conversion spec; implement one shared component with approved conditional questions, validation, consent, submission, attribution, CRM and `/contact/thank-you` handoff if confirmed. Wire each authorised CTA with originating page/CTA context. Test open, close, keyboard/focus, validation, submit, deduplication, success/failure, and no false lead creation. | Open |
| DEP-002 | Homepage Buyer and Seller journey cards; About final CTA | Dedicated Buyer and Seller routes/assessments are not registered in App.tsx on this branch. Do not send both to a generic route. | Verify approved canonical routes and active page implementations; wire card CTAs and About final journey chooser only after destination and behaviour exist. Test direct load, back navigation and CTA attribution. | Open |
| DEP-003 | Homepage investment, development and property-management journey cards; service cards; About service section | Services page and approved anchored sections are not active in App.tsx. Homepage COPY-HOME-001 v1.2 pp. 12–13 lists `/services#property-sales-acquisition`, `/services#property-development`, `/services#property-management`, `/services#property-investment`, `/services#real-estate-consultancy`. Earlier implementation notes contained different management/investment anchors; do not use those without current source confirmation. | Reopen current locked Services package and implementation; reconcile canonical anchors against current approved source and DOM IDs. Add only live links, verify all five anchors land below sticky navigation, and confirm service-specific CTA handoffs. Record any controlled source conflict rather than silently choosing. | Open |
| DEP-004 | Homepage hero/property discovery and About hero/final property links | Homepage property-discovery destination and listing feed are not confirmed. Existing About links point to `/gde`; that is the GDE journey, not automatically the approved global property-discovery destination. Homepage source requires dynamic verified property cards and individual property links. | Confirm global Properties route and listing data source. Replace or retain About links only after source and UX confirm the intended destination. Verify cards, empty/loading/error states, published property data and individual canonical links. | Open |
| DEP-005 | Homepage reviews; About contextual testimonial | Verified reviews, approved attribution, Google Business Profile integration and review destination not confirmed. No fabricated ratings, testimonials or count. | Verify source and permissions, approved review text/attribution, loading/fallback behaviour and review destination. Test no stale/fake reviews and no broken external link. | Open |
| DEP-006 | Homepage trust strip, founder, location and footer | Trust metrics, founder identity/title/photo/video, operating history, office address, service areas, map, business credentials, social/contact/legal details require verification. Founder narrative is a working foundation; do not finalise without requested video and factual review. | Confirm Classy Homes-specific evidence (not Classy Group history), founder-approved biography/title, address and coverage, verified contact/legal/social links. Add only confirmed values and test destinations. | Open |
| DEP-007 | Homepage Why section; About Transaction Assurance | Homepage approved copy includes a Transaction Assurance block and CTA. Public copy requires operational/legal validation; About already renders framework content. | Verify procedures, responsibilities and legal arrangements with authorised owner. Reconcile both pages against approved operating model and About anchor. Do not treat unvalidated capability as established. Test informational accordion behaviour and no lead creation. | Open |
| DEP-008 | Homepage and About global navigation/footer; About Classy Group business links | Final global header/footer, external-link policy, group business destinations and contact conventions not reconciled. Homepage footer is only partially implemented; About group cards have no destinations. | Implement approved shared navigation/footer once global architecture is available; verify all internal and external destinations, active states, mobile keyboard behaviour, and no placeholder links. | Open |
| DEP-009 | Homepage and About tracking | Page metadata/attribution exists; full approved CTA, section, FAQ, service, outbound and downstream event coverage is not verified. About ordinary engagement must not create leads. Homepage TRACK-HOME-001 v1.1 and About TRACK-001 v1.0 govern. | Reconcile global event taxonomy, consent, first/last-touch attribution, deduplication and CRM outcome feedback. Test actual events and parameters in preview; no PII in analytics, no lead on click or section view. | Open |
| DEP-010 | Homepage and About SEO/launch | Both pages currently use noindex. Homepage has metadata but no verified complete schema or launch canonical/robots reconciliation. | Keep noindex while incomplete; after full QA and route reconciliation, verify canonical origin, metadata, schema, sitemap/robots and indexability under explicit launch approval. | Open |
| DEP-011 | Homepage property/review/trust/founder/location assets and About assets | Assets and visual proof deferred; do not invent imagery, data or claims. | Reconcile approved assets, responsive sizes, alt text, loading/fallback and performance across all pages in a dedicated asset pass. | Open |

## Page-specific source comparison and QA status

### Homepage — implementation incomplete

Verified against COPY-HOME-001 v1.2, package v1.7, pp. 11–18, and QA-HOME-001 v1.1 pp. 61–62:

- Thirteen section IDs are present in the approved sequence: `home_hero`, `home_trust`, `home_journeys`, `home_services`, `home_properties`, `home_why`, `home_reviews`, `home_experience`, `home_founder`, `home_location`, `home_faq`, `home_final`, `home_footer`.
- Static headings, most body copy, journey/service card text, experience steps and FAQ text are present. FAQ is an accessible expandable control with `aria-expanded`, `aria-controls` and hidden panels; browser verification still required.
- The reusable Cards component currently renders only title/body, not the approved card CTA labels or destinations. No dead link is exposed, but journey and service conversion is incomplete (DEP-002/003).
- Hero primary, secondary and WhatsApp CTAs; services section CTA; property discovery CTAs/cards; experience CTA; location CTAs; FAQ CTA; final CTAs; footer navigation/service/contact links are absent pending dependencies (DEP-001–006, 008).
- Why section is missing the approved Transaction Assurance subheading, explanatory copy, five-stage summary and CTA; hold pending operational validation (DEP-007). Existing experience CTA and founder CTA are not a substitute.
- Founder source contains additional working narrative paragraphs and founder content placeholder. Do not add unverified biography/project claims; verify before publishing (DEP-006).
- Trust indicators, reviews, listing data, address/map, confirmed service areas and contact details are intentionally absent until verified. Existing About links in Why/founder sections are live; verify their exact destination/anchor during final reconciliation.
- Homepage page-version attribute identifies COPY-HOME-001 v1.2; package authority is v1.7. This is not a package version mismatch.
- QA-HOME-001 v1.1 architecture check: static section sequence PASS by source inspection. Copy completeness, conversion, operational proof, browser QA, responsive/visual QA, tracking, SEO and launch acceptance remain OPEN. Typecheck/build from earlier implementation is not end-to-end QA.

### About — implementation incomplete

- About has eight source sections, expandable Transaction Assurance stages, static copy and two property links currently pointing to `/gde`. The approved About conversion source explicitly says unavailable destinations must not be linked and dependencies must be recorded (CONV-001 pp. 27–30).
- Section 3 service cards, Section 4 Classy Group business destinations, final journey-specific CTA and approved contact path remain pending DEP-001–004 and DEP-008. Do not assume `/gde` is the correct global Properties destination.
- Transaction Assurance stages are informational only. Verify operational promises before launch; no accordion interaction creates a lead.
- Attribution/page metadata exist; CTA/event coverage, keyboard/browser checks, responsive review, destination verification and launch SEO remain open. Prior About implementation QA does not close these cross-page dependencies.

## Reconciliation workflow

1. Keep this register updated in the same commit as each page implementation.
2. At page completion, add exact source version, implemented elements, omissions and reasons.
3. Once all pages and shared mechanisms are active, reopen the current source packages, resolve route/anchor conflicts, wire all dependent CTAs in one pass, and run route, keyboard, responsive, conversion, analytics and SEO tests.
4. For each closed dependency, record date, commit, affected files, test evidence and any remaining exception. Do not mark launch-ready until every required item is closed or formally accepted by the project owner.

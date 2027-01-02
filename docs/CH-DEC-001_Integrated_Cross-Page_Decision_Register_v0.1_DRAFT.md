# Classy Homes — Integrated Cross-Page Decision Register

**Document ID:** CH-DEC-001  
**Version:** v0.1 — Consolidated reconciliation draft  
**Status:** Working consolidation for source reconciliation and owner review; **not yet approved or locked**  
**Prepared:** 29 December 2026  
**Repository branch:** `implementation/remaining-website-pages`  
**Purpose:** Establish one controlled, traceable cross-page decision register by bringing together the existing Working Cross-Page Decision Register v0.4, cross-page decisions and deferred requirements preserved in approved page packages, and the website-wide reconciliation roadmap CH-WRR-001.

---

## 1. What CH-DEC-001 is

CH-DEC-001 is intended to become the **final integrated cross-page decision register and cross-page integration authority** for the Classy Homes website after reconciliation and explicit owner approval.

It is not merely a renamed copy of WCD v0.4. It must preserve:
1. Every existing WCD decision and its history, without renumbering, deletion or silent rewriting.
2. Every cross-page decision, interface, dependency and deferred requirement preserved in the approved standalone page documents and cumulative page packages.
3. The source authority and status of each extracted item, including whether it is approved, proposed, conditional, deferred, superseded or unresolved.
4. The route, page ownership, conversion, tracking, privacy, CRM, operational and technical boundaries needed to prevent conflicting implementation across pages.
5. The reconciliation outcomes, conflicts, missing decisions and implementation discrepancies identified through the website-wide review.

This v0.1 is a consolidation baseline. It does **not** convert working decisions or proposals into approved decisions, and does not supersede any page package or governing source until controlled approval is recorded.

## 2. Authority and precedence

Apply the following hierarchy and conflict process:

1. The five approved project governing documents DOC-001–DOC-005, interpreted using their own authority hierarchy and conflict rules.
2. Approved and locked standalone page documents and cumulative page packages, within their defined page scope.
3. Approved project-wide decisions and shared systems specifications, once the applicable version, approval and scope are verified.
4. Existing WCD v0.4 entries, preserved as working cross-page decisions pending reconciliation.
5. CH-WRR-001, which governs the reconciliation workflow and registers but does not itself approve substantive decisions.
6. Reviewed drafts, historical research, implementation notes and conversation records as evidence, not automatic authority.
7. Current code, database, CI and deployment as implementation evidence, not proof of business or copy approval.

Where sources conflict: identify the exact passages and versions; check DOC-003 and other governing correction/supersession records; preserve both source positions; record the impact and decision owner; and mark the item **BLOCKED — DECISION REQUIRED** unless an authoritative source resolves it. Do not resolve conflicts by recency, convenience or inferred intent.

## 3. Register conventions

Each decision has a stable identifier, source, affected pages/systems, status, boundary and reconciliation disposition.

- **Confirmed / retain:** source evidence supports retention without changing the original scope.
- **Approved within source scope:** approved in a page package but not automatically a global operating rule.
- **Working decision:** carried forward from WCD; requires source reconciliation before final status.
- **Proposal / conditional:** not approved for implementation or public claim.
- **Deferred:** deliberately postponed; not a current implementation requirement.
- **Conflict:** sources disagree or implementation differs from approved direction.
- **Open:** required source, decision, evidence or owner is missing.
- **Superseded:** retained for history, with the replacing authority cited.

Existing WCD identifiers WCD-001–WCD-078 remain unchanged. New package-derived entries use **CPD-001 onward**. CPD identifiers are new traceability records, not replacements for source document IDs or WCD identifiers.

---

## 4. Existing Working Cross-Page Decision Register — preserved WCD-001–WCD-078

The entries below preserve the subject and intended effect of the WCD v0.4 register. Their presence here does not by itself elevate their status beyond the authority held in their source.

### 4.1 Positioning and identity

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-001 | Introduce the Solution, Convenience and Experience identity filter. | Homepage | Working decision; reconcile against approved Homepage and About sources. |
| WCD-002 | Use service-specific versions of the identity filter rather than repeating generic Homepage wording. | Buyer, Seller, Services | Working decision; page-specific copy remains governed by each package. |
| WCD-003 | Correct the existing identity-filter treatment where required. | De Rawlings | Working decision; exact correction must be sourced from governing copy and decision archive. |
| WCD-004 | Preserve the distinction between identity positioning and risk management. | Relevant pages | Retain as a core conceptual boundary; reconcile against Transaction Assurance Framework. |
| WCD-005 | Position convenience around Classy Homes taking on agreed work while customers retain decisions and approvals. | Relevant service pages | Retain; do not imply unapproved capabilities or authority. |
| WCD-006 | Preserve honest suitability assessment and redirection where Classy Homes cannot establish a suitable direction. | Company-wide | Retain as a customer-agency and suitability principle. |
| WCD-007 | Preserve paid discovery as a potential additional delivery mechanism, subject to business validation and service-specific adoption. | Homepage, Services, Buyer, Seller, CH-OPS-001 | Conditional proposal; no public offer, fees or operating promise without approval. |

### 4.2 Page-specific responsibilities

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-008 | Homepage introduces the wider company worldview. | Homepage | Working decision; verify against Homepage package. |
| WCD-009 | Services helps customers discover the appropriate service. | Services | Approved Services strategy supports the routing/explanation role. |
| WCD-010 | Buyer develops the buyer-specific decision journey. | Buyer | Approved Buyer package governs details. |
| WCD-011 | Seller develops the seller-specific decision journey. | Seller | Approved Seller package governs details. |
| WCD-012 | De Rawlings presents property-specific evidence and qualification. | De Rawlings | Preserve separation from generic Services and Contact qualification. |
| WCD-013 | Preserve the single De Rawlings project card on the Homepage. | Homepage | Working decision; verify rendered implementation and Homepage source. |
| WCD-014 | Preserve customer research and decision criteria ahead of creative development. | Relevant pages | Retain as process principle. |

### 4.3 Process architecture

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-015 | Introduce a generic Homepage enquiry-to-engagement process including discovery, strategy and a suitability checkpoint before engagement commitment. | Homepage | Working decision; exact stage and wording remain source-controlled. |
| WCD-016 | Develop a broader service-delivery process. | Services | Services package governs page presentation; operational capability needs verification. |
| WCD-017 | Preserve the buyer-specific buying process. | Buyer | Approved Buyer package governs details. |
| WCD-018 | Develop a seller-specific process covering normal selling, distress situations, suitability and honest redirection. | Seller | Approved Seller package governs details. |
| WCD-019 | Preserve the property-specific inspection and qualification process. | De Rawlings | Keep separate from Buyer, Seller and Contact assessments. |
| WCD-020 | Place the suitability checkpoint after discovery and strategy development, before engagement commitment. | Relevant journeys | Working decision; reconcile with each page’s actual stages. |
| WCD-021 | Examine reasonable existing sources before recommending additional paid discovery. | Relevant services | Retain as a discovery-efficiency principle; no paid-discovery promise. |
| WCD-022 | Preserve human review rather than opaque automated qualification; automation may support routing and recordkeeping. | Buyer, Seller, Contact and relevant qualification journeys | Retain; do not imply automated decisions replace accountable human judgment. |

### 4.4 Assessment and conversion ownership

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-023 | Keep Buyer Assessment separate from Contact’s shared assessment. | Buyer, Contact | Approved Buyer and Contact packages support this boundary. |
| WCD-024 | Keep Buyer Assessment separate from Seller Assessment. | Buyer, Seller | Approved Buyer and Seller packages support this boundary. |
| WCD-025 | Keep Buyer Assessment separate from De Rawlings inspection qualification. | Buyer, De Rawlings | Retain distinct forms, purpose and journey ownership. |
| WCD-026 | Preserve Homepage’s direct Buyer and Seller links. | Homepage | Verify exact destinations against canonical route register. |
| WCD-027 | Do not route ordinary Buyer enquiries through Contact’s shared assessment. | Buyer, Contact | Retain. |
| WCD-028 | Preserve Buyer Assessment → Property Discovery Call → Strategy → Engagement progression. | Buyer | Buyer-specific; no transfer to other pages. |
| WCD-029 | Successful Buyer Assessment submission is the primary conversion. | Buyer | Buyer-specific; reconcile with conversion source. |
| WCD-030 | Buyer thank-you page is confirmation, not another conversion. | Buyer | Retain; avoid duplicate conversion counting. |
| WCD-031 | Preserve normal and distress-buyer pathways. | Buyer | Buyer-specific. |
| WCD-032 | Preserve normal property-led, search-led and not-yet-defined situations. | Buyer | Buyer-specific; preserve unresolved branch status. |
| WCD-033 | Preserve distress property-led, search-led and incomplete-information situations. | Buyer | Buyer-specific. |
| WCD-034 | Preserve original page, section and CTA context. | Relevant conversion journeys | Retain; reconcile with attribution and analytics taxonomy. |

### 4.5 Buyer UX and situation recognition

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-035 | Use textual buyer-situation recognition in the Buyer hero. | Buyer | Buyer-specific. |
| WCD-036 | Defer Buyer situation cards and micro-commitments. | Buyer | Deferred pending evidence. |
| WCD-037 | Test situation cards on the property-page journey first. | GDE / property pages | Original test direction retained; Properties page is currently deferred. |
| WCD-038 | Reconsider Buyer situation cards only after evidence from the property-page test. | Buyer | Deferred; do not conflate Buyer situation cards with property listing cards. |

### 4.6 Email and booking decisions

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-039 | Use exactly two Classy Homes-authored Buyer submission emails: internal notification and Buyer confirmation. | Buyer | Buyer-specific; no transfer to Seller or Contact. |
| WCD-040 | Include the Property Discovery Call booking link in the Buyer confirmation. | Buyer | Buyer-specific. |
| WCD-041 | Use Calendly initially. | Discovery booking | Buyer-specific initial provider decision; verify current operational configuration. |
| WCD-042 | Preserve future native booking route `/book-property-discovery-call`. | System-wide booking | Future route; not current route implementation authority. |
| WCD-043 | Team calls to confirm bookings or encourage booking where Buyer has not scheduled. | Buyer | Operational dependency; owner/capacity and process require verification. |
| WCD-044 | Calendly’s own booking confirmations are provider communications, not additional Classy Homes-authored emails. | Booking | Retain distinction. |
| WCD-045 | Do not introduce an additional automated Buyer follow-up email sequence. | Buyer | Buyer-specific. |

### 4.7 Tracking and systems

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-046 | Separate acquisition attribution from CTA-origin context and reconcile both against route and conversion definitions. | Relevant pages, analytics and CRM | Retain; global taxonomy remains integration work. |
| WCD-047 | Keep visitor, session, event and lead identities distinct. | System-wide | Retain. |
| WCD-048 | Do not send personal or sensitive assessment information into analytics. | System-wide | Retain as a privacy boundary. |
| WCD-049 | Defer provider selection, event dictionary, CRM mapping and Dashboard architecture until systems integration; preserve page-level requirements meanwhile. | System-wide | Reconcile against later implementation and source specifications; do not treat implementation as approval. |
| WCD-050 | Review page-level tracking, route reconciliation and the original thirteen Dashboard/CRM source documents during systems integration. | System-wide | Retain as a required integration activity; verify the thirteen-document source set. |

### 4.8 Property portfolio and route proposals

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-051 | Preserve complete reviewed drafts alongside approved standalone sources. | Document governance | Retain. |
| WCD-052 | Do not silently replace reviewed content with compressed content. | Document governance | Retain. |
| WCD-053 | Update approved documents through controlled versioning. | Document governance | Retain. |
| WCD-054 | Verify cumulative package content against standalone sources. | Document governance | Retain. |
| WCD-055 | Preserve unresolved source discrepancies explicitly. | Document governance | Retain. |
| WCD-056 | Do not treat a working decision log as implementation approval. | Document governance | Retain. |
| WCD-057 | Develop paid-property-discovery engagement packages and commercial models for management review; no fees, refunds, funding commitments or public promises until approval. | Management, Services, Buyer, Seller, CH-OPS-001 | Conditional proposal; no public offer authority. |
| WCD-058 | Preserve service-specific proof architecture alongside Services delivery process. | Services and commercial pages | Retain; evidence must be authentic, relevant and verified. |
| WCD-059 | Develop Seller-specific normal, distress and suitability pathways with human review and honest redirection. | Seller, Services, Homepage links | Seller-specific; no urgency-based pressure or unverified promises. |
| WCD-060 | Develop proposed Properties portfolio with Active Listings and Sold Properties views, subject to source, route and implementation reconciliation. | Properties, Control Center | **Deferred** by current user direction; not an active page build instruction. |
| WCD-061 | Support dynamic property cards and unit-level availability only where underlying inventory and permissions substantiate them. | Properties, property detail pages, Control Center | Conditional; no fabricated listings or availability. |
| WCD-062 | Manage property inventory, unit availability and listing lifecycle through Control Center, subject to approved responsibilities and permissions. | Control Center, property inventory | Conditional on approved role/permission and data model. |
| WCD-063 | Introduce compact commercial-page proof sections linking to authentic Google reviews, subject to source verification, suitability and implementation validation. | Homepage, Services, Buyer, Seller and relevant pages | Conditional; no fabricated or implied endorsement. |
| WCD-064 | Reconcile route changes with acquisition attribution, CTA origin, conversion definitions and journey ownership; preserve approved GDE routes until controlled reconciliation authorises change. | Properties, GDE, De Rawlings, Buyer, tracking, CRM, QA | **Updated by explicit user reconfirmation:** retain approved GDE route architecture; Properties is deferred. |
| WCD-065 | Include dynamic listing status, unit availability and listing lifecycle transitions in QA, including public/Control Center consistency. | Properties, property detail pages, Control Center, QA | Deferred with Properties; retain as future acceptance requirement if Properties is resumed. |
| WCD-066 | Test property-management permissions and Control Center responsibilities, including role boundaries and authorised updates. | Control Center, property management, QA | Shared system requirement; permission decisions must be sourced and approved. |
| WCD-067 | Test route continuity and conversion integrity across connected customer journeys, including redirects, origin preservation and primary conversion ownership. | All public journeys, tracking, QA | Retain as site-wide acceptance requirement. |

### 4.9 Seller research and adaptation

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-068 | Apply Buyer research process as methodological precedent for Seller research while collecting/interpreting Seller-specific evidence independently. | Seller, Buyer, Services, future pages | Methodology only; no Buyer facts transferred. |
| WCD-069 | Missing first-party Seller CRM, enquiry, call, transaction or interview records are validation inputs, not prerequisites for useful initial research where other evidence is sufficient. | Seller, research, page strategy | Does not authorise claims about actual Classy Homes performance or customer patterns. |
| WCD-070 | Do not treat historical keyword-export currency as geographic targeting; record geography, language, network, date and currency separately. | SEO, Seller, Buyer, Google Ads, analytics | Retain as research methodology. |
| WCD-071 | Historical keyword research and semantic intent maps may support initial website research without current volume/CPC metrics; campaign-stage research must refine targeting and feed findings back into the website. | Seller, Buyer, SEO, Google Ads | Retain; stale metrics are not current demand evidence. |
| WCD-072 | Seller may adopt Buyer’s general argument sequence, but all Seller segments, motivations, objections, evidence, language, scope and conversion logic remain Seller-specific. | Seller, Buyer, Homepage, Services | Methodological/structural precedent only. |
| WCD-073 | Ordinary property selling and distress property selling remain distinct; urgency is context, not pressure, and no speed/price/completion guarantee. | Seller, SEO, conversion, assessment | Retain. |
| WCD-074 | Seller research baseline is evidence foundation for Buyer-to-Seller Adaptation Blueprint; Blueprint maps all nine Buyer package documents and records transfer, adaptation, non-equivalence, unresolved decisions and approval dependencies. | Seller, Buyer package, Blueprint | Research approval does not approve Seller strategy, copy, operations or implementation. |
| WCD-075 | Original ten-phase Classy Homes programme roadmap remains governing project sequence: Foundation; Research; Positioning; Website/conversion infrastructure; Tracking/dashboard; Creative production; Campaign setup; Launch readiness; Controlled initial launch; Optimisation/expansion. | Project-wide | Retain; detailed status/dependencies belong in governing roadmap/tracker. |

### 4.10 About-page additions

| ID | Decision carried forward | Affected areas | Status / boundary |
|---|---|---|---|
| WCD-076 | About routes visitors into relevant Buyer, Seller, Property, Services or Contact journeys; Homepage and destination-page architecture must remain consistent. | About, Homepage, destination pages | Use confirmed canonical routes only; Properties destination currently deferred. |
| WCD-077 | Classy Homes Transaction Assurance Framework is a brand-wide transaction-confidence framework, distinct from Royal Treatment customer-experience principles. | About and relevant pages | Retain distinction; operational adoption/validation remains separate from website presentation. |
| WCD-078 | About uses global analytics, consent, attribution and CRM architecture rather than an independent event taxonomy or enquiry queue. | About and shared systems | Retain; no PII in analytics; reconcile global taxonomy before activation. |

---

## 5. Additional cross-page decisions extracted from page packages — CPD-001 onward

These entries capture cross-page decisions and deferred requirements located in page-package source material. They are added so that decisions preserved outside WCD are not lost. The original package wording and source location must remain traceable. Where the package describes a proposal, future requirement or dependency, the CPD entry retains that status and does not convert it into approval.

| ID | Extracted decision / requirement | Source | Affected pages / systems | Status / boundary |
|---|---|---|---|---|
| CPD-001 | Services is the central explanation and routing layer for the breadth of Classy Homes property-related services; it is not a replacement for dedicated Buyer, Seller, Contact or individual property journeys. | Services package v1.0, PAGE-SERVICES-001 and source-of-truth section | Homepage, Services, Buyer, Seller, Contact, property pages | Approved Services scope; retain page separation. |
| CPD-002 | Services must use the approved shared-service categories and shared qualification mechanism recorded in wider project context. | Services package v1.0, source-of-truth and cross-page requirements | Services, Contact, shared qualification | Approved Services requirement; exact taxonomy must reconcile with Homepage category structure. |
| CPD-003 | Buyer and Seller pages must not have their audience-specific assessment journeys absorbed or replaced by Services. | Services package v1.0, source-of-truth section | Services, Buyer, Seller | Confirmed boundary; align with WCD-023–027. |
| CPD-004 | Individual property pages require a property-specific worldview shift connecting actual property features to overlooked value and suitability, distinct from company- and service-level positioning. | Services package v1.0, PAGE-SERVICES-001 | Services, GDE, De Rawlings, future property pages | Approved deferred requirement; property facts and claims must be verified. |
| CPD-005 | De Rawlings inspection qualification remains distinct from the general Services qualification popup. | Services package v1.0, source-of-truth section | Services, De Rawlings, Contact | Confirmed boundary; align with WCD-019, WCD-025. |
| CPD-006 | Homepage and About service links should arrive at the appropriate Services section or approved dedicated journey. | Services package v1.0, UX-SERVICES-001 cross-page UX requirements | Homepage, About, Services | Approved UX requirement; exact routes/anchors require route register validation. |
| CPD-007 | Buyer and Seller pages maintain direct pathways; Services must not duplicate their assessment experiences. | Services package v1.0, UX-SERVICES-001 | Services, Buyer, Seller | Approved UX requirement. |
| CPD-008 | Property Letting may route interested visitors to the De Rawlings property page for detailed leasing information and enquiry. | Services package v1.0, UX-SERVICES-001 | Services, GDE, De Rawlings | Approved conditional pathway; verify leasing experience and current route. |
| CPD-009 | The six-category Services taxonomy must be reconciled with the earlier five-category Homepage presentation; Homepage card count, names, descriptions, service references, anchors and Buyer/Seller links must be reviewed through controlled revision. | Services package v1.0, PAGE-SERVICES-001 §15 | Homepage, Services | Explicit cross-page discrepancy; Homepage package v1.6 must be reconciled before changing either source. |
| CPD-010 | Buyer page must serve general commercial buyers and distress buyers with a dedicated distress-buyer section, its own research, language, concerns, desires, worldview shift, positioning and conversion path. | Services package v1.0, PAGE-SERVICES-001 §16 | Services, Buyer, SEO | Deferred receiving-page requirement; Buyer package is now approved and should be checked for complete adoption. |
| CPD-011 | Seller page must serve general sellers and distress sellers with a dedicated distress-seller section, independent research, language, concerns, desires, worldview shift, positioning and conversion path. | Services package v1.0, PAGE-SERVICES-001 §16 | Services, Seller, SEO | Deferred receiving-page requirement; Seller package is now approved and should be checked for complete adoption. |
| CPD-012 | De Rawlings property page should include a dedicated leasing experience alongside sales, address tenant audience and allow interest under a flexible commercial arrangement; retain property-specific worldview shift. | Services package v1.0, PAGE-SERVICES-001 §16 | Services, GDE, De Rawlings | Source requirement; verify against DOC-002 and current approved GDE documents. Commercial terms must not be invented. |
| CPD-013 | GDE should include a situation-identification option for visitors looking to rent or lease; exact wording and implementation belong in GDE documentation. | Services package v1.0, PAGE-SERVICES-001 §16 | GDE, De Rawlings | Deferred source-derived requirement; wording requires governing copy verification. |
| CPD-014 | Inspection qualification should recognise leasing as a reason to inspect, with intent options for purchasing, leasing, or both/exploring options. | Services package v1.0, PAGE-SERVICES-001 §16 | De Rawlings, inspection form | Deferred requirement; must reconcile against approved inspection-form fields and DOC-002. |
| CPD-015 | Research should investigate commercial buyer, distress buyer, property seller, distress seller, property/feature, location-based and property-letting search categories; landing pages should reflect actual search intent. | Services package v1.0, PAGE-SERVICES-001 §16 | Buyer, Seller, De Rawlings, SEO, Ads | Research direction; campaign decisions require current research. |
| CPD-016 | Services conversion architecture must preserve service preselection and source context when a service-specific CTA enters shared qualification; general CTA enters service identification. | Services package v1.0, CONV-SERVICES-001 / TRACK-SERVICES-001 cross-page references | Services, Contact, analytics, CRM | Approved page-level handoff requirement; exact global event/CRM mapping remains integration work. |
| CPD-017 | Homepage general CTA can enter Contact’s shared qualification at service identification; Buyer and Seller remain direct journeys. | Contact package v1.1, cross-page interface table | Homepage, Contact, Buyer, Seller | Approved Contact interface requirement; preserve distinct Buyer/Seller assessments. |
| CPD-018 | About may enter the shared general-service qualification system while preserving origin context. | Contact package v1.1, cross-page interface table | About, Contact, attribution | Approved interface requirement; preserve source/CTA context. |
| CPD-019 | Services service-specific CTA can enter shared Contact qualification with service preselected; general CTA enters service identification. | Contact package v1.1, cross-page interface table | Services, Contact | Approved interface requirement; reconcile service-purpose IDs with authoritative CRM schema. |
| CPD-020 | Buyer Assessment remains distinct and must not collapse into generic Contact qualification. | Contact package v1.1, cross-page interface table | Buyer, Contact | Approved boundary; align with WCD-023 and WCD-027. |
| CPD-021 | Seller Assessment remains distinct and must not collapse into generic Contact qualification. | Contact package v1.1, cross-page interface table | Seller, Contact | Approved boundary; align with WCD-024. |
| CPD-022 | De Rawlings inspection remains property-specific; leasing interest uses Property Letting classification with De Rawlings context and subtype. | Contact package v1.1, cross-page interface table | De Rawlings, Contact, CRM | Approved interface requirement; preserve unique lead_id and purpose_id distinction. |
| CPD-023 | Contact shared qualification must preserve origin page, section, service, CTA and eligible campaign/referral attribution. | Contact package v1.1, route/interface and source-context requirements | Homepage, About, Services, Contact, analytics, CRM | Approved page-level requirement; global taxonomy mapping remains open. |
| CPD-024 | Contact shared qualification must not invent channels, staff, response-time promises, office details, booking availability, form fields or automated email promises. | Contact package v1.1, scope boundaries | Contact and all pages linking to Contact | Approved claims/operations boundary. |
| CPD-025 | A CTA click, popup open or thank-you page view is not a successfully created lead. | Contact package v1.1, scope boundaries | All pages, Contact, CRM, analytics | Approved conversion-integrity requirement. |
| CPD-026 | Contact’s canonical successful-submission destination is governed by Contact documentation; the historical `/contact/thank-you` path is marked superseded there. | Contact package v1.1, cross-page interface table | Contact, routing | Contact-specific route; verify actual final route against package and implementation. |
| CPD-027 | The global event dictionary, consent/lawful basis, retention, deletion, access control, CRM status mapping and Dashboard architecture remain shared integration dependencies, not independent page-level choices. | Buyer v1.0, TRACK-BUYER-001; Contact v1.1; About v2.0 | All pages, analytics, CRM, privacy | Shared integration dependency; reconcile with current implementation and original Dashboard/CRM source set. |
| CPD-028 | Buyer tracking keeps acquisition source, page entry and CTA/section origin distinct; page-level event candidates must be standardised in the shared event dictionary. | Buyer v1.0, TRACK-BUYER-001 | Buyer, all pages, analytics | Approved Buyer tracking requirements; global names remain deferred. |
| CPD-029 | Buyer booking clicks, booking completion and team confirmation/assistance are supporting milestones, not additional primary conversions; do not assume provider callbacks or CRM transitions before integration approval. | Buyer v1.0, CONV/TRACK controlled revisions | Buyer, booking, CRM, analytics | Buyer-specific approved boundary; operational configuration still needs verification. |
| CPD-030 | No personal or sensitive Buyer assessment content may be sent in analytics parameters; shared consent, retention, deletion, access, CRM and Dashboard architecture remain integration dependencies. | Buyer v1.0, TRACK-BUYER-001 | Buyer, all analytics and CRM | Approved privacy boundary. |
| CPD-031 | Seller must not inherit Buyer facts, claims, workflow, emails, Calendly or commercial model; Buyer package is a methodological comparator only. | Seller v1.0, source authority and reconciliation controls | Buyer, Seller | Approved Seller package boundary. |
| CPD-032 | Seller canonical route, anchor, thank-you and form destination must be reconciled with Homepage, Services, Contact, Buyer, property and GDE routes; do not copy Buyer routes. | Seller v1.0, dependency register | Seller, all route-owning pages | Open route-authority dependency; must be resolved in route matrix. |
| CPD-033 | Seller CRM/Dashboard mapping requires approved cross-page integration; do not invent statuses, and failed handoffs must remain visible. | Seller v1.0, tracking and dependency controls | Seller, CRM, Dashboard | Approved constraint; global mapping remains open. |
| CPD-034 | Seller ordinary/distress situations, Seller assessment, proof, email, privacy and operating responsibilities remain Seller-specific. | Seller v1.0, source reconciliation and package controls | Seller, Buyer, Services, Contact | Approved Seller boundary; no Buyer workflow leakage. |
| CPD-035 | About page routes only to confirmed canonical destinations and must not publish unfinished destinations. | About v2.0, PAGE-001 / WCD-076 | About, Homepage, all destination pages | Approved About requirement; Properties route currently deferred. |
| CPD-036 | The Transaction Assurance Framework is brand-wide and distinct from the six Royal Treatment principles; website presentation does not prove operational adoption. | About v2.0, PAGE/COPY/UX sources; WCD-077 | About, Homepage, Buyer, Seller, Services | Approved conceptual distinction; operational proof and adoption remain separate. |
| CPD-037 | About page uses shared global analytics, consent, attribution and CRM architecture and must not create its own event taxonomy or enquiry queue. | About v2.0, TRACK-001; WCD-078 | About, analytics, CRM | Approved requirement; shared integration remains open. |
| CPD-038 | Authentic Google reviews/testimonials may be used as proof only with source verification, relevance, permissions and accurate attribution; do not fabricate or imply endorsement. | About v2.0 and WCD-063 | Homepage, About, Services, Buyer, Seller | Conditional proof requirement; review feed and media integration require validation. |
| CPD-039 | Cross-page route changes must preserve acquisition attribution, CTA origin, conversion definitions, journey ownership, redirects and parameter/context handoff. | WCD-064, Buyer/Contact/Seller route dependencies, CH-WRR-001 | All public pages, analytics, CRM, QA | Retain as mandatory route-reconciliation criterion. |
| CPD-040 | Property inventory, unit availability, listing lifecycle, public listing cards and Control Center records must be consistent and permission-controlled if/when Properties work is resumed. | WCD-060–066 and shared Control Center requirements | Properties, Control Center, QA | Deferred with Properties; no fabricated inventory. |

---

## 6. Confirmed route and page-ownership decisions

The following route direction has been explicitly reconfirmed by the project owner during this reconciliation:

| Journey / page | Canonical route or destination | Ownership | Status |
|---|---|---|---|
| Homepage | `/` | Homepage | Existing canonical route. |
| About | `/about` | About | Existing route; destination links must use confirmed routes. |
| Services | `/services` | Services | Existing route. |
| Buyer | `/services/buyer-page` | Buyer | Existing route; Buyer assessment is independent. |
| Buyer confirmation | `/services/buyer-page/thank-you` | Buyer | Confirmation, not second conversion. |
| Seller | `/services/seller-page` | Seller | Existing route; Seller assessment independent. |
| Contact | `/contact` | Contact | Owns shared general-service qualification. |
| Contact assessment | `/contact/assessment` | Contact | Shared general-service assessment only. |
| Contact confirmation | `/contact/assessment/thank-you` | Contact | Contact-specific confirmation. |
| GDE | `/gde` | GDE | **Approved route retained.** |
| De Rawlings | `/gde/de-rawlings` | De Rawlings | **Approved route retained.** |
| De Rawlings confirmation | `/thank-you` | De Rawlings | **Approved destination reconfirmed by owner.** |
| Properties | `/properties` | Future Properties page | **Deferred; do not implement or change routes.** |
| Proposed nested GDE routes | `/properties/gde`, `/properties/gde/de-rawlings`, `/properties/gde/de-rawlings/thank-you` | None | **Not approved; do not implement.** |

**Implementation discrepancy:** current `src/App.tsx` was observed to use `/gde/de-rawlings/thank-you` rather than the reconfirmed `/thank-you`. This is recorded for controlled correction after route/source reconciliation; this document itself does not authorise a code change.

**Route guardrail:** WCD-060–067 do not authorise changing the GDE route family. Properties is deferred and is not a parent route for GDE or De Rawlings.

---

## 7. Page ownership and non-overlap matrix

| Page / system | Primary responsibility | Owns | Must not absorb / duplicate |
|---|---|---|---|
| Homepage | Company worldview and broad entry/navigation | Homepage copy, direct Buyer/Seller links, single De Rawlings project card, homepage-level process and CTA context | Buyer/Seller assessments, Contact qualification details, De Rawlings inspection qualification |
| About | Company identity, philosophy, experience and brand-wide assurance framework | About narrative, Royal Treatment principles, Transaction Assurance Framework presentation, routes to confirmed destinations | Separate enquiry queue, independent analytics taxonomy, unverified operational assurance claims |
| Services | Explain service categories, service-specific value and route visitors | Service taxonomy, service sections/anchors, service preselection/context for shared qualification | Buyer/Seller audience assessments, De Rawlings inspection qualification |
| Buyer | Buyer-specific decision journey and assessment | Buyer segments, Buyer Assessment, Buyer conversion and Buyer-specific two-email/booking model | Contact, Seller or De Rawlings qualification; Seller claims/workflow |
| Seller | Seller-specific normal/distress decision journey and assessment | Seller-specific copy, qualification, evidence, email and conversion logic | Buyer workflow, Buyer emails/Calendly, Contact shared assessment, invented operating claims |
| Contact | Shared general-service qualification and general enquiries | Contact assessment, service identification/preselection, origin context and Contact confirmation | Buyer, Seller and De Rawlings assessments |
| GDE | Property/project entry and situation identification | GDE page journey and approved project/property navigation | Generic Services or Contact qualification replacing inspection qualification |
| De Rawlings | Property-specific evidence and inspection/qualification | Property-specific sales/leasing context, inspection qualification and confirmation | Buyer Assessment, Seller Assessment, generic Contact assessment |
| Properties | Deferred portfolio destination | No current implementation ownership established | Must not become parent of GDE/De Rawlings without new approval |
| Control Center / CRM / Growth Intelligence | Shared operational record, permissions, follow-up and reporting | Shared system responsibilities under approved role and data governance | Public claims or property availability unsupported by authoritative records |

This matrix is a reconciliation baseline. Final ownership must be cross-checked against each page’s standalone PAGE, CONV, TRACK and QA specifications.

---

## 8. Global systems and data boundaries

1. Preserve acquisition attribution separately from CTA/section origin.
2. Keep visitor, session, event and lead identities distinct.
3. Do not send PII, personal contact details, property addresses, free text, financial details or sensitive assessment responses to analytics.
4. Do not treat CTA clicks, form opens or confirmation-page views as successful lead creation.
5. Keep each page’s qualification and primary conversion definition distinct.
6. Define one shared event dictionary, consent model, lawful basis, retention/deletion, access control, CRM purpose/status mapping, Dashboard definitions and provider configuration through the controlled integration workstream.
7. Do not invent CRM statuses, purpose IDs, provider callbacks, booking states or email triggers.
8. Preserve failed handoffs and notification failures as observable operational states.
9. Separate QA and production environments; code or CI success does not prove production readiness.
10. Any property inventory shown publicly must be backed by verified source records, authorised media and role-controlled status/availability.

---

## 9. Conflicts, missing decisions and implementation discrepancies

| ID | Issue | Source / evidence | Impact | Current disposition |
|---|---|---|---|---|
| CON-001 | Services package v1.0 requires reconciling six service categories with earlier five-category Homepage presentation. | Services v1.0 §15; Homepage v1.6 | Category count, labels, cards, anchors and copy may differ. | Open source reconciliation; no silent edits to either package. |
| CON-002 | Services package carries Buyer/Seller distress-page requirements; current Buyer and Seller packages must be checked for complete adoption and any controlled supersession. | Services v1.0 §16; Buyer v1.0; Seller v1.0 | Missing sections or inconsistent link architecture. | Compare exact standalone source and cumulative package sections. |
| CON-003 | Services package carries De Rawlings leasing, GDE rent/lease identification and inspection-intent options. | Services v1.0 §16; DOC-002 and GDE source documents | Could be missing, altered or superseded in GDE/De Rawlings implementation. | Verify exact governing copy and approved form fields before action. |
| CON-004 | GDE confirmation route in current code differs from owner-reconfirmed `/thank-you`. | Owner route confirmation; current `src/App.tsx` | Broken or inconsistent canonical journey and attribution. | Record as implementation discrepancy; correct only through controlled route reconciliation. |
| CON-005 | Properties route and Active/Sold portfolio proposal remain in WCD-060–067, but user has deferred Properties. | WCD-060–067; current owner instruction | Could be misread as current implementation authority. | Mark deferred; preserve as historical/future proposal only. |
| CON-006 | Contact package’s cross-page interface uses Contact shared qualification while preserving distinct Buyer, Seller and De Rawlings assessments. | Contact v1.1 | Incorrect shared form routing or purpose mapping would merge distinct journeys. | Retain separation; verify route/form code and CRM mapping. |
| CON-007 | Buyer, Contact, Seller and About packages defer global tracking/CRM/consent/retention integration. | Buyer v1.0; Contact v1.1; Seller v1.0; About v2.0 | Local implementation may have created unapproved global schema or inconsistent event names. | Compare implementation with original Dashboard/CRM source set and current shared-system specifications. |
| CON-008 | Seller canonical route/anchor/thank-you/form destination is explicitly a cross-page dependency and must not be copied from Buyer. | Seller v1.0 | Route/CTA mismatch or Buyer workflow leakage. | Verify exact approved Seller route in standalone PAGE/UX/CONV sources. |
| CON-009 | About v2.0 compilation contains an inconsistency between the document register’s QA-001 v1.1 approval statement and contents listing that labels QA-001 v1.1 pending approval. | About package v2.0, pp. 1–3 | Ambiguous QA source status. | Check standalone QA-001 v1.1 approval record and package revision history; preserve both statements pending resolution. |
| CON-010 | Contact package v1.1 file title/label says final approved and locked, but opening pages preserve historical v1.0 final-review language and controlled revisions. | Contact package v1.1 | Need verify final v1.1 package approval record and exact included document status. | Inspect final approval pages and standalone source versions before declaring full package integrity. |
| CON-011 | Existing repository `PROJECT_STATE.md` describes a 16 December clean-restart preparation state and says implementation is not authorised, while later approved packages and implementation activity exist. | Repo `docs/classy-homes/PROJECT_STATE.md`, `DOCUMENT_INDEX.md`, later page packages and commits | Stale project-control record may mislead future execution. | Create a controlled current-state supplement or revision only after checking DOC-003/DOC-005 and approval authority; do not silently edit governing documents. |
| CON-012 | The original thirteen Dashboard/CRM source documents referenced by page packages and WCD-050 have not yet been fully inventoried and reconciled in this consolidation. | Buyer v1.0, Contact v1.1, WCD-050 | Shared architecture cannot be considered fully reconciled. | Locate all thirteen documents and their current approval/status before closing global integration. |
| CON-013 | The standalone page documents referenced inside cumulative packages have not yet all been obtained as separate Library artifacts and compared paragraph/table-by-paragraph/table. | Package registers and source-control rules | Cumulative package integrity is not yet independently demonstrated. | Continue standalone-to-package comparison; do not claim audit completion. |
| CON-014 | Some package-derived cross-page requirements may have been superseded by later approved receiving-page packages. | Services v1.0 vs later Buyer/Seller/GDE/De Rawlings docs | Earlier deferred notes may not represent current receiving-page authority. | Compare each CPD against latest approved receiving-page source; mark superseded only with exact authority. |
| CON-015 | Current code routes, forms and CRM implementation need complete crosswalk against the approved source matrices. | Current repo implementation | Code may contain unapproved route, copy, form, conversion or workflow differences. | Build evidence-based implementation discrepancy register in next reconciliation pass. |

---

## 10. Required next reconciliation work

The following work remains mandatory before CH-DEC-001 can be presented as final and approved:

1. Complete the full source-document inventory, including the five governing documents, original five sources, original thirteen Dashboard/CRM documents, all page package versions, standalone PAGE/COPY/UX/CONV/TRACK/SEO/QA documents, operational specifications, route decisions and shared system documents.
2. Identify the latest approved package for each page and record the package-level approval evidence.
3. Retrieve each standalone document that is reproduced or referenced in each cumulative package. Compare full content and ordering, including tables, appendices, approval records and supersession notes.
4. Verify all CPD-001–CPD-040 entries against their exact source passages and the latest receiving-page packages. Add further CPD entries where additional preserved cross-page decisions are found.
5. Reconcile every WCD-001–WCD-078 item against governing DOC-003, page packages and shared systems sources. Preserve WCD wording/history and record exact disposition.
6. Finalise page ownership, route, conversion, form and confirmation matrices.
7. Compare current implementation with approved copy, route, CTA, forms, analytics, CRM, permissions and Control Center specifications.
8. Resolve or assign every conflict, missing decision, source gap and implementation discrepancy.
9. Produce a complete source-to-decision traceability appendix and change history.
10. Present the consolidated document for explicit owner review and approval. Only after approval may CH-DEC-001 be marked **FINAL — APPROVED & LOCKED**.

## 11. Approval boundary

This draft does not authorise:
- Changes to approved public copy or source documents.
- Route changes or redirects.
- Properties page implementation.
- Form-field, qualification, email, booking or notification changes.
- CRM, analytics, consent, privacy, retention or provider activation.
- Operational adoption, public claims, publication, deployment or launch.

The confirmed GDE route direction is retained as stated in §6. Properties remains deferred.

## 12. Source register consulted for this consolidation

| Source | Version / status located | Use in this draft |
|---|---|---|
| Working Cross-Page Decision Register | v0.4, working project record | WCD-001–WCD-078 preserved. |
| Homepage Source Document Package | v1.6, active; seven source specifications approved | Homepage role, category reconciliation and cross-page baseline. |
| Services Page Source Document Package | v1.0, final approved and locked | Services ownership, category taxonomy, Buyer/Seller/De Rawlings/GDE deferred requirements and UX handoffs. |
| Buyer Page Source Document Package | v1.0, approved and locked | Buyer journey, assessment ownership, conversion, booking, tracking and shared-system dependencies. |
| Seller Source Document Package | v1.0, owner-approved and locked, documentary scope | Seller-specific ownership, routes, tracking, CRM, proof and no-Buyer-leakage boundaries. |
| Contact Page Source Document Package | v1.1, final approved and locked as identified in Library | Shared qualification interface, separate assessment journeys, origin context and global integration dependencies. |
| About Page Source Document Package | v2.0, compilation; current source statuses need a QA-001 v1.1 check | About routing, Transaction Assurance Framework and global analytics/CRM dependencies. |
| CH-WRR-001 | v1.0 working draft | Reconciliation workflow, matrices and controlled approval sequence. |
| Current repository | Branch `implementation/remaining-website-pages` | Implementation evidence only; route discrepancy recorded. |
| DOC-001–DOC-005 and SRC-001–SRC-005 | Present in repository; authority/status to be reconciled directly | Governing authority and original-source evidence; not yet fully crosswalked in this draft. |

**End of CH-DEC-001 v0.1 — consolidated reconciliation draft.**


---

## 13. Reconciliation pass 2 — governing authority and project-control baseline

**Pass date:** 29 December 2026  
**Baseline commit reviewed:** `324407810090ea4cc96b526c134c02ac1f1601f9`  
**Disposition:** Material source-authority and scope corrections identified. This pass does not approve or lock CH-DEC-001.

### 13.1 Governing source inventory confirmed in the repository

The repository contains the five canonical governing documents and five original source files:

- DOC-001 v1.2 — original prompt archive; historical evidence, not current decision authority.
- DOC-002 v1.1 — exact copy wording and copy-item status; does not itself authorise implementation.
- DOC-003 v1.1 — decision, correction and supersession authority, including D-001–D-031.
- DOC-004 v1.4 — implementation obligations and acceptance criteria, REQ-001–REQ-050 and controlled exceptions.
- DOC-005 v1.3 — master execution-control prompt; governs the fifteen-phase execution sequence, gates, escalation, evidence and reporting.
- SRC-001–SRC-005 — original evidence files; all five are present in the repository.

The repository DOCUMENT_INDEX records all five governing documents and all five source files as preserved and SHA-256 verified, alongside the QA report, handoff manifest and checksum record. The original-source ZIP named in the manifest is not present as a ZIP; the five individual member files are present and recorded as hash-verified. This is an inventory fact, not a reason to reconstruct or replace the files.

**Authority correction to §2:** the previous simplified hierarchy must not imply that DOC-002 or a page package outranks DOC-003 on decision status or DOC-004 on implementation requirements. Apply the subject-specific hierarchy in DOC-005 §2 and the explicit authority rules in DOC-003: DOC-003 resolves decision/correction/supersession questions; DOC-002 governs exact copy wording/status subject to DOC-003; DOC-004 governs implementation obligations and acceptance; DOC-005 governs execution control and cannot silently amend the other authorities. Page packages govern their approved page scope only and remain subordinate to applicable project governing decisions and requirements.

### 13.2 Material route conflict — De Rawlings thank-you destination

DOC-003 D-003 records the approved first-release route set as:
- `/gde`
- `/gde/de-rawlings`
- `/gde/de-rawlings/thank-you`

The later owner clarification preserved in the current project handoff states the approved journey as `/gde` → `/gde/de-rawlings` → `/thank-you`. These are materially different thank-you destinations. The route must not be silently normalised in this register or code. Record **CON-016 — CLOSED BY LATER OWNER ROUTE INSTRUCTION / governing-source amendment recorded as a documentary follow-up**. The owner’s explicit later instruction is evidence of intended correction, but the conflict-resolution protocol requires it to be captured through the governing decision/change process. The later owner instruction controls implementation. Preserve the historical conflicting wording for traceability; do not restore the superseded route or delay deployment for documentary countersignature.

### 13.3 Material scope conflict — Seller page versus De Rawlings first-release Seller exclusion

DOC-003 D-007 expressly excludes the Seller journey from the current De Rawlings first-release implementation. The approved Seller Page Source Document Package v1.0 is a separate website workstream and does not, by itself, amend the De Rawlings first-release exclusion. CH-DEC-001 must distinguish:
1. the separate Classy Homes Seller page/workstream; and
2. the Seller journey inside the De Rawlings first-release GDE/property system.

Do not interpret D-007 as cancelling the separate Seller page package, and do not interpret the Seller package as authorising a De Rawlings Seller journey. Add this as a scope boundary, not a contradiction, unless a source explicitly claims otherwise.

### 13.4 Corrected source-count statement

CH-TRACKER-009 Batch 005 explicitly corrects earlier imprecise wording: the approved historical source inventory is **five original source files (SRC-001–SRC-005)**, not thirteen original source documents. DOC-001–DOC-005 are the five governing documents. References in WCD-050 and package materials to “the original thirteen Dashboard/CRM source documents” therefore require separate provenance verification; they must not be conflated with the five SRC files. Record **CON-017 — source-set identity unresolved** until the thirteen-item Dashboard/CRM set is identified by exact document IDs, versions, locations and authority status. Do not assert that the thirteen items are present or missing solely from the five-source inventory.

### 13.5 DOC-004 and tracker evidence are not blanket completion approval

DOC-004 v1.4 is the implementation requirements authority, and CH-TRACKER-009 records a sequence of implementation reconciliation batches. Its Batch 005 explicitly distinguishes static reconciliation from runtime tests, exact per-placement Copy-ID approval, property-fact verification, role/database tests, migration execution, browser/accessibility checks, integration configuration and final tracking reconciliation. Batches 006–010 describe branch changes and remaining verification; they do not establish that migrations were applied or live tests passed. CH-DEC-001 must classify each such item as implementation evidence, completed static work, pending verification or blocked dependency—not as a new business decision.

### 13.6 Controlled exceptions and pending decisions to carry forward

The source inventory identifies controlled exceptions CE-001–CE-005 in DOC-004 and DOC-003 decision boundaries. CH-DEC-001 must preserve the exact status and scope of each exception when the relevant sections are reconciled; it must not collapse them into generic “pending” notes. In particular:
- CE-002 copy governance requires exact Copy ID per rendered placement and individual copy-item status verification; lexical source matches alone do not prove publication approval.
- DOC-003 D-017 leaves granular role/capability permissions pending where not expressly settled.
- DOC-003 D-024/CE-011 restricts activation of specified inspection-form proposals without separate approval.
- Opportunity architecture and workflow activation must remain distinct; CH-TRACKER-009 Batch 008 notes that its opportunity transition rules were a conservative implementation interpretation, not an explicitly documented transition matrix.
- Transaction completion and related workflows remain deferred under DOC-004 REQ-049/050 and the reconciliation tracker.

### 13.7 Required follow-through before final CH-DEC-001

1. Complete source-by-source comparison of each page package against its standalone approved documents and relevant DOC-002 copy records; preserve complete content and differences.
2. Extract and map DOC-003 D-001–D-031, DOC-004 REQ-001–REQ-050 and CE-001–CE-005, and relevant DOC-005 phase/gate requirements to the cross-page register without duplicating or overriding their authority.
3. Reconcile the route conflict CON-016 through the controlled governing decision process.
4. Identify the thirteen Dashboard/CRM references, if they are a distinct source set, and verify their exact identities and status (CON-017).
5. Reconcile the Buyer package’s `/properties` CTA against the explicit Properties deferral. This is a separate unresolved interface decision: approved Buyer copy/UX may reference a destination that is not currently in scope. Do not silently remove, rewrite, disable or redirect the CTA.
6. Continue page ownership, form/conversion, attribution, consent, CRM, Control Center and implementation crosswalks against source evidence.
7. Keep CH-DEC-001 in draft status until the conflicts, missing decisions and source comparisons are complete and the owner approves the integrated register.



---

## 14. Reconciliation pass 3 — page-package comparison and cross-page interfaces

**Pass date:** 29 December 2026  
**Repository baseline:** `9f34f2e21498e77ab32016c9085dd8bcfa15553a`  
**Source set reviewed:** Homepage v1.6; About v2.0; Services v1.0; Buyer v1.0; Seller v1.0; Contact v1.1 cumulative packages in the project Library.  
**Disposition:** Package-level interfaces and documentary inconsistencies identified. This is not yet a paragraph-by-paragraph standalone-file equivalence certification. Each cumulative package contains substantial historical/revision material; exact source-file byte/content comparison and per-placement copy mapping remain separate work.

### 14.1 Package authority and documentary approval boundary

| Page | Current package baseline found | Package-level status evidenced | Important boundary |
|---|---|---|---|
| Homepage | v1.6 | Active; seven listed source specifications marked approved | Implementation and verification are explicitly separate. |
| About | v2.0 | Package status control says the current source specifications are approved; QA v1.0 retained as superseded history and QA v1.1 identified as current | Package contains inconsistent QA v1.1 status wording; see CON-018. |
| Services | v1.0 | Final approved and locked | Route is still described as proposed/pending route confirmation in package control; do not treat `/services` as independently settled by that field alone. |
| Buyer | v1.0 | Approved and locked documentation baseline | Explicitly not implementation authority. Nine source documents are included; CH-OPS-001 remains a proposal, and EMAIL-BUYER-001 is documentation-approved, not implementation-approved. |
| Seller | v1.0 | Owner-approved documentary master / approved locked package | Locks the control specification and documentary baseline; does not imply operational adoption, implementation, staging/integration execution or completed audit. |
| Contact | v1.1 | Final approved and locked; package approval record identifies QA-CONTACT-001 v0.2 as approved | Open operational/global dependencies remain open and are not silently completed by package lock. |

### 14.2 Homepage interfaces

The Homepage v1.6 package identifies seven approved source specifications: PAGE-HOME-001 v1.0, COPY-HOME-001 v1.2, UX-HOME-001 v1.0, CONV-HOME-001 v1.0, TRACK-HOME-001 v1.1, SEO-HOME-001 v1.0 and QA-HOME-001 v1.0.

Cross-page implications to preserve:
- Homepage is the broad company-level entry and routes visitors into the relevant service/customer journey; it does not own Buyer, Seller or property-specific assessments.
- Homepage's service presentation must be reconciled with the Services package's six-category taxonomy. The earlier five-category presentation is a source-revision issue, not permission to silently change the approved Homepage copy.
- Homepage property-discovery references depend on a functioning, verified destination. Properties is currently deferred by owner instruction; this creates a destination conflict requiring a controlled decision (CON-019).
- The De Rawlings Homepage card must retain the approved GDE/property journey relationship and must not imply that the deferred general Properties page is the parent route.
- Homepage conversion and tracking specifications must be integrated with Contact and the global systems session; approval of Homepage TRACK-HOME-001 does not establish a global event dictionary or CRM implementation.

### 14.3 About interfaces and QA status conflict

About v2.0 records PAGE-001 v1.0, COPY-001 v1.0, PAGE-UX-001 v1.0, CONV-001 v1.0, TRACK-001 v1.0, SEO-001 v1.0 and QA-001 v1.1 as approved for the package. QA-001 v1.0 is retained as a superseded historical baseline.

However, the package text is internally inconsistent: the document register/status control describes QA-001 v1.1 as approved/current, while the contents list and the QA-001 v1.1 section heading describe it as “pending approval.” Record **CON-018 — About QA-001 v1.1 status inconsistency**. Do not reopen the approved About package or infer that QA v1.1 is unapproved solely from the stale section heading; locate the standalone approval record or controlled correction and reconcile the package text before final lock of CH-DEC-001.

About conversion boundaries:
- About is an identity/philosophy/customer-experience explanation page, not a replacement for Buyer, Seller, property or Contact journeys.
- Downstream destination journeys own their forms, validation, consent, CRM creation and follow-up.
- About must not create its own enquiry queue or unassigned notification recipient.
- Its Transaction Assurance Framework presentation remains distinct from Royal Treatment; website presentation does not establish operational adoption.
- Review/testimonial use must rely on authentic, verified and properly attributed evidence; automated Google review syncing is conditional on reliable integration and permission.

### 14.4 Services interfaces

Services v1.0 is final approved and locked as a documentation package. Its route field still says `/services` pending route confirmation; therefore route ownership and final route confirmation must be verified against the global route source and implementation, not inferred from the package's proposed route field.

The Services package owns the central service explanation/routing layer. It does not absorb:
- Buyer Assessment;
- Seller Assessment;
- Contact shared-service qualification;
- De Rawlings inspection qualification.

Its approved cross-page requirements include separate normal/distress Buyer and Seller service distinctions; De Rawlings sales and leasing context; GDE rent/lease situation recognition; inspection qualification capable of recognising purchase, leasing or both; Homepage/About links to Services anchors or approved specialist journeys; direct Buyer/Seller paths; and Property Letting routing to De Rawlings where the visitor needs property-specific leasing information.

The six-category Services taxonomy must be reconciled against Homepage's earlier five-category presentation through controlled copy/source revision. Do not silently change either package.

### 14.5 Buyer interfaces and Properties conflict

Buyer v1.0 is the controlling approved Buyer documentation baseline. It confirms:
- Buyer owns its own assessment and journey; it is distinct from Contact, Seller and De Rawlings.
- Successful Buyer Assessment submission is the sole primary conversion; thank-you views and booking/email milestones are supporting events.
- Exactly two Classy Homes-authored submission emails are specified; no additional automated Buyer follow-up sequence is authorised.
- Calendly is the initial provider; the native booking route is future/proposed; provider callbacks and CRM transitions are not assumed.
- CH-OPS-001 paid Property Discovery remains proposed pending business validation; it is not an adopted public promise.
- Buyer tracking must preserve separate acquisition source, page/CTA origin and buyer-intent dimensions, with no PII/sensitive assessment details in analytics. Shared event dictionary, consent, retention, CRM and Dashboard integration remain cross-page dependencies.

**CON-019 — Buyer / Homepage property-discovery destination versus Properties deferral:** Buyer UX references property opportunities and a verified `/properties` destination, and the Homepage package gives property discovery an important role. The owner has explicitly deferred the Properties page. The documents do not establish whether the relevant links should be hidden, retained as a dormant destination, replaced with another approved destination or otherwise handled. No copy, CTA or route change is authorised by this reconciliation. Record the exact affected placements and obtain a controlled owner decision.

### 14.6 Seller interfaces and operating-model separation

Seller v1.0 is a separate approved documentary master. It requires that Buyer be used only as a methodological comparator; Buyer facts, workflows, email architecture, Calendly and commercial model must not be copied into Seller.

Seller-specific journey, assessment, normal/distress pathways, proof, communication, privacy, operating model and route remain Seller-owned. The Seller canonical route and thank-you/form destination must be reconciled with the global route map and code. Seller package approval does not itself adopt proposed Seller operating capabilities or prove CH-OPS validation.

The Seller package also makes CH-OPS mandatory for Seller service-model review and separates documentary acceptance from staging/integration execution. Preserve this as a dependency; do not treat a page-package approval as operational adoption.

### 14.7 Contact interfaces and global integration boundary

Contact v1.1 is the locked source baseline. It owns the shared general-service qualification mechanism and preserves origin context. Homepage general CTAs and About general CTAs may enter this shared mechanism; Services specific CTAs may preselect a service; Buyer and Seller assessments remain separate; De Rawlings inspection remains property-specific, with leasing interest represented through the approved Property Letting context/subtype.

Contact v1.1 explicitly leaves open: production domain and final Contact URL confirmation; direct-entry behaviour for the thank-you route; accessibility target and performance measurement protocol; verified business contact details and notification recipients; CRM purpose-ID mapping; privacy/consent/retention/provider decisions; OG image; and the deferred cross-page Tracking, Dashboard and CRM Integration Design Session.

### 14.8 New discrepancy and decision register

| ID | Finding | Status | Required treatment |
|---|---|---|---|
| CON-018 | About QA-001 v1.1 is described as approved/current in the register/status control but “pending approval” in the contents and section heading. | Documentary inconsistency | Verify standalone approval evidence and issue controlled correction if needed; preserve v1.0 as superseded history. |
| CON-019 | Homepage/Buyer property-discovery references depend on `/properties`, while the Properties page is explicitly deferred. | Owner decision required | Inventory exact placements; do not remove, rewrite, disable or redirect without controlled approval. |
| CON-020 | Services package route is marked proposed/pending confirmation, while implementation and other documents may treat `/services` as canonical. | Route authority verification required | Compare standalone PAGE/SEO/UX/CONV docs, global route map and code; do not infer from package title. |
| CON-021 | Buyer package contains full historical source text and approved controlled revisions; exact standalone-versus-cumulative comparison and copy placement mapping remain incomplete. | Reconciliation incomplete | Compare the exact controlling standalone versions and approved change records against package sections; do not rely on source occurrence or stale embedded status paragraphs. |
| CON-022 | Seller package's route remains subject to route reconciliation, and operational adoption is separate from documentary approval. | Dependency / route verification | Verify canonical Seller route, anchor, form and thank-you destination from controlling source; keep operating-model dependencies separate. |
| CON-023 | Homepage's seven source specifications are package-approved, but this does not establish a globally approved analytics/CRM taxonomy or implementation completion. | Integration dependency | Reconcile each page's event and attribution requirements in the shared integration pass. |

### 14.9 Remaining work before CH-DEC-001 can be called final

1. Obtain/verify the standalone About QA-001 v1.1 approval evidence and resolve the internal status wording discrepancy.
2. Build a route and destination crosswalk from all standalone PAGE, UX, CONV and SEO specifications, DOC-003, the approved later owner route clarification and current `src/App.tsx`; resolve route conflicts through controlled authority, not code convenience.
3. Inventory every Homepage and Buyer `/properties` CTA placement and obtain a specific owner decision for the deferred destination.
4. Complete standalone-versus-cumulative package comparison for all six page packages, including exact versions, full paragraph/table order, change records and status labels.
5. Map every cross-page requirement to its source IDs and to WCD/CPD records; add any missing package-derived decisions without duplicating page-specific rules.
6. Complete shared form/conversion, attribution/event, consent/privacy, CRM/Control Center, notification and operational ownership matrices.
7. Preserve all remaining source conflicts, missing evidence and implementation discrepancies; no item becomes approved merely through consolidation.


## Reconciliation pass 4 — implementation audit and controlled correction (30 December 2026)

Evidence inspected: current branch source files src/App.tsx, src/pages/{HomePage,AboutPage,ServicesPage,BuyerPage,SellerPage,GdePage,PropertyPage,ThankYouPage}.tsx, src/components/InspectionModal.tsx, src/lib/{seo,tracking}.ts, public/sitemap.xml, and the existing governing/package records. This is a focused source-code audit, not a full rendered-page, production, exact-copy or accessibility certification.

| Audit item | Source evidence | Implementation finding / disposition |
|---|---|---|
| Public route inventory | src/App.tsx | Existing routes: /, /about, /services, /services/buyer-page, /services/buyer-page/thank-you, /services/seller-page, /contact, /contact/assessment, /contact/assessment/thank-you, /gde, /gde/de-rawlings. No /properties or Seller confirmation route is registered. |
| Inspection confirmation | Owner-reconfirmed route in section 6 | Corrected form navigation and thank-you canonical to /thank-you. Retained the former nested route as a compatibility alias to avoid breaking existing links; both render the same confirmation component. Verify reference query and submission path in browser QA. |
| Seller assessment | src/pages/SellerPage.tsx | Successful submission currently shows a reference inline; no Seller confirmation route is registered. Verify the standalone Seller conversion specification before changing this behaviour. |
| Deferred Properties | src/pages/BuyerPage.tsx | Active Property Opportunities CTA points to /properties, which has no route. Existing approved copy is retained; do not silently redirect or replace it. Requires a controlled CTA disposition or an authorised Properties implementation. |
| About property CTAs | src/pages/AboutPage.tsx | Both Explore Properties links currently target /gde. Verify against approved destination and property scope; GDE is not the general Properties page. |
| SEO launch gate | src/lib/seo.ts, public/sitemap.xml | Shared SEO helper intentionally emits noindex pending launch authorisation. About/Home/Services/Buyer/Seller source calls also request noindex. Do not remove this staging guard without controlled release configuration; audit page metadata, canonical, structured data and sitemap separately. |
| Analytics/consent | src/lib/tracking.ts | Shared event delivery and attribution are gated by analytics consent; verify payload allowlist, purpose mapping and provider configuration separately. No inference of production activation. |
| Exact-copy integrity | src/pages/ServicesPage.tsx | At least one public string contains a literal parsed-page marker (<PARSED TEXT FOR PAGE: 24 / 71>). Confirm all affected occurrences against approved copy sources before correction; marker is an implementation defect, not approved copy. |
| Runtime and accessibility | Source inspection only | Browser, screen-reader, live endpoint, external provider and production verification remain unverified in this pass. CI results must be tied to the correction commit. |

Correction commits: 76161811bbc72925b064366bb82afd07209fa0e0 (route), 075e1560a67100ab77094d6a472fea4cfffd17de (submission navigation), be2e5a37b0f15cce9069fa1ac4905acdf9b6ed5a (confirmation canonical). The register remains a draft; this pass does not supersede governing source documents or certify the full implementation.


---

## Reconciliation pass 4 — 30 December 2026

### Scope and evidence boundary
This pass checks the current implementation branch against the available page-package and integrity-audit evidence. It does not certify uninspected standalone files, production deployment, or live operational behaviour. The branch remains development-only. Existing approved GDE routes remain /gde → /gde/de-rawlings → /thank-you. The general /properties page is deferred.

### 1. Source package and integrity reconciliation
| Source | Current evidence | Disposition |
|---|---|---|
| Homepage | Classy_Homes_Homepage_Source_Document_Package_v1.7.docx: seven approved source specifications; package control and register identify v1.7. The 25 Dec integrity audit found no accessible standalone source set for exact equivalence testing. | Update the prior v1.6 inventory to v1.7. Standalone ordered comparison remains unverified; do not claim package-to-standalone equivalence. |
| About | Classy_Homes_About_Page_Final_Source_Document_Package_v2.docx: seven current specifications plus superseded QA-001 v1.0. QA-001 v1.1 is the current QA source. | Retain CON-018 as documentary wording/control inconsistency only; current approval is supported by package register. Standalone exact comparison remains unverified. |
| Services | Classy_Homes_Services_Page_Source_Document_Package_v1.0_FINAL_LOCKED.docx. Existing 25 Dec integrity audit: CONV-SERVICES-001 v0.2 only 3/222 standalone blocks matched; package contains condensed conversion summary; stale working-draft footer. | Confirmed major source-integrity defect. Use complete standalone CONV-SERVICES-001 v0.2 for conversion reconciliation; package requires controlled restoration, not silent replacement. PAGE/COPY/UX standalone comparison not certified. |
| Buyer | Classy_Homes_Buyer_Page_Source_Document_Package_v1.0_APPROVED_LOCKED.docx and Classy_Homes_Buyer_Package_v1.0_Final_Approval_Audit.docx. Current package explicitly supersedes v0.9 and reproduces nine sources in full. | Prior 25 Dec Buyer v0.8 exception is historical, not automatically a current v1.0 defect. Preserve final audit evidence and verify controlling PAGE/UX/CONV/TRACK supersession registers. |
| Seller | Classy_Homes_Seller_Source_Document_Package_v1.0_APPROVED_LOCKED.docx. Owner-approved documentary master incorporates integrated v0.3, QA/package-control specifications and CH-OPS-SELLER-001 v1.1. SELLER-PACKAGE-006 v1.0 is a review instrument, not itself a completed audit. | Current master located; exact standalone-to-cumulative equivalence and manifest/hash evidence not independently certified in this pass. Canonical Seller route/thank-you destination remain open in the source. |
| Contact | Classy_Homes_Contact_Page_Source_Document_Package_v1.1_FINAL_APPROVED_LOCKED.docx. Existing integrity audit found most content preserved, stale opening metadata and missing standalone QA approval-control text. | Retain controlled integrity correction. Contact route authority explicitly supersedes older /contact/thank-you with /contact/assessment and /contact/assessment/thank-you. |
| GDE / De Rawlings | Governing DOC-002/DOC-003 and existing approved architecture. Properties remains deferred. | Preserve /gde and /gde/de-rawlings; /thank-you is the current canonical inspection confirmation per explicit owner direction. Do not introduce /properties/gde routes. |

### 2. Route and CTA crosswalk
| Surface | Current implementation | Source / owner direction | Disposition |
|---|---|---|---|
| Inspection confirmation | /thank-you plus legacy /gde/de-rawlings/thank-you compatibility alias | Explicit owner direction: /thank-you canonical | Implemented; verify canonical metadata and legacy alias behaviour. |
| Buyer property discovery | /properties (previously broken) | Owner direction: defer /properties and send current discovery traffic to /gde | Corrected Buyer CTA to /gde; retain approved label. |
| Homepage property discovery | Section had no actionable CTA | COPY-HOME-001 v1.2: Explore All Properties; owner direction sends current discovery to /gde | Restored approved CTA label and /gde destination. Verified property cards remain dependent on authentic inventory/media. |
| About property discovery | Two Explore Properties CTAs route to /gde | Owner direction supports current GDE destination | Retain; confirm both placements against approved About source. |
| Contact shared assessment | /contact/assessment and /contact/assessment/thank-you | Contact package route reconciliation explicitly supersedes /contact/thank-you | Current route matches Contact authority. |
| Services service CTAs | Buyer card routes to dedicated Buyer page; other service cards route to full-page Contact assessment | Services CONV-SERVICES-001 v0.2 originally specifies shared qualification entry; later Contact package supersedes popup route with full-page assessment. Buyer/Seller dedicated journey ownership must be reconciled against later page packages. | Do not silently replace Buyer/Seller dedicated journeys. Record exact exception and confirm each service CTA against current controlling package. |
| Seller confirmation | Inline status after submission | Seller source leaves canonical route and thank-you destination unresolved; inline success is not automatically a defect | Preserve implementation pending controlled route decision; do not invent a thank-you route. |

### 3. Confirmed implementation defects and corrections
- ServicesPage.tsx contained three literal document-extraction markers inside customer-facing copy. Removed only the markers, preserving surrounding approved wording. Commit e0aa28231667ad466e57084ee3241406688435c6.
- BuyerPage.tsx property-discovery CTA pointed to nonexistent /properties. Updated to /gde under explicit deferral direction. Commit 7e679e79cd909d61604d900e009c4d7ec093cd02.
- HomePage.tsx omitted the approved Explore All Properties CTA in the property-discovery section. Restored the approved label and linked to /gde. Commit bcfaccee8065e61a6714376d95d4c6ab648d667a.
- Page-file scan of Homepage, About, Services, Buyer, Seller, Contact, GDE, De Rawlings, Contact assessment and inspection thank-you found no remaining literal PARSED TEXT markers in those inspected files. This is not a repository-wide proof for every component or asset.

### 4. CI evidence
Commit f071d0501a675b1bbbd300864bfac0c8c8772e9f: all seven push workflows completed successfully (Static verification, Website quality, Buyer submission endpoint, Buyer browser, Seller, Contact browser and Contact notification).
Commit e0aa28231667ad466e57084ee3241406688435c6: latest observed results at this pass: five completed successfully; Contact browser still running. Later commits have their own CI runs and must not inherit this status.
Commit bcfaccee8065e61a6714376d95d4c6ab648d667a: latest observed results at this pass: five completed successfully (Static, Website quality, Buyer endpoint, Seller, Contact notifications); Buyer and Contact browser workflows still running. Recheck before declaring final branch green.

### 5. Remaining controlled reconciliation
1. Complete standalone-versus-cumulative ordered comparisons for all current source sets, including full paragraphs, table rows, titles, version/control metadata and approval records. Use the 25 Dec audit as evidence, not as proof for later package versions.
2. Restore complete Services CONV source and missing control blocks in a controlled package revision; preserve old package bytes and document exact differences.
3. Resolve Buyer/Seller dedicated journey entry versus shared Contact qualification for each Services CTA using current source supersession evidence and explicit owner decisions. Do not infer a new destination.
4. Complete page-level copy, section, CTA, form, tracking and accessibility reconciliation against current source versions; inspect shared components and rendered output, not only page files.
5. Verify latest CI, browser behaviour, consent-aware tracking, live submission, notification delivery and production deployment separately. No production activation is implied by this pass.


### Pass 4 continuation — CTA implementation evidence

Subsequent source-backed corrections on the same branch:

- 43238c8c7d804e324189a023fdce50ef855022e9 — restored COPY-SERVICES-001 v0.2 closing CTAs: Tell Us What You Need → shared Contact assessment, and Chat With Us on WhatsApp → owner-confirmed WhatsApp destination. All seven workflows passed on this commit.
- 3f18c5ccb56e96cfa8572968abae5d6e87c375ee — restored Homepage hero primary, property-discovery and WhatsApp CTAs, plus property-discovery secondary enquiry CTA, using approved COPY-HOME-001 v1.2 labels and the current /gde discovery direction.
- 70563f7b1bd247dd91756e87e9160e3ced8f061a — connected Services Property Selling CTA to the existing dedicated Seller implementation route, consistent with the Services source's explicit dedicated Buyer/Seller pathway requirement. The Seller route remains an implementation route pending canonical route approval.
- 8062ec7d555ce315c869607e9dcc8d285bc902a7 — restored Homepage journey and service card CTAs. Buyer/Seller cards point to their existing dedicated journeys; other cards point to current approved Services category anchors.
- d3161ca9b42323d6d7aa517c5135068f82ec0ddc — restored Homepage FAQ and final primary enquiry CTAs and final WhatsApp alternative.
- c9d93c6b22386d98d0cf57512f669d50ff2e9fe0 — restored About final secondary pathways: Buying a Property?, Looking to Sell?, Speak With Our Team. Property discovery remains /gde.

Source-backed implementation notes:
- Homepage v1.7 explicitly requires Buyer and Seller journey cards to lead to their respective acquisition pages and other service cards to the relevant Services anchors. Its historical anchor spellings are superseded by the current Services v1.0 category anchors: property-sales-acquisition, property-development-smart-homes, property-facility-management, property-investment-land-banking, property-letting and real-estate-consultancy.
- Services v1.0 explicitly says the page introduces buying and selling and directs visitors to dedicated Buyer and Seller pages. This supports the direct ordinary Buyer/Seller CTA links; it does not settle the exact distress-path entry behaviour.
- About COPY-001 v1.0 explicitly requires final secondary CTAs for Buyer, Seller and team contact. Their labels are preserved verbatim.
- No property listing, testimonial, review, media, founder credential, operating-area claim or inventory detail was invented. Missing verified assets and dynamic integrations remain external dependencies.

CI: bcfaccee8065e61a6714376d95d4c6ab648d667a subsequently completed all seven workflows successfully. The later CTA correction commits have separate CI runs; verify the latest branch head before sign-off.


### Cross-page implementation audit checkpoint — 30 December 2026

Scope: current implementation branch, after the CTA restoration commits. This closes the focused route/CTA and shared-handoff inspection pass, not the outstanding full source-integrity or production acceptance gates.

Repository evidence:
- App.tsx registers /, /about, /services, /services/buyer-page, /services/seller-page, /services/buyer-page/thank-you, /contact, /contact/assessment, /contact/assessment/thank-you, /gde, /gde/de-rawlings and /thank-you. The legacy /gde/de-rawlings/thank-you alias remains.
- Homepage and About primary/final enquiry links, Services closing CTA, Contact page enquiry links and Contact assessment confirmation path are implemented. Homepage, About, Services and Contact assessment use the shared Contact assessment route.
- Services ordinary Buyer/Seller CTAs use the dedicated journeys. Distress CTA entry behaviour remains subject to the current Buyer/Seller source reconciliation; no guessed destination has been introduced.
- GDE and De Rawlings property pages retain the approved route architecture. The property page component is src/pages/PropertyPage.tsx.
- Contact assessment gates submission on configured endpoint and verification key, preserves answers on failed confirmation, and only navigates to the approved thank-you route after a confirmed receipt.
- Shared tracking dispatch returns without analytics consent. Contact assessment includes analytics attribution only when analytics consent is present.
- A concrete attribution mismatch was identified: Homepage uses origin=homepage but Contact assessment accepted only home, about and services. Commit 026d750c873b8af925beaa024d2c3c2fe504d052 normalises homepage to home before building source metadata. This is a technical compatibility correction, not a copy or route change.
- Services multiple H1s are not a unilateral defect: approved QA-SERVICES-001 explicitly requires eleven service H1s and forbids silent substitution. Retain and test the approved semantics.
- Seller inline confirmation, Seller canonical route and distress handoff remain documentary/operating-model questions, not grounds for inventing a thank-you route.
- Homepage/About/Services/Buyer/Seller/Contact/GDE/property/thank-you page-file marker scan previously found no literal extraction markers after Services correction; this is not a repository-wide copy audit.
- Automated CI is evidence of tested implementation, not evidence of exact source-copy compliance, production activation, live notification delivery, or manual assistive-technology acceptance.

Disposition:
- Confirmed code defect fixed: Homepage origin attribution compatibility.
- Confirmed implemented route and shared-handoff baseline: current registered routes and corrected CTA destinations.
- Deferred or externally dependent: live credentials, verified reviews/media/inventory, actual delivery, production deployment, manual screen-reader testing.
- Still open for controlled source reconciliation: complete standalone-versus-cumulative comparisons; Services CONV source restoration; every WCD/CPD entry against latest authority; distress Buyer/Seller pathway ownership; Seller canonical route; full page-level exact copy and tracking matrix.
- CI for 026d750 was queued at first check; do not mark latest head verified until all seven runs complete.

Roadmap transition: continue CH-WRR-001 Phase 4 (copy, positioning, claims and evidence) and Phase 5 (conversion, forms and notifications) in parallel with the source-integrity reconciliation. Then Phase 6 property inventory/Control Center, Phase 7 tracking/analytics/CRM, Phase 8 technical/security/accessibility QA, Phase 9 final CH-DEC-001 integration and controlled approval, and Phase 10 release readiness/production verification.


### Phase 4–8 parallel reconciliation checkpoint — 30 December 2026

Baseline: 026d750c873b8af925beaa024d2c3c2fe504d052 passed all seven workflows, including the previously pending Buyer and Contact browser checks.

Phase 4 (copy, positioning, claims and evidence): inspected current Buyer, Contact, Services, GDE and De Rawlings implementation alongside approved source evidence. Homepage COPY-HOME-001 v1.2 explicitly restricts trust indicators to verified evidence; preserve the existing external dependency for reviews, credentials and media. No new public copy or unsupported business claim was introduced. Exact paragraph-level reconciliation of every page remains open.

Phase 5 (conversion, forms and notifications): Contact assessment has five stages, answer review/edit controls, challenge gating, receipt validation and confirmed thank-you navigation. Buyer assessment and Seller assessment remain configuration-gated; no production submission activation is implied. The De Rawlings inspection flow retains its approved route. The known De Rawlings cumulative pre-submission review/edit enhancement remains deferred post-launch, not silently marked complete.

Phase 6 (inventory and Control Center): App registers protected Admin and Manager routes. Admin implementation reads contacts, leads, inspections and tracking events; Manager workspace contains permission-sensitive functionality. Full inventory, role-permission and live-data acceptance remain open. No verified property media or inventory data was fabricated.

Phase 7 (tracking, analytics and CRM): identified and corrected two actual tracking defects:
- 211c30c9f4abe994187c6e6db51ac25c2b321453 moved De Rawlings WhatsApp handoff tracking out of the URL-rendering helper and onto actual anchor clicks. The first correction introduced duplicate JSX onClick attributes on four links, caught by CI (TS17001). It was not accepted.
- a2a85c9ce9fea52ea5f3c8e1b679232299d21788 gates GDE journey creation on analytics consent and removes the journey-key misuse as navigationSource. This prevents pre-consent journey storage and preserves the tracking payload's actual journey identity separately.
- 6bceac317061d080545a8ad1c53e9a350e8abdaf composes the WhatsApp handoff and contextual event handlers into a single onClick per affected anchor, preserving both events only on actual clicks. Latest CI must pass before acceptance.

Phase 8 (technical, security and accessibility): inspected shared consent gating, Contact receipt handling, protected admin routing and Services approved heading semantics. Automated regression evidence is necessary but does not replace manual assistive-technology, production configuration or delivery verification. Latest code correction is pending CI at this checkpoint.

Phase 9/10: not complete. Final controlled decision integration, owner approval, live production credentials, production delivery and release verification remain explicit gates. Do not equate branch CI success with production readiness.


## 13. Gate checkpoint — 30 December 2026

GitHub Actions push run for commit `d3ab1fa51a4c91b35257822e554505c038722a9f` completed successfully for all seven workflows: Website quality, Seller regression, Static verification, Buyer submission endpoint tests, Contact notification tests, Buyer browser regression and Contact browser regression. This establishes automated branch acceptance only, not production readiness or manual accessibility acceptance.

The implementation branch is 306 commits ahead of main and zero behind at main commit `d0958e467ab6d0891a2be279c76b25a6227ef8b1`. This is not merge approval.

### QA migration-history discrepancy — release blocker

Read-only inspection of the connected Classy Homes QA migration history found that applied Contact, Buyer and Seller migration versions differ from repository filename prefixes. Examples: Contact intake `20261229081711`, Seller assessment `20261229132426`, Buyer notification leases `20261229122950`. The repository also contains repeated version prefixes across Contact and Seller migrations (`202612290001` through `202612290005`). The repository migration sequence is not yet verified as cleanly replayable. Do not rename or replay historical migrations until complete repository-to-QA mapping and isolated clean replay are verified. Production migration remains blocked.

Read-only QA trigger inspection confirmed one Contact category trigger, one Contact conversion enqueue trigger and one Seller notification enqueue trigger. This verifies current QA trigger state, not migration reproducibility.

Remaining acceptance gates: exact approved source/copy reconciliation; clean database replay; production configuration and delivery verification; manual keyboard and screen-reader verification; controlled decision and legal approval. QA and CI success do not authorize production activation.


---

## 15. Controlled implementation and reconciliation — 31 December 2026

### 15.1 Authoritative conversion semantics

This section corrects any earlier wording that equated a persisted assessment receipt with a canonical CRM lead. It does not invent a CRM mapping or alter an approved page-specific conversion definition.

| Journey | Controlling source | Measurement boundary | Implementation disposition |
|---|---|---|---|
| Buyer | Approved Buyer package v1.0, controlling journey decisions and Buyer Assessment §9 | Successful Buyer Assessment submission is the sole primary Buyer conversion; thank-you, email, Calendly and booking are supporting milestones. | Dedicated Buyer assessment persists idempotently. Do not relabel its receipt as a global CRM lead without approved mapping. |
| Seller | Approved Seller package v1.0, Seller CONV/TRACK and dependency register | Seller owns its distinct assessment, ordinary/distress paths and operating model. Exact CRM fields, statuses and dashboard mapping are deferred to cross-page governance. | Dedicated Seller assessment persists separately. Require a confirmed receipt; retain Seller-specific semantics and do not copy Buyer booking/email logic. |
| Contact | Contact v1.1 final locked package, cross-document route reconciliation and tracking semantics | Shared assessment is owned by Contact; canonical confirmation is /contact/assessment/thank-you. lead_id identifies an authoritative backend/CRM lead; a lead exists only after backend confirmation. | Dedicated Contact submission and outbox persist. The current receipt is not evidence of canonical lead creation. Keep submission reporting separate until approved CRM linkage exists. |
| Services | Services v1.0, conversion boundaries, tracking specification and QA acceptance | CTA click, popup open, qualification start, successful submission, WhatsApp handoff and qualified lead are distinct. Services-origin conversion reporting distinguishes successful lead submissions from qualification starts, failures and qualified downstream outcomes. | Preserve Services origin, CTA, service and purpose context when entering Contact's shared mechanism. Do not count popup opens or confirmation views as leads. |
| De Rawlings | CH-DOC-002 and governing inspection source; Services v1.0 cross-page letting requirements | Property-specific inspection qualification remains distinct. Purchase inspection and property-letting qualification are separate purposes. | Existing inspection atomic capture is distinct from Contact's property_letting/de_rawlings_leasing intake. Do not merge queues or report Contact leasing receipts as purchase inspection conversions. |

Services v1.0 explicitly distinguishes a successful submission from a qualified lead and requires backend-confirmed lead creation, idempotency and separate notification outcomes. The shared Contact mechanism does not transfer ownership of Buyer or Seller assessments. The Contact package's historical popup language does not override its approved full-page assessment route.

### 15.2 Route and ownership implementation crosswalk

| Decision | Current implementation | Reconciliation |
|---|---|---|
| WCD-023–030 / CPD-020–025 | Buyer, Seller, Contact and inspection use separate forms/queues; Buyer and Contact have dedicated confirmation routes. | Retain separate journey ownership. Verify each CTA and server-confirmed success boundary; do not collapse queues into one form. |
| WCD-059 / CPD-032–034 | Seller page uses /services/seller-page and its own assessment. | Retain Seller-specific ordinary/distress paths and form ownership; do not introduce Buyer confirmation or booking behavior. |
| WCD-060–067 / CPD-039 | App retains /gde, /gde/de-rawlings and /thank-you. The legacy nested thank-you route redirects to /thank-you. No /properties route exists. | Retain owner-reconfirmed GDE architecture. Properties and portfolio inventory remain deferred, not a current implementation task. Update obsolete discrepancy CON-004: current route evidence supersedes its earlier code observation, not the source authority. |
| CPD-009 | Homepage has five source-matched service cards; Services has six service categories. Current Homepage destinations resolve to existing Services anchors. | Retain five source-backed Homepage cards. The source itself marks anchor confirmation as pending; do not invent a sixth card or silently rewrite approved copy. Record any future taxonomy change through controlled revision. |
| CPD-012–014 | Services De Rawlings letting CTAs enter /contact/assessment with property_letting and de_rawlings context. Contact endpoint derives the leasing subtype. GDE retains its eight approved source-backed cards. | Preserve distinct letting intake. A dedicated GDE tenant card or purchase-inspection intent change still requires exact governing wording/field authority; no ninth card or invented commercial terms. |
| WCD-046–050 / CPD-025 | Behavioral tracking, operational submission counts and inspection lead records are separate. Buyer/Seller/Contact do not have verified canonical lead linkage. | Retain zero-PII analytics boundary and distinguish submission receipts, canonical lead creation, qualification and downstream status. Do not count thank-you views or email outcomes as lead creation. |

### 15.3 CRM and reporting implementation boundary

The current inspection-specific leads table and its lifecycle must not be repurposed for Buyer, Seller or Contact by silently widening source/status constraints. A controlled CRM integration decision must establish:

1. The authoritative record type and creation boundary for each journey, including whether a canonical lead is created directly or linked after intake.
2. Stable identifiers and idempotent linkage between intake records, canonical lead records and notification/outbox records.
3. Approved source, purpose, subtype, status and transition mappings; ordinary and distress Seller paths must remain distinguishable where approved.
4. Role-based access, audit history, failure/retry behavior, and dashboard definitions for unique records, successful submissions, canonical leads and qualified outcomes.
5. Separation of acquisition attribution from CTA origin and exclusion of raw assessment answers and personal contact data from general analytics.

Until those mappings are approved and verified, retain dedicated operational queues and separately labeled submission counts. Do not claim canonical CRM conversion closure from HTTP success, a receipt ID, a thank-you view or a notification delivery. The original thirteen Dashboard/CRM documents remain an inventory and source-authority dependency; the absence of a complete source set is not permission to invent a global schema.

### 15.4 Documentary integrity and finalization status

The following remain controlled reconciliation items rather than reasons to overwrite complete reviewed sources:

- Compare standalone and cumulative Homepage, About, Services, Buyer, Seller and Contact packages against the governing document precedence and record paragraph/table discrepancies.
- Preserve the complete standalone Services CONV source when cumulative package text is condensed; do not treat the condensed section as a replacement.
- Reconcile Contact package opening/control metadata and About QA approval-status inconsistency against standalone approval evidence.
- Preserve source-qualified Seller wording and separately attributed owner-directed additions; do not silently elevate pending review material to approved copy.
- Keep final SEO wording, legal approval, authentic media, external provider configuration and production deployment in their own release gates.

This reconciliation is an implementation evidence update, not owner approval of CH-DEC-001. The register remains a draft until the remaining source inventory, conflicts and approval record are resolved. Existing WCD and CPD identifiers and historical dispositions remain intact.


---

## 16. Closure evidence and outstanding gates — 31 December 2026

### 16.1 Verified implementation correction

CON-004 is closed as a code discrepancy: App.tsx registers the approved /thank-you route and redirects the legacy nested confirmation URL to it while retaining query and hash. This does not change the governing route authority.

### 16.2 Automated acceptance correction

Push commit 2d7af8690a10eba64285bfd34da97ec7a58145c0: eight of nine workflows passed; SEO rendered verification failed. Run 53033183882, job 164214384740 reported a blank body, default document title and missing canonical metadata on /. This is a public-rendering failure, not evidence of a canonical mismatch.

Root cause identified in src/lib/auth.tsx: createClient receives undefined build-time Supabase configuration in the SEO workflow. Commit 14a6708ff04f2b79226829217ed9ff776e587725 adds reserved inert CI-only build configuration. These values do not authorize or connect to QA/production. The new head must pass all workflows before automated acceptance is recorded.

### 16.3 Closure boundaries

The following cannot be declared closed without documentary or operational evidence:

- CON-001–003: exact source and rendered journey reconciliation; do not infer approval from working links.
- CON-007, CON-012 and CON-017: identify the thirteen Dashboard/CRM documents individually and reconcile their approved mappings against implemented events and records.
- CON-008–009: reconcile Seller route authority and About QA approval evidence against exact standalone sources.
- Services cumulative CONV integrity: preserve complete standalone content and record any package difference; do not overwrite source history.
- Migration reproducibility: isolated clean replay and migration-to-QA mapping remain release gates.
- Final approval: this draft remains subject to explicit owner approval; CI success is not documentary approval.

No unresolved decision has been converted into an approved business rule. External configuration, live delivery and production acceptance remain separate release gates.


## 17. Final operating instruction and automated acceptance — 31 December 2026

### 17.1 External owner and legal review

The owner has explicitly instructed that Perry's business review and legal review occur outside this implementation project. Neither is a prerequisite for completing implementation, marking source-approved copy as approved, or deploying an otherwise release-ready build. Continue using the documented strategic direction and forecast-versus-established-fact framing. If the owner subsequently communicates a change, record and implement that change through the normal change process. Do not represent external approval as having occurred when it has not been evidenced.

This instruction supersedes earlier wording in this register that treated external owner or legal review as an internal release gate. It does not override technical verification, security controls, missing configuration, source integrity, or explicit external dependencies required for a working deployment.

### 17.2 Verified CI baseline

Commit a8ca65303a87ae5e9714c3b92820606bdf05b1ca: all nine push workflows completed successfully:

- Static verification
- Website quality
- Buyer browser regression
- Buyer submission endpoint tests
- Seller regression
- Contact browser regression
- Contact notification tests
- SEO rendered verification
- Database migration verification

This supersedes the earlier pending SEO result. The inert CI-only Supabase configuration corrected public rendering; no live credentials were introduced. The database migration workflow's success establishes the workflow's tested acceptance conditions, not by itself equivalence between the QA migration history and production or proof of live delivery.

### 17.3 Reconciliation closure classification

| Item | Current disposition |
|---|---|
| CON-004 / CON-016 GDE route | Closed by later owner instruction and verified implementation. Preserve historical conflicting text. |
| CON-005 Properties | Deferred by owner instruction; no current implementation requirement. |
| Seller canonical thank-you route | Source leaves a separate destination unresolved. Preserve the existing inline confirmation; do not invent a route. |
| External business/legal review | External non-blocking process per owner instruction. |
| Automated acceptance | Nine of nine workflows passed at the baseline above. |
| Source-integrity exceptions | Preserve exact differences and source authority; do not silently replace standalone documents. |
| Dashboard/CRM source provenance | Keep as an evidence limitation until the distinct source set is identified; do not conflate it with SRC-001–005. |
| Production readiness | Requires actual deployment configuration and live verification, not external approval confirmation. |

Historical register entries remain intact; this section is the controlling status supplement for the superseded approval and CI statements.


## 18. Direct current-package reconciliation evidence — 31 December 2026

### 18.1 Source inspection boundary

The current Homepage v1.7, About v2.0, Services v1.0, Buyer v1.0, Seller v1.0 and Contact v1.1 cumulative DOCX packages were directly inspected. This is not a claim of independent standalone-to-cumulative equivalence. The earlier integrity audit's confirmed Services CONV defect (3/222 standalone blocks matched) remains open. Do not replace complete standalone source content with the cumulative summary. Homepage and About standalone sets remain unverified; Buyer v1.0 expressly preserves full source documents and controlled revisions, but that statement is not independent byte comparison. Seller and Contact likewise require standalone comparison where available.

### 18.2 Explicit Services/Contact route supersession

Services v1.0 retains historical /contact/thank-you wording in CONV and QA. Contact v1.1 explicitly supersedes the earlier destination with /contact/assessment/thank-you and confirms /contact/assessment as the shared mechanism. Retain current implementation and historical text; do not revert to the obsolete route. Services-origin context must survive the shared journey.

### 18.3 Seller and Buyer journey evidence

Seller v1.0 explicitly keeps ordinary and distress Seller entry in its own assessment, preserving context and excluding Buyer, generic Contact assessment and inspection. Its canonical route, form destination and thank-you route remain source-level unresolved; existing inline confirmation is not proof of a source-approved route. Buyer v1.0 controls its separate assessment and /services/buyer-page/thank-you confirmation.

### 18.4 Dashboard/CRM provenance

Buyer v1.0 and Contact v1.1 independently require direct review of the original thirteen Dashboard/CRM design and production documents. Contact expressly prohibits pre-empting those documents with page-level tracking. Their individual IDs, filenames, versions and locations have not been established. SRC-001–SRC-005 are a distinct historical archive; src/content/gde.ts identifies SRC-004 lines 1–80 for GDE copy, not Dashboard/CRM provenance. Do not infer that the thirteen are absent, conflate them with the five, or invent canonical event/CRM mappings. Dedicated submission receipts remain separate from verified canonical CRM leads.

### 18.5 Evidence and limitations

Current cumulative package inspection closes the direct source-reading portion of this pass, not the unavailable independent source comparisons. The confirmed Services package defect and individual Dashboard/CRM provenance remain open evidence limitations. No external owner/legal review is a prerequisite for continuing implementation.


## 19. Exact source recovery and controlled correction — 31 December 2026

### 19.1 Services CONV defect — corrected package artifact

The approved standalone CONV-SERVICES-001 v0.2 was recovered directly from the Library: CONV-SERVICES-001_Services_Page_Conversion_Architecture_v0.2_APPROVED.docx. The prior integrity audit's 3/222 finding was independently confirmed against the available cumulative package history: v0.5, v0.6 and v1.0 contain the same condensed conversion reproduction, not the full standalone. Their condensed sections are identical to one another and are not substitutes for the standalone.

A new Services cumulative package v1.1 integrity-correction artifact has been generated, preserving v1.0 and appending the complete approved standalone source verbatim as the authoritative annex. Programmatic ordered verification: 222/222 blocks, comprising 175 nonempty paragraphs and 47 table rows. Source SHA-256: f294bfa6b293b2a0b537daa85530d704b9347c9503655bf655aabaffebdbfd5d. The correction does not rewrite the historical source or override later controlling Contact route decisions. The existing v1.0 historical summary is retained and explicitly disqualified as an implementation source. This is an integrity correction, not a new conversion decision.

### 19.2 Independent standalone comparison boundary

The prior direct integrity audit established exact ordered source-to-package evidence for Buyer v0.8 and Contact v1.1, including the specific source-control exceptions. It did not establish exact equivalence for the current Buyer v1.0 or for unavailable Homepage, About and Seller standalone source sets. Current cumulative packages have been inspected, but a cumulative package cannot serve as its own independent comparator. No equivalence claim is made without the actual standalone files. The Services CONV source is now directly recovered and corrected as described above.

### 19.3 Dashboard/CRM source provenance and implementation boundary

The original five archived files SRC-001–005 were directly searched for thirteen-document identifiers. SRC-004 contains the historical CRM & Growth Intelligence Operating System Architecture prompt and broad design requirements; it does not identify the original thirteen individual design/production documents. The other archived files likewise do not establish their identities. Buyer v1.0 and Contact v1.1 explicitly require the original thirteen documents, not the five-file archive, as authoritative inputs to coordinated final mapping.

Repository implementation inspected directly:
- Buyer dedicated assessment queue and review RPC: assessment_id remains authoritative, capability-gated, with review status separate from notification delivery.
- Contact, Seller and Buyer submission stores remain separate; operational reporting counts persisted records and notification outcomes without equating them to canonical CRM leads.
- De Rawlings inspection-specific leads remain separate from general assessment submissions.
- Existing Buyer CRM preparation explicitly prohibits insertion into inspection-specific leads, automatic contact merges, and unapproved status mapping.

These are implemented operational boundaries, not certification of the final thirteen-document CRM mapping. No new canonical schema, event dictionary, identity linkage or status transition has been invented. Individual provenance remains unresolved because the actual thirteen source documents have not been located; this is not an owner-review gate. Continue source recovery and implement source-authorised mappings when their exact authority is available.


---

## 20. Reconciliation pass 5 — provenance correction and implementation decision closure (1 January 2027)

**Purpose:** Close cross-page implementation decisions against current source and repository evidence. This pass supersedes stale status statements in earlier sections where explicitly identified below. Historical entries and identifiers remain preserved; they are not deleted or silently rewritten.

### 20.1 Provenance corrections — controlling clarifications

1. **The five original sources are SRC-001–SRC-005, not thirteen.** DOC-001–DOC-005 are the five governing documents. References to “the original thirteen Dashboard/CRM documents” in WCD-050 and page packages describe a separate referenced set whose individual identities, versions and locations have not been established. The five SRC files must never be represented as that thirteen-document set. Neither presence nor absence of the thirteen has been proven by the five-file archive.
2. **The thirteen Dashboard/CRM source records are not proven to be in the repository.** Their provenance remains unresolved. Repository implementation and the five SRC files are not substitutes for their source authority. No canonical CRM schema, identity linkage, status transition matrix, event dictionary or dashboard metric may be inferred from implementation alone.
3. **Homepage and About packages exist.** The current located packages are Homepage v1.7 and About v2.0. Their package registers identify seven current source specifications each. The limitation is that independent current standalone comparator files were not located in the recursive Library inventory. This is not a missing-package finding, nor evidence of missing public copy or package defect. Exact standalone-to-cumulative equivalence is unverified.
4. **Buyer v1.0 is an approved/locked cumulative package.** Its final approval audit records all nine included sources in full and its package fingerprint matches the audit. Earlier 263/342 ordered comparisons used an older standalone RESEARCH v0.3 and older component revisions against the later controlled v1.0 package; they are not evidence of a current Buyer package defect. Buyer v1.0 does not require a new package correction on that basis.
5. **Services and Seller correction status:** Services v1.2 and Seller v1.1 correction artifacts were verified in the prior integrity pass. Services v1.2 preserves the full v1.0 cumulative package and restores the complete standalone CONV-SERVICES-001 v0.2 (222/222) and QA-SERVICES-001 v0.1 (487/487). Seller v1.1 preserves its v1.0 package and restores PAGE-SELLER-001 (176/176), RESEARCH-SELLER-001 (443/443) and QA-SELLER-001 (53/53). These are documentary corrections, not new substantive approvals.
6. **Contact v1.2 is prepared but not yet committed or deployed.** It corrects the v1.1 package control metadata and appends the eight approved standalone records in full. It is a working-file artifact only; do not describe it as the current repository or Library package until uploaded/committed through controlled action.
7. **About QA status:** the current About v2.0 package register identifies QA v1.1 as current/approved and QA v1.0 as superseded historical material. The conflicting “pending approval” heading is stale internal wording. No evidence in this pass supports reopening the About package or treating QA v1.1 as unapproved. Retain CON-018 as a documentary wording inconsistency; standalone comparator unavailable.
8. **Project-control provenance:** PROJECT_STATE.md and DOCUMENT_INDEX.md still contain 16 December clean-restart statements saying implementation is unauthorised and legacy code must be replaced. These are stale supplementary records and conflict with the subsequent authorised implementation history. They are not current execution authority. DOC-003/DOC-004/DOC-005 remain governing; current branch history and later owner instructions establish that implementation proceeded. Update those supplementary records through their own controlled maintenance, not by treating their stale statements as a veto or as a source of new requirements.

### 20.2 Route and page ownership decisions reconciled against current App.tsx

The current branch App.tsx registers:
- Homepage /; About /about; Services /services.
- Buyer /services/buyer-page and its confirmation /services/buyer-page/thank-you.
- Seller /services/seller-page; no separate Seller confirmation route.
- Contact /contact, /contact/assessment and /contact/assessment/thank-you.
- GDE /gde; De Rawlings /gde/de-rawlings; canonical inspection confirmation /thank-you.
- Legacy /gde/de-rawlings/thank-you redirects to /thank-you, preserving query and hash.
- Privacy and Terms pages, plus protected Admin/Manager routes.
- No /properties route.

**Disposition:**
- CON-004 is closed as an implementation discrepancy: current App.tsx matches the owner-reconfirmed /thank-you destination and retains the legacy compatibility redirect. The old statement that current code still points to the nested thank-you destination is historical only.
- CON-005 and WCD-060–065 remain deferred with the general /properties portfolio. This is not an implementation task.
- CON-019 is superseded as an open CTA decision by the later explicit owner direction and implementation corrections: current Homepage and Buyer property-discovery CTAs route to /gde; About property-discovery CTAs also route to /gde. The approved CTA labels are retained. No /properties page or invented listing destination is required. The decision is implemented; exact placement-level Copy-ID reconciliation remains governed by DOC-002/CE-002 and the page source documents.
- The separate De Rawlings GDE route family is not nested under /properties. No /properties/gde routes are approved.
- Contact canonical routes remain /contact/assessment and /contact/assessment/thank-you; obsolete /contact/thank-you is not to be restored.
- Buyer, Seller, Contact and De Rawlings inspection journeys remain distinct. Successful intake receipts, notifications, thank-you views and canonical CRM lead creation are different states.

### 20.3 Page CTA and service-routing decisions

- Homepage Buyer and Seller journey cards route to their dedicated pages; other service cards route to current Services category anchors. The five Homepage cards are source-backed; do not invent a sixth card merely because Services has six categories.
- Services ordinary Buyer and Seller CTAs use their dedicated journeys. General service enquiries use Contact shared assessment. De Rawlings property-letting enquiries use Contact with property_letting / de_rawlings context; purchase inspection remains the separate De Rawlings inspection flow.
- About final secondary paths route to Buyer, Seller and Contact. Property discovery routes to /gde.
- The Services package's historical Contact popup/thank-you route references are superseded where later Contact v1.1+ approved full-page assessment routes control. Preserve historical package text; do not regress implementation.
- Seller canonical confirmation route remains unresolved in the Seller source. The current inline success/reference is retained; no invented Seller thank-you route is authorised. The Seller route /services/seller-page is implemented, but exact route authority and distress-path entry details must remain tied to the current Seller PAGE/UX/CONV sources, not copied from Buyer.

### 20.4 Cross-page conflicts register — current dispositions

| ID | Current disposition | Action |
|---|---|---|
| CON-001 | Partially reconciled; no unsupported Homepage sixth card or copy rewrite. | Preserve five Homepage cards and six Services categories; any taxonomy/copy change requires controlled source revision. |
| CON-002 | Implemented for ordinary dedicated Buyer/Seller paths; distress entry remains source-specific. | Preserve separate journeys; do not route distress visitors by inference. |
| CON-003 | Implemented for De Rawlings letting context and separate inspection. | Preserve property_letting / de_rawlings Contact subtype and distinct inspection intake; no extra GDE card or field without authority. |
| CON-004 | Closed — current App.tsx uses /thank-you and legacy redirect. | No further route change. |
| CON-005 | Deferred — /properties remains unimplemented by owner direction. | No work until owner reopens scope. |
| CON-006 | Closed at journey-ownership level. | Keep Contact shared qualification distinct from Buyer, Seller and De Rawlings inspection. CRM mapping remains separately governed. |
| CON-007 | Partially closed: privacy/consent and separate intake/reporting boundaries implemented; thirteen-source mapping remains unresolved. | Do not claim global CRM/event taxonomy complete. |
| CON-008 | Partially reconciled: Seller page route exists; canonical thank-you and any precise route/anchor authority remain unresolved. | Preserve inline confirmation; no invented route. |
| CON-009 / CON-018 | Documentary inconsistency only; package register identifies About QA v1.1 as current. | Retain history; no package reopen or QA downgrade. |
| CON-010 | Contact v1.1 historical control defect corrected in prepared v1.2 artifact. | Keep v1.2 status as prepared/not committed; no claim of repository adoption. |
| CON-011 | Stale supplementary PROJECT_STATE/DOCUMENT_INDEX statements. | Correct supplementary records separately; do not use 16 Dec clean-restart status as current authority. |
| CON-012 / CON-017 | Open provenance dependency: thirteen Dashboard/CRM records not individually identified. | Continue source recovery; do not conflate with SRC-001–005 or invent mappings. |
| CON-013 / CON-021 | Updated by Session 1 source-integrity findings. | Buyer v1.0 approved baseline; Services v1.2 and Seller v1.1 correction artifacts verified; Contact v1.2 prepared; Homepage/About independent comparator unavailable. No generic “all packages incomplete” status. |
| CON-014 | Reconciled where later approved receiving-page packages and current code establish supersession. | Preserve page-specific boundaries; no historical Services wording reintroduced over later Contact/Buyer/Seller decisions. |
| CON-015 | Materially advanced by current implementation audits and subsequent commits. | Remaining source-specific form/copy/tracking and system provenance issues are listed below; do not restart the full code crosswalk. |
| CON-016 | Closed by later owner route instruction and implementation. | /gde → /gde/de-rawlings → /thank-you; legacy alias retained. |
| CON-019 | Closed by owner direction and implementation. | Property discovery routes to /gde; /properties remains deferred. |
| CON-020 | Closed by current route implementation and cross-page route register. | /services is the implemented canonical Services route; no route change indicated. |
| CON-022 | Partially reconciled. | Seller route implemented; confirmation and operational adoption remain distinct. |
| CON-023 | Partially reconciled. | Page-level tracking is implemented with consent boundaries; global thirteen-source taxonomy remains open. |

### 20.5 WCD decision dispositions and non-restart rules

The WCD entries remain historically preserved. Their current operative boundaries are:
- WCD-001–006, 008–022: retain as company/page role and customer-agency principles, within each approved page package; implementation evidence does not create new public claims.
- WCD-007 and WCD-057: conditional paid-discovery proposals only; no public offer, price, refund, funding or operating promise.
- WCD-010–012, 017–019, 023–034, 039–045, 059, 068–074: retain page-specific Buyer, Seller, Contact and De Rawlings ownership and communication boundaries; Buyer booking/email rules do not transfer to Seller.
- WCD-026–030: dedicated Buyer route and primary conversion retained; thank-you and booking are not duplicate conversions.
- WCD-036–038: Buyer situation cards remain deferred; /properties deferral means the original proposed property-page test has not been run. Do not restart or implement the test without a resumed Properties scope.
- WCD-046–050: attribution, identity, privacy and global systems boundaries retained; page-level tracking work does not close the original thirteen-document provenance dependency.
- WCD-051–056: document-integrity and version-control rules remain active.
- WCD-060–067: general Properties portfolio and dependent inventory work remain deferred; GDE/De Rawlings are not part of that deferred parent route.
- WCD-075 onward: preserve the programme sequence and source-specific phase gates, but update status against the current implementation and latest tracker evidence rather than repeating stale 30 December phase descriptions.

### 20.6 Implementation decisions still requiring documentary authority or external evidence

These are the only cross-page items not closed by the current evidence; each is kept separate from completed work:

1. **Thirteen Dashboard/CRM source provenance and final mapping:** source IDs, versions, locations, authority, approved event/record/status/permission/reporting mapping remain unresolved. Existing separate queues and consent-aware tracking are not canonical CRM conversion closure.
2. **Seller confirmation route and distress handoff:** retain the implemented Seller page and inline confirmation. Verify source-level route/anchor/thank-you and distress entry from the exact standalone Seller PAGE/UX/CONV sources before changing.
3. **Exact per-placement Copy-ID/approval reconciliation:** DOC-002/CE-002 requires exact Copy ID and item status for every rendered placement. This is distinct from source text presence or a page-wide string scan.
4. **Operational and provider dependencies:** verified sender/recipient, email provider configuration, Calendly URL/booking callback where applicable, notification delivery, consent/retention/access and production secrets. These remain external configuration or operational checks, not missing page architecture.
5. **Migration reproducibility:** exact repository-to-QA migration mapping and isolated clean replay remain a technical release gate. Do not rename/replay historical migrations without evidence.
6. **Manual accessibility acceptance:** keyboard and screen-reader verification remains separate from CI.
7. **Production deployment and live verification:** no branch CI or source audit proves production deployment, live submission or notification delivery.

Items already implemented and not to be reopened as new tasks: canonical GDE route and compatibility alias; current /gde property-discovery destination; Contact shared full-page assessment routes; distinct Buyer/Seller/Contact/inspection intake; ordinary Buyer/Seller dedicated CTA paths; Services category anchors and closing CTA; Homepage/About CTA restoration; consent-gated tracking baseline and attribution corrections; privacy/terms route registration; and the existing internal implementation changes recorded in the repository history.

### 20.7 Corrected current-source inventory

| Artifact | Correct status for this register |
|---|---|
| Homepage | v1.7 cumulative package located; seven current specifications listed; independent standalone comparator unavailable. |
| About | v2.0 cumulative package located; seven current specifications listed; QA v1.1 current in register; stale “pending” heading retained as documentary inconsistency; independent standalone comparator unavailable. |
| Services | v1.2 integrity-correction artifact verified; v1.0 historical package preserved; complete CONV and QA standalone source annexes restored. |
| Buyer | v1.0 approved/locked package and matching final approval fingerprint; stale earlier ordered comparisons do not establish current defect. |
| Seller | v1.1 integrity-correction artifact verified; v1.0 historical package preserved; PAGE, RESEARCH and QA sources restored in full. |
| Contact | v1.1 historical package retained; v1.2 integrity-correction artifact prepared, not committed/deployed. |
| DOC-001–DOC-005 | Five governing documents; DOC-003 decision authority, DOC-002 exact copy/status authority, DOC-004 implementation requirements, DOC-005 execution control. |
| SRC-001–SRC-005 | Five original source files; distinct from the thirteen Dashboard/CRM documents. |
| Dashboard/CRM thirteen | Separate referenced source set; individual provenance not yet established. |

### 20.8 Approval and closure status

This pass closes the implementation decisions that can be resolved from current owner directions, approved package evidence and repository state. It does not declare the entire integrated register approved/locked, because the thirteen-document CRM source authority, exact per-placement Copy-ID reconciliation, Seller route/confirmation source authority, migration replay, manual accessibility and production evidence remain open. External Perry/business review and legal review are not internal implementation gates under the owner's instruction.

The next activity is not a restart of route, CTA, page ownership or completed source-integrity work. Continue only the remaining source-authority and release checks above, then prepare the register for explicit owner approval. CH-DEC-001 remains a working integrated register until that approval is recorded.


## 12. Services-page reconciliation — 1 January 2027

### WCD-002 — service-specific Solution / Convenience / Experience filter

**Disposition:** Implemented across Buyer, Seller and Services using service/audience-specific wording rather than generic Homepage repetition. Buyer already has distinct “People who value a solution”, “People who value convenience” and “People who value experience” statements in its suitability section. Seller has “People who value a suitable outcome” (the solution dimension), “People who value convenience” and “People who value experience” in its responsibilities/decision-control section; the existing approved Seller wording is preserved rather than relabelled without a source revision. Services v0.3 now adds a separate Solution / Convenience / Experience filter to each of its eleven service blocks, so the distinction is specific to each service rather than only to the page as a whole. Implementation is present in BuyerPage.tsx, SellerPage.tsx and ServicesPage.tsx; source-copy and rendered-page verification remain tracked in the complete copy audit and CI.

### Service-specific proof

**Disposition:** Evidence gaps explicitly registered in COPY-SERVICES-001 v0.3. No invented service case studies, statistics, testimonials, SLAs, capacity, credentials or returns are published. De Rawlings is a potential property-development example; property-specific feature evidence must be verified before generalising it to the wider Smart Homes service. General brand reviews are not treated as proof of a specific service outcome without verified relevance and permission.

### Services heading semantics

**Disposition:** Implemented in accordance with the specific approved SEO-SERVICES-001 v0.2 and QA-SERVICES-001 v0.1 requirements: the page-level title remains H1 and each of the eleven customer-situation service headlines is rendered as H1, with service names retained as eyebrows. UX-SERVICES-001 preserves the prominent H1 treatment and requires accessibility review. PAGE-SERVICES-001's single-H1/H2 suggestion is explicitly a recommendation for review, not an approved semantic override. Rendered semantic and screen-reader QA remains open; no heading-level downgrade is authorised without controlled source revision.

### CH-OPS-001 / Perry adoption

**Disposition:** Not adopted as an operating standard. CH-OPS-001 v0.1 is a proposed review draft and contains nineteen questions for Perry / management; its filename suffix does not constitute adoption. No completed management decision record was located. Paid discovery remains conditional, non-automatic and outside standard service promises. No fees, refund terms, company-funded expenditure, authority limits, staffing/capacity, response standards, geographic coverage or partner commitments may be claimed until Perry / management determines and documents them. The v0.3 copy includes the open decision schedule and current public-claim boundaries. WCD-007 remains conditional/open.

**Code evidence:** Services identity filter and H1 implementation in `src/pages/ServicesPage.tsx`; Buyer/Seller link and action styling in `src/pages/BuyerPage.tsx`, `src/pages/SellerPage.tsx`, and `src/index.css`. Approved copy source: `docs/services/COPY-SERVICES-001_v0.3_APPROVED.md`.


## 13. Public-page journey and copy consolidation — 1 January 2027

**Decision owner:** Website owner. **Status:** Owner-authorised editorial review implemented on the working branch; final copy approval and production release remain open.

### Cross-page rules
- The three identity thresholds are Solution, Convenience and Experience. Each page expresses them in the language and decision context of its audience; avoid repeating the same generic explanation across every page.
- Each section should serve one clear purpose and lead naturally to the next. Remove repeated explanations and CTAs that do not add a new decision.
- The About page is the canonical detailed explanation of the Classy Homes identity, Royal Treatment and Transaction Assurance Framework. Other pages should use concise, audience-specific summaries and link to the fuller explanation where appropriate.
- The Home page is a routing page: goal-led journeys, a featured property, brand differentiators, suitability, a short process, proof, founder context and final conversion. The old empty trust section and repeated service/risk/experience sections are removed.
- Buyer and Seller pages retain distinct qualification journeys and popup assessments; their repeated decision/risk content is consolidated.
- Contact provides direct contact channels and one structured enquiry path; do not repeat the same generic invitation across multiple sections.

### Page-specific dispositions
- **Home:** merged goal/service duplication, removed empty trust and duplicate risk/experience blocks, shortened the process to three steps, and summarised rather than repeating the six Royal Treatment principles.
- **About:** company overview now leads; Group/founder context follows; general philosophy merged into Royal Treatment; duplicate risk-management block removed; CTAs aligned to company/contact intent.
- **Buyer:** decision criteria and risk questions consolidated; current property opportunities moved earlier; buying process reduced to six steps; Royal Treatment summarised for buyers.
- **Seller:** selling decision, authority and risk copy consolidated; process reduced to five stages; Seller experience copy shortened without asserting unadopted operating standards.
- **Contact:** direct WhatsApp, phone and email channels, office details, next steps and five focused FAQs; redundant final CTA removed.
- **Services:** v0.3 remains the approved copy baseline. v0.4 editorial review draft preserves v0.3 verbatim and proposes a shorter global differentiator/process; v0.4 is not approved yet.
- **De Rawlings:** buyer fit moved after property information and investment; availability moved before purchase pricing; maintenance separated from purchase packages; leasing remains conditional; duplicate FAQs removed.
- **GDE, assessment/Thank You and legal pages:** approved GDE flow and form/confirmation journeys retained; legal copy not rewritten without counsel.

### Media decisions
- Homepage and GDE hero use the De Rawlings guided tour video, autoplay muted/loop/inline with poster fallback.
- De Rawlings hero uses the Buyer page hero image.
- Phone gallery shows two items per slide in a single-column/two-row layout; desktop retains four items in two columns.
- Owner-committed overview-gallery #111.png is an exterior property image. Its commit description directs replacing gallery item 11; it is used there, not as the solar installation feature image. A solar-specific replacement image remains outstanding.


## Pass 4 controlled reconciliation addendum — 1 January 2027

This addendum corrects stale consolidation statements above. Historical entries are retained for audit history, but the dispositions below govern current Pass 4 interpretation.

1. **Thirteen-file handoff identity.** The original handoff is 13 files total: DOC-001–DOC-005 (five governing documents), SRC-001–SRC-005 (five historical source files), final QA report, package manifest and integrity/SHA-256 record. All 13 are present in the repository. There is no separate thirteen-document CRM/Dashboard source upload set. WCD-050, CON-012/017 and all later references that treat a distinct thirteen-document CRM set as missing are superseded and must not remain release dependencies.
2. **CRM conversion remains a real implementation issue, not a missing-file issue.** Assessment intake/outbox records are not equivalent to canonical CRM lead creation. The conversion boundary, lead linkage, source taxonomy, idempotency and status mapping must be reconciled against DOC-001–DOC-005 and the actual approved page-package specifications. Do not infer or fabricate mappings, but do not keep the phantom thirteen-file recovery task open.
3. **GDE leasing route.** CPD-013 and CPD-014 are recognised owner-directed implementation authority for a leasing situation and leasing inspection intent. They supersede earlier statements that a leasing card or intent could not be implemented for lack of authority. Public wording must remain consistent with CH-DE-RAWLINGS-COPY-UPDATE-001: De Rawlings is available for lease subject to a suitable offer and agreed terms; organisations may enquire about leasing all available units together. Keep purchase and leasing qualification questions distinct and conditionalise fields by declared intent.
4. **GDE hero and De Rawlings media.** GDE uses the static property-tour thumbnail as its hero background; the guided-tour video remains available in the De Rawlings property-tour section. The first five gallery items are videos, not four. Four gallery cards are displayed simultaneously in a two-column grid on mobile and desktop. overview-gallery #111.png and its URL-safe identical alias overview-gallery-111.png are the solar installation feature image, not gallery item 11. The separately supplied Drive gallery item 11 remains absent; do not mislabel the solar image as its replacement.
5. **Property leasing copy.** The former “being considered” language and “possible leasing arrangement” CTA are superseded by the owner-directed leasing copy and WhatsApp-first “Contact us directly to make an offer” CTA. The secondary route is /services#property-letting; the property anchor is /gde/de-rawlings#de-rawlings-leasing.
6. **Privacy and legal publication.** The Privacy Policy is intended to be indexable and must not carry a page-level noindex directive. The public Terms page must not expose the internal notification sender address or a public-facing note that the page is awaiting counsel. Legal review remains a separate professional review consideration, not a blocker to preparing the internal review-ready page.
7. **Production and release boundaries.** The production Supabase project exists as recorded in the latest production evidence; do not repeat the older “not yet created” state. Confirmed recipient identity, configured secrets and successful delivery are separate facts. Media assets present in the release branch must not be described as uncommitted. PR #5 must remain unmerged until a deploy preview tied to its exact head can be reviewed and the owner separately authorises public release. Manual keyboard and screen-reader acceptance remains outstanding.
8. **Package control.** Services v1.2 remains the historical integrity-correction baseline; it predates approved COPY-SERVICES-001 v0.3. A controlled Services v1.3 cumulative package is required to incorporate v0.3 while preserving v1.2 and the v0.4 review draft. About v2.0's stale QA heading is a document-control correction, not evidence that its package is missing. CH-OPS-001 is a proposed review document despite its misleading filename and must be corrected through controlled versioning; the user's two funding models are the core proposal, with shared funding only an optional future variant.


## Owner-directed media amendment — 2 January 2027

This amendment records the owner's explicit media direction and supersedes the conflicting earlier statements in the Media decisions section above, including the statements that the owner-committed overview-gallery #111 image belongs in gallery item 11, that the solar feature replacement remains outstanding, that GDE uses only the static thumbnail as its hero, and that the gallery shows four cards at mobile widths.

- **Solar feature:** the owner-committed `overview-gallery #111.png` is used for the De Rawlings Smart Home Solar installation feature. The identical URL-safe public alias `overview-gallery-111.png` is the rendered source. It is not gallery item 11.
- **Homepage and GDE hero:** both use the guided property-tour video `/Property%20tour%20video.mp4` with the property-tour thumbnail poster. Both retain muted, inline autoplay/loop presentation and a fallback visual.
- **De Rawlings hero:** uses the Buyer page hero image `/buyer%20page%20hero%20pic.jpeg`.
- **Property gallery:** mobile displays two videos/items per slide in one column (two rows); desktop retains four items per slide in two columns.
- **Verification boundary:** source and CI browser checks verify the current route's local media assets, poster availability and image decoding. Google Drive iframe playback still requires external sharing and physical-device verification; no playback claim is made from source inspection alone.

Current implementation is recorded in `src/pages/HomePage.tsx`, `src/pages/GdePage.tsx`, `src/pages/PropertyPage.tsx` and `scripts/verify-public-copy.test.mjs`.


## 2 January 2027 — Controlled reconciliation addendum (post-PR #10 merge)

**Implementation baseline:** PR #10 is merged and closed. Merge commit on `main`: `5feda9cfd1916436eb1ad1468f88e0e673bc164d`. This supersedes earlier references in this document to PR #10 being open/unmerged. The merge does not itself approve this register or any editorial copy proposal.

### Current cross-page route and journey disposition
- Preserve the owner's current canonical GDE journey: `/gde` → `/gde/de-rawlings` → `/thank-you`; `/properties` remains deferred. This is the later owner-directed website journey, and must not be confused with the earlier first-release route set in DOC-004's original historical scope.
- Buyer and Seller are present as later owner-directed public journeys and are implemented on the merged main baseline. Their assessment receipts remain distinct from a confirmed booking, transaction, or completed sale.
- The Buyer and Seller Calendly URLs are source-wired after successful assessment states. External booking-page availability is not certified by repository inspection.
- About remains the detailed canonical location for Royal Treatment and Transaction Assurance; Buyer and Seller use audience-specific applications.

### CRM conversion distinction — evidence-based, not yet implemented as canonical lead linkage
Read-only inspection of the QA Supabase project on 2 January 2027 confirms:
- `public.leads` is a De Rawlings inspection lifecycle table. Its current `source` constraint permits only `Website inspection request` and `Manual registration`; its eight statuses are the approved inspection lifecycle.
- Buyer submissions persist in `public.buyer_assessments`; Seller submissions persist in `public.seller_assessments`; Contact submissions persist in `public.contact_assessment_submissions`. Each has its own idempotency/receipt handling and notification/review records.
- The inspected assessment tables do not currently expose a `lead_id` foreign key to `public.leads`. Therefore assessment receipt creation is not proof of canonical CRM lead creation.
- Do not widen the De Rawlings inspection source/status model or auto-merge contacts by email/phone. The approved identity rules require verified identity evidence for contact merges; each source submission must retain its own provenance.
- The appropriate implementation must preserve the distinct inspection lifecycle while providing a separately typed, auditable CRM intake/lead association for Buyer, Seller and Contact. Its exact lifecycle/status relationship and the atomic submission-to-intake contract require a controlled technical design and migration, with RLS and idempotency tests, before any of these submissions is labelled a canonical CRM lead.

### Status
This is an evidence addendum, not a final approval or claim of CRM conversion closure. The register remains a working consolidation until the complete WCD/CPD and page-package source reconciliation and explicit owner approval are recorded.

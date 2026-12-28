# CH-DOC-003 — Decision, Correction and Evolution Register

**Project:** Classy Homes — Initial Website, De Rawlings Acquisition Journey, CRM and Growth Intelligence System  
**Document ID:** CH-DOC-003  
**Version:** 1.1  
**Status:** APPROVED — USER APPROVAL RECORDED  
**Document type:** Controlled decision and change register  
**Evidence base:** Five original source files preserved in CH-DOC-001; contextual classification and evolution analysis; approved CH-DOC-002 copy archive  
**Supersedes:** No prior approved version of CH-DOC-003  

---

## 1. Purpose

This register establishes the decisions, corrections, refinements, supersessions, approval boundaries and unresolved matters that govern the Classy Homes first-release implementation. It is intended to prevent Bolt or a later operator from treating an old instruction, recommendation, draft, technical suggestion or unresolved proposal as current approval.

It is a decision-governance document, not a replacement for the original prompts, copy archive, detailed requirements or technical specifications. The five original source files remain the historical evidence record. Where this register summarises a decision, the cited source and line range must be consulted for the full context.

### 1.1 Governing principles

1. Authority is subject-specific; the latest source is not automatically authoritative for every subject.
2. Explicit correction or approval takes precedence over an earlier conflicting position.
3. A preservation instruction corroborates a prior decision but does not, by itself, prove when or by whom the original approval occurred.
4. Proposals, recommendations and technical options remain proposals unless approval is evidenced.
5. Historical positions remain recorded when superseded; they must not govern current implementation.
6. External dependencies and business facts are not decisions and must not be represented as approved merely because implementation depends on them.
7. Implementation authorisation applies to the approved first-release scope and does not authorise deferred journeys or unapproved business workflows.
8. No decision may silently rewrite or replace the approved copy archived in CH-DOC-002.

## 2. Source authority and reference convention

| Source ID | Original filename | Original lines | Primary evidentiary role |
|---|---|---:|---|
| SRC-001 | `Pasted markdown(20261214-082457).md` | 1–1,477 | Early page/copy development and subsequent copy revisions. |
| SRC-002 | `Pasted markdown (2)(2).md` | 1–948 | Initial planning instructions, functional requirements, early conflicts and reconciliations. |
| SRC-003 | `Pasted markdown (3)(2).md` | 1–1,072 | Full property-page copy, content architecture and copy-authority instructions. |
| SRC-004 | `Pasted text (4)(1).txt` | 1–5,338 | Consolidated journey, design system, UX corrections, implementation blueprint and scope corrections. |
| SRC-005 | `Pasted text (5)(3).txt` | 1–3,396 | Technical architecture, security, CRM, operationalisation, final corrections and implementation authorisation. |

**Line references** in this document refer to the original files, not to this register or the preparation ledger. A source range is included for each record. The source text should be read in context; where the register records a later correction, both the earlier and later evidence are cited where available.

### 2.1 Authority by subject

| Subject | Governing evidence | Boundary |
|---|---|---|
| Property journey, page structure, visitor copy and conversion intent | SRC-002 and SRC-003, reconciled by later explicit instructions in SRC-004 | Later UX refinements may govern presentation but do not silently rewrite approved copy or remove approved content. |
| Global design and interaction system | SRC-004 design-system and correction rounds | Design presentation authority does not expand business scope. |
| CRM, data, security and operational architecture | SRC-005 technical specification and correction rounds | Technical recommendations expressly left pending remain pending. |
| First-release scope and implementation gate | SRC-005 final implementation authorisation, read with exclusions and decision boundaries | Authorisation does not approve deferred features or unapproved business workflows. |
| Exact copy wording and provenance | CH-DOC-002, backed by SRC-001–SRC-005 | CH-DOC-002 records wording; this register records decisions about its use and status. |

## 3. Status and classification definitions

### 3.1 Decision status

- **APPROVED / LOCKED:** Explicitly approved or clearly established as an approved requirement in the source record; implement as stated.
- **APPROVED CORRECTION:** An explicit later correction or reconciliation governs over an earlier conflicting position.
- **APPROVED DIRECTION — DETAIL PENDING:** The high-level direction is established, but specific permissions, technical choices or operating rules remain open.
- **SUPERSEDED:** A prior position is retained for history but must not govern current implementation.
- **PENDING APPROVAL:** A proposal or business/technical choice requires an explicit decision before activation.
- **DEPENDENCY / VERIFICATION REQUIRED:** Requires an asset, credential, provider capability, property fact or external confirmation; not itself an approval.
- **DEFERRED / OUT OF SCOPE:** Explicitly excluded from the current first release.
- **IMPLEMENTATION AUTHORISED:** The approved first-release implementation programme may proceed within the defined boundaries.

### 3.2 Record classification

A record may be an original decision, correction, clarification, supersession, scope boundary, approval gate, proposal, dependency or unresolved question. These classifications describe the kind of evidence; they do not independently confer approval.

## 4. Master decision register

### D-001 — Planning-first gate was superseded by first-release implementation authorisation

- **Domain:** Project governance / implementation gate
- **Classification:** Supersession; implementation authorisation
- **Status:** IMPLEMENTATION AUTHORISED within first-release scope
- **Earlier position:** Initial planning instructions prohibited building or modifying the website until the consolidated plan was explicitly approved.
- **Governing position:** The final implementation prompt explicitly authorises implementation of the complete approved first-release system, in dependency order, while preserving all prior approved requirements and decision boundaries.
- **Why this matters:** Bolt must not continue to behave as if the project is still plan-only. Equally, the authorisation does not permit implementation of deferred journeys or unapproved workflows.
- **Supersedes:** The earlier blanket “do not implement yet” gate, only to the extent that the final first-release authorisation applies.
- **Evidence:** SRC-002 lines 9–49; SRC-005 lines 2787–2803 and 2820–2868.

### D-002 — GDE is a guided entry experience, not an access gate

- **Domain:** Public journey / routing
- **Classification:** Approved correction
- **Status:** APPROVED CORRECTION
- **Earlier position:** An early instruction said the GDE should not be removed or bypassed for organic, referral or paid visitors.
- **Governing position:** GDE is the designed guided entry route, but it is optional. Visitors may access the De Rawlings property page directly; the property page must remain complete and useful without GDE participation.
- **Why this matters:** No forced redirect, blocked direct route or degraded direct-entry experience.
- **Evidence:** SRC-002 lines 26 and 431–464; SRC-003 lines 839–850; corroborating consolidated journey instructions in SRC-004.

### D-003 — Canonical route set for the first-release De Rawlings journey

- **Domain:** URL architecture / public pages
- **Classification:** Approved route correction / consolidation
- **Status:** APPROVED DIRECTION; implement the consolidated routes
- **Governing position:** `/gde` is the optional guided entry; `/gde/de-rawlings` is the single De Rawlings property page; `/gde/de-rawlings/thank-you` is the post-submission thank-you page. Direct property-page access must render the same page; do not create a duplicate `/de-rawlings` page or force a redirect through GDE.
- **Historical note:** Earlier route variants appear in the planning history and are not to be revived where inconsistent with the consolidated route set.
- **Evidence:** SRC-004 lines 980, 1356, 3862, 4259 and surrounding consolidated route/implementation instructions; SRC-005 lines 874–901 and 1821–1839. The route decision is reinforced by the current project decision context; the exact consolidated three-route statement should be retained as a governing route requirement in Bolt's implementation specification.

### D-004 — De Rawlings property page retains its approved fourteen-section architecture

- **Domain:** Page structure / content hierarchy
- **Classification:** Approved / locked requirement
- **Status:** APPROVED / LOCKED
- **Governing position:** Preserve the fourteen-section De Rawlings page architecture in its approved order. UX refinements may improve presentation but must not silently remove, merge or reorder sections.
- **Evidence:** SRC-002 lines 57–70 and the property-page architecture/reconciliation passages at lines 215–311 and 485–777; SRC-003 lines 811–931; later preservation instruction in SRC-005 lines 2820–2836.

### D-005 — Supplied property-page copy is authoritative and must not be silently rewritten

- **Domain:** Copy governance
- **Classification:** Approved / locked requirement
- **Status:** APPROVED / LOCKED
- **Governing position:** Use the approved supplied copy as the source of truth. Do not paraphrase, rewrite, compress, invent or silently omit it. Any factual, legal or operational concern must be flagged for validation rather than silently edited.
- **Related document:** CH-DOC-002 — Classy Homes Copy Archive.
- **Evidence:** SRC-003 lines 811–931; SRC-005 lines 2820–2836; detailed wording and provenance in CH-DOC-002.

### D-006 — Location section uses six categories, not five

- **Domain:** Property page / location content
- **Classification:** Approved correction
- **Status:** APPROVED CORRECTION
- **Earlier position:** Earlier references used or risked compressing the location taxonomy into five categories.
- **Governing position:** Preserve all six: Education, Healthcare, Shopping, Recreation, Hospitality and Connectivity. Do not omit Connectivity or compress the categories into five.
- **Evidence:** SRC-004 lines 4209–4212 and supporting earlier location references around lines 270 and 2272; SRC-005 line 972.

### D-007 — Seller journey is excluded from the current first release

- **Domain:** Scope / journey architecture
- **Classification:** Approved scope boundary
- **Status:** DEFERRED / OUT OF SCOPE
- **Governing position:** The GDE architecture may be reusable and configurable, but the Seller journey is not part of the current De Rawlings first-release implementation. Do not build or activate a Seller journey in this release.
- **Why this matters:** Reusable architecture is not implementation authorisation.
- **Evidence:** SRC-004 lines 390, 607, 4213–4215 and 4647; SRC-005 lines 74, 78 and 1104.

### D-008 — Book an Inspection is the primary conversion action

- **Domain:** Conversion hierarchy
- **Classification:** Approved / locked requirement
- **Status:** APPROVED / LOCKED
- **Governing position:** Book an Inspection is the persistent primary conversion action. WhatsApp and telephone remain companion pathways, not replacements for the primary inspection conversion.
- **Evidence:** SRC-004 lines 556, 726, 2982, 3712, 3817–3825 and 4076; SRC-003 lines 987–1017; preserved by SRC-005 lines 2824–2835.

### D-009 — WhatsApp and telephone remain distinct companion pathways

- **Domain:** Conversion / contact architecture
- **Classification:** Approved requirement
- **Status:** APPROVED / LOCKED
- **Governing position:** Preserve the separate WhatsApp and telephone routes and their tracking semantics. Do not create unnecessary intermediate website pages for these external handoffs.
- **Evidence:** SRC-002 lines 138–168; SRC-004 lines 1436, 2448, 2759 and 2982–2984; SRC-005 preservation instruction at lines 2824–2835.

### D-010 — Remove the mobile sticky bottom CTA bar

- **Domain:** Responsive UX / CTA presentation
- **Classification:** Explicit supersession
- **Status:** SUPERSEDED — DO NOT IMPLEMENT
- **Earlier position:** A mobile sticky CTA bar appeared as a proposed design element.
- **Governing position:** The user explicitly rejected it and instructed its complete removal. The sticky header's Book an Inspection action remains; there is no mobile sticky bottom bar.
- **Evidence:** SRC-004 lines 3662–3675 (proposal/question), 3703, 3712, 3763, 3794, 3820–3821, 3850 and 4103.

### D-011 — Preserve standalone “Speak to Perry” placements; do not globally rename

- **Domain:** CTA labels / contact UX
- **Classification:** Approved correction
- **Status:** APPROVED CORRECTION
- **Governing position:** Existing standalone “Speak to Perry” CTA placements remain wherever approved. Do not globally replace the label with “Call Directly”. A separate Call Directly companion CTA may exist where specified; it does not authorise a global rename.
- **Evidence:** SRC-004 lines 3839, 4112 and 4432; supporting CTA specification around lines 1364–1398 and 1721–1736.

### D-012 — External handoff conversion requires five-second visibility verification

- **Domain:** Analytics / WhatsApp and call tracking
- **Classification:** Approved tracking semantics
- **Status:** APPROVED / LOCKED
- **Governing position:** A CTA click is diagnostic, not a conversion. The implementation records the click, detects page-hidden/external handoff behaviour, starts a five-second verification window, cancels if the visitor returns before expiry, and records the relevant handoff conversion only if the visitor remains away for the full interval. These events indicate a verified handoff attempt, not proof of a sent message or completed call. Duplicate-event protection and cross-mobile-browser testing are required.
- **Evidence:** SRC-002 lines 146–168; later tracking requirements in SRC-004 lines 2759 onward and consolidated tracking/implementation sections; preserve the distinction in SRC-005 lines 2824–2835.

### D-013 — Preserve the original eight GDE event names; new granular events may supplement

- **Domain:** Analytics / event taxonomy
- **Classification:** Approved preservation rule
- **Status:** APPROVED / LOCKED
- **Governing position:** Preserve the eight original approved GDE event names. Additional granular events may supplement the catalogue but must not replace or silently rename the original events.
- **Evidence:** SRC-005 lines 2824–2835 and 2885–2895; compare earlier event/attribution requirements in SRC-002 lines 146–178.

### D-014 — Preserve the exact eight-status De Rawlings lead workflow

- **Domain:** CRM / lead lifecycle
- **Classification:** Explicitly approved workflow
- **Status:** APPROVED / LOCKED
- **Governing statuses:** Request received; Awaiting team confirmation; Inspection confirmed; Inspection completed; Follow-up required; Opportunity progressing; Closed-won; Closed-lost.
- **Governing position:** Do not replace these with a generic pipeline or confuse them with inspection operational statuses, opportunity stages or transaction workflows.
- **Evidence:** SRC-005 lines 2038–2049; preservation instruction at lines 2824–2835.

### D-015 — Phone numbers and email addresses are not unique person identifiers

- **Domain:** CRM identity / deduplication
- **Classification:** Explicit technical correction
- **Status:** APPROVED CORRECTION
- **Earlier position:** Unique constraints on normalised phone numbers and email addresses were proposed.
- **Governing position:** Different people may share a telephone number or email address. The system must identify people rather than equate a contact field with a person. Normalise contact fields, generate duplicate candidates, support shared contact information, require authorised verification before merging, and preserve original records and merge history. Never auto-merge solely on a matching phone or email.
- **Evidence:** SRC-005 lines 2058–2072; governance correction context at lines 2026–2056.

### D-016 — Two-account Admin/Manager operating model; no self-registration

- **Domain:** CRM access / account model
- **Classification:** Approved direction
- **Status:** APPROVED DIRECTION — detailed permission boundaries partly pending
- **Governing position:** The target operating environment is a tightly controlled two-account business environment: Admin retains oversight and administrative authority; Manager maintains operational CRM records. Do not create additional user accounts and do not permit self-registration.
- **Boundary:** The existence of two accounts does not itself settle every table-level, field-level, record-scope or status-transition permission. Those details remain subject to the pending permission decisions below.
- **Evidence:** SRC-005 lines 2778–2784 and implementation authorisation at lines 2798–2812.

### D-017 — User roles and granular permissions remain pending where not explicitly settled

- **Domain:** Security / authorisation
- **Classification:** Pending decision boundary
- **Status:** PENDING APPROVAL for unresolved granular permissions
- **Governing position:** Do not infer a complete role/capability matrix from the two-account model. The source expressly says user roles and permissions remain pending approval. Define and validate record-scope, PII, export, financial, private-document and administrative boundaries before treating them as approved.
- **Technical note:** PostgreSQL RLS is row-level, not column-level; masking and PII controls require appropriate views, grants and server-side functions, with security and audit safeguards.
- **Evidence:** SRC-005 lines 2074–2104; two-account direction at lines 2778–2784.

### D-018 — Inspection reporting is structured; amendments preserve history

- **Domain:** CRM / inspection operations
- **Classification:** Approved functional direction
- **Status:** APPROVED FUNCTIONAL REQUIREMENT; detailed operational choices remain subject to source-specific approval
- **Governing position:** The system requires structured inspection reporting and a durable history. Customer statements, staff observations and assessments must remain distinguishable; amendments must preserve the original report/history. An inspection report must not automatically create a closed-won lead or transaction.
- **Evidence:** SRC-005 implementation scope at lines 2798–2817 and the inspection/operational specification sections preceding the final authorisation; final preservation and no-fabrication rules at lines 2820–2858.

### D-019 — Keep behavioural events, lead PII and operational outcomes distinct

- **Domain:** Data architecture / privacy
- **Classification:** Approved architectural principle
- **Status:** APPROVED / LOCKED PRINCIPLE
- **Governing position:** Maintain separate conceptual/data boundaries for behavioural events, identifiable lead/contact information and operational outcomes. Preserve attribution and audit history; do not collapse analytics events into CRM facts or treat event activity as proof of an operational outcome.
- **Evidence:** SRC-005 technical architecture and correction material, including lines 2125–2135 and final implementation preservation rules at lines 2820–2835. Exact schema/API decisions remain governed by the detailed technical specification and any explicit pending status.

### D-020 — A successfully created lead remains authoritative if email or analytics fails

- **Domain:** Reliability / conversion processing
- **Classification:** Approved failure-handling principle
- **Status:** APPROVED PRINCIPLE
- **Governing position:** A successfully persisted inspection lead must not be invalidated or duplicated merely because a downstream email notification or analytics event fails. Handle downstream failures independently and preserve the lead as the authoritative business record.
- **Evidence:** SRC-005 failure-handling and service architecture sections following the database/API specification and final implementation rules at lines 2841–2857. Implement with the exact service contracts and idempotency rules in the technical architecture.

### D-021 — Static pre-rendering is not approved until environment and publication workflow are verified

- **Domain:** Rendering / deployment architecture
- **Classification:** Recommendation / pending technical decision
- **Status:** PENDING APPROVAL / VERIFICATION
- **Governing position:** Static pre-rendering may be a promising option, but it must not be treated as approved until hosting/provider capabilities, deployment, cache propagation and publication workflow are verified and the choice is explicitly accepted.
- **Evidence:** SRC-005 rendering and deployment discussion around lines 2190–2208; final decision-boundary instructions at lines 2859–2868.

### D-022 — Backup and recovery objectives require an explicit business/technical decision

- **Domain:** Reliability / disaster recovery
- **Classification:** Pending decision
- **Status:** PENDING APPROVAL
- **Governing position:** Do not assume suggested RPO/RTO values or equate replication with independent recoverability. Confirm provider plan capabilities, backup independence, retention and restore testing before finalising the recovery policy.
- **Evidence:** SRC-005 technical correction and operationalisation sections; decision-boundary requirement at lines 2859–2868. Exact recovery values are not promoted to approved policy by this register.

### D-023 — Resend is the intended transactional email provider; credentials and domain authentication remain dependencies

- **Domain:** Transactional email
- **Classification:** Approved provider direction plus external dependency
- **Status:** APPROVED PROVIDER DIRECTION; INTEGRATION DEPENDENCIES PENDING
- **Governing position:** Resend is the intended transactional email provider. Integration and templates may be prepared within the authorised architecture, but actual dispatch depends on the API key, verified sending domain and required authentication/configuration. Credentials must be supplied securely at the appropriate stage.
- **Evidence:** SRC-004 line 2590 and associated email integration requirements; SRC-005 email/service architecture and final dependency-aware implementation instructions at lines 2841–2847.

### D-024 — Inspection form refinements remain proposals unless separately approved

- **Domain:** Conversion form / UX
- **Classification:** Pending proposals
- **Status:** PENDING APPROVAL — DO NOT ACTIVATE BY ASSUMPTION
- **Items:** Stage 2 “Other” details field; proposed Stage 4 option-set refinements; modal close-confirmation interstitial.
- **Governing position:** Preserve the established five-stage inspection form architecture. Do not activate these proposed refinements merely because they appear in a design or implementation discussion.
- **Evidence:** SRC-004 form and design-system correction material; pending status identified in the contextual source reconciliation. Bolt must retain the existing approved form behaviour unless a separate approval is supplied.

### D-025 — Property facts, availability, amenities and service promises require business verification

- **Domain:** Public content / commercial claims
- **Classification:** Business verification dependency
- **Status:** DEPENDENCY / VERIFICATION REQUIRED
- **Governing position:** Do not publish unverified availability, pricing, property specifications, furnishing/maintenance claims, transaction-support claims, rental/investment outcomes, neighbourhood amenities, map location or service commitments as established facts. Obtain confirmation from the responsible business owner/Perry and any required professional review.
- **Evidence:** SRC-002 lines 189–? (investment claims) and the property fact/validation requirements in SRC-004; SRC-005 implementation rules prohibit invented property facts and commercial outcomes at lines 2848–2858. The copy archive records relevant source wording and its validation status.

### D-026 — Authentic logo and property media are external dependencies

- **Domain:** Brand assets / media
- **Classification:** External dependency
- **Status:** DEPENDENCY / VERIFICATION REQUIRED
- **Governing position:** Use actual approved brand assets and authentic De Rawlings property photography/video. Do not substitute unrelated stock imagery or fabricate property media. Clearly labelled placeholders may be used only where the specification permits them and must not be mistaken for final assets.
- **Evidence:** SRC-002 lines 57–70; media and asset requirements in SRC-004; no-fabrication requirement in SRC-005 lines 2848–2858.

### D-027 — Property map pin, WhatsApp number and verified telephone route require confirmation

- **Domain:** External contact and location configuration
- **Classification:** External dependency
- **Status:** DEPENDENCY / VERIFICATION REQUIRED
- **Governing position:** Do not invent map coordinates, a property pin, a separate WhatsApp destination or an unverified contact route. Confirm the correct property location/provider and the business-approved contact destinations before enabling live links.
- **Evidence:** SRC-004 map/contact requirements and Speak to Perry CTA specifications; SRC-005 external dependency and implementation instructions at lines 2841–2847.

### D-028 — Privacy, consent, retention and legal property claims require appropriate review

- **Domain:** Legal / privacy / compliance
- **Classification:** Approved principle with unresolved policy decisions
- **Status:** PRINCIPLE APPROVED; FINAL LEGAL/POLICY DETAILS PENDING
- **Governing position:** Build privacy and consent controls consistent with the approved architecture, but do not invent retention periods, final legal wording, title/ownership assertions or legal transaction claims. Obtain appropriate business and professional review before public launch or activation.
- **Evidence:** SRC-005 security, privacy and operationalisation material; final implementation rules at lines 2820–2835 and 2848–2858.

### D-029 — Do not fabricate functionality, customers, metrics or operational outcomes

- **Domain:** Product integrity / implementation acceptance
- **Classification:** Approved implementation rule
- **Status:** APPROVED / LOCKED
- **Governing position:** A rendered screen is not a functional module. A module is complete only when its backend, persistence, permissions, business rules, failure handling and relevant tests work. Do not substitute mock data for real functionality without clearly identifying it as test/demo data. Never invent customers, inspections, conversions, property facts, campaign performance or revenue.
- **Evidence:** SRC-005 lines 2848–2858.

### D-030 — Implement independent work while isolating blocked dependencies

- **Domain:** Delivery sequencing / dependency management
- **Classification:** Approved implementation instruction
- **Status:** APPROVED / LOCKED
- **Governing position:** Implement the approved first-release scope continuously in dependency order. Where a credential, business fact or genuinely unresolved decision blocks one component, continue independent work, use a clearly labelled placeholder where appropriate, isolate the blocked integration/workflow, record the dependency and continue with other tasks. Do not let one missing credential block the entire system.
- **Evidence:** SRC-005 lines 2837–2847.

### D-031 — Do not activate unapproved business workflows or invent commercial rules

- **Domain:** Business logic / decision boundaries
- **Classification:** Approved implementation boundary
- **Status:** APPROVED / LOCKED
- **Governing position:** Implement explicitly approved requirements and necessary technical details that do not change business behaviour. For unapproved workflows, reusable architecture may be prepared where appropriate, but the workflow must remain configurable or inactive. Do not activate unapproved transitions or invent commercial rules.
- **Evidence:** SRC-005 lines 2859–2868.

## 5. Correction and supersession register

| Correction ID | Earlier position / risk | Governing correction | Related decision | Evidence |
|---|---|---|---|---|
| C-001 | GDE interpreted as mandatory for every visitor | GDE is optional; direct property access remains complete | D-002 | SRC-002 26, 431–464; SRC-003 839–850 |
| C-002 | Earlier route variants could be revived | Use consolidated `/gde`, `/gde/de-rawlings`, `/gde/de-rawlings/thank-you` route set | D-003 | SRC-004 980, 1356, 3862, 4259; SRC-005 874–901, 1821–1839 |
| C-003 | Location reduced to five categories | Retain all six categories, including Hospitality and Connectivity | D-006 | SRC-004 4209–4212; SRC-005 972 |
| C-004 | Reusable GDE treated as permission to build Seller journey | Seller journey excluded from current release | D-007 | SRC-004 390, 607, 4213–4215; SRC-005 74, 78, 1104 |
| C-005 | WhatsApp/call could be treated as primary or equivalent to inspection | Book an Inspection remains primary; other routes are companion paths | D-008, D-009 | SRC-004 2982–2984, 3712, 3817–3825, 4076 |
| C-006 | Mobile sticky bottom CTA included in design | Explicitly remove it; retain sticky header primary CTA | D-010 | SRC-004 3703, 3763, 3794, 3820–3821, 3850, 4103 |
| C-007 | “Speak to Perry” globally renamed | Preserve standalone label/placements | D-011 | SRC-004 3839, 4112, 4432 |
| C-008 | Click treated as completed WhatsApp/call conversion | Use five-second hidden-page verification; click remains diagnostic | D-012 | SRC-002 146–168; SRC-004 tracking requirements |
| C-009 | Generic pipeline substituted for De Rawlings lead statuses | Preserve exact eight statuses and separate workflow domains | D-014 | SRC-005 2038–2049 |
| C-010 | Phone/email treated as unique person identifiers; auto-merge risk | Support shared contact data; candidate match and authorised verification; no automatic merge | D-015 | SRC-005 2058–2072 |
| C-011 | Technical report could imply roles/permissions approved | Granular roles/permissions remain pending | D-016, D-017 | SRC-005 2074–2104, 2778–2784 |
| C-012 | Suggested rendering/recovery choices could be mistaken for approved architecture | Keep rendering and recovery decisions pending until verified and approved | D-021, D-022 | SRC-005 2190–2208; 2859–2868 |
| C-013 | Planning-only gate could persist after final authorisation | First-release implementation is authorised within defined boundaries | D-001 | SRC-002 9–49; SRC-005 2787–2803 |
| C-014 | UI rendering could be mistaken for functional completion | Require backend, persistence, permissions, rules, failure handling and tests | D-029 | SRC-005 2848–2858 |

## 6. Pending decision register

These matters are not approved by this register. They must be closed by the appropriate owner before the affected workflow or public promise is activated.

| Pending ID | Matter | Required decision / evidence | Responsible authority | Current treatment |
|---|---|---|---|---|
| P-001 | Granular Admin/Manager permissions | Role/capability, record-scope, PII, export, financial and private-document matrices; security tests | User/business owner and technical implementer | Implement only confirmed boundaries; do not infer unrestricted access |
| P-002 | Lead-status transition permissions | Exact allowed transitions and who may perform them | User/business owner | Preserve eight statuses; keep unapproved transition rules inactive |
| P-003 | Database schema/API details | Final approved fields, constraints, endpoints, payloads and contracts where source labels them recommendations | User/technical approval authority | Follow approved architecture; flag unresolved technical choices |
| P-004 | Rendering/publication strategy | Verify hosting/build/deploy/cache workflow and approve final approach | User/technical approval authority and provider | Do not assume static pre-rendering approved |
| P-005 | Backup/recovery policy | Provider-supported backup, independent recovery, retention, RPO/RTO and restore tests | User/business owner and provider | No invented recovery targets |
| P-006 | Inspection-form proposed refinements | Explicit accept/reject for “Other” details, Stage 4 option sets and close-confirmation interstitial | User/business owner | Keep proposed refinements inactive |
| P-007 | Data-retention periods | Retention/deletion/archive rules for leads, events, identifiers, partial forms and email records | User/business owner with privacy/legal advice | Do not invent periods |
| P-008 | Commercial and operational policies | Confirm service scope, charges, transaction support, rental/letting terms and availability rules | Perry/business owner | Do not publish unverified commitments |
| P-009 | Final privacy notice and consent wording | Approved policy and lawful processing review | Business owner and appropriate legal/privacy professional | Preserve approved technical principles; legal text pending |
| P-010 | Property legal/factual claims | Title, authority, property specifications, transaction documentation and investment claims | Perry/business owner and appropriate professional | Do not present unverified claims as facts |

## 7. External dependency register

| Dependency ID | Dependency | Required before | Status / control |
|---|---|---|---|
| X-001 | Actual Classy Homes logo/brand asset | Final brand implementation | Obtain approved source asset; no fabricated logo |
| X-002 | Authentic De Rawlings photographs and tour video | Final property media | Use labelled placeholders only where permitted until supplied |
| X-003 | Confirmed property map pin/location and provider | Live map and directions | Verify coordinates and destination |
| X-004 | Separate WhatsApp destination number | Live WhatsApp handoff | Obtain and test business-approved number |
| X-005 | Verified telephone route | Live call CTA | Confirm number and routing |
| X-006 | Resend API key | Transactional email dispatch | Secure configuration; do not expose credentials in prompts or public client code |
| X-007 | Verified sending domain and authentication | Reliable transactional email | Complete DNS/domain authentication and test delivery |
| X-008 | Hosting/provider capability and account access | Deployment, publishing, backup/recovery | Verify capabilities and permissions before committing to provider-specific assumptions |
| X-009 | Confirmed property facts, availability, pricing and amenities | Public claims and commercial conversion | Business verification required |

## 8. Approval and authority register

| Item | What the evidence establishes | What it does not establish |
|---|---|---|
| Initial planning gate | Planning was initially required before implementation | It does not remain the current gate after the final implementation authorisation |
| First-release implementation | Explicit authorisation to begin implementation of the complete approved first-release system | It does not approve deferred journeys, unapproved workflows or fabricated business rules |
| Two-account model | Admin/Manager operating direction and no self-registration/additional accounts | It does not settle every granular permission or record-level access rule |
| Eight lead statuses | Explicitly approved and protected | It does not approve unrelated inspection, opportunity, referral or transaction status lists |
| Copy authority | Supplied copy is authoritative and preserved in CH-DOC-002 | It does not mean every source draft or proposed copy fragment is approved for publication |
| External dependencies | Specific assets/credentials/facts are required | Their availability or verification is not established by their mention in the sources |

**Approval provenance caution:** Where a later prompt says to preserve an “approved” component but the original approval event is not visible in the cited passage, this register records the preservation instruction and cites the earlier specification where possible. It does not invent an approver, approval date or approval meeting.

## 9. Decision evolution timeline

| Phase | Evolution | Current effect |
|---|---|---|
| A — Initial planning | Plan-only, progressive specification and no implementation before consolidated approval | Historical gate superseded by D-001 |
| B — Acquisition journey | GDE designed as initial guided experience; direct-access conflict later reconciled | Optional GDE; complete direct property access (D-002) |
| C — Property content | Page architecture and full copy established and reconciled | Preserve approved structure and copy (D-004, D-005) |
| D — Conversion and tracking | Inspection primary; WhatsApp/call handoff tracking specified | Preserve conversion hierarchy and verified handoff semantics (D-008–D-013) |
| E — Design-system correction | CTA hierarchy, six location categories, no mobile bottom bar, no global Speak to Perry rename | Apply corrections D-006, D-010, D-011 |
| F — Scope consolidation | Reusable GDE architecture retained; Seller journey excluded | Do not build Seller journey in first release (D-007) |
| G — Technical correction | Lead statuses protected; identity/deduplication corrected; permissions and technical options separated by approval status | Apply D-014–D-022 |
| H — Final implementation authorisation | Complete approved first-release programme authorised with explicit decision boundaries | Implement approved scope; isolate dependencies and keep pending workflows inactive (D-001, D-029–D-031) |

## 10. Cross-document impact map

| Decision area | CH-DOC-001 Original Prompt Archive | CH-DOC-002 Copy Archive | CH-DOC-004 Requirements & Compliance Register | CH-DOC-005 Master Bolt Prompt |
|---|---|---|---|---|
| GDE and canonical routes | Historical prompts and corrections | GDE/property/thank-you copy destinations | Route and access requirements | Enforce optional GDE and canonical routes |
| Page structure and copy | Original source wording | Exact copy assets and provenance | Page/copy preservation compliance | Direct Bolt to exact copy IDs and approved section order |
| CTA and conversion | Original hierarchy/tracking prompts | CTA wording and messages | Functional/analytics requirements | Implement hierarchy and tracking semantics |
| Seller exclusion | Scope evolution evidence | No Seller copy should be activated as current scope | Explicit out-of-scope requirement | Prevent Seller journey implementation |
| CRM statuses and identity | Technical correction history | Not a copy matter except labels/messages | Data/workflow/security requirements | Preserve statuses and identity safeguards |
| Permissions/security | Original technical and correction prompts | Not primary authority | Detailed compliance requirements | Enforce only approved access boundaries |
| Pending dependencies | Evidence of unresolved items | Copy-related validation flags | Dependency register | Isolate blocked work and avoid invented values |
| Implementation gate | Initial and final instructions | No independent authority | Readiness and acceptance criteria | Implement only authorised first-release scope |

## 11. Traceability and QA

### 11.1 Checks completed for this version

| QA check | Result | Notes |
|---|---|---|
| Five original sources identified | PASS | All five source files are listed in the manifest. |
| Major decision families represented | PASS | Journey, copy, UX, conversion, analytics, scope, CRM, security, reliability, email and implementation governance are represented. |
| Material corrections linked to governing records | PASS | Correction register links to decision IDs and source ranges. |
| Pending decisions separated from approved decisions | PASS | Dedicated pending register; proposals are not promoted to approval. |
| External dependencies separated from decisions | PASS | Dedicated dependency register. |
| Implementation authorisation bounded by first-release scope | PASS | Deferred journeys and unapproved workflows remain excluded/inactive. |
| Exact line-level evidence for every decision | PARTIAL | Exact source ranges are supplied for core records; some broad technical records cite section ranges and should be checked against full source context during DOC-004/005 cross-document QA. |
| Every one of the 398 candidate blocks individually dispositioned | NOT CLAIMED | The 398-block preparation ledger is a retrieval inventory, not a validated one-to-one decision list. This register consolidates related evidence into decision families and does not claim all candidates are distinct decisions. |
| Independent second-person review | NOT PERFORMED | No independent reviewer has reviewed this register. |
| Cross-document consistency with final DOC-004 and DOC-005 | PENDING | Those documents have not yet been produced. |

### 11.2 Known limitations and controlled exceptions

1. Some technical decisions are intentionally recorded at principle/direction level because the source itself leaves exact schemas, API contracts, permissions, recovery targets or rendering choices open.
2. A later instruction preserving an approved component is not treated as proof of the original approval event if that event is not present in the source range.
3. Some records cite a bounded source section rather than a single-line statement because the decision is expressed across a sequence of requirements and corrections.
4. Business facts, legal claims, credentials and third-party capabilities remain dependencies, not assumptions.
5. This register is a controlled synthesis of the source record. Where a future source or explicit user decision changes a matter, the register must be versioned and the supersession relationship retained.

### 11.3 Acceptance criteria for user approval

CH-DOC-003 is ready for user review when the user can confirm that:
- The governing decisions and corrections reflect the intended project direction.
- Superseded positions are clearly distinguished from current requirements.
- The first-release scope and exclusions are correct.
- Pending decisions and dependencies are not incorrectly promoted to approval.
- The register does not invent approval actors, dates, business facts or technical commitments.

**Current release status:** APPROVED — CONTROLLED EXCEPTIONS RETAINED.

## 12. Change log

| Version | Date | Change |
|---|---|---|
| 1.0 | 15 December 2026 | Initial formal decision, correction and evolution register constructed from the five original source files and contextual evolution analysis. |
| 1.1 | 15 December 2026 | Approval-status release. Recorded the user's explicit approval; retained all controlled limitations and QA disclosures unchanged. |

## 13. User approval record

- **Review status:** Reviewed by the user; direction accepted.
- **Approval status:** APPROVED.
- **Approver:** User approval recorded in the project conversation.
- **Approval date:** 15 December 2026.
- **Conditions/comments:** Approval confirms the register direction and release as delivered. The controlled limitations in Section 11.2 remain disclosed and are not silently waived. DOC-004 and DOC-005 must preserve and reconcile these limitations where relevant.

---

**End of CH-DOC-003 v1.1 — APPROVED RELEASE**


## 14. Controlled approval clarification

**Approval status:** APPROVED by the user in the conversation following review of CH-DOC-003 v1.0. The approval was explicitly stated before preparation of CH-DOC-004.

**Release:** v1.1 — approval metadata correction. This revision corrects the header metadata to reflect the user approval already granted; it does not alter the substantive decision records.

**Approval record:** User message: 'alright i've reviewed it and the direction looks good, so it is approved'. Recorded 15 December 2026.

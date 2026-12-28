# CH-DOC-004 — Classy Homes Implementation Requirements and Compliance Register

**Project:** Classy Homes — Initial Website, De Rawlings Acquisition Journey, CRM and Growth Intelligence System  
**Document ID:** CH-DOC-004  
**Version:** 1.4  
**Status:** APPROVED — USER APPROVAL RECORDED; CONTROLLED EXCEPTIONS RETAINED  
**Document type:** Controlled implementation requirements and compliance register  
**Prepared:** 15 December 2026  
**Governing inputs:** CH-DOC-001 original source archive; CH-DOC-002 v1.1 APPROVED (1,060 indexed copy records; exact record links to be checked in final cross-document QA); CH-DOC-003 v1.1 (APPROVED); CH-DPS-001 v1.0; CH-PROTOCOL-001 v1.0.

---

## 1. Purpose and authority

This register converts source-backed project instructions and approved decisions into implementation obligations, boundaries and testable acceptance criteria for Bolt. It is the requirements authority for the initial authorised release, subject to the statuses and exceptions recorded here.

It does not replace the original prompts, the exact copy archive, the decision register, or the master execution-control prompt. The five original source files remain the historical evidence base. CH-DOC-003 governs decision status and corrections; CH-DOC-002 governs exact visitor-facing wording; this document governs what the implementation must satisfy.

**Interpretation rule:** A requirement marked approved is an implementation obligation. A direction with detail pending authorises only the settled portion. A dependency is not satisfied merely because a placeholder exists. A pending, deferred, superseded or out-of-scope item must not be implemented as though approved.

## 2. Source manifest and citation convention

| Source ID | Original filename | Source lines | Role |
|---|---|---:|---|
| SRC-001 | `Pasted markdown(20261214-082457).md` | 1–1,477 | Early website/property copy, claims, journey and planning instructions. |
| SRC-002 | `Pasted markdown (2)(2).md` | 1–948 | Initial architecture, journey, page structure and functional requirements. |
| SRC-003 | `Pasted markdown (3)(2).md` | 1–1,072 | Full property-page copy, section architecture and copy-authority instructions. |
| SRC-004 | `Pasted text (4)(1).txt` | 1–5,338 | Consolidated UX, design, conversion, route and implementation corrections. |
| SRC-005 | `Pasted text (5)(3).txt` | 1–3,396 | Technical architecture, data, CRM, security, privacy, integrations, operations and deployment. |

Source locators use `SRC-###:Lx-Ly` and refer to original source-file line numbers. DOC-003 decision references use `D-###`. DOC-002 copy references use `CH-COPY-####` only where the approved archive version and exact record have been verified. The requirement records below cite primary evidence; the cited ranges should be reopened for full context when implementing or resolving a dispute.

## 3. Status, priority and compliance definitions

### 3.1 Requirement status
- **Approved:** Explicitly approved/locked requirement or settled governing direction.
- **Approved direction:** The objective is approved, but implementation detail or technical selection remains open.
- **Pending decision:** Do not implement the unsettled detail until the relevant decision is recorded.
- **External dependency:** Requires business-provided information, account, credential, asset or third-party configuration.
- **Deferred / out of scope:** Must not be activated in this release.
- **Superseded:** Historical requirement no longer governs to the extent stated by DOC-003.

### 3.2 Priority
- **P0 — Release-critical:** Required for safe, correct first-release operation or scope integrity.
- **P1 — Required capability:** Required within the authorised system architecture/release, but may be dependency-gated or sequenced after P0 foundations.
- **P2 — Deferred/conditional:** Capability or workflow that is not to be activated in the initial release without further approval.

Priority does not override status. A P0 dependency remains blocked until its dependency is satisfied; a P2 item does not become authorised because it is technically easy to implement.

### 3.3 Compliance status
- **NOT TESTED:** No implementation evidence supplied yet.
- **PASS:** All acceptance criteria passed with recorded evidence.
- **FAIL:** One or more acceptance criteria failed.
- **BLOCKED:** Cannot be tested or completed because an approval or external dependency is missing.
- **NOT APPLICABLE:** Reason recorded and approved where required.
- **WAIVED:** Explicit authorised waiver with scope, rationale, owner and review/expiry.

No requirement is PASS based on design intent, a generated mock-up, a Bolt assertion, or a successful page render alone. Evidence must demonstrate the specified behaviour.

## 4. Requirements register

### REQ-001 — First-release scope and implementation gate

- **Domain:** Governance / scope
- **Status:** Approved
- **Priority:** P0
- **Requirement:** The first release shall implement only the authorised De Rawlings acquisition journey and connected initial operating-system capabilities. It shall not revive the Seller journey or activate deferred commercial workflows.
- **Source evidence:** SRC-005:L2787-L2803; SRC-005:L2820-L2868; CH-DOC-003:D-001; D-007; D-031
- **Copy linkage:** Not copy-bearing
- **Verification method:** Scope review against route, module and workflow inventory.
- **Acceptance criteria:** Compare every implemented module and route with the authorised first-release scope; Seller journey and unapproved workflows are absent or explicitly disabled.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-002 — Canonical public route set

- **Domain:** Public website / routing
- **Status:** Approved direction
- **Priority:** P0
- **Requirement:** The public journey shall use `/gde`, `/gde/de-rawlings`, and `/gde/de-rawlings/thank-you` as the canonical GDE, property and thank-you routes. Direct access to the property route shall render the same property page without forced GDE entry or a duplicate property page.
- **Source evidence:** SRC-004:L980; SRC-004:L1356; SRC-004:L3862; SRC-004:L4259; SRC-005:L874-L901; SRC-005:L1821-L1839; CH-DOC-003:D-002; D-003
- **Copy linkage:** Not copy-bearing; rendered page copy maps to DOC-002
- **Verification method:** Route tests: direct entry, internal navigation, refresh, canonical metadata, redirect inspection.
- **Acceptance criteria:** All three routes resolve as specified; direct property access works; no forced GDE redirect; no duplicate `/de-rawlings` page is created.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-003 — Optional GDE behaviour

- **Domain:** Public journey
- **Status:** Approved correction
- **Priority:** P0
- **Requirement:** GDE shall be an optional guided decision experience. Visitors shall be able to skip it and access the complete De Rawlings property page directly.
- **Source evidence:** SRC-002:L26; SRC-002:L431-L464; SRC-003:L839-L850; CH-DOC-003:D-002
- **Copy linkage:** DOC-002 COPY-01 to COPY-03 where applicable; exact approved release Copy IDs must be joined at implementation
- **Verification method:** Functional tests for GDE completion, skip action and direct entry.
- **Acceptance criteria:** GDE does not block, force-redirect or degrade direct property-page access; the skip action leads to the canonical property route.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-004 — Fourteen-section property-page structure

- **Domain:** Public website / content architecture
- **Status:** Approved / locked
- **Priority:** P0
- **Requirement:** The De Rawlings property page shall retain all fourteen approved sections in their approved order. UX presentation may be refined, but sections shall not be silently removed, merged or reordered.
- **Source evidence:** SRC-002:L57-L70; SRC-002:L215-L311; SRC-002:L485-L777; SRC-003:L811-L931; SRC-005:L2820-L2836; CH-DOC-003:D-004
- **Copy linkage:** All visitor-facing text must map to approved DOC-002 Copy IDs
- **Verification method:** Structural inspection and section-order test.
- **Acceptance criteria:** All fourteen sections are present and appear in the approved sequence on desktop and mobile.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-005 — Copy fidelity and provenance

- **Domain:** Content governance
- **Status:** Approved / locked
- **Priority:** P0
- **Requirement:** Visitor-facing copy supplied and approved for the first release shall be implemented verbatim from the approved CH-DOC-002 release. Bolt shall not paraphrase, compress, invent, silently omit or substitute wording. Unverified factual/legal/operational claims shall be flagged, not silently edited.
- **Source evidence:** SRC-003:L811-L931; SRC-005:L2820-L2836; CH-DOC-003:D-005; D-025; D-029
- **Copy linkage:** Mandatory exact CH-COPY-ID mapping; see controlled exception CE-002
- **Verification method:** Source-to-render comparison by Copy ID; human content review.
- **Acceptance criteria:** Every implemented copy block maps to a verified Copy ID and matches its approved wording; unverified claims are withheld or visibly held for approval.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-006 — Six location categories

- **Domain:** Public website / location content
- **Status:** Approved correction
- **Priority:** P0
- **Requirement:** The location section shall retain six categories: Education, Healthcare, Shopping, Recreation, Hospitality and Connectivity.
- **Source evidence:** SRC-004:L4209-L4212; SRC-004:L270; SRC-004:L2272; SRC-005:L972; CH-DOC-003:D-006
- **Copy linkage:** Copy/data labels must map to DOC-002 where archived
- **Verification method:** Section content audit.
- **Acceptance criteria:** All six named categories are present; Connectivity is not omitted or merged into another category.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-007 — Primary conversion action

- **Domain:** Conversion / UX
- **Status:** Approved / locked
- **Priority:** P0
- **Requirement:** Book an Inspection shall remain the primary conversion action and receive the strongest visual hierarchy on the public property journey.
- **Source evidence:** SRC-005:L1-L45; SRC-004 design and CTA specifications; CH-DOC-003:D-008
- **Copy linkage:** Use exact approved CTA copy from DOC-002; exact Copy-ID join required
- **Verification method:** Visual hierarchy review and CTA interaction test.
- **Acceptance criteria:** Primary CTA is visually dominant and opens the approved inspection flow; secondary actions do not displace it.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-008 — Distinct WhatsApp and telephone pathways

- **Domain:** Conversion / contact
- **Status:** Approved / locked
- **Priority:** P0
- **Requirement:** WhatsApp and telephone shall remain distinct companion contact pathways, not be conflated with inspection completion or with each other.
- **Source evidence:** SRC-005:L1-L45; SRC-004 CTA/contact specifications; CH-DOC-003:D-009; D-011
- **Copy linkage:** CTA wording and phone label map to DOC-002; destinations are external dependencies
- **Verification method:** Destination validation; mobile and desktop interaction tests.
- **Acceptance criteria:** Each control opens/calls its own confirmed destination and logs its own diagnostic interaction without being misreported as an inspection booking.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-009 — No mobile sticky bottom CTA bar

- **Domain:** Responsive UX
- **Status:** Approved correction
- **Priority:** P0
- **Requirement:** The public website shall not implement a persistent mobile sticky bottom CTA bar.
- **Source evidence:** SRC-004 mobile UX correction passages; CH-DOC-003:D-010
- **Copy linkage:** Not copy-bearing
- **Verification method:** Mobile viewport inspection across supported breakpoints.
- **Acceptance criteria:** No fixed/sticky bottom conversion bar appears on mobile.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-010 — Preserve standalone Speak to Perry placements

- **Domain:** Conversion / contact
- **Status:** Approved correction
- **Priority:** P1
- **Requirement:** Existing standalone “Speak to Perry” placements shall remain where specified; the label shall not be globally renamed as part of a general CTA standardisation.
- **Source evidence:** SRC-004:L1735-L1737; CH-DOC-003:D-011
- **Copy linkage:** Exact label maps to relevant DOC-002 Copy ID
- **Verification method:** Rendered copy comparison and placement review.
- **Acceptance criteria:** Specified standalone placements remain and retain their approved label.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-011 — Five-stage inspection form

- **Domain:** Conversion / form
- **Status:** Approved direction; refinements pending
- **Priority:** P0
- **Requirement:** The primary inspection request shall use the approved five-stage form structure. Proposed field, option and modal refinements shall not be treated as approved unless separately authorised.
- **Source evidence:** SRC-004:L1482-L1678; SRC-005:L1-L45; CH-DOC-003:D-008; D-024
- **Copy linkage:** Form labels, helper text, options and thank-you copy map to DOC-002; proposed elements remain pending
- **Verification method:** Stage-by-stage functional and copy review; validation tests.
- **Acceptance criteria:** Baseline five stages operate as approved; no pending refinement is activated without recorded approval.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-012 — Inspection request persistence

- **Domain:** Backend / lead capture
- **Status:** Approved
- **Priority:** P0
- **Requirement:** A valid inspection submission shall create a persistent authoritative lead/inspection-request record before downstream email, analytics or visitor handoff is treated as successful.
- **Source evidence:** SRC-005:L221-L236; SRC-005:L516-L538; SRC-005:L943-L980; CH-DOC-003:D-018; D-020
- **Copy linkage:** Not copy-bearing
- **Verification method:** Database persistence test; fault-injection tests.
- **Acceptance criteria:** Valid submission creates one durable record; thank-you display alone is not accepted as proof of capture.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-013 — Lead capture failure isolation

- **Domain:** Reliability / integration
- **Status:** Approved / locked
- **Priority:** P0
- **Requirement:** Failure of email delivery or analytics after successful lead creation shall not invalidate, roll back or misrepresent the persisted lead.
- **Source evidence:** SRC-005:L530-L538; SRC-005:L663-L665; CH-DOC-003:D-020
- **Copy linkage:** Not copy-bearing
- **Verification method:** Simulate email and analytics outages after successful lead persistence.
- **Acceptance criteria:** Lead remains persisted and visible to authorised operators; failure is logged separately.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-014 — Duplicate submission protection

- **Domain:** Backend / data integrity
- **Status:** Approved direction
- **Priority:** P0
- **Requirement:** Critical form and service operations shall use appropriate idempotency and duplicate-submission controls without merging distinct people based on shared contact details.
- **Source evidence:** SRC-005:L221-L236; SRC-005:L516-L538; CH-DOC-003:D-015; D-020
- **Copy linkage:** Not copy-bearing
- **Verification method:** Repeat-submit and retry tests; identity-resolution negative tests.
- **Acceptance criteria:** Retries do not create unintended duplicate requests; separate people sharing phone/email remain separate absent verified identity evidence.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-015 — Eight-status De Rawlings lead workflow

- **Domain:** CRM / lead lifecycle
- **Status:** Approved / locked
- **Priority:** P0
- **Requirement:** The De Rawlings lead workflow shall preserve these eight distinct statuses: Request received; Awaiting team confirmation; Inspection confirmed; Inspection completed; Follow-up required; Opportunity progressing; Closed-won; Closed-lost.
- **Source evidence:** SRC-005:L1-L45; SRC-005:L776-L798; CH-DOC-003:D-014
- **Copy linkage:** Admin interface labels are operational UI text; use governed wording
- **Verification method:** Status configuration audit; allowed-transition tests.
- **Acceptance criteria:** All eight statuses exist with exact labels; no status is silently removed, renamed or replaced by the general opportunity pipeline.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-016 — Separate opportunity pipeline

- **Domain:** CRM / pipeline
- **Status:** Approved direction; relationship detail requires specification
- **Priority:** P1
- **Requirement:** The general opportunity pipeline shall remain distinct from the De Rawlings lead lifecycle. The relationship between the two lifecycles shall be explicitly represented; lead status shall not be overwritten by opportunity stage.
- **Source evidence:** SRC-005:L187-L193; SRC-005:L788-L798; CH-DOC-003:D-014; D-031
- **Copy linkage:** Not copy-bearing
- **Verification method:** Data model review and lifecycle transition tests.
- **Acceptance criteria:** Lead lifecycle and opportunity lifecycle are independently represented and auditable.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-017 — Contact identity and merge controls

- **Domain:** CRM / identity
- **Status:** Approved / locked
- **Priority:** P0
- **Requirement:** Phone numbers and email addresses shall not be treated as unique person identifiers. Contact merging shall require verified identity evidence and preserve source records, provenance, merge method and responsible user.
- **Source evidence:** SRC-005:L221-L236; SRC-005:L776-L787; CH-DOC-003:D-015
- **Copy linkage:** Not copy-bearing
- **Verification method:** Negative tests for shared contact details; merge audit test.
- **Acceptance criteria:** Shared email/phone alone never auto-merges records; authorised merge preserves history and provenance.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-018 — Append-only histories and auditability

- **Domain:** Data architecture
- **Status:** Approved direction
- **Priority:** P0
- **Requirement:** The system shall preserve append-only behavioural event and status histories, creation/modification history and audit records for material record changes. Corrections shall not silently erase historical states.
- **Source evidence:** SRC-005:L221-L236; SRC-005:L425-L440; CH-DOC-003:D-018; D-019
- **Copy linkage:** Not copy-bearing
- **Verification method:** Database schema review; before/after history tests.
- **Acceptance criteria:** Status and inspection amendments retain prior values, actor, timestamp and provenance.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-019 — Three-way data separation

- **Domain:** Data architecture / privacy
- **Status:** Approved / locked
- **Priority:** P0
- **Requirement:** Behavioural events, PII-bearing CRM/contact information and operational outcomes shall remain separate data domains connected through explicit identifiers and provenance. Sensitive form responses and contact PII shall not be placed in advertising or general analytics payloads.
- **Source evidence:** SRC-005:L237-L244; SRC-005:L622-L628; CH-DOC-003:D-019; D-028
- **Copy linkage:** Not copy-bearing
- **Verification method:** Schema and payload inspection; analytics network tests.
- **Acceptance criteria:** Separate data domains are identifiable; no contact PII or sensitive form response appears in general analytics/ad payloads.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-020 — Shared identifiers and attribution continuity

- **Domain:** Analytics / attribution
- **Status:** Approved direction
- **Priority:** P1
- **Requirement:** The architecture shall support visitor_id, session_id, journey_id, journey_type, property_id and applicable lead_id/contact_id identifiers. First-touch attribution shall remain immutable; last-touch attribution may refresh. Attribution shall persist across GDE, property page, form, thank-you and CRM records.
- **Source evidence:** SRC-005:L245-L269; SRC-005:L606-L640; CH-DOC-003:D-013; D-019
- **Copy linkage:** Not copy-bearing
- **Verification method:** Journey simulation; attribution record inspection.
- **Acceptance criteria:** Identifiers and source/medium/campaign/ad/creative/motivation/UTM/click-ID data persist as specified without overwriting first touch.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-021 — GDE event compatibility

- **Domain:** Analytics / event governance
- **Status:** Approved / locked
- **Priority:** P1
- **Requirement:** The original eight GDE event names shall be preserved. Additional granular events may supplement them but shall not silently rename or remove the established events.
- **Source evidence:** SRC-005:L606-L640; CH-DOC-003:D-013
- **Copy linkage:** Not copy-bearing
- **Verification method:** Event registry diff and event firing tests.
- **Acceptance criteria:** All eight established event names remain available and fire under their defined conditions.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-022 — Five-second external handoff verification

- **Domain:** Analytics / conversion measurement
- **Status:** Approved / locked with known limitation
- **Priority:** P1
- **Requirement:** External WhatsApp/telephone handoff conversion shall preserve the approved five-second browser-hidden verification rule and its documented limitations. A click alone shall not be reported as a confirmed handoff or offline outcome.
- **Source evidence:** SRC-005:L622-L640; CH-DOC-003:D-012; D-019
- **Copy linkage:** Not copy-bearing
- **Verification method:** Visibility lifecycle tests; event sequence and deduplication tests.
- **Acceptance criteria:** Handoff conversion follows the specified visibility rule; diagnostic click and confirmed conversion remain separate events.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-023 — Consent-aware optional tracking

- **Domain:** Privacy / analytics
- **Status:** Approved direction; legal review pending
- **Priority:** P0
- **Requirement:** Optional analytics and advertising tracking shall respect the visitor consent choice. Optional tracking mechanisms shall not load contrary to the applicable consent state. Consent records shall preserve relevant timestamps and policy versions.
- **Source evidence:** SRC-005:L452-L468; SRC-005:L606-L621; CH-DOC-003:D-028
- **Copy linkage:** Consent interface wording requires approved copy/legal review
- **Verification method:** Consent-state tests, network inspection and record audit.
- **Acceptance criteria:** Optional trackers are blocked when consent is absent/withdrawn as required; consent state and policy version are recorded.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-024 — Authentication and protected admin routes

- **Domain:** Security / authentication
- **Status:** Approved direction
- **Priority:** P0
- **Requirement:** Admin access shall use email/password authentication through a selected supported provider. `/admin` shall be the authentication entry and successful authentication shall lead to `/admin/control-center`. Protected routes and session enforcement shall be server-side.
- **Source evidence:** SRC-005:L301-L325; SRC-005:L746-L752; CH-DOC-003:D-016; D-017
- **Copy linkage:** Not copy-bearing
- **Verification method:** Unauthenticated route tests; session expiry/revocation tests.
- **Acceptance criteria:** Unauthenticated users cannot access protected admin data/routes; successful login routes correctly; session controls operate.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-025 — Two-account model and no self-registration

- **Domain:** Security / account governance
- **Status:** Approved operating direction
- **Priority:** P0
- **Requirement:** The initial operating model shall use the approved two-account Admin/Manager arrangement and shall not expose public self-registration. Further granular permissions and role expansion remain pending unless separately approved.
- **Source evidence:** SRC-005:L304-L325; SRC-005:L327-L355; CH-DOC-003:D-016; D-017
- **Copy linkage:** Not copy-bearing
- **Verification method:** Account inventory and registration-route tests.
- **Acceptance criteria:** Only approved accounts can be provisioned; public self-registration is unavailable; no unapproved role assignments are invented.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-026 — Server-side authorisation and least privilege

- **Domain:** Security / access control
- **Status:** Approved security requirement; granular matrix pending
- **Priority:** P0
- **Requirement:** Privileged operations and record access shall be authorised server-side using least-privilege controls. Hiding interface elements alone shall not be treated as authorisation. Public endpoints shall not expose administrative operations or another person’s lead record.
- **Source evidence:** SRC-005:L327-L368; SRC-005:L369-L404; CH-DOC-003:D-017; D-028
- **Copy linkage:** Not copy-bearing
- **Verification method:** Positive/negative role tests; direct API/object-reference tests.
- **Acceptance criteria:** Unauthorised users cannot read or alter protected records through direct requests; server-side policies enforce access.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-027 — Input validation and public endpoint protection

- **Domain:** Security / application
- **Status:** Approved security requirement
- **Priority:** P0
- **Requirement:** Important validation shall occur server-side. Inspection forms and public APIs shall be protected against malformed input, injection, XSS, CSRF where relevant, mass assignment, oversized requests, spam and endpoint abuse.
- **Source evidence:** SRC-005:L369-L404; CH-DOC-003:D-028
- **Copy linkage:** Form error wording maps to DOC-002 where supplied; do not invent final copy
- **Verification method:** Server-side validation tests and security review.
- **Acceptance criteria:** Invalid and malicious inputs are rejected safely; frontend validation is not the only control; public errors expose no internals.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-028 — Secrets management

- **Domain:** Security / configuration
- **Status:** Approved security requirement
- **Priority:** P0
- **Requirement:** Privileged credentials, service keys and API secrets shall remain server-side, stored in appropriate secret configuration, access-restricted and rotatable. They shall never be hardcoded into source or browser-accessible bundles.
- **Source evidence:** SRC-005:L405-L424; SRC-005:L708-L716; CH-DOC-003:D-023; D-028
- **Copy linkage:** Not copy-bearing
- **Verification method:** Bundle scan, repository scan and environment configuration review.
- **Acceptance criteria:** No privileged secret appears in frontend code, public variables, source repository or browser bundle.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-029 — Privacy and retention governance

- **Domain:** Privacy / data lifecycle
- **Status:** Direction approved; periods and legal detail pending
- **Priority:** P0
- **Requirement:** The system shall support data classification, consent withdrawal, access/correction/deletion requests, controlled archival/deletion and configurable retention. No retention period or legal compliance claim shall be invented before management/legal approval.
- **Source evidence:** SRC-005:L452-L514; CH-DOC-003:D-028
- **Copy linkage:** Privacy notice/consent wording requires approved copy and legal review
- **Verification method:** Data lifecycle workflow tests; policy approval evidence.
- **Acceptance criteria:** Controls exist for the approved policy; retention durations remain configurable/blocked until approved; no unsupported compliance claim is published.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-030 — Inspection scheduling semantics

- **Domain:** CRM / inspection operations
- **Status:** Approved direction
- **Priority:** P1
- **Requirement:** The system shall distinguish requested/preferred inspection dates from confirmed appointments. It shall support confirmation, scheduling, assignment, completion, attendance, outcomes and follow-up as operational states.
- **Source evidence:** SRC-005:L810-L821; CH-DOC-003:D-018; D-031
- **Copy linkage:** Visitor confirmation copy maps to DOC-002
- **Verification method:** Workflow tests with preferred and confirmed date states.
- **Acceptance criteria:** A preferred date is never displayed or reported as confirmed until an authorised confirmation is recorded.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-031 — Transactional email through Resend

- **Domain:** Integration / email
- **Status:** Provider selected; activation dependency pending
- **Priority:** P1
- **Requirement:** Transactional visitor acknowledgement and internal lead notification emails shall be integrated server-side through Resend, with delivery records, failure/retry handling, duplicate prevention and bounce/suppression handling.
- **Source evidence:** SRC-005:L641-L665; CH-DOC-003:D-020; D-023
- **Copy linkage:** Visitor/internal subject lines in DOC-002; exact Copy IDs require approved archive reconciliation
- **Verification method:** Test delivery, failure, retry, duplicate and suppression tests.
- **Acceptance criteria:** Emails use approved templates; secrets remain server-side; email failure does not invalidate lead capture.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-032 — Email destination and subject configuration

- **Domain:** Integration / email
- **Status:** Explicit source values; recipient and sending setup still verify
- **Priority:** P1
- **Requirement:** The internal notification recipient shall be configurable to the source-specified `classyroofing.co@gmail.com` unless the business confirms a change. The source-specified visitor and internal subject lines shall be used from the approved copy archive.
- **Source evidence:** SRC-005:L656-L665; CH-DOC-003:D-023
- **Copy linkage:** DOC-002 contains exact subject assets; join pending release verification
- **Verification method:** Configuration review and test email inspection.
- **Acceptance criteria:** Recipient and subjects match confirmed approved settings; no hardcoded unverified alternative is used.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-033 — Analytics and advertising integration readiness

- **Domain:** Integration / analytics
- **Status:** Approved direction; credentials/provider configuration pending
- **Priority:** P1
- **Requirement:** The system shall provide integration readiness for GA4, Google Ads conversion tracking, Search Console, Meta Pixel and advertising reporting as applicable. Direct API integrations and credentials shall not be assumed available. PII shall be excluded from advertising payloads.
- **Source evidence:** SRC-005:L666-L675; SRC-005:L606-L640; CH-DOC-003:D-019; D-020
- **Copy linkage:** Not copy-bearing
- **Verification method:** Integration configuration audit; consent and payload tests.
- **Acceptance criteria:** Only verified integrations are enabled; no credentials are fabricated; no PII is sent in ad payloads.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-034 — Admin Control Center operating modes and navigation

- **Domain:** Admin / information architecture
- **Status:** Approved architecture direction
- **Priority:** P1
- **Requirement:** The Control Center shall distinguish OPERATE (CRM/business operations) and ANALYSE (Growth Intelligence/campaign analysis) modes and provide the documented navigation areas for overview, CRM, properties, inspections, referrals, transactions, intelligence and administration.
- **Source evidence:** SRC-005:L746-L775; CH-DOC-003:D-016; D-017; D-031
- **Copy linkage:** Admin interface labels; use source wording unless approved copy supersedes
- **Verification method:** Navigation and permission-aware rendering review.
- **Acceptance criteria:** Required modules are represented in navigation; access to each is controlled; no unapproved module workflow is activated.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-035 — CRM records and authoritative data source

- **Domain:** CRM / data architecture
- **Status:** Approved architecture direction
- **Priority:** P1
- **Requirement:** The CRM shall support contact profiles, leads/enquiries, property interests, conversations/activities, notes/documents, acquisition attribution, journey timelines and audit history. Dashboards shall read authoritative operational records rather than create duplicate CRM records.
- **Source evidence:** SRC-005:L176-L220; SRC-005:L776-L787; SRC-005:L841-L850; CH-DOC-003:D-018; D-019
- **Copy linkage:** Not copy-bearing
- **Verification method:** Data model review; dashboard read-only/source-of-truth test.
- **Acceptance criteria:** CRM records have defined ownership and relationships; dashboards do not create competing business records.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-036 — Property and inventory data governance

- **Domain:** CRM / property management
- **Status:** Approved capability direction; factual content dependency
- **Priority:** P1
- **Requirement:** The architecture shall support multiple developments and units, unit-level availability, pricing, occupancy, verification records, media assets and associated marketing pages/journeys. Property facts and availability must carry verification metadata.
- **Source evidence:** SRC-005:L194-L202; SRC-005:L799-L809; SRC-005:L501-L514; CH-DOC-003:D-025; D-026
- **Copy linkage:** Public property copy maps to DOC-002; factual claims require verification
- **Verification method:** Data model and verification metadata review.
- **Acceptance criteria:** Property records distinguish verified from unverified facts; no unverified availability/pricing/claims are published.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-037 — Growth Intelligence five-level structure

- **Domain:** Analytics / dashboard
- **Status:** Approved / locked direction
- **Priority:** P1
- **Requirement:** Growth Intelligence shall preserve five levels: Campaign Performance; Motivation and Creative Performance; Funnel Progression; Individual Lead Profiles; Individual Journey Timeline. Platform metrics and internal outcomes shall remain distinct.
- **Source evidence:** SRC-005:L841-L850; CH-DOC-003:D-019; D-029
- **Copy linkage:** Not copy-bearing
- **Verification method:** Dashboard information architecture and data provenance tests.
- **Acceptance criteria:** All five levels are represented; metric source and operational outcome provenance remain distinguishable.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-038 — Campaign attribution hierarchy

- **Domain:** Analytics / campaign intelligence
- **Status:** Approved direction
- **Priority:** P2
- **Requirement:** Campaign Intelligence shall support the Meta hierarchy Campaign → Ad Set → Ad → Creative → Motivation and the Google hierarchy Campaign → Ad Group → Ad/Asset → Keyword/Search Term → Click ID/Source where available.
- **Source evidence:** SRC-005:L851-L857; SRC-005:L245-L269; CH-DOC-003:D-019
- **Copy linkage:** Not copy-bearing
- **Verification method:** Schema and sample attribution lineage review.
- **Acceptance criteria:** Supported campaign records preserve platform hierarchy and link to applicable journey/lead attribution.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-039 — SEO metadata and technical discovery foundation

- **Domain:** Public website / SEO
- **Status:** Approved direction; page-specific facts require verification
- **Priority:** P1
- **Requirement:** The public website shall support reusable page metadata, canonical URLs, robots directives, Open Graph fields, structured data based only on visible verified content, sitemap, robots.txt, indexability controls and crawlability. Admin/authentication routes shall not be indexed.
- **Source evidence:** SRC-005:L867-L910; CH-DOC-003:D-025; D-029
- **Copy linkage:** Metadata text is content; use approved source values and do not invent claims
- **Verification method:** Metadata inspection, crawler test and structured-data validation.
- **Acceptance criteria:** Public page metadata is present and accurate; admin routes are excluded from indexing; structured data matches visible verified content.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-040 — Accessibility target

- **Domain:** Accessibility / UX
- **Status:** Approved target standard
- **Priority:** P1
- **Requirement:** The public website and Control Center shall target WCAG 2.2 AA, including semantic HTML, keyboard navigation, focus management, accessible forms/dialogs/tables/charts, contrast, reduced motion and non-colour-only status communication.
- **Source evidence:** SRC-005:L585-L604; CH-DOC-003:D-004; D-010
- **Copy linkage:** Not copy-bearing except accessible labels; use DOC-002 for archived visitor wording
- **Verification method:** Automated accessibility scan plus manual keyboard/screen-reader checks.
- **Acceptance criteria:** Critical flows meet documented WCAG 2.2 AA checks; status is not conveyed by colour alone.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-041 — Performance and authentic media handling

- **Domain:** Performance / media
- **Status:** Approved direction; assets dependency pending
- **Priority:** P1
- **Requirement:** The site shall optimise responsive images, lazy loading, appropriate media formats, video delivery, caching and frontend/database performance without compromising image quality or accessibility. Authentic property media shall be used when supplied; otherwise clearly labelled placeholders shall be used.
- **Source evidence:** SRC-005:L539-L556; CH-DOC-003:D-026
- **Copy linkage:** Not copy-bearing
- **Verification method:** Responsive performance and media provenance review.
- **Acceptance criteria:** Media is authentic or clearly labelled placeholder; no fabricated property imagery is presented as real.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-042 — Backup and recovery

- **Domain:** Operations / resilience
- **Status:** Pending decision
- **Priority:** P1
- **Requirement:** The selected architecture shall expose and document available backup and recovery capabilities. Backup frequency, retention, RPO/RTO and recovery ownership shall not be treated as approved until an explicit decision is recorded.
- **Source evidence:** SRC-005:L557-L569; CH-DOC-003:D-022
- **Copy linkage:** Not copy-bearing
- **Verification method:** Provider capability verification and restore test once objectives are approved.
- **Acceptance criteria:** Capabilities are accurately documented; no claim that backups are operational without evidence; unresolved objectives remain BLOCKED.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-043 — Monitoring and observability

- **Domain:** Operations / reliability
- **Status:** Approved direction
- **Priority:** P1
- **Requirement:** Monitoring shall cover application/backend errors, database health, failed form submissions, failed emails, authentication/permission failures, integration outages, slow requests and unusual request volumes while avoiding secrets and unnecessary PII in logs.
- **Source evidence:** SRC-005:L570-L583; SRC-005:L425-L440; CH-DOC-003:D-020; D-028
- **Copy linkage:** Not copy-bearing
- **Verification method:** Monitoring configuration review and simulated fault tests.
- **Acceptance criteria:** Required failure classes are observable; logs do not expose secrets or unnecessary personal data.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-044 — Deployment environments and release controls

- **Domain:** Deployment / operations
- **Status:** Approved direction; environment audit prerequisite
- **Priority:** P0
- **Requirement:** Development, testing/staging and production configuration shall be separated appropriately. Production data shall not be casually copied into development. Deployment shall include migration/rollback planning, release validation, smoke tests and domain/HTTPS/DNS dependency checks.
- **Source evidence:** SRC-005:L692-L744; CH-DOC-003:D-021; D-022; D-030
- **Copy linkage:** Not copy-bearing
- **Verification method:** Environment/configuration audit; migration and rollback rehearsal.
- **Acceptance criteria:** Environment separation and release controls are documented and tested; unverified platform capabilities are not assumed.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-045 — Technical environment verification before provider-specific build

- **Domain:** Platform / architecture
- **Status:** Mandatory prerequisite; provider selection pending verification
- **Priority:** P0
- **Requirement:** Before selecting or relying on Bolt Database, Supabase, serverless functions, authentication or deployment capabilities, the actual project environment shall be inspected and each capability classified as operational, installed/unconfigured, configured/untested, missing, unsupported or externally dependent.
- **Source evidence:** SRC-005:L14-L43; SRC-005 technical environment audit and architecture sections; CH-DOC-003:D-021; D-023; D-030
- **Copy linkage:** Not copy-bearing
- **Verification method:** Read-only environment audit with evidence.
- **Acceptance criteria:** No provider-specific architecture is treated as available until verified in the actual Bolt project.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-046 — Map and contact destination verification

- **Domain:** External integration / content
- **Status:** External dependency
- **Priority:** P1
- **Requirement:** The property map pin, WhatsApp destination and verified telephone route shall use confirmed business-provided values. Coordinates, phone numbers and destination links shall not be invented.
- **Source evidence:** SRC-004:L1735-L1737; SRC-005:L676-L679; CH-DOC-003:D-027
- **Copy linkage:** Contact CTA wording maps to DOC-002; destination values are configuration dependencies
- **Verification method:** Business confirmation and end-to-end destination test.
- **Acceptance criteria:** Each destination matches written confirmation and opens correctly on supported devices.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-047 — Property facts and legal claims verification

- **Domain:** Content / compliance
- **Status:** External approval dependency
- **Priority:** P0
- **Requirement:** Property specifications, price, availability, amenities, title, furnishing, service promises and other factual/legal claims shall be verified by the business and reviewed where legally appropriate before publication.
- **Source evidence:** SRC-001:L452-L494; SRC-004 property verification passages; SRC-005:L501-L514; CH-DOC-003:D-025; D-028; D-029
- **Copy linkage:** Relevant Copy IDs remain preserved but may be held from publication pending fact approval
- **Verification method:** Evidence review and business/legal sign-off.
- **Acceptance criteria:** Each publishable claim has a verification record; unsupported claims are not published as established fact.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-048 — Resilience and graceful degradation

- **Domain:** Reliability / system behaviour
- **Status:** Approved direction
- **Priority:** P1
- **Requirement:** Critical operations shall define timeout, retry, idempotency, duplicate protection, integration-failure handling and graceful degradation. The system shall preserve successful core operations when non-critical downstream services fail.
- **Source evidence:** SRC-005:L516-L538; SRC-005:L680-L690; CH-DOC-003:D-020; D-030
- **Copy linkage:** Not copy-bearing
- **Verification method:** Fault injection for provider outage, connection loss, duplicate submission and retry.
- **Acceptance criteria:** Core lead capture remains correct; failures are logged and recoverable; retries do not duplicate side effects.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-049 — Referral and transaction workflow boundary

- **Domain:** CRM / commercial operations
- **Status:** Capability direction; commercial rules pending
- **Priority:** P2
- **Requirement:** Referral partner/record tracking and transaction records may be architected, but referral rewards/commissions, payment milestones and legal transfer semantics shall not be activated or inferred without explicit business approval. Closed-won shall not imply legal transfer.
- **Source evidence:** SRC-005:L822-L840; CH-DOC-003:D-031
- **Copy linkage:** Not copy-bearing
- **Verification method:** Workflow configuration and negative-scope review.
- **Acceptance criteria:** No commission, reward, payment or legal-transfer workflow is active without a separately approved specification.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

### REQ-050 — AI recommendations and advanced automation deferred

- **Domain:** Analytics / automation
- **Status:** Deferred / out of scope for current release
- **Priority:** P2
- **Requirement:** AI-generated recommendations and advanced marketing automation shall remain deferred and shall not be represented as implemented first-release functionality.
- **Source evidence:** SRC-005:L841-L850; CH-DOC-003:D-007; D-031
- **Copy linkage:** Not copy-bearing
- **Verification method:** Feature inventory and UI/functionality review.
- **Acceptance criteria:** No live AI recommendation or advanced automation feature is exposed as part of this release unless separately approved.
- **Compliance:** NOT TESTED — implementation evidence not yet supplied.

## 5. Requirement-to-decision coverage

| Decision family | Requirements | Governing boundary |
|---|---|---|
| Implementation gate and first-release scope | REQ-001, REQ-049, REQ-050 | D-001, D-007, D-031 |
| GDE, routes and property page | REQ-002–REQ-006 | D-002–D-006 |
| Conversion and contact | REQ-007–REQ-011, REQ-046 | D-008–D-012, D-027 |
| Lead capture, CRM and identity | REQ-012–REQ-018, REQ-030, REQ-035 | D-014, D-015, D-018, D-020 |
| Analytics, attribution and data separation | REQ-019–REQ-023, REQ-033, REQ-037–REQ-038 | D-012, D-013, D-019, D-020 |
| Security and privacy | REQ-024–REQ-029 | D-016–D-017, D-028 |
| Email and integrations | REQ-031–REQ-033, REQ-046 | D-020, D-023, D-027 |
| Admin and operating system | REQ-034–REQ-039, REQ-049–REQ-050 | D-014–D-020, D-031 |
| Accessibility, performance and content integrity | REQ-004–REQ-006, REQ-040–REQ-041, REQ-047 | D-004–D-006, D-025, D-026, D-029 |
| Deployment and resilience | REQ-013–REQ-014, REQ-042–REQ-045, REQ-048 | D-020–D-023, D-030 |

## 6. Copy coordination with CH-DOC-002

1. CH-DOC-002 remains the wording authority for copy assets; this register does not reproduce or rewrite its copy.
2. Every implemented visitor-facing copy block must be mapped to the exact Copy ID in the approved DOC-002 release before launch.
3. The approved DOC-002 v1.1 release is now available as a locally inspectable controlled file and contains 1,060 indexed records. Its record IDs and source text have been mechanically reconciled against the five original source files. Before launch, each visitor-facing implementation placement must still be mapped to the exact selected Copy ID and its item-level approval status; this is a normal implementation-level traceability task, not an unavailable-document blocker.
4. Bolt must use only the approved DOC-002 v1.1 release for copy lookup. The archive's overall approval does not promote individually pending or factually unverified copy items to publication-approved status. Preserve unresolved copy blocks and hold publication until their individual approval/dependency is resolved.
5. The approved archive's availability and source-text integrity are confirmed. Final handoff QA must still verify each copy placement against the precise Copy ID and its item-level status.

## 7. Open decisions, dependencies and controlled exceptions

| ID | Item | Related requirements | Current treatment / closure evidence |
|---|---|---|---|
| CE-001 | Actual Bolt project environment and provider capabilities | REQ-024–REQ-028, REQ-042–REQ-045 | Read-only environment audit first. Verify framework, database, auth, server-side functions, storage, deployment, environment configuration and test tooling. Do not assume Bolt Database/Supabase capabilities. |
| CE-002 | Exact copy-to-placement selection and item-level publication status | REQ-003–REQ-011, REQ-031–REQ-032, REQ-047 | Approved DOC-002 v1.1 is available and source-text integrity has been checked. At implementation and final handoff, map each actual placement to its exact Copy ID and verify that individual item's approval/factual status. |
| CE-003 | Granular role/permission matrix | REQ-025–REQ-026, REQ-034 | Two-account Admin/Manager operating direction is established; granular capability matrix remains pending. Do not invent role appointments or permissions. |
| CE-004 | Backup, retention, RPO/RTO and recovery ownership | REQ-029, REQ-042–REQ-043 | Require explicit management/technical decision and provider capability verification. No invented periods or operational claims. |
| CE-005 | Static pre-rendering and publication workflow | REQ-002, REQ-039, REQ-044–REQ-045 | Not approved until actual environment and publication workflow are verified (D-021). |
| CE-006 | Property facts, price, availability, amenities, title and service promises | REQ-036, REQ-041, REQ-047 | Obtain business verification and legal review where appropriate before publication. |
| CE-007 | Authentic logo, property photos and video | REQ-041 | Obtain authentic approved assets and usage rights; use clearly labelled placeholders until then. |
| CE-008 | Property map pin, WhatsApp number and verified telephone destination | REQ-008, REQ-010, REQ-046 | Obtain written confirmation and test each destination. Do not invent values. |
| CE-009 | Resend API key, sending-domain authentication and production recipient confirmation | REQ-013, REQ-031–REQ-032 | Credentials remain external; verify SPF/DKIM/DMARC and test delivery before activation. |
| CE-010 | Privacy, consent, legal claims and retention policy | REQ-023, REQ-027, REQ-029, REQ-047 | Obtain appropriate legal/management review. Do not invent legal wording or claim compliance without evidence. |
| CE-011 | Inspection form proposed refinements | REQ-011 | Implement baseline only; separately approve each optional field/option/modal refinement. |
| CE-012 | Referral rewards, commissions, payment milestones and transaction semantics | REQ-049 | Keep inactive pending commercial approval and separate specification. |
| CE-013 | AI recommendations and advanced automation | REQ-050 | Deferred; do not implement or represent as active first-release features. |
| CE-014 | Actual account provisioning and named team responsibilities | REQ-025, REQ-034 | Use only the approved two-account model; do not invent people, appointments or access grants. |

## 8. Requirements not authorised for first-release activation

The following are explicitly not authorised merely by their appearance in the architecture:

- Seller journey and broader future buyer/seller journeys.
- AI-generated recommendations and advanced marketing automation.
- Referral reward/commission rules.
- Unapproved payment or reservation workflows.
- Granular role assignments not approved by the business.
- Optional inspection-form refinements not separately approved.
- Any unverified property facts, claims, testimonials, metrics, media or service promises.
- Provider-specific features not confirmed in the actual Bolt environment.

Reusable architecture may be designed where authorised, but it does not itself authorise activation of deferred workflows.

## 9. Release acceptance and compliance gates

A first-release requirement can be considered satisfied only when:

1. Its source locator and governing decision are traceable.
2. Its approved scope and status are respected.
3. Applicable DOC-002 Copy IDs have been verified against the approved release.
4. All acceptance criteria have observable test evidence.
5. Security and privacy tests cover both allowed and denied actions.
6. Data integrity, status history and failure-isolation behaviours are demonstrated.
7. External dependencies are verified or the affected feature is explicitly BLOCKED and excluded from production activation.
8. No deferred or unapproved workflow has been activated.
9. All exceptions have an owner, impact, mitigation and approval where required.

A release must not be represented as fully compliant while mandatory P0 requirements are FAIL or BLOCKED. A controlled exception may be accepted only through an explicit documented decision; it cannot be silently converted into PASS.

## 10. Traceability and change control

- REQ IDs are stable. Do not reuse an ID after removal; mark the record superseded and create a new ID for materially changed obligations.
- Every change must identify the source or decision authorising it, affected requirements, copy links, tests and implementation areas.
- A later prompt does not automatically supersede an earlier requirement; apply the decision-governance rules in DOC-003.
- If source evidence is ambiguous or DOC-003 does not settle a conflict, create a pending decision rather than selecting an interpretation by convenience.
- Implementation deviations must be recorded with rationale, affected acceptance criteria, risk and approval status.

## 11. Internal QA and limitations

### 11.1 Completed checks
- All five original source files were available locally and their full line ranges were included in the preparation source-coverage inventory.
- The register contains 50 stable REQ IDs with domain, status, priority, source evidence, decision linkage, copy coordination, verification method and acceptance criteria.
- All 31 DOC-003 decision families are represented in the requirement-to-decision coverage or explicitly handled as pending/deferred/external dependencies.
- Requirements distinguish approved obligations from approved directions, pending decisions, dependencies and deferred capabilities.
- Acceptance criteria are written as observable outcomes rather than generic statements such as “must work.”

### 11.2 Controlled limitations
- This is a source-backed requirements register, not a verified technical implementation. All compliance states are NOT TESTED.
- The preparation retrieval candidates were not 2,909 independent requirements. Candidate lines were used as retrieval aids; formal records consolidate related obligations into 50 requirement records. This document does not claim every candidate line is a separate requirement.
- Approved DOC-002 v1.1 is now locally available; 1,060 record blocks have been mechanically checked against their source line ranges with zero text mismatches. Exact placement-level Copy-ID selection and item-level publication status remain implementation/final-QA obligations (CE-002).
- The actual Bolt project environment has not been inspected in this document. Provider-specific technical selection remains conditional (CE-001).
- Some requirements are capability-level because the source material does not approve a complete schema/API contract, retention schedule, granular permission matrix, RPO/RTO or provider configuration. These details remain open rather than being invented.
- No independent second-person review is claimed.

### 11.3 QA outcome
**APPROVED — CONTROLLED EXCEPTIONS.** The user approved this requirements baseline on 15 December 2026. Approval does not close the documented exceptions, constitute implementation sign-off, provide a security certification or privacy/legal approval, or prove that any feature is already built.

## 12. Approval record

| Field | Value |
|---|---|
| Document | CH-DOC-004 — Implementation Requirements and Compliance Register |
| Version | 1.3 |
| Production status | APPROVED — CONTROLLED EXCEPTIONS |
| User approval | Approved by user in conversation |
| Approval date | 15 December 2026 |
| Approval scope | Approval of requirements baseline only; does not prove implementation compliance or close external dependencies |

## 13. Change log

| Version | Date | Change |
|---|---|---|
| 1.0 | 15 December 2026 | Initial formal requirements register constructed from five original sources, approved DOC-003 decision register and preparation artifacts. |
| 1.1 | 15 December 2026 | Approval metadata updated following the user’s explicit approval. No requirement content or controlled exceptions changed. |

\n## Approval and controlled-version record

The user explicitly reviewed and approved this register in the project conversation. This v1.2 release corrected the internal version and approval metadata. This v1.3 release closes the obsolete “approved DOC-002 unavailable” exception and clarifies the remaining placement-level copy mapping obligation, based on the now-inspectable CH-DOC-002 v1.1 APPROVED archive. The 50 requirement IDs and their acceptance criteria remain unchanged.

| Version | Date | Change |
|---|---|---|
| 1.0 | 15 December 2026 | Initial requirements register submitted for review. |
| 1.1 | 15 December 2026 | Approval-release filename created; internal metadata was not correctly reconciled. |
| 1.2 | 15 December 2026 | Corrected internal version/status metadata and governing copy-archive reference; preserved requirement content. |
| 1.3 | 15 December 2026 | Reconciled the approved DOC-002 v1.1 archive into the register; closed the unavailable-file exception and retained placement-level Copy-ID mapping as a final QA obligation. |
| 1.4 | 15 December 2026 | Corrected the source locator for REQ-045 from the invalid line-zero range to the actual mandatory operating-instructions passage, SRC-005:L14-L43. No requirement wording or status changed. |

**Approval status:** APPROVED — CONTROLLED EXCEPTIONS. Approval does not mean requirements have been implemented or tested.

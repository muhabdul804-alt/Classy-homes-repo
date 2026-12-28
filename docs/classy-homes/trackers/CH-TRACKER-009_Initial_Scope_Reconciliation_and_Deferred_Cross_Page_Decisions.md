# Initial scope reconciliation and deferred cross-page decisions

Status: Working audit register, not source authority or release approval.
Date: 2026-12-28
Branch: audit/initial-journey-corrections

## Governing approach

The existing GDE, De Rawlings, qualification, CRM and staff workspace implementation is the initial scope. Preserve governed implementation, reconcile against the original source documents and controlled decisions, and do not replace approved public copy with reconstructed language.

Buyer and Seller public journeys remain deferred until the initial scope is complete. Follow the approved package-design dependency sequence for subsequent page implementation. Do not treat package approval as public release authority.

Cross-page decisions found in historical page packages must be extracted and preserved here or in a controlled successor register. Do not implement a cross-page decision on unrelated pages merely because it appears in a package. Record its source, affected surfaces, implementation status and verification evidence. Complete all page journeys first; then implement and verify the deferred decisions across their affected surfaces before final tracking reconciliation.

Final tracking reconciliation will use the live code and runtime evidence, not only source-document claims. The intended dedicated tracking reconsolidation document is not currently available.

## Batch 002 — inspection and staff workflow

| Finding | Evidence | Status |
|---|---|---|
| Unapproved inspection refinements must not be activated | D-024 / inspection source archive | Removed active optional Stage 2 text and close interstitial; pending Stage 4 baseline verification |
| Confirmation reference must survive submission | Inspection modal, redirect and thank-you page | Corrected on branch; runtime verification pending |
| Duplicate capture claim takeover could create competing submissions | submit-lead and claim migration 0009 | Fail-closed claim ownership implemented; unresolved-claim recovery pending |
| Retry keys were generated anew per request | src/lib/leads.ts | Same mounted payload reuses key; refresh persistence remains unresolved |
| Qualification answers are flattened into enquiry interests | submit-lead / CRM schema | Existing data retained; structured model and approved field baseline pending |
| Stale staff status can overwrite another staff update | src/lib/crm.ts | Compare-and-set correction implemented; database transition rules retained |
| Capability lookup initiated during render | LeadStatusControl.tsx | Moved to effect; database remains authorization boundary |
| Manual staff registration uses multiple independent writes | src/lib/crm.ts | Partial-record risk remains; transactional RPC requires design and testing |
| Admin/Manager operational readiness | Existing pages and trackers | Static review incomplete; authenticated role testing required |

## Deferred cross-page register

No new cross-page decision is authorized by this tracker. Existing page-package decisions must be extracted from their authoritative sources before implementation.

Required record fields:
- Decision ID and source/version.
- Decision statement and authority.
- Originating package/page.
- Affected pages, CRM, dashboards, emails, tracking and operations.
- Dependency and implementation sequence.
- Implementation evidence per affected surface.
- Verification status and outstanding exceptions.

## Validation gates

Before final initial-scope reconciliation: inspect the five original source files (including their historical prompts, copies and specifications) and governing DOC-001–005, reconcile each relevant requirement against branch code, and record discrepancies. Existing governing documents and implementation trackers do not replace the original source audit.

After a substantial code batch: lint, typecheck and build. After journey implementation: browser tests. Before release: controlled Supabase migration and role tests, end-to-end verification, tracking reconciliation, operational dependencies and deployment approval.

No tests or live migrations are claimed by this register.

## Batch 003 — transactional capture and operational CRM corrections

| Finding | Branch correction | Remaining verification |
|---|---|---|
| Website claim and CRM capture were separate transactions | Added service-role-only atomic capture wrapper; new claim, lead, enquiry, inspection, structured qualification and claim finalization commit together | Apply migration in controlled environment; concurrent duplicate and rollback tests |
| Historical unresolved claims | New attempts roll back on failure; pre-existing NULL claims remain blocked and are not silently deleted or reassigned | Reconcile each historical claim against actual capture evidence; no automatic release |
| Qualification answers flattened into interests | Added lead-linked structured qualification table with schema version; retained legacy interest records for compatibility | Staff display and source-document reconciliation still required |
| Manual staff registration could leave partial records | Added authenticated transactional RPC with explicit contact.create and lead.create checks, staff-owned idempotency key and optional inspection creation | Role, rollback and retry tests |
| Manual form retry and success state | Stable request key per unchanged payload, reset after success, Manager retains success reference | Browser verification |
| Inspection confirmation could accept incomplete time and obscure stale state | Require date and time; surface database conflict/error and reload inspection list | Browser and role tests |
| Inspection report evidence classification collapsed observations and assessments | Added explicit evidence classification; preserve historical unknowns rather than guessing | Migration and historical-data review |
| Inspection report version race and stale amendments | Lock inspection/report records, enforce unique report versions, reject stale amendments | Concurrent role tests |
| Inspection report timeline note used lead ID as contact ID | Resolve actual contact ID through lead relation | Controlled database test |
| Report success was immediately hidden | Keep success state until staff closes it | Browser verification |
| Server accepted missing qualification answers | Added required-field validation at Edge boundary | Exact source option-set audit remains |

These are branch corrections, not deployment approval. No live migration or test execution is claimed.

| D-015 / REQ-017 identity conflict discovered during governing review | Replaced website capture's single-match contact reuse with candidate-only matching and a distinct new contact; no phone/email-based automatic merge | Shared-contact negative tests and authorised merge workflow audit remain required |


## Batch 004 — governing reconciliation (static evidence only)

### Source inventory and authority

DOC-001 v1.2 §3 confirms **five original source files**, not thirteen separately archived documents. The original materials contain multiple prompt rounds, revisions and specifications. The repository has SRC-001–005 and governing DOC-001–005. This reconciliation uses DOC-003 v1.1 and DOC-004 v1.4 as controlling decision/requirements records, DOC-005 v1.3 as execution control, and original SRC-001–005 as historical evidence. The earlier “13 original documents” wording referred to historical prompts, copies and specifications contained in the source material, not thirteen separately archived source files; no source files are inferred missing.

### Requirement-to-code findings

| Requirement | Static implementation evidence | Reconciliation outcome |
|---|---|---|
| REQ-001 first-release scope | App.tsx exposes GDE, De Rawlings, thank-you and staff routes only | Seller/Buyer public journeys remain absent; no dormant commercial workflow activation observed in route inventory |
| REQ-002 canonical routes | App.tsx and ThankYouPage.tsx | Three public paths match; direct route and refresh require browser test |
| REQ-003 optional GDE | GdePage.tsx skip and CTA both navigate to canonical property path | Static match; browser test pending |
| REQ-004 fourteen sections | PropertyPage.tsx numbered sections 1–14 | Static order present; mobile/render test pending |
| REQ-005 copy fidelity | src/content/gde.ts, property.ts, inspection-form.ts, thank-you.ts | Copy-bearing modules exist; complete DOC-002 Copy-ID/verbatim audit remains open. Do not infer compliance from comments |
| REQ-006 six location categories | PropertyPage.tsx renders S.LOCATION.cards | Verify actual category labels and source Copy IDs in full content audit |
| REQ-007 primary inspection CTA | PropertyPage.tsx opens InspectionModal from hero, inspection and final sections | Static wiring present; visual hierarchy and mobile verification pending |
| REQ-008/046 distinct contact pathways and verified destinations | WhatsApp number null; phone destination in content; map placeholder | WhatsApp remains inactive; telephone and map require external verification before release. Do not treat source comments as current business confirmation |
| REQ-009/010 mobile sticky and Speak to Perry | PropertyPage.tsx | No fixed bottom CTA observed; exact placement and label audit pending |
| REQ-011 five-stage form | InspectionModal.tsx and inspection-form.ts | Five stages present; D-024 proposals not rendered; exact option baseline and full copy status remain to verify |
| REQ-012–014 durable/idempotent capture | submit-lead and migrations 0014/0015 | Branch now uses atomic capture and fail-closed claims; migrations not applied or tested. Historical unresolved claims require evidence-based review; no blind deletion |
| REQ-015 eight lead statuses | leadStatus.ts and database lifecycle migrations | Static status set and transition code present; server/client matrix and stale-update tests pending |
| REQ-016 separate opportunity pipeline | AdminControlCenter.tsx | Opportunity module explicitly dormant; relationship detail remains pending; do not equate Opportunity progressing with opportunity stage |
| REQ-017 contact identity | capture_lead replacement in 0015, identity-key trigger | Candidate-only website capture; merge workflow and shared-contact negative tests pending |
| REQ-018 append-only histories | lifecycle/report migrations | Report amendment locking added; full status, interaction and merge auditability still requires schema/runtime review |
| REQ-019 three-way data separation | tracking.ts, track-event, CRM tables | Separate modules and payload sanitisation exist; network/schema inspection required |
| REQ-020/038 attribution continuity and campaign hierarchy | tracking.ts, track-event | Basic visitor/session/journey and attribution capture present; full hierarchy and immutable-first-touch runtime verification pending |
| REQ-021/022/023 tracking governance | GdePage.tsx, PropertyPage.tsx, tracking.ts, track-event | Event names exist but PropertyPage currently emits some open/enquiry events on close and invokes WhatsApp click tracking during render. Consent handling and five-second handoff remain unverified. Defer corrections to final tracking reconsolidation; do not count clicks as handoffs |
| REQ-024/025/026 staff access | auth.tsx, RequireStaff, role/capability migrations | Found critical defect: readRole rejected Manager unless all Admin-only capabilities passed. Corrected role resolution using shared contact.view and Admin user.manage; sign-in now routes Admin and Manager to their respective workspaces. Server-side permissions remain authoritative; signed-in tests pending |
| REQ-027 public endpoint protection | submit-lead and track-event | Required-field checks exist; exact option allowlists, request limits, abuse controls and malformed-input tests remain open |
| REQ-028/029 secrets/privacy | client env use and tracking consent | Static review does not prove deployed secrets, retention, legal wording or consent network behaviour; controlled environment and policy verification required |
| REQ-030 inspection scheduling | crm.ts confirmInspection, staff pages | Compare-and-set confirmation and date/time requirements present; requested vs confirmed semantics and role tests pending |
| REQ-031/032 email | submit-lead notification queue | Approved subjects/recipient in code; delivery intentionally suppressed pending Resend configuration. No email delivery claim |
| REQ-033 analytics/ad readiness | tracking and SEO modules | No verified external advertising configuration; do not activate or claim readiness without credentials and consent review |
| REQ-034/035 Control Center/CRM | AdminControlCenter, ManagerWorkspace, crm.ts | Initial CRM panels exist; OPERATE/ANALYSE structure, authoritative records, qualification display, full journey timelines and required navigation remain partial |
| REQ-036 property/inventory | Existing database migrations and public content | Unit-level governance, verification metadata and publishable facts need deeper schema review; public facts remain release dependency |
| REQ-037 Growth Intelligence | Admin Control Center comments and dormant views | Five-level dashboard not demonstrated; current tracker cannot substitute for implemented views |
| REQ-039 SEO | seo.ts, public/admin pages | Canonical metadata engine exists; all routes remain noindex for review. Admin sign-in canonical was corrected from /admin/sign-in to /admin. Sitemap/robots/structured-data and launch indexability remain open |
| REQ-040/041 accessibility and media | public/staff components | Dialog lacks demonstrated focus trap/restore and complete keyboard verification; authentic media still external dependency. WCAG and performance require actual tests |
| REQ-042–045 recovery, monitoring, release/environment | migrations, trackers, GitHub branch | No backup/recovery, environment separation, deployment or migration execution claim. Historical tracker results do not validate branch corrections |
| REQ-047/048 facts and resilience | property copy, atomic capture | Fact/legal verification remains external; transactional capture correction exists but outage, rollback and retry behaviour require live tests |
| REQ-049/050 deferred workflows | route and Admin module inventory | No active referral commission, transaction completion or AI workflow observed; preserve explicit boundary |

### Newly identified corrections and unresolved discrepancies

1. **Manager authentication blocker — corrected.** Previous readRole required three Admin-only capabilities and always returned manager:false. Approved Manager accounts could never pass RequireStaff. Role classification now checks shared contact.view and Admin user.manage; sign-in routes each authorised role to its workspace. This is a static correction, not a signed-in pass.
2. **Admin canonical metadata — corrected.** The actual authentication route is /admin, not /admin/sign-in.
3. **Tracking defects — deferred to final tracking reconsolidation.** PropertyPage calls whatsappHrefFor during rendering, producing false click events; accordion close handlers reuse open/enquiry event names. Existing historical test register PASS entries cannot be treated as proof for this branch.
4. **Review-only SEO posture — intentional.** Public pages remain noindex until launch authority. Do not silently enable indexing while fixing metadata.
5. **Source inventory correction.** Five original source files are present per DOC-001. The approved source-file inventory is five; historical prompts and copies remain part of the review evidence.
6. **Historical claims and migrations.** New migration 0015 and all branch changes remain unapplied/untested. Existing unresolved claim rows must be inspected against actual lead evidence during controlled database testing; migration application and rollback verification are also live-test gates.

### Next validation order

1. Finish source-to-code copy, inspection-option, CRM schema, role/RLS and dashboard reconciliation; correct independently authorised discrepancies.
2. Run lint/typecheck/build and migration static checks.
3. Apply migrations only in the authorised non-production environment; inspect historical claim rows without mutating them automatically.
4. Execute concurrency, retry, rollback, identity, staff-role and browser tests.
5. Record exact results against the current branch commit. Historical tests remain historical evidence only.


## Batch 005 — static reconciliation completion / implementation gap register

### Inventory correction and review boundary

The earlier “13 original source documents” wording was imprecise. The approved inventory is five original source files (SRC-001–005), containing the historical prompt/copy/specification material. DOC-001–005 are the five governing documents. This batch reconciles the initial authorised De Rawlings scope against that inventory and current branch code. It is **not** a claim that every historical prompt has been individually implemented, that every acceptance criterion passed, or that the broader website is release-ready.

Authority reviewed: DOC-001 source manifest; DOC-002 v1.1 copy archive and CE-002; DOC-003 decisions D-001–031; DOC-004 requirements REQ-001–050, controlled exceptions and release gates; DOC-005 v1.3 phases and implementation boundaries; original SRC-001–005 relevant public journey, form, CRM, tracking, role and operating specifications.

### Copy reconciliation — static lexical audit

A source-scoped lexical comparison was run over quoted content literals longer than 12 characters in the four public content modules, normalising source Markdown emphasis, whitespace, typographic apostrophes/dashes and escaped Unicode. It is an evidence check, **not** a substitute for exact placement-to-ID selection or rendered DOM review.

| Module | Governing source | Unique substantive literals checked | Source matches | Result |
|---|---|---:|---:|---|
| src/content/gde.ts | SRC-004 / DOC-002 | 50 | 50 | Wording found; GDE item status must still be selected per placement |
| src/content/property.ts | SRC-003 / DOC-002 | 297 | 297 | Wording found; selected records carry “SUPPLIED COPY; EXACT WORDING APPROVAL STATUS NOT FULLY ESTABLISHED” |
| src/content/inspection-form.ts | SRC-004 / DOC-002 | 86 | 86 | Wording found; archive classifies inspection/communication copy as proposed or pending confirmation |
| src/content/thank-you.ts | SRC-004 / DOC-002 | 19 | 19 | Wording found; individual item approval remains a release gate |

Important: source occurrence is not publication approval. CE-002 requires exact Copy ID per rendered placement and individual status verification. The property module header claiming CH-COPY-1001–1032 is not a valid complete mapping: those IDs cover only a small portion of SRC-003 and CH-COPY-1001 is inspection-form-related. The form module’s sequential ID labels are likewise not a verified placement map. Do not use these comments as evidence of REQ-005 compliance. A dedicated placement-to-ID register remains required before publication. Do not rewrite source wording to resolve factual uncertainty; hold unverified blocks for approval.

### Form baseline reconciliation

- D-024/CE-011 explicitly excludes the Stage 2 “Other” details field, Stage 4 proposed option refinements and close-confirmation interstitial from activation without separate approval.
- Current modal renders five stages, Stage 2 choice list without the optional details field, Stage 3 additional question, Stage 4 four questions and Stage 5 preferred arrangements.
- The current content literals match the SRC-004 recommended block, but that block contains proposals as well as baseline wording. Governing D-024 controls activation, not the presence of archived text.
- Exact field/option publication approval and server-side allowlist enforcement remain separate. The Edge function checks presence but does not yet prove every submitted option belongs to the approved baseline. Do not mark REQ-011 or REQ-027 PASS.

### CRM and database reconciliation — material discrepancies

| Area | Static finding | Required treatment |
|---|---|---|
| Lead lifecycle | Eight approved statuses exist in database CHECK and client status module. Compare-and-set client update and server transition trigger exist. | Runtime transition/role tests required; do not infer transition approval beyond governing source. |
| Manager lead updates | Original SRC-005 explicitly permits Manager to update permitted lead statuses and lists “Update Lead Outcome”. Existing seed grants Manager no lead.advance, while trigger requires lead.advance for non-closing transitions. Manager cannot perform this approved operational action. | Correct with a narrowly scoped server-authorised Manager capability for permitted non-closing transitions; retain Admin-only close/reopen. Granular unresolved permissions remain unapproved. |
| Contact identity | Website capture replacement creates distinct contacts and returns candidate count; manual registration also creates distinct contacts. contact_merges table and merged_into exist, but no complete verified-evidence merge RPC/workflow was found. | Preserve candidate-only behaviour. Build authorised, auditable merge resolution only from approved D-015 requirements; no automatic merge. |
| Qualification | Structured lead_qualification_answers added in branch migration 0015; existing CRM staff views do not display it. Legacy enquiry interests retained. | Implement read-only staff display with role-appropriate access and source labels; validate migration and data exposure. |
| Manual registration | Atomic RPC and retry key exist, but approved original specification requires source/channel, property/unit interest, requirements, assignment, next action and follow-up. Current form/RPC captures only a subset. | Complete the authorised structured registration fields and provenance without fabricating attribution. |
| Opportunity pipeline | No opportunities table or independent opportunity lifecycle was found. Admin labels opportunities “unapproved commercial workflows”, which conflates approved architecture with deferred commercial execution. | Correct classification: separate opportunity data architecture is approved direction (REQ-016); detailed relationship and commercial workflow activation remain gated. Implement only the approved foundation and preserve independent lead status. |
| Follow-ups and activity | follow_up_tasks table exists; Manager navigation exposes an activity panel but full approved navigation and authoritative record linkage are incomplete. | Complete initial operational navigation and data-backed views, without adding Admin-only modules to Manager. |
| Inspection reports | Branch migration adds evidence classification, report locking/versioning and stale-amendment rejection. Existing report workflow must be reconciled to approved seven-stage reporting source and original/ amendment preservation. | Complete static stage/field audit and runtime concurrency/role tests. |
| Property inventory | Development/unit/verification tables exist, but seed migration assigns three five-bedroom units and six “available” units while public copy describes six four-bedroom duplexes and unit-level facts/availability remain unverified. | Do not treat seed values as verified. Quarantine/withhold unverified unit facts from publication and reconcile with business-approved evidence before any inventory exposure. No invented correction. |
| Growth Intelligence | Tracking tables exist, but no complete five-level dashboard or campaign hierarchy was found. Admin overview exposes counts, not the approved five-level intelligence architecture. | Build approved read-only foundation after operational CRM reconciliation; keep external platform metrics and credentials gated. |
| Role/access | Two-account allowlist and server capability helpers exist. Manager authentication routing was corrected. Role table grants and RLS require runtime negative tests. | Preserve Admin/Manager separation; no self-registration or extra account provisioning. Manager must not see Growth/Campaign Intelligence or administrative settings. |
| Tracking | Event registry and zero-PII event endpoint exist; client event wiring contains known false click/open-close issues. | Defer event semantics and five-second handoff reconciliation until final tracking reconsolidation; preserve original eight GDE event names. |
| SEO/accessibility | Metadata engine exists and review pages remain noindex. No proof of full sitemap, robots, structured-data validation, keyboard focus management or WCAG 2.2 AA. | Maintain noindex; correct source-authorised metadata/accessibility defects and validate in browser before release. |
| External integrations | Email queue exists with delivery suppressed; WhatsApp destination and property map remain unverified; provider configuration not proven. | Keep inactive or explicitly blocked until verified. Do not claim delivery, destination or production readiness. |
| Recovery/observability | Environment, backup objectives, recovery ownership and deployment capabilities are not evidenced. | Retain CE-001/004/005 and REQ-042–045 as blocked, not silently passed. |

### Static reconciliation disposition

- **Completed:** source inventory clarification; requirement/decision mapping; public route and section structure review; source-scoped copy wording occurrence audit; form baseline/proposal boundary; CRM schema, role, identity, qualification, inspection, tracking, inventory and dashboard gap classification.
- **Not completed by static review:** exact per-placement Copy-ID approval map; factual/property verification; role and database execution tests; migration application/rollback; browser/accessibility checks; integration configuration; final tracking reconsolidation.
- **Implementation sequence after this register:** correct Manager non-closing status capability and staff UI; complete structured manual registration and qualification display; implement verified-evidence contact resolution foundation; complete approved opportunity/CRM and dashboard foundations; resolve source-authorised accessibility/SEO issues; then run lint, TypeScript, build and SQL/static migration checks before controlled live tests.
- **Release posture:** audit branch only; main unchanged; no live deployment, migration or test pass is claimed.


## Batch 006 — Manager progression and staff qualification visibility

| Finding | Correction on audit branch | Remaining verification |
|---|---|---|
| SRC-005 permits Manager to update permitted lead statuses and lists Update Lead Outcome; the original seed omitted lead.advance | Migration 0016 grants Manager lead.advance only. Existing database transition trigger and lead.close restriction remain unchanged. | Apply in controlled environment; verify permitted Manager transitions succeed and closing/reopening fails. |
| Authenticated leads UPDATE was table-wide | Migration 0016 restricts authenticated direct updates to the status column and requires advance or close capability in RLS. Service-role capture and existing server-side workflows are not changed. | Check all branch callers, migration ordering and database privileges; verify authorised status updates and rejected non-status updates. |
| Staff status panel checked only lead.close | LeadStatusControl now checks both advance and close capabilities, enables only permitted actions, and leaves server-side transition validation authoritative. | TypeScript/build and signed-in Admin/Manager negative tests. |
| Structured qualification answers were captured but invisible in staff CRM | Added a read-only, lazy-loaded qualification panel to Admin and Manager lead records. It reads the lead-linked schema-v1 record under lead.view RLS, uses inspection-form field labels, and does not reconstruct missing historical answers. | Verify schema-v1 rendering, no-record behaviour, RLS denial and staff access after migration 0015. |

Source authority: original SRC-005 Manager capabilities; existing CRM lifecycle trigger and capability catalogue; DOC-004 REQ-015/017/024–026. The UI labels are internal staff labels sourced from the form content module; their use does not establish public copy approval. Commits: 72836696aee01e71fbce81f51ffb26da6288d4c6, 51789108bac39518215a38ae93a1d8a8862a6b0c, 2372f7f06280a75c481bca3b5398e9e48720e282, d263ee8b199e6d26bf8357d8f4b191f92f73c907, 1443c35346422a08174d4c3c2d5e9198b45287fd.

No migration, static check, browser test or live test was run in this batch. Next implementation priority remains the authorised manual-registration field and provenance completion, followed by identity resolution and the remaining CRM/dashboard foundations.


## Batch 007 — Manual provenance, identity, opportunities and Growth Intelligence

### Implemented on audit branch
- **Manual registration:** migration 0017 adds lead-linked offline enquiry provenance and operational details. The new authenticated RPC wraps the existing atomic registration, validates the approved manual source categories, records only manually supplied information, and preserves idempotent registration. Staff form now captures source, WhatsApp number, property/unit interest, requirements, assignment reference, next action, follow-up and factual notes. No website session or campaign attribution is invented.
- **Identity:** migration 0018 adds an authorised evidence-recorded merge RPC. It locks both contacts, requires method, evidence reference and reason, preserves original records and prevents automatic or chained merges. Migration 0019 blocks direct authenticated modification of merge pointers and revokes direct manual-registration bypass.
- **Opportunity foundation:** migration 0018 creates independent opportunities and stage history with the seven SRC-005 section 11.5 stages. Lead linkage is optional and unique; no automatic transaction, closure or commercial workflow is created. Only Admin reads are granted; opportunity writes and stage-transition workflow remain unimplemented.
- **Growth Intelligence:** Admin-only read surface added for the five approved levels. Funnel event counts and lead records use existing authoritative data. Campaign metrics, creative attribution and lead-linked timelines explicitly remain unavailable rather than fabricated. Event sample is capped at the latest 1,000; it is not a complete reporting implementation.
- **Manual-registration bypass:** old direct authenticated RPC execution revoked. The detailed wrapper is now the intended authenticated entry point.

### Decisions and remaining gates
- The assignment input currently accepts an account UUID rather than a verified staff picker; the database FK verifies account existence but not operational suitability. Replace with a role-appropriate staff selector before release.
- Manual candidate search and staff candidate-review UI are not yet implemented. The merge RPC records staff-supplied evidence but does not independently verify its external truth; the authorised reviewer remains responsible. Historical identity records remain unmerged.
- Opportunity creation, stage transition history writes, contact/lead relationship rules, CRM navigation and transaction linkage remain pending. The new tables are a foundation, not a completed opportunity workflow.
- Growth Intelligence campaign/creative hierarchy, complete funnel aggregation, individual lead profiles and journey linkage remain pending. Current event counts are explicitly bounded and not conversion rates.
- Existing contact merge records and old leads were not migrated or inferred. No production records were altered.
- Migrations 0017–0019 have not been applied. No TypeScript, lint, build, SQL execution, RLS, signed-in role or browser tests were run. Main remains unchanged.

Commits: a6b31dd1de65fc3c65c74843e48300170b0397e4, b96ce48cb991fbf3f4ee5d3df64998bc200346da, 9837591d313567ccd579ee40358f9994d03721bb, f1c7ec6d4bbc44407cc0a103d6092b9b47fb5ed7, a50d397181c0317ee9e26983c976298c6aba2432, fb8a53e14563f9632d8fbc3a88e1d5be5707a515, bac2b90c454eb462adeb1f97ececd44337920c44.


## Batch 008 — CRM workflow continuation

- Added Admin opportunity creation and progression RPCs, transactional stage history, expected-stage concurrency check, contact/lead relationship validation, and explicit closed-lost action. Added Admin interface and navigation.
- Added Admin verified contact-resolution interface calling the existing evidence-required merge RPC; original contact records remain preserved.
- No automatic opportunity creation, transaction creation or identity merge is introduced.
- The opportunity transition rules are a conservative implementation interpretation of the approved stage list, not an explicitly documented transition matrix. Reconcile against source authority before adoption.
- Remaining CRM work: manual assignment staff picker, automatic candidate discovery/review, follow-up task integration, opportunity stage history display, transaction linkage if separately authorised, complete Growth Intelligence hierarchy and journey linkage.
- No static or live checks performed; migrations 0020 and prior branch migrations remain unapplied. Main unchanged.


## Batch 009 — Pre-test reconciliation boundaries

The follow-up workflow, candidate discovery, opportunity history and manual opportunity stage correction were added on the audit branch. The user explicitly authorised manual correction of opportunity stages, including reopening; this is separate from lead status permissions. Existing evidence establishes Manager lead-status permissions, not Manager opportunity permissions. Opportunity access therefore remains Admin-only pending authoritative role confirmation.

The opportunity pipeline is approved as a distinct CRM data architecture (REQ-016). Transaction completion remains deferred under REQ-049/050; no transaction model, automatic transaction creation or transaction linkage is authorised by this reconciliation. Growth reporting remains limited to actual captured lead sources, lead status history and recorded events. Platform expenditure, creative attribution and full journey linkage require authoritative data sources and verified relationships; they are not represented as completed.

Before live testing: inspect and correct all newly added migrations and interfaces, including staff role verification, opportunity history schema, navigation, and the coexistence of legacy follow_up_tasks and new lead_followups. Run TypeScript, lint, build and migration static checks before applying any migrations. Live testing must use an authorised non-production environment and approved accounts.


## Batch 010 — Follow-up reconciliation

Canonical follow_up_tasks already contains contact and lead linkage, task, due date, assignment and open/done/cancelled status. The parallel lead_followups table added in migration 0021 is replaced by migration 0022, which removes that untested table and redirects the new staff interface/RPCs to the existing canonical table. Historical canonical records are preserved, including contact-only and undated tasks. New interface-created tasks require a lead, authorised staff member and due date. Completion is an atomic open-to-done update. Server checks interaction.record and the authorised staff directory. Migration 0022 must run after 0021; no production deployment is assumed.

Outstanding verification: migration sequencing and rollback, role-based create/complete access, existing task visibility, contact-only historical records, duplicate completion, and UI rendering. The original migration 0021 must not be independently deployed without 0022. Static and controlled live tests remain pending.

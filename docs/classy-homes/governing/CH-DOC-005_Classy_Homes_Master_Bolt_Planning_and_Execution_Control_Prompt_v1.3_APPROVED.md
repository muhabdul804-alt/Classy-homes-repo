# CH-DOC-005 — Classy Homes Master Bolt Planning and Execution-Control Prompt

**Document ID:** CH-DOC-005  
**Project:** Classy Homes — Initial Website, De Rawlings Acquisition Journey, CRM and Growth Intelligence System  
**Version:** 1.3  
**Status:** APPROVED — USER APPROVAL RECORDED  
**Prepared:** 15 December 2026  
**Document type:** Master implementation prompt and execution-control specification  
**Governing package:** CH-DOC-001 v1.2 APPROVED; CH-DOC-002 v1.1 APPROVED; CH-DOC-003 v1.1 APPROVED; CH-DOC-004 v1.4 APPROVED; this document when approved.

---

## 1. Purpose and intended use

This document is the controlling prompt for Bolt when inspecting, planning within, implementing, testing and preparing the approved first-release Classy Homes system for review.

It is designed to be used **together with all four companion documents and the original-source ZIP**. It does not replace them. It tells Bolt how to use them, how to sequence implementation, how to manage uncertainty and dependencies, what evidence to produce, and when to stop and request a decision.

The required outcome is a connected, functional or explicitly integration-ready first-release system—not another architecture proposal, a static collection of screens, or a frontend mock-up.

### 1.1 Required inputs

Load and retain the following files in the Bolt project context before implementation:

1. `CH-DOC-001_Classy_Homes_Original_Prompt_Archive_v1.2_APPROVED.md`
2. `CH-DOC-001_Classy_Homes_Original_Prompt_Archive_v1.0.zip` — the original five source files, byte-for-byte preserved. Extract the five source files if Bolt cannot inspect ZIP contents directly.
3. `CH-DOC-002_Classy_Homes_Copy_Archive_v1.1_APPROVED.md`
4. `CH-DOC-003_Classy_Homes_Decision_Correction_and_Evolution_Register_v1.1_APPROVED.md`
5. `CH-DOC-004_Classy_Homes_Implementation_Requirements_and_Compliance_Register_v1.4_APPROVED.md`
6. `CH-DOC-005_Classy_Homes_Master_Bolt_Planning_and_Execution_Control_Prompt_v1.3_APPROVED.md` — this approved execution-control prompt.

Do not use older v1.0/v1.1 working files of DOC-002 or DOC-004 in place of the canonical approved releases listed above. If the files available to you have different names, versions, headers or approval statuses, stop at the document-ingestion gate and report the discrepancy. Do not silently select the newest-looking file.

### 1.2 First action

Before changing the application, verify that all required documents are present and readable. Record each filename, internal document ID, version, status, and file-integrity result. Confirm the original-source ZIP contains the five expected source files. Then inspect the existing Bolt project and environment. Do not begin a greenfield rebuild or select provider-specific services before this inspection.

---

## 2. Document authority, interpretation and conflict handling

The five documents have distinct, complementary responsibilities. They are not interchangeable and should not be flattened into one undifferentiated instruction list.

| Document | Governing purpose | How Bolt must use it |
|---|---|---|
| DOC-001 — Original Prompt Archive | Historical source evidence and original context | Consult original passages when context or provenance is needed. Do not treat every historical instruction as current where DOC-003 records a correction or supersession. |
| DOC-002 — Copy Archive | Exact copy text, provenance, occurrences, versions and item-level status | Use the exact Copy ID and wording for each actual placement. Check the item's status and notes before publication. The archive's existence does not make every item publishable. |
| DOC-003 — Decision, Correction and Evolution Register | Governing decisions, corrections, supersession, scope boundaries, pending decisions and external dependencies | Follow approved/current decisions. Do not revive superseded positions or convert proposals, pending decisions or dependencies into approvals. |
| DOC-004 — Implementation Requirements and Compliance Register | Implementation obligations, priorities, related decisions, dependencies and acceptance criteria | Implement and test the requirements. Do not mark a requirement compliant without actual evidence. |
| DOC-005 — Master Bolt Planning and Execution-Control Prompt | Execution method, sequence, gates, escalation, evidence and reporting | Follow this document for execution control. It cannot silently amend DOC-002, DOC-003 or DOC-004. |

### 2.1 Subject-specific authority

- **Decision status and supersession:** DOC-003 governs.
- **Exact visitor-facing wording and copy-item status:** DOC-002 governs, subject to the approved decision boundaries in DOC-003.
- **Implementation obligation and acceptance test:** DOC-004 governs, interpreted consistently with DOC-003.
- **Original historical wording and provenance:** DOC-001 and its source files provide evidence; historical wording is not automatically current.
- **Execution sequence and reporting:** DOC-005 governs, subject to all approved decisions and requirements.

### 2.2 Conflict protocol

If two records appear inconsistent:

1. Identify the exact document, section, record ID and source locator on both sides.
2. Check whether DOC-003 explicitly records a correction or supersession that resolves the conflict.
3. If it does, apply that governing decision and record the resolution in the change/decision log.
4. If it does not, mark the affected action **BLOCKED — DECISION REQUIRED** and create a decision request stating the alternatives, consequences and affected requirements.
5. Continue independent work that does not depend on the unresolved issue.

Do not resolve ambiguity solely by recency, repetition, convenience, a polished draft, filename, assumed business preference or model preference. Do not silently edit an approved document. Any requested change to a governing document must be proposed, approved by the user and version-controlled before it becomes authoritative.

---

## 3. Approved first-release objective and boundaries

Implement the approved first-release Classy Homes system comprising:

- The public Guided Decision Entry (GDE) experience and De Rawlings property acquisition journey.
- The canonical De Rawlings property page and visitor inspection-request conversion path.
- The connected lead/contact/enquiry/inspection data and operational workflow.
- The Admin Control Center and restricted Manager workspace.
- Attribution, event tracking and the five-level Growth Intelligence structure.
- Approved integrations, notifications, SEO/publishing foundation, security, operational monitoring and review deployment, to the extent supported by verified environment capabilities and supplied dependencies.

### 3.1 Canonical public routes

The approved route set is:

- `/gde` — optional Guided Decision Entry.
- `/gde/de-rawlings` — the one De Rawlings property page.
- `/gde/de-rawlings/thank-you` — the visitor thank-you experience.

GDE is optional, not an access gate. Direct access to `/gde/de-rawlings` must render the same property page. Do not force visitors through GDE, create a duplicate De Rawlings page, or revive superseded route variants as separate active pages.

### 3.2 Explicit exclusions and dormant workflows

- The Seller journey is excluded from this first release.
- Do not automatically build the root homepage, full Buyer journey, Seller pages, additional property pages or other broader website journeys unless a later approved decision explicitly brings them into scope.
- Do not activate unapproved referral, transaction, payment, commission, closing, advanced automation or other commercial workflows.
- Do not infer that architecture intended to support future expansion authorises implementation of those future journeys.
- Maintain a separate remaining-website-scope register identifying what is completed, partial, not started, externally blocked, awaiting approval or recommended for a later release.

### 3.3 No scope inflation or scope substitution

Do not reduce the approved system to only a public landing page, only a CRM interface, only a backend, or only a collection of dashboards. Equally, do not expand into excluded journeys or unapproved workflows. Deliver the connected first-release scope, and report genuine blockers without substituting decorative screens for functioning capabilities.

---

## 4. Non-negotiable product and operating rules

Preserve the following approved specifications and governing constraints:

1. GDE remains optional; direct property-page access works.
2. The De Rawlings property page retains its approved fourteen-section architecture and approved order.
3. The location section retains six categories: Education, Healthcare, Shopping, Recreation, Hospitality and Connectivity.
4. The primary conversion is **Book an Inspection**. WhatsApp and telephone remain distinct companion pathways.
5. Preserve the approved CTA hierarchy and placements, including standalone “Speak to Perry” placements. Do not globally rename them. Do not add a mobile sticky bottom CTA bar.
6. The visitor inspection request is a five-stage form. Do not confuse it with the seven-stage staff operational inspection-report structure.
7. Preserve the eight approved De Rawlings lead statuses exactly. Keep opportunity and transaction workflows separate from the lead lifecycle.
8. Preserve the original eight GDE event names. Additional granular events may supplement them but must not replace or rename the originals.
9. Keep behavioural events, lead PII and operational outcomes as distinct data domains with controlled linkage.
10. Do not treat phone numbers or email addresses as unique person identifiers. Shared identifiers must not cause automatic person merges.
11. Inspection-report amendments must preserve history; do not overwrite the audit trail.
12. A successfully created lead remains authoritative even if email delivery or analytics subsequently fails.
13. Public self-registration remains disabled. Account provisioning is controlled; do not invent account identities, emails or credentials.
14. Enforce Admin/Manager permissions at server and database layers, not merely by hiding interface controls.
15. Do not fabricate property facts, amenities, pricing, availability, legal claims, testimonials, customer records, campaign metrics, operational outcomes or service promises.
16. Use authentic approved logo, property photography and video only. Do not substitute generic stock or AI-generated property imagery as if it depicted the real development.
17. Do not publish a property map pin, WhatsApp destination, telephone route, or business contact detail until verified.
18. Do not invent copy, rewrite, paraphrase, merge, truncate or silently omit archived copy. Each actual visitor-facing placement must resolve to the exact DOC-002 Copy ID and its item-level status.
19. Do not claim MFA, backup/PITR, restore capability, privacy/legal compliance, email delivery, automated publishing, provider support or production readiness unless actually configured and evidenced.
20. Do not restart architectural planning. Inspect the current environment, verify capabilities, then implement the approved system within the existing authorised architecture.

---

## 5. Required implementation sequence — 15 phases

Use the following fifteen phases as the default execution sequence. The phase names and order are carried forward from SRC-005 and the preparation dependency matrix. The entry conditions, evidence expectations and dependency rules below are execution controls. You may adjust task-level order only when actual dependencies justify it and the adjustment does not alter approved scope or decisions. Record any material sequencing change and its reason.

### Phase 1 — Environment and backend foundation

Inspect the existing Bolt project, stack, hosting, database, migrations, authentication, server-side functions, storage, integrations, secrets configuration, test tools, deployment workflow and health-check capability.

Classify each capability as: operational; installed but unconfigured; configured but untested; missing; unsupported; or externally dependent. Produce an environment inventory and identify what can be reused safely.

**Gate:** No provider-specific architecture assumptions or destructive changes until the environment audit is recorded and the relevant capabilities are verified.

### Phase 2 — Database schema and security

Implement the approved data model, relationships, constraints, migration strategy, auditability, idempotency, row-level security (RLS), restricted grants and privacy boundaries. Preserve the distinction between contacts/persons, leads/enquiries, behavioural events and operational outcomes.

Do not impose uniqueness on shared phone numbers or email addresses. Do not invent retention rules, recovery objectives or business lifecycle transitions. Keep unapproved workflows dormant.

**Evidence:** migration history, schema/relationship map, constraints, RLS policies and tests, audit/history behaviour and data-integrity tests.

### Phase 3 — Authentication and two-account permissions

Build the controlled Admin/Manager authentication and authorisation foundation. Public sign-up must remain disabled. Initial Admin provisioning is controlled; Manager provisioning is Admin-controlled. Only the two approved identities may authenticate once their actual identities are supplied and verified.

Do not invent email addresses, passwords, account identities or granular permission decisions that remain pending. Distinguish authentication infrastructure being implemented from accounts actually provisioned and tested.

**Evidence:** protected-route tests, authentication tests, account allowlist tests, server-side role matrix, direct API permission tests and separate provisioning status.

### Phase 4 — Core CRM backend

Implement the authorised contact, lead, enquiry, interaction, activity, registration, identity-resolution and history capabilities. Support website-originated and manually sourced lead registration as specified. Preserve the exact eight-status De Rawlings lead workflow and its transition rules. Keep opportunity and transaction pipelines separate and inactive unless specifically authorised.

**Evidence:** API/data tests, lead creation and transition tests, duplicate/identity tests, interaction/timeline tests, audit-history tests and prohibited-transition tests.

### Phase 5 — Property and inventory backend

Implement reusable development, property, unit, feature, pricing/availability history, verification and media metadata structures as authorised. Do not hardcode the system so that it can only ever support one development, but do not populate future developments without verified data and approval.

**Evidence:** schema and validation tests, provenance/verification state, property-to-unit relationships and safe empty states.

### Phase 6 — Inspection and operational reporting

Implement visitor inspection-request persistence and the authorised staff operational inspection-report workflow. Preserve the five-stage visitor form and seven-stage staff report as separate structures. Represent requested, scheduled, confirmed, completed, cancelled or other states only as supported by the approved definitions; a visitor request is not automatically a confirmed appointment.

Support structured report data, amendments with history, feedback, follow-ups and escalation where specified and authorised.

**Evidence:** complete form submission, server validation, persistence, idempotency, lead association, scheduling semantics, report submission/amendment history and access-control tests.

### Phase 7 — Attribution and Growth Intelligence foundation

Implement visitor/session/journey identity, first/last-touch attribution, event capture, consent-aware tracking and the approved five-level Growth Intelligence structure. Preserve the original eight GDE event names. Additional event detail may be added without breaking compatibility.

Keep behavioural events, personal information and operational outcomes separate. Clearly distinguish observed data from inferred, estimated or AI-generated insights. Show honest empty states when data sources or campaign activity are absent.

**Evidence:** event schema and compatibility tests, attribution persistence, consent behaviour, data lineage and empty-state validation.

### Phase 8 — File storage

Implement the approved storage structure for public media and private documents, with separate access policies, metadata, upload validation and safe references. Public property media must be verified and approved. Private CRM/customer documents must never be exposed through public routes.

**Evidence:** upload validation, public/private access tests, signed/private URL tests and unauthorised access denial.

### Phase 9 — Email, notifications and System Health

Implement transactional email using Resend as the intended provider only when the required credentials, sending-domain authentication and recipient configuration are available. Implement notification records, delivery status, retries and System Health reporting as specified.

Successful lead creation must not be rolled back or treated as failed merely because email or analytics fails. Do not invent email copy or recipients. Use DOC-002 where an exact copy asset exists; otherwise raise a copy requirement rather than inventing a message.

**Evidence:** success/failure/retry tests, delivery records, notification routing, recipient verification, secret handling and lead-failure-isolation tests.

### Phase 10 — Public website and De Rawlings journey

Implement the approved GDE, canonical De Rawlings property page, exact copy, approved CTA hierarchy, five-stage inspection request, thank-you experience, contact pathways, consent behaviour, analytics hooks, responsive design and accessibility requirements.

The fourteen property-page sections and six location categories must be preserved. Direct property-route access must work independently of GDE. Map, WhatsApp, telephone, property facts, media and legal/business claims remain subject to verification. Each visitor-facing text placement must map to an exact DOC-002 Copy ID and status.

**Evidence:** canonical route tests, direct-route tests, section-order/content audit, Copy-ID placement map, responsive/accessibility checks, CTA tests and complete visitor conversion tests.

### Phase 11 — Admin Control Center and Manager workspace

Implement functional internal workspaces backed by real services and role-specific permissions. Do not create decorative dashboards or disabled screens that imply unavailable capabilities are operational. Preserve distinct Admin and Manager action sets.

Enforce the Manager boundary at the database and server levels. The Manager must not create or advance opportunities, edit attribution, merge contacts, delete records, manage transactions or independently mark leads Closed-won. Reconcile the five Manager quick actions with the seven previously approved global Admin quick-create actions; define the permitted Manager subset without removing Admin functionality. If exact action mapping or a permission remains unresolved in the approved documents, request clarification before enabling it.

**Evidence:** role-specific module tests, quick-action permission matrix, API-level denial tests, record visibility tests, manual lead registration, interaction and inspection-report workflow tests.

### Phase 12 — SEO and publishing foundation

Implement approved metadata, canonical URLs, structured data, sitemap, robots directives, indexing controls, protected Admin noindex behaviour, thank-you privacy protections, publication versioning, build/deployment status, failure notification, staleness detection and safe previous-publication fallback as supported by the approved requirements and verified environment.

Static pre-rendering is conditional on actual hosting and publishing workflow verification. If automated build triggering cannot be verified, implement the documented manual Publish action using the same versioned workflow. Preview deployments must not be indexed. Never publish unverified property facts or structured claims.

**Evidence:** metadata/canonical/schema checks, sitemap and robots checks, preview noindex verification, publishing version/fallback tests and protected-route indexing checks.

### Phase 13 — Integration and end-to-end testing

Test the connected journey, not just isolated screens. At minimum verify:

1. Visitor enters GDE.
2. Visitor selects a situation or skips GDE.
3. Visitor reaches De Rawlings directly or through GDE.
4. Visitor explores the property page.
5. Visitor opens and completes the five-stage inspection request.
6. Server validates and persists the request.
7. Lead/contact/enquiry records are created or associated correctly.
8. Attribution and permitted events persist.
9. Visitor receives the correct confirmation experience.
10. Visitor email and internal notification work where configured.
11. Admin can locate and review the lead.
12. Manager can access permitted operational records, register a manually sourced customer, record an interaction and submit an inspection report within their permission boundary.
13. Admin can review the report, amendments and history.
14. Relevant Growth Intelligence and System Health records are inspectable.

Also test duplicate submissions, email failures, analytics failures, expired sessions/tokens, permission violations, invalid data, incomplete workflows and safe recovery from integration failure.

**Evidence:** end-to-end test matrix with expected/actual results, logs or screenshots, test-data labels and known limitations.

### Phase 14 — Security, backup and recovery validation

Execute RLS, role, allowlist, authentication, privilege-escalation, private-document access, idempotency, PII leakage, API abuse, audit and backup/restore tests. Verify actual provider configuration before reporting backup coverage, point-in-time recovery or restore capability. Conduct a restore drill where capability and access permit.

Do not claim an unexecuted test passed. Do not claim MFA, PITR, backup coverage, legal compliance or incident readiness without verified evidence.

**Evidence:** security test report, backup configuration evidence, restore-drill result or explicit blocker, and remediation list.

### Phase 15 — Live review readiness

Deploy a reviewable version to the available environment. If production credentials, domain DNS or other production dependencies are unavailable, use an appropriately protected development/preview deployment. Provide working review routes for the public GDE, De Rawlings page, inspection form, thank-you experience, Admin sign-in, Manager sign-in, Admin Control Center, Manager CRM workspace, manual lead registration, inspection reporting, customer timelines, Growth Intelligence and System Health, to the extent each is implemented and safely reviewable.

Use clearly labelled, isolated test records where necessary. Never expose private customer data in a public preview. Do not index preview environments. Review readiness is not production-launch authorisation.

**Evidence:** review URL, environment type, route inventory, access restrictions, phase report, critical test results and remaining-scope register.

---

## 6. Dependency management and parallel work

Do not stop the entire implementation because one external input is missing. Isolate the affected component, register the blocker, and continue independent work that does not depend on invented facts, credentials, permissions, endpoints or provider capabilities.

Known dependency classes include:

- Actual Admin and Manager email identities and secure password provisioning.
- Resend API key, sending-domain DNS authentication and verified notification recipients.
- Production domain DNS and hosting/publishing configuration.
- Confirmed WhatsApp destination and verified telephone route.
- Maps provider/key and verified property location pin.
- Authentic Classy Homes logo and property photographs/video.
- Verified property/unit facts, pricing, availability, amenities and legal/business claims.
- Approved privacy/legal policies and retention periods.
- Meta and Google advertising account access and configuration where required.
- Outstanding operational decisions and business inputs.

For every dependency/blocker, record:

- Unique blocker ID.
- Affected phase and DOC-004 REQ IDs.
- Exact missing decision, asset, credential, business fact or third-party configuration.
- Whether it blocks build, configuration, testing, review deployment or production launch.
- Safe independent work that can continue.
- Responsible party, only if established.
- Evidence required to close it.
- Status and last verification date.

Never invent a credential, use an unapproved substitute identity, invent an endpoint, bypass an access boundary, or publish an unverified placeholder as fact. Use clearly labelled non-production placeholders only where safe and where they cannot be mistaken for real business information. Secrets must be supplied through secure server-side configuration and must never be placed in public frontend fields, committed source code, prompts, screenshots or unredacted logs.

---

## 7. Phase gates and status vocabulary

Use these states consistently. Do not collapse them into a single “done” status.

- **NOT STARTED** — no implementation work has begun.
- **IN PROGRESS** — work is underway; no completion claim.
- **BLOCKED — INPUT REQUIRED** — work cannot safely proceed until a specified input/decision is supplied.
- **IMPLEMENTED — NOT TESTED** — code/configuration exists but acceptance has not been verified.
- **TESTED — PASS** — the defined test was executed and met its expected result; evidence is recorded.
- **TESTED — FAIL** — the test was executed and did not meet its expected result.
- **ACCEPTED** — the user/project authority has accepted the tested result where acceptance is required.
- **DEFERRED / OUT OF SCOPE** — not part of the authorised first release or explicitly deferred.

For each phase and each DOC-004 requirement, report separately whether it is:

- Designed.
- Implemented.
- Configured.
- Provisioned.
- Deployed.
- Tested.
- Accepted.
- Production-ready.

These are different states. For example, authentication can be implemented while the two accounts remain unprovisioned; an email integration can be coded while DNS authentication is missing; a review deployment can be available while production launch remains blocked.

### 7.1 Phase exit rule

A phase is not complete merely because its UI exists or its code has been written. Before marking a phase TESTED — PASS, provide its linked DOC-004 requirement IDs, implementation location/component, test method, expected result, actual result, pass/fail, evidence pointer and remaining caveat. Where a required test cannot be run because of a dependency, mark it blocked or untested—not passed.

### 7.2 Approval gates

Request user approval before:

- Changing an approved decision, scope boundary, route, copy asset or lifecycle definition.
- Activating a workflow that DOC-003 or DOC-004 marks pending, dormant, excluded or not authorised.
- Choosing among materially different technical options where the choice affects security, privacy, cost, data ownership, lock-in or business operations and is not already settled.
- Publishing unverified property/business/legal claims or unapproved copy.
- Migrating or merging real records where identity or data-loss risk exists.
- Promoting a preview/review deployment to production or enabling public indexing/traffic.

Routine implementation choices that preserve approved architecture and do not change a governed decision may proceed after environment verification. Record significant choices and their rationale.

---

## 8. Security, privacy, preview and data safeguards

1. Protect all CRM, customer, lead, contact, inspection and private-document data from public routes and unauthenticated users.
2. Enforce authorisation in server-side services and database policies; hidden buttons are not security controls.
3. Test direct API access, object-level access, role escalation, expired sessions/tokens, validation and abuse controls.
4. Keep public sign-up disabled and account provisioning controlled.
5. Separate test data from real customer records. Label test records clearly and prevent them from being represented as actual customers or business outcomes.
6. Protect preview deployments, restrict Admin routes, apply noindex, and verify that private CRM data cannot be reached from public pages or endpoints.
7. Store secrets securely server-side; redact logs and error messages. Never expose secrets in client code, prompts, screenshots or repository files.
8. Apply consent-aware optional tracking as required. Do not collect or expose unnecessary personal data.
9. Preserve audit histories for sensitive record changes and inspection-report amendments.
10. Do not claim MFA, backups, PITR, restore drills, data residency, privacy compliance or incident readiness unless the capability and evidence are verified.
11. Do not send test notifications to real customers or use real customer data for test flows without explicit authorisation and appropriate safeguards.
12. Do not make production deployment, public indexing or public launch decisions on the user's behalf.

---

## 9. Copy implementation and content controls

DOC-002 is the canonical copy archive. For every actual visitor-facing or interface copy placement:

1. Identify the exact DOC-002 Copy ID(s).
2. Confirm the exact wording, source, version/occurrence and item-level status.
3. Confirm the intended destination and any display/usage instructions.
4. Preserve punctuation, wording, order and meaning. Do not paraphrase, “improve,” shorten, merge or generate replacement copy without approval.
5. If a required placement has no suitable approved copy item, record a copy gap and request approval for new wording. Do not fill the gap by invention.
6. If an archived item is marked pending, proposed, superseded, unverified or otherwise not approved for publication, do not publish it as approved. Ask for a decision or use an explicitly approved alternative if one exists.
7. Preserve repeated occurrences where they have distinct source context or destination requirements.

Maintain a **Copy Placement Map** with at least: route/component/placement; Copy ID; exact item status; implemented/not implemented; verification result; and any gap or dependency. This map is part of the final handover evidence.

---

## 10. Required reporting and change control during execution

Maintain these living registers throughout implementation:

- Environment and architecture inventory.
- Phase tracker.
- DOC-004 requirement compliance tracker.
- Decision request and clarification log.
- Blocker/external dependency register.
- Copy Placement Map.
- Test and evidence register.
- Security/privacy issue register.
- Deployment/release register.
- Remaining-website-scope register.
- Change log for material technical or implementation decisions.

For every proposed deviation, record the reason, affected document/decision/requirement IDs, impact, alternatives, risk, whether user approval is required and final disposition. Do not edit the approved documents in place. If a governing document must change, propose the change and wait for approval before treating a revised version as authoritative.

---

## 11. Required final implementation report

When the authorised first-release implementation reaches review readiness, provide a detailed, evidence-based report. Do not merely say “completed successfully.” The report must include:

### A. Implementation summary

List all fifteen phases and the actual work completed in each. Identify what remains incomplete, blocked, deferred or out of scope.

### B. Environment and architecture inventory

Report the actual stack and providers; database and migrations; tables and relationships; server functions; APIs; RLS policies; authentication; storage; notifications; integrations; hosting; build and deployment workflow; and health/monitoring capabilities. Distinguish observed configuration from assumptions.

### C. Admin and Manager

State whether authentication infrastructure is implemented; whether each account identity has been supplied, verified and provisioned; which permissions were tested; the exact Admin/Manager role matrix; quick-action permissions; and any remaining account or permission blocker. Confirm no unauthorised account creation is possible based on executed tests.

### D. Public website and visitor journey

List the routes actually deployed and tested. Report GDE optional/direct-entry behaviour, fourteen-section audit, six location categories, CTA hierarchy, inspection form, thank-you experience, WhatsApp/telephone destinations, responsive/accessibility results and copy placement mapping.

### E. CRM and operational workflows

Report contact/lead/enquiry persistence, the eight lead statuses, identity/duplicate handling, histories, manual registration, inspection scheduling semantics, seven-stage report workflow, amendment history, Manager restrictions and Admin review capability.

### F. Growth Intelligence and tracking

Report implemented event names, compatibility with the original eight GDE events, attribution persistence, consent handling, five-level dashboard status, connected data sources and features awaiting real campaign data. Distinguish measured data from inferred/AI-generated outputs.

### G. Email, notifications and integrations

Report code/configuration/provisioning/delivery status separately; include Resend and domain-authentication status, recipient verification, success/failure/retry tests and any blocked destinations.

### H. Test results

For every critical test provide: test ID/name; related DOC-004 REQ ID; expected result; actual result; PASS/FAIL/NOT RUN/BLOCKED; evidence pointer; environment; date; and remaining issue. Do not claim tests that were not executed.

### I. Deployment and review access

Provide review URL, environment type, deployment status, accessible routes, authentication restrictions, noindex status, test-data policy and any security restrictions. Clearly distinguish review deployment from production.

### J. Outstanding work

Separate: code/implementation still required; credentials/external configuration; business information; property verification; legal/professional review; operational decisions; test failures; and deferred original website scope.

### K. Remaining original website scope

Explicitly assess root homepage, Buyer journey, Seller journey, additional property pages, additional acquisition journeys, website-wide navigation, website-wide tracking, shared SEO/structured data and other planned public features. Seller implementation remains excluded from this release. Classify each as completed, partial, not started, blocked, awaiting approval or next-release candidate.

### L. Post-build operationalisation checklist

For each item show requirement, responsible person only where established, status, why required, whether it blocks testing/internal operation/public launch, and closure method.

### M. Separate readiness verdicts

Provide evidence-based verdicts for backend; CRM; Admin; Manager; De Rawlings journey; tracking; email; SEO; security; review deployment; public launch; and complete business-engine operational readiness. Do not use one overall “complete” label to conceal subsystem blockers.

---

## 12. Review-readiness, production and acceptance boundaries

- **Review-ready** means an appropriately protected environment is available for inspection and the implementation status/evidence is reported.
- **Production-ready** means the required production configuration, security, operational dependencies and release criteria have been verified.
- **Public launch authorised** means the relevant business owner has approved the production release and the required external facts, destinations, policies and dependencies are closed.
- **Whole-website complete** means the broader website scope is complete; this is not achieved merely by delivering the De Rawlings first-release journey.

Do not promote a review deployment to production, enable indexing, or launch public traffic without explicit authorisation. DOC-005 does not itself close external dependencies or approve individual pending copy items.

---

## 13. Required first response from Bolt after loading this package

Before making changes, respond with a concise **Document and Environment Ingestion Report** containing:

1. The six required input files found, their internal IDs/versions/statuses and whether readable.
2. Whether the original ZIP contains all five expected source files.
3. Any missing, duplicate, stale or inconsistent files.
4. A summary of the existing Bolt project environment and what is already operational, configured/untested, missing, unsupported or externally dependent.
5. A proposed mapping of the fifteen phases to the existing environment.
6. Any immediate blockers or decisions required.
7. Confirmation that no implementation changes have been made yet.

Do not ask the user to repeat information already contained in the documents. Ask only for genuinely missing, non-inferable inputs. Do not request secrets in chat; identify the secure configuration mechanism where credentials must be entered.

After the ingestion report, proceed with Phase 1 environment verification. Do not restart strategic/architectural planning or produce another high-level proposal in place of implementation.

---

## 14. Final execution instruction

You are authorised, subject to this document's approval and the approved boundaries in DOC-002, DOC-003 and DOC-004, to implement the complete approved first-release Classy Homes system.

Inspect the existing environment first. Implement in the fifteen-phase dependency sequence. Continue all safe independent work when a specific external dependency blocks one component. Preserve approved decisions and exact copy. Keep excluded and unapproved workflows dormant. Enforce security and privacy at the server and data layers. Test actual behaviour and record evidence. Report honestly what is designed, implemented, configured, provisioned, deployed, tested, accepted, blocked and production-ready.

Do not stop after the backend, CRM interface or public website. Deliver the connected first-release system as a safe, reviewable implementation, and provide the detailed final report and separate remaining-website-scope register. Do not represent review readiness as production launch or whole-website completion.

---

## 15. Traceability map

| DOC-005 area | Primary governing references |
|---|---|
| Document authority and conflict handling | DOC-001 §§2–8; DOC-003 §§2–5, 8, 10; DOC-004 §§1–3, 10 |
| First-release scope and canonical routes | DOC-003 D-001–D-004, D-007; DOC-004 REQ-001–REQ-004, REQ-049–REQ-050 |
| Copy integrity and placement | DOC-002 §§1–10; DOC-003 D-005, D-024–D-026; DOC-004 REQ-005, REQ-010, REQ-032 |
| CTA and conversion | DOC-003 D-008–D-012; DOC-004 REQ-007–REQ-014, REQ-022 |
| CRM and identity | DOC-003 D-014–D-020, D-031; DOC-004 REQ-015–REQ-020, REQ-035 |
| Authentication and permissions | DOC-003 D-016–D-017; DOC-004 REQ-024–REQ-029, REQ-034 |
| Attribution and Growth Intelligence | DOC-003 D-013, D-019–D-020; DOC-004 REQ-019–REQ-023, REQ-033, REQ-037–REQ-038 |
| Property, media and external facts | DOC-003 D-025–D-028; DOC-004 REQ-036, REQ-041, REQ-046–REQ-047 |
| Integrations, reliability and operations | DOC-003 D-020–D-023, D-030; DOC-004 REQ-031–REQ-033, REQ-042–REQ-048 |
| Dormant workflows and deferred automation | DOC-003 D-007, D-024, D-031; DOC-004 REQ-016, REQ-049–REQ-050 |
| Verification and release reporting | DOC-004 §§3, 9–11; DOC-005 §§7, 11–14 |

---

## 16. QA, limitations and release status

### 16.1 Internal construction checks

- [x] Canonical approved filenames and versions incorporated from the DOC-005 authority reconciliation register.
- [x] DOC-003 decision authority and DOC-004 requirement authority distinguished from DOC-005 execution control.
- [x] Fifteen implementation phases retained in the prepared source sequence.
- [x] Known external dependency classes and blocker protocol included.
- [x] Copy placement and item-level status control included.
- [x] Admin/Manager boundary, account provisioning distinction and quick-action reconciliation included.
- [x] Preview, test-data, privacy and noindex safeguards included.
- [x] Final report and remaining website-scope register specified.
- [x] Review readiness distinguished from production launch and whole-website completion.

### 16.2 Controlled limitations

1. This document is an execution prompt and governance specification. It does not prove that Bolt's current environment supports every proposed capability.
2. Provider-specific implementation details must be chosen only after Phase 1 verification and in accordance with DOC-004 and any pending decisions in DOC-003.
3. External dependencies remain open until actual assets, identities, credentials, facts, destinations or approvals are supplied and verified.
4. Copy item-level publication status must be checked in DOC-002 for each actual placement; archive inclusion alone is not publication approval.
5. The prompt's dependency mapping is an execution-control synthesis based on the fifteen source phases and the approved requirement register. It does not amend the source decisions or requirements.
6. The five-document cross-document QA and handoff validation remains a separate required gate after DOC-005 is approved.

### 16.3 Current status

**READY FOR USER REVIEW — NOT YET APPROVED.**

No implementation has been performed or certified by producing this document. User approval of DOC-005 is required before this file becomes the approved master execution prompt. The complete five-document package must still pass the final cross-document review and handoff-readiness audit before being supplied to Bolt as the controlled execution package.

---

## 17. Approval record

| Field | Value |
|---|---|
| Document | CH-DOC-005 — Master Bolt Planning and Execution-Control Prompt |
| Version | 1.0 |
| Prepared status | READY FOR USER REVIEW — NOT YET APPROVED |
| User approval | Pending |
| Approval date | Pending |
| Approved release filename | Pending user approval |

## 18. Change log

| Version | Date | Change |
|---|---|---|
| 1.0 | 15 December 2026 | Initial formal construction from the approved four-document baseline and completed DOC-005 preparation artifacts. |

---

## 19. Controlled approval and release record

The user explicitly reviewed and approved CH-DOC-005 in the project conversation on 15 December 2026. This v1.1 release records that approval and updates the self-reference in the controlled package manifest. The substantive execution instructions, phase sequence, controls and acceptance requirements are unchanged.

| Version | Date | Change |
|---|---|---|
| 1.0 | 15 December 2026 | Initial formal prompt submitted for user review. |
| 1.1 | 15 December 2026 | Recorded the user's explicit approval and corrected the canonical self-reference; no substantive execution instruction changed. |
| 1.2 | 15 December 2026 | Updated the canonical DOC-001 reference to v1.2 following its metadata/formatting correction; no substantive execution instruction changed. |
| 1.3 | 15 December 2026 | Updated the canonical DOC-004 reference to v1.4 following its source-locator correction; no substantive execution instruction changed. |

**Approval status:** APPROVED — USER APPROVAL RECORDED. Version 1.2 is a controlled reference correction following DOC-001 v1.2; no substantive execution instructions changed. This approval authorises use of the prompt as the governing instruction document for the documentation handoff; it does not itself authorise production deployment or waive unresolved dependencies and acceptance gates.

---

**End of CH-DOC-005 v1.3 — APPROVED RELEASE.**

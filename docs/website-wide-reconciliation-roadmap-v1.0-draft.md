# Classy Homes — Website-Wide Reconciliation Roadmap

**Document ID:** CH-WRR-001  
**Version:** 1.0 — Working Draft  
**Status:** Controlled execution framework; not approval to change source copy, routes, operations, production configuration or launch state.  
**Created:** 29 December 2026

## 1. Purpose

Reconcile the complete Classy Homes website as one governed customer-acquisition and service-delivery system. Establish traceable authority for page ownership, approved copy, routes, customer journeys, conversion, tracking, backend behaviour, Control Center responsibilities, cross-page dependencies and release readiness.

The final integration output is **CH-DEC-001**. This roadmap does not replace page packages or grant implementation, publication, operational or launch authority.

## 2. Existing roadmap and authority

No standalone website-wide reconciliation roadmap was found in the retrieved history. The closest previously agreed workflow was:

**Approved package → Implementation → Source reconciliation → Batched verification → Fix genuine failures → Record dependencies → Move forward.**

The latest located cross-page governance source is the **Working Cross-Page Decision Register v0.4**, preserving WCD-001 onward. It explicitly requires reconciliation against page packages, the original thirteen source documents and shared system specifications before producing CH-DEC-001.

Apply this source precedence:
1. Explicitly approved and locked standalone source documents and page packages, within their recorded scope.
2. Approved project-wide decisions and source specifications, once version and authority are verified.
3. Approved implementation and QA specifications within their scope.
4. Working Cross-Page Decision Register v0.4, preserving WCD identifiers and recording each status.
5. Reviewed drafts, historical research and session logs as evidence, not automatic authority.
6. Current code, database and deployment as implementation evidence, not proof of business approval.

Where sources conflict, preserve both, record the exact discrepancy and impact, propose a resolution and obtain the required approval. Never silently condense or reconstruct approved copy.

## 3. Non-negotiable controls

- Preserve complete reviewed drafts and approved standalone sources; reconcile cumulative packages paragraph-by-paragraph and table-by-table.
- Use approved public copy verbatim. Label new copy as draft until approved.
- Preserve customer decision ownership, suitability review and honest redirection.
- Keep Buyer, Seller, Contact, GDE/De Rawlings and general enquiry journeys distinct.
- Separate acquisition attribution from CTA-origin context; keep visitor, session, event and lead identities distinct; exclude PII and sensitive assessment answers from analytics.
- Do not publish unverified listings, prices, availability, reviews, proof, capabilities or operational promises.
- Keep QA and production separate. CI success is not live production verification.
- Preserve approved GDE routes unless controlled reconciliation authorises change.
- Maintain source, discrepancy, decision, dependency and evidence registers.

## 4. Phased reconciliation roadmap

### Phase 0 — Baseline and evidence freeze
Record branch/commit, open PRs, CI, deployments and environments. Inventory routes, page components, content, assets, forms, edge functions, migrations, RLS, Control Center modules and tracking. Inventory all approved packages, standalone sources, original thirteen documents, system specs, registers and historical decisions. Identify missing, duplicated, superseded or inaccessible sources.

**Outputs:** baseline manifest; source inventory; code/system inventory; known-state report.

### Phase 1 — Source authority and document integrity
Build a source-to-decision matrix (ID, version, status, owner, scope, controlling sections, dependencies and implementation references). Compare cumulative packages with standalone sources in full and in order. Reconcile Buyer v1.0, Seller v1.0, Services locked package, Contact package, Homepage decisions, GDE/De Rawlings archive and applicable systems/QA specs. Reconcile WCD-001 onward in register v0.4 without renumbering or silently overwriting.

**Outputs:** authority matrix; package integrity report; discrepancy register; WCD status register.

### Phase 2 — Page ownership, scope and exclusions
Document purpose, audience, entry points, source authority, CTA ownership, form ownership, next step, thank-you state, tracking, dependencies and exclusions for:
- Homepage
- Services
- Buyer
- Seller
- Properties and property-detail/listing journeys
- GDE
- De Rawlings
- Contact and Contact Assessment
- About
- Thank-you/confirmation pages
- Control Center, CRM, Growth Intelligence and shared systems

Ensure pages do not absorb each other's roles. Seller must not inherit Buyer inventory/qualification. Buyer Assessment remains distinct from Contact, Seller and De Rawlings. Properties listing cards are not Buyer situation-recognition cards.

**Outputs:** page ownership matrix; scope/exclusion matrix; cross-page link map.

### Phase 3 — Canonical routes and customer journeys
Create a route register with canonical path, owner, source authority, entry/destination, redirects, canonical/noindex state, analytics identity and conversion owner. Trace each journey from entry through CTA, form stages, review/edit, submission, confirmation and staff follow-up. Test direct entry, refresh, back/forward, internal links, redirects and parameter/origin preservation.

The user has reconfirmed that the approved GDE route architecture remains `/gde` → `/gde/de-rawlings` → `/thank-you`. The proposed `/properties` route and Properties page work are deferred; do not implement `/properties` or move GDE/De Rawlings beneath it. WCD-060–067 do not authorise a route change. Reconcile the current implementation's `/gde/de-rawlings/thank-you` route against the approved `/thank-you` destination and record any required correction before changing it.

**Outputs:** canonical route register; journey maps; redirect decision record; route/conversion ownership matrix.

### Phase 4 — Copy, positioning, claims and evidence
Compare rendered public copy with controlling sources section-by-section and CTA-by-CTA. Reconcile Solution, Convenience and Experience while distinguishing identity positioning from transaction-risk management and the Transaction Assurance Framework. Verify service promises, process descriptions, proof, testimonials, property facts and operational statements against named sources and owners. Verify Google review provenance and permissions. Block unsupported claims rather than filling gaps.

**Outputs:** copy-diff register; approved/proposed/blocked content map; claims/evidence register; media provenance register.

### Phase 5 — Conversion, forms and notifications
Map each form's purpose, owner, questions, conditional logic, validation, answer persistence, review/edit step, privacy wording, secure endpoint, idempotency, confirmation and failure states. Reconcile primary conversions versus secondary actions and avoid duplicate conversion counting on thank-you views. Verify notification recipients, templates, provider configuration, retries/outbox, delivery evidence and staff ownership. Keep Buyer-specific two-email and booking decisions within Buyer scope. Document every gated submission and activation condition.

**Outputs:** form inventory; conversion dictionary; notification matrix; activation-gate register; journey test cases.

### Phase 6 — Property inventory and Control Center
Identify authoritative property/unit records, media, status, availability model, lifecycle transitions and audit trail. Verify active/sold views and details use only verified authorised data. Reconcile Control Center roles, capabilities, responsibilities and server-enforced permissions. Ensure public data matches Control Center state. Do not invent or seed fake public listings. Confirm approved property-detail routes before connecting to GDE.

**Outputs:** property data dictionary; lifecycle/state matrix; role-permission matrix; inventory/public-view reconciliation.

### Phase 7 — Tracking, analytics, CRM and systems
Reconcile page events into a global event dictionary and conversion definitions. Map acquisition attribution separately from CTA origin and define visitor/session/event/lead boundaries. Verify consent gating, withdrawal cleanup, minimisation, retention and PII exclusions. Map submissions and lead states to CRM, ownership, follow-ups and reporting. Reconcile QA/production provider configuration, secrets, allowed origins, anti-abuse, email and webhooks. Verify dashboard definitions and prevent double-counting.

**Outputs:** event dictionary; attribution matrix; CRM field/lifecycle mapping; environment checklist; dashboard metric definitions.

### Phase 8 — Technical, security and accessibility QA
Run typecheck, lint, build, unit/integration tests and page browser regressions. Test routes/links, responsive layouts, keyboard operation, focus, screen readers and WCAG contrast/axe. Test authentication, role boundaries, RLS, server-enforced transitions, endpoint validation, abuse controls, idempotency and data exposure. Test empty/loading/error/unavailable/stale/success states. Run controlled end-to-end journeys and verify database effects, notification outbox/delivery and analytics. Log reproducible failures, owners and evidence; fix or formally gate deviations.

**Outputs:** consolidated QA report; accessibility/security evidence; defect/retest log; accepted-deviation register.

### Phase 9 — CH-DEC-001 integration and approval
Integrate source authority, routes, page ownership, conversion, tracking, systems, operational dependencies and QA criteria into CH-DEC-001. Append source inventory, page matrix, route register, WCD disposition, discrepancy log, dependencies and test evidence. Preserve WCD identifiers and cross-reference every disposition. Obtain named business/legal/privacy/operational/route approvals. CH-DEC-001 requires explicit controlled approval; this roadmap is not that approval.

**Outputs:** CH-DEC-001; reconciled WCD disposition; approval record; implementation/release backlog.

### Phase 10 — Release readiness and production verification
Reconcile unique commits across implementation branches and main. Run full CI on exact merge candidate. Verify production secrets, URLs, allowed origins, Supabase project, RLS, email, anti-abuse and consent independently of QA. Run controlled live smoke tests across routes and conversions. Verify deployment version, logs, database effects, notifications and monitoring. Keep launch blocked where legal approval, consent, inventory accuracy, operational ownership or delivery dependencies remain unresolved.

**Outputs:** merge reconciliation; production configuration sign-off; live smoke-test evidence; release decision and outstanding gates.

## 5. Registers to maintain

1. Source authority/document inventory.
2. Page ownership, scope and exclusions.
3. Canonical routes and redirect decisions.
4. Customer journeys and conversion ownership.
5. Copy and claims discrepancies.
6. Property inventory, lifecycle and permissions.
7. Tracking, attribution, consent and CRM mapping.
8. Dependencies and approval gates.
9. Defects, QA evidence and accepted deviations.
10. WCD disposition and CH-DEC-001 traceability.

Every record needs a unique ID, source/evidence, affected page/system, status, decision owner, action, dependency and closure evidence.

## 6. Exit criteria

Reconciliation is complete only when every page/system has an owner and controlling source; approved package content and rendered copy are reconciled; canonical routes and journeys are documented; WCD decisions have traceable dispositions; conversion, consent, attribution, CRM and notifications are consistent; property data and permissions are evidenced; critical QA passes or deviations are approved; unresolved dependencies are assigned; CH-DEC-001 is explicitly approved; and production release is separately authorised and verified.

## 7. Immediate execution order

1. Complete the current CI rerun and close the remaining browser/accessibility failure.
2. Freeze and record the exact repository baseline.
3. Assemble the authoritative source inventory and verify page packages/source documents.
4. Build page ownership and route matrices.
5. Reconcile Properties/GDE routes and inventory decisions.
6. Reconcile each page's copy, CTA, form and confirmation against its approved package.
7. Reconcile shared tracking, CRM, Control Center and notifications.
8. Execute cross-page QA and produce CH-DEC-001 for controlled review.

**Control note:** This document records the reconciliation workflow. It does not authorise publication, route changes, submission activation, provider activation, production changes or campaign launch.

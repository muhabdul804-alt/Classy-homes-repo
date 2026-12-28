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

Before final initial-scope reconciliation: inspect the original 13 source documents and governing DOC-001–005, reconcile each relevant requirement against live code, and record discrepancies. Existing five governing documents and implementation trackers do not replace the original source audit.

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

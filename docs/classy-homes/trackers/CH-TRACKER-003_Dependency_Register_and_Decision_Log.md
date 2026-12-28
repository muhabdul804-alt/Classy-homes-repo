# CH-TRACKER-003 — Dependency Register and Decision Log

Combined register of open dependencies and recorded implementation decisions.
Dependencies never block; decisions record what was actually built and why,
with the authority relied on. No invented facts, credentials or copy.

## Part A — Dependency register

| # | Dependency | Blocks | Owner | Status |
|---|---|---|---|---|
| D-01 | Verified WhatsApp destination number | WhatsApp CTAs render disabled; full handoff verification (REQ-022 live test) | User | NOT SUPPLIED |
| D-02 | Resend API key + sending-domain authentication (SPF/DKIM/DMARC) + verified recipients | REQ-031/032 email dispatch; notification emails | User | NOT SUPPLIED |
| D-03 | Verified map pin coordinates (De Rawlings) | Map section placeholder replaced | User | NOT SUPPLIED |
| D-04 | Authentic logo and property media | Media slots; storage activation (Phase 8 outputs) | User | NOT SUPPLIED |
| D-05 | Admin and Manager account email identities | authorized_accounts seeding for real staff | User | NOT SUPPLIED |
| D-06 | Verified property facts / availability claims | Publication of facts and structured data beyond neutral organisation schema | User | NOT SUPPLIED |
| D-07 | Approved privacy/legal wording and retention decisions | REQ-029 completion | User | NOT SUPPLIED |

## Part B — Decision log (implementation decisions taken this build)

| # | Decision | Authority relied on | Date |
|---|---|---|---|
| DEC-01 | Dedupe claims implemented via lead_submission_claims atomic upsert (ignoreDuplicates) because supabase-js edge-function client lacks chained .onConflict(); verified live with duplicate returning same reference. | Continuation authorisation P1; REQ-014 | This session |
| DEC-02 | track-event consent denial value written as 'denied' to satisfy the DB CHECK (unknown/granted/denied); 'not_granted' was the root cause of "Tracking unavailable". | REQ-023; SRC-005 consent rules | This session |
| DEC-03 | Ad-hoc lead-trigger fix captured as replay-safe migration 0010: history write moved out of the transition trigger into log_lead_creation AFTER INSERT trigger. | Continuation authorisation P2 | This session |
| DEC-04 | Legacy 12 schema_migrations rows left in place. The legacy migration FILES are absent from disk, so the legacy chain is unreplayable and its history rows are orphaned metadata. No reset without explicit user approval (P4 constraint). | Continuation authorisation P4 | This session |
| DEC-05 | Manager quick actions limited to the five defined in SRC-005 (Add Customer, Register Lead, Record Interaction, Submit Inspection Report, Update Lead Outcome). | SRC-005 2566–2571 | This session |
| DEC-06 | The "seven global Admin quick-create actions" are NOT implemented because they are not defined anywhere in the archived documents. Recorded as an open decision, not invented. | Standing rule: never invent; stop and ask on conflicts | This session |
| DEC-07 | SEO stays noindex sitewide (index.html meta, per-route usePageMeta, robots.txt disallow-all) until launch authorisation; sitemap prepared but inactive. | Phase 12; REQ-039; DOC-005 §12 | This session |
| DEC-08 | Inspection report submission performs no automatic lead-status change; statuses move only through explicit, capability-checked transitions. | SRC-005 inspection semantics; DOC-004 REQ-030 | This session |

## Part C — Open decisions awaiting the user

| # | Question | Why it is open |
|---|---|---|
| Q-01 | Whether to reset/remove the 12 legacy rows in supabase_migrations.schema_migrations | Destructive history operation; explicit approval required (P4). |
| Q-02 | Definition of the "seven global Admin quick-create actions" | Not specified in any archived document; cannot be built without invention. |
| Q-03 | Granular Admin/Manager permission matrix (CE-003) | Pending from DOC-004 §7; current capabilities are the seeded allowlist. |
| Q-04 | Copy items marked pending in DOC-002 | Per-item approval required before publication (CE-002). |

# Classy Homes — QA migration and security reconciliation

**Date:** 30 December 2026  
**Branch:** `implementation/remaining-website-pages`  
**Environment:** Classy Homes QA only  
**Status:** Evidence checkpoint; production migration and activation remain blocked.

## 1. Repository-to-QA migration mapping

Matching uses the semantic migration-name suffix, not version equality. A match confirms history correspondence only; it does not prove SQL byte equality or replayability.

| Repository path | Applied QA version |
|---|---|
| `supabase/migrations/202612290001_contact_assessment_intake.sql` | `20261229081711` |
| `supabase/migrations/202612290001_seller_assessment.sql` | `20261229132426` |
| `supabase/migrations/202612290002_contact_intake_rpc.sql` | `20261229081713` |
| `supabase/migrations/202612290002_seller_review.sql` | `20261229132515` |
| `supabase/migrations/202612290003_contact_conversion_outbox.sql` | `20261229081715` |
| `supabase/migrations/202612290003_seller_notification_worker.sql` | `20261229132627` |
| `supabase/migrations/202612290004_contact_category_on_insert.sql` | `20261229081737` |
| `supabase/migrations/202612290004_contact_category_trigger.sql` | **UNMAPPED** |
| `supabase/migrations/202612290004_seller_attribution.sql` | `20261229132736` |
| `supabase/migrations/202612290005_contact_trigger_privileges.sql` | `20261229081811` |
| `supabase/migrations/202612290005_seller_queue_attribution.sql` | `20261229132850` |
| `supabase/migrations/202612290006_contact_rate_limit.sql` | `20261229082127` |
| `supabase/migrations/202612290007_contact_notification_leases.sql` | `20261229090912` |
| `supabase/migrations/202612290008_contact_conversion_consent.sql` | `20261229092550` |
| `supabase/migrations/202612290009_contact_exhausted_leases.sql` | `20261229095648` |
| `supabase/migrations/20261229123000_buyer_notification_delivery_leases.sql` | `20261229122950` |
| `supabase/migrations/20261229124000_buyer_assessment_crm_queue.sql` | `20261229123403` |
| `supabase/migrations/20261229130000_buyer_notification_submission_timestamp.sql` | `20261229125626` |
| `supabase/migrations/20261229160518_seller_privacy_acknowledgement.sql` | `20261229160518` |
| `supabase/migrations/20261229160538_seller_queue_privacy_metadata.sql` | `20261229160538` |

### Findings

1. Five repository version prefixes are duplicated across Contact and Seller files: `202612290001`–`202612290005`. A clean migration runner may reject duplicate versions or apply an ambiguous order. Do not treat the repository sequence as a reproducible production baseline.
2. `202612290004_contact_category_trigger.sql` has no matching QA history record. It defines a second category trigger, whereas QA currently contains only the earlier `contact_assign_service_category` trigger. It must not be replayed as an independently approved migration. Determine whether it is a duplicate implementation and preserve the authoritative existing trigger before changing migration history.
3. Buyer lease, CRM queue and submission-timestamp migrations have matching semantic names but different repository and QA version identifiers. Historical applied migrations must not be renamed or rewritten in place.
4. The QA migration history contains entries not represented by the changed repository migration files in this branch comparison, including foundational migrations and the following Buyer migrations. These require source-path/hash reconciliation before a clean replay claim.

## 2. QA history entries not mapped by the changed repository migration paths

| QA version | Recorded migration name |
|---|---|
| `20261218104310` | `20261218104310_0001_foundation_roles_accounts` |
| `20261218104404` | `20261218104404_0002_crm_core` |
| `20261218104425` | `20261218104425_0003_property_inventory` |
| `20261218104437` | `20261218104437_0004_tracking_attribution` |
| `20261218104447` | `20261218104447_0005_inspections` |
| `20261218104458` | `20261218104458_0006_notifications_health_settings` |
| `20261218104512` | `20261218104512_0007_seed_and_lead_capture` |
| `20261218104559` | `20261218104559_0008_storage_buckets` |
| `20261218111418` | `20261218111418_20261218113000_0009_lead_dedupe_claims` |
| `20261218111623` | `20261218111623_20261218120000_0010_backfill_lead_trigger_split` |
| `20261218112027` | `20261218112027_20261218120500_0011_phase11_workspace_backend` |
| `20261218112559` | `20261218112559_20261218130000_0012_function_hardening` |
| `20261218112647` | `20261218112647_20261218131000_0013_revoke_role_table_grants` |
| `20261228090000` | `20261228090000_0014_fail_closed_lead_claims` |
| `20261228100000` | `20261228100000_0015_atomic_capture_and_manual_registration` |
| `20261228110000` | `20261228110000_0016_manager_lead_advance` |
| `20261228120000` | `20261228120000_0017_manual_registration_provenance` |
| `20261228130000` | `20261228130000_0018_identity_and_opportunity_foundation` |
| `20261228140000` | `20261228140000_0019_provenance_and_merge_bypass_hardening` |
| `20261228150000` | `20261228150000_0020_opportunity_workflow` |
| `20261228160000` | `20261228160000_0021_staff_followup` |
| `20261228170000` | `20261228170000_0022_unify_followups` |
| `20261229113559` | `buyer_assessment_qa_storage` |
| `20261229115207` | `buyer_atomic_submission_qa` |
| `20261229123228` | `buyer_notification_claim_full_assessment` |

The branch comparison only covers changes relative to `main`; this table does not assert that a foundational file is absent from the repository. It establishes that its source and hash were not reconciled in this pass.

## 3. Read-only QA security evidence

- RLS was enabled on all seven directly inspected assessment/outbox tables: Buyer assessments; Contact submissions, notification outbox and conversion outbox; Seller assessments, notification outbox and reviews.
- QA trigger inventory contained one Contact category trigger, one Contact conversion enqueue trigger and one Seller notification enqueue trigger.
- Supabase Security Advisor returned 12 informational RLS-without-policy findings for private intake/outbox/claim tables, 16 warnings for authenticated-executable SECURITY DEFINER functions, and one leaked-password-protection configuration warning.
- Buyer and Seller assessment queue/review RPCs inspected in QA explicitly require authenticated identity plus `lead.view` or `lead.advance`. Authenticated execution is therefore intentional for these RPCs, subject to preserving their capability checks. Other advisor-listed RPCs require individual authorization review; do not blindly revoke their execution grants.
- The leaked-password-protection warning is not closed by this evidence. Verify and enable the supported Auth setting in QA, then separately verify production configuration before release.

## 4. Route evidence

The inspection modal redirects to canonical `/thank-you?ref=...`; `/thank-you` is registered. A legacy/nested `/gde/de-rawlings/thank-you` route also remains registered and renders the same page. No route removal or redirect change was made without source-controlled approval.

## 5. Required next steps before production migration

1. Inventory every repository migration on the exact release branch, including files already present on main, and compute content hashes.
2. Recover the exact applied SQL or migration artifacts for every QA history entry; record semantic name, version, hash and dependency order. Mark unrecoverable SQL as a release blocker rather than inferring equivalence.
3. Establish a clean, isolated replay baseline with unique ordered migration versions. Preserve historical QA history; use a reviewed forward-only reconciliation strategy rather than editing applied migration records.
4. Remove or formally classify the unmapped duplicate category-trigger migration only after confirming the current trigger definition and required behavior. Verify exactly one category trigger after replay.
5. Run database tests and security/permission tests against the clean replay, including concurrent idempotency, notification leases, capability-denied access and RLS.
6. Re-run Supabase Security Advisor and record disposition for every warning. Confirm Auth leaked-password protection in QA and production.
7. Verify deployment configuration, challenge, origins, notification credentials and delivery independently; no production flags or secrets were changed in this pass.

**No merge, production migration, deployment or submission activation is authorised by this checkpoint.**


## 6. Remediation performed after initial checkpoint

- Commit `01196d4b0ad55c2e5891a2928929416afda555d2` added explicit button semantics and busy-state accessibility to the Seller assessment review action. Automated checks for this commit were not yet available at the time of this record.
- Commit `849cbb92210f89952d09cfb59f6dab8ff4cd4554` removed the **unapplied** `202612290004_contact_category_trigger.sql` file from the implementation branch after confirming that QA has no matching migration-history entry, the earlier category migration already provides the required mapping, and QA contains exactly one category trigger. The removed file would have introduced a second trigger with the same category mapping. No applied migration, QA database object or production environment was changed.
- The initial mapping table is retained as historical evidence of the discrepancy discovered. The remaining repeated version prefixes and repository-to-QA version mismatches are still unresolved; this removal does not establish clean replayability.


## 7. CI and QA deployment inventory

GitHub Actions push workflows for commit `d79efb179cf27ea2ff6610c0ed56fa866a210e2c` completed successfully: Contact notification tests, Buyer browser regression, Buyer submission endpoint tests, Website quality, Static verification, Seller regression and Contact browser regression. This supersedes the pending status above.

Read-only QA Edge Function inventory returned four active functions: `contact-assessment` v6 (gateway JWT verification disabled), `contact-notifications` v2 (disabled), `track-event` v1 (disabled), and `submit-lead` v2 (enabled). The repository config explicitly disables gateway JWT verification for both `submit-lead` and `track-event`; the deployed `submit-lead` setting therefore differs. The deployed tracking and inspection functions also contain wildcard CORS. These are configuration discrepancies requiring reconciliation with the approved request/authentication architecture, not proof of functional failure.

The contact notification worker performs its own bearer-secret check and requires an explicit dispatch flag, API key, sender and internal recipient before delivery. Secret presence and actual delivery were not verified. Buyer and Seller public submission endpoints must be inventoried across the hosting layer; absence of similarly named Supabase functions is not by itself evidence that their Netlify endpoints are missing. No endpoint was deployed, no JWT setting was changed, and no live submission was made in this checkpoint.


## 8. Direct migration-content and authorization verification

The complete release-branch inventory contains 41 migration files. QA contains 44 recorded migrations. Direct comparison of repository SQL against the stored QA migration statements established:

- 39 repository files are byte-for-byte identical to their corresponding stored QA SQL, including all 22 foundational migrations and all Seller migrations.
- Two repository files differ from their corresponding QA records:
  - `20261229123000_buyer_notification_delivery_leases.sql`: QA recorded an earlier claim payload without source/consent metadata; repository SQL adds source context, consent timestamp, notice version and marketing consent. The finish function also has a whitespace-only difference. QA has a separate later `buyer_notification_claim_full_assessment` migration; the effective function must be verified against the repository definition before replay or release.
  - `20261229124000_buyer_assessment_crm_queue.sql`: QA recorded semantically equivalent SQL as a single compact line, rather than the formatted repository file. This is not a byte match and must be normalized/semantically checked; the recorded statements contain the same table, functions, capability checks and grants.
- Three QA-only migration records have no corresponding repository file: `buyer_assessment_qa_storage`, `buyer_atomic_submission_qa`, and `buyer_notification_claim_full_assessment`. Their stored SQL is recoverable from QA migration history and must be preserved as source artifacts before constructing a clean replay.
- Five duplicate repository migration version prefixes remain. Do not replay this branch as-is or rewrite applied QA history. Construct a reviewed, uniquely ordered baseline from the recovered source and reconcile the effective schema before production.

QA privilege checks confirmed that Buyer, Seller and Contact notification claim/settlement RPCs deny anonymous and authenticated roles and grant service-role execution. Buyer and Seller assessment submission RPCs likewise deny public-facing roles; Buyer grants service role. Seller has three overloads: the six-argument legacy overload denies service-role execution, while seven- and eight-argument overloads grant it. The Netlify endpoint sends the eight named arguments including marketing consent; verify PostgREST resolves that exact signature in an isolated test before activation. Buyer and Seller queue/review RPCs grant authenticated execution, with previously verified capability guards.

No database mutation, deployment, production activation, or external delivery occurred. Remaining gates include normalized comparison of the two differing migrations, recovery and versioning of QA-only SQL, clean replay, endpoint configuration reconciliation, provider delivery and production verification.


## 31 December CI and repository-state supplement

The earlier table is historical evidence and its duplicate-prefix observations are superseded for the current branch. The current repository contains uniquely versioned Contact, Buyer and Seller migration paths, including the previously unmapped Buyer source paths. The standalone `contact_category_trigger` migration is not present in the current migration directory; do not reintroduce it without proving that it is needed.

At commit `a8ca65303a87ae5e9714c3b92820606bdf05b1ca`, the `Database migration verification` workflow passed. Its actual acceptance procedure starts an isolated local Supabase instance, runs `supabase db reset`, then executes every `supabase/tests/*.sql` suite with `ON_ERROR_STOP=1`. This verifies clean replay of the current repository migration chain and the committed SQL regression suites.

The QA history-to-repository mapping remains a separate audit: the historical QA versions do not necessarily match the repository filenames, and semantic correspondence is not SQL byte equivalence. Do not repair or replay already-applied QA history merely to make version labels match. Production activation and live delivery verification are separate from clean-replay acceptance. External owner and legal review are not internal implementation or deployment gates under the owner's 31 December instruction.

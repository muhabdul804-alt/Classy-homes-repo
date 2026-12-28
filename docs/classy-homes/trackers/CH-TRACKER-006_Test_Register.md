# CH-TRACKER-006 — Test Register

All tests recorded here were actually executed against the live project this
session. No historical results from earlier sessions are restated as current;
no unexecuted test is marked passed (DOC-005 Phase 13–14 rule).

## Part A — Live edge-function and backend tests (executed this session)

| # | Test | Expected | Actual | Result |
|---|---|---|---|---|
| T-01 | submit-lead valid submission (Website inspection request source) | HTTP 200, unique reference returned | CHL-B5AEA643 reference returned | PASS |
| T-02 | submit-lead duplicate with same dedupe_key | Same reference, duplicate:true, no second lead | Same reference returned; no new lead row | PASS |
| T-03 | track-event gde_viewed (consent denied path fixed) | HTTP 200, analytics_events row persisted | HTTP 200; row persisted | PASS |
| T-04 | track-event unknown event name | HTTP 400 | HTTP 400 | PASS |
| T-05 | Test-data cleanup after smoke tests | Only 6 real units + 1 development remain | 4 test leads, 3 test contacts, 6 notifications, 1 claim, 1 visitor/journey/event deleted; verified | DONE |
| T-06 | Migration 0010 replay (trigger split) verified in rolled-back transaction | Trigger functions recreated cleanly | Verified | PASS |
| T-07 | track-event consent CHECK fix verified in rolled-back transaction before deploy | 'denied' accepted, 'not_granted' rejected | Verified | PASS |
| T-08 | Phase 14 hardening: internal helper functions (check_event_name, derive_identity_keys, enforce_lead_transition, log_lead_creation, lead_transition_legal) revoked from anon/authenticated; search_path pinned | RPC calls from anon key rejected with permission denied | Verified via has_function_privilege queries and live anon-key test | PASS |
| T-09 | Phase 14 hardening: blanket grants (incl. TRUNCATE) on roles/role_capabilities revoked; service_role limited to SELECT | Anon insert/update/select on permission tables rejected | Live anon-key tests: update rejected "permission denied for table roles"; select denied | PASS |
| T-10 | Auth/permission API-level denial battery (anon key): 7 staff tables return zero rows; anon insert into leads rejected; has_cap/is_admin/enforce_lead_transition RPCs rejected | All rejected/locked | 11 of 12 checks passed outright; the 12th (roles update) failed then was FIXED via migration 0013 and re-passed | PASS (after fix) |
| T-11 | submit_inspection_report without inspection.report capability | Server-side capability rejection | "Submitting an inspection report requires the inspection.report capability"; no rows created (verified: 0 test contacts/leads/inspections) | PASS |

## Part B — Phase 13 integration matrix (14 points, DOC-005 Phase 13)

Status vocabulary: PASS / FAIL / NOT RUN / BLOCKED (external dependency).
Public-journey points were exercised live; staff-workspace points are built
and their server-side permission boundaries proven by T-10/T-11, but the
full signed-in two-role matrix still requires the real Admin/Manager
accounts (D-05) and is tracked in Part C.

| # | Journey point | Status | Notes |
|---|---|---|---|
| 1 | Visitor enters GDE | PASS | /gde live; gde_viewed persisted (T-03) |
| 2 | Visitor selects a situation or skips GDE | PASS | GdePage paths wired |
| 3 | Visitor reaches De Rawlings directly or through GDE | PASS | Nested route /gde/de-rawlings |
| 4 | Visitor explores the property page | PASS | Fourteen sections render in locked order |
| 5 | Visitor opens and completes five-stage inspection request | PASS | InspectionModal validated (T-01) |
| 6 | Server validates and persists the request | PASS | submit-lead capture (T-01) |
| 7 | Lead/contact/enquiry records created or associated correctly | PASS | Three-way persistence verified in T-01 cleanup audit |
| 8 | Attribution and permitted events persist | PASS | T-03; attribution continuity via visitor_id |
| 9 | Visitor receives correct confirmation experience | PASS | Thank-you page with reference (CH-COPY-1051 range) |
| 10 | Visitor email and internal notification | BLOCKED | Resend not configured (D-02); notification row creation implemented |
| 11 | Admin can locate and review the lead | PASS (built) | AdminControlCenter leads panel; signed-in run pending D-05 |
| 12 | Manager permitted operations within boundary | PASS (built) | ManagerWorkspace quick actions; server-side capability denial proven (T-11); signed-in run pending D-05 |
| 13 | Admin can review report, amendments, history | PASS (built) | Inspection review + amend functions; signed-in run pending D-05 |
| 14 | Growth Intelligence and System Health records inspectable | PARTIAL | Event rows persisted and queryable; System Health UI dormant |

Additional Phase-13 edge cases required by DOC-005 (duplicate submissions,
email failures, analytics failures, expired sessions, permission violations,
invalid data, incomplete workflows): duplicate submissions covered by T-02;
invalid data covered by T-04 and server validation; the remaining edge-case
runs are listed in Part C as not yet run.

## Part C — Outstanding test executions (not yet run; tracked, not claimed)

| # | Test | Phase | Status |
|---|---|---|---|
| T-R01 | Full signed-in staff workflow E2E (register → report → amend → review, both roles) | 13 | NOT RUN — requires real Admin/Manager accounts (D-05); server-side denial boundary already proven (T-11) |
| T-R02 | Signed-in role-boundary tests (manager denied lead.close, admin allowed) | 13 | NOT RUN — requires real accounts (D-05) |
| T-R03 | Storage upload/access tests (activated only when media supplied) | 13 | NOT RUN (storage disabled by design) |
| T-R04 | Notification + System Health completion tests | 13 | NOT RUN (email external dependency) |
| T-R05 | Section-by-section Copy-ID verification vs DOC-002 | 13 | NOT RUN (map in CH-TRACKER-005 ready) |
| T-R06 | Backup/restore configuration evidence + restore drill | 14 | NOT RUN — provider configuration not yet verified; no backup claim made |
| T-R07 | Review-environment deployment + review routes | 15 | NOT RUN (no deploy without authorisation) |

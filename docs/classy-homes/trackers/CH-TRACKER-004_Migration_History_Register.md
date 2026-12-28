# CH-TRACKER-004 — Migration History Register

Authoritative record of the database migration state, kept because the
platform's migration-history table and the on-disk files do not correspond
one-to-one (the apply tool prepends its own timestamp to filenames).

## Current chain (replayable — files exist on disk under supabase/migrations/)

| # | Migration (logical name) | Subject |
|---|---|---|
| 0001 | Foundation schema | Extensions, developments, units |
| 0002 | Contacts and identity | contacts, authorized_accounts |
| 0003 | Leads and enquiries | leads, enquiries, three-way separation |
| 0004 | Interactions and histories | interactions, lead history, transition trigger |
| 0005 | Inspection backend | inspections, entries, stages |
| 0006 | Attribution backend | visitors, visitor_journeys, analytics_events |
| 0007 | Roles and capabilities | roles, role_capabilities, has_cap |
| 0008 | Notifications and health | notifications, system health recording |
| 0009 | lead_dedupe_claims | Atomic duplicate-submission claims; RLS on, service_role grants only |
| 0010 | backfill_lead_trigger_split | Recreates enforce_lead_transition without INSERT-branch history write; adds log_lead_creation AFTER INSERT trigger (captures the earlier ad-hoc fix as replayable SQL) |
| 0011 | phase11_workspace_backend | follow_up_tasks table + RLS; submit_inspection_report and amend_inspection_report SECURITY DEFINER functions |

## Migration-history table state

- The platform history table currently holds **22 records**: 12 legacy rows
  from the pre-clean-slate implementation plus the 10–11 new-chain rows
  (recorded under tool-prefixed names such as
  `20261218111418_20261218113000_0009_lead_dedupe_claims`).
- **The 12 legacy rows are orphaned metadata.** Their migration FILES no
  longer exist on disk (only the 10 new-chain files are present), so the
  legacy chain cannot be replayed either way. They no longer affect any
  replay or rebuild.
- **Decision (per continuation authorisation P4): left untouched.** Removing
  history rows is a destructive operation and requires explicit user
  approval. Recorded as open decision Q-01 in CH-TRACKER-003.

## Replay posture

A fresh rebuild from the on-disk files replays the new chain in order and
produces the full current schema. The legacy history rows are never
referenced by it.

/*
# Function hardening — revoke public execute on internal helpers, pin search_path

1. Purpose
   Fixes security-advisor findings from the Phase 14 security review:
   internal trigger-helper and edge-function-support functions were callable
   through the Data API (REST RPC) by anon/authenticated roles, and one
   function had a mutable search path.

2. Functions changed
   - check_event_name, derive_identity_keys, enforce_lead_transition,
     log_lead_creation: internal helpers used only by triggers and the
     submit-lead/track-event edge functions (which use the service role and
     bypass grants checks via ownership... note: service role retains EXECUTE
     because revocations target PUBLIC/anon/authenticated only).
   - lead_transition_legal: search_path pinned to (public, pg_temp).
   - NOT changed (intentionally executable by authenticated staff):
     has_cap, is_admin, submit_inspection_report, amend_inspection_report —
     these are the application's permission/reporting surface and enforce
     capability checks internally.

3. Security changes
   - REVOKE EXECUTE on the four internal helpers from PUBLIC, anon and
     authenticated. Trigger functions do not need EXECUTE grants to fire on
     their tables, and the edge functions call them under service_role.
   - lead_transition_legal search_path pinned (security-advisor lint 0011).

4. Notes
   - Idempotent: REVOKE ... IF EXISTS? REVOKE is idempotent by nature;
     ALTER FUNCTION ... SET is idempotent.
   - No data is modified.
*/

REVOKE EXECUTE ON FUNCTION public.check_event_name() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.derive_identity_keys() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.enforce_lead_transition() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.log_lead_creation() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.lead_transition_legal(text, text) FROM PUBLIC, anon, authenticated;

ALTER FUNCTION public.lead_transition_legal(text, text) SET search_path = public, pg_temp;

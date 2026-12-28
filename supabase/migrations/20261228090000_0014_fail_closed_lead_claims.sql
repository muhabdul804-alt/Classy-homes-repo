-- Inspection submission claims must not be released by the edge-function role.
-- A NULL lead_id represents an unresolved attempt, not permission to retry capture.
-- Recovery requires explicit reconciliation with the capture record.
COMMENT ON TABLE public.lead_submission_claims IS
  'Idempotency claims for inspection requests. A NULL lead_id is unresolved; do not delete or reuse automatically.';
REVOKE DELETE ON public.lead_submission_claims FROM service_role;

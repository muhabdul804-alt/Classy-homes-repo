-- The submit-lead function owns no automatic claim deletion path.
-- Do not change service_role privileges here: other audited functions may
-- legitimately depend on them. NULL lead_id is unresolved and requires reconciliation.
COMMENT ON TABLE public.lead_submission_claims IS
  'Idempotency claims for inspection requests. A NULL lead_id is unresolved; do not delete or reuse automatically.';

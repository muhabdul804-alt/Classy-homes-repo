/*
# Lead submission dedupe claims

1. Purpose
- Enforces idempotent inspection-form submissions. The submit-lead edge function
  sends a client-generated dedupe key (visitor + journey + source); before this
  migration the database had no place to record that key, so retrying the same
  submission created a second lead.

2. New Tables
- `lead_submission_claims`
  - `dedupe_key` (text, primary key) — client-generated idempotency key.
  - `lead_id` (uuid, nullable FK to leads ON DELETE CASCADE) — filled in after
    capture_lead succeeds; NULL means a claim was reserved but capture failed,
    so the key is released (row deleted) by the caller to allow a clean retry.
  - `created_at` (timestamptz, default now()).

3. Security
- RLS enabled; no policies granted to anon/authenticated (table is
  service_role-only; the web client never touches it).
- service_role granted SELECT/INSERT/DELETE/UPDATE — the edge function claims
  (INSERT ... ON CONFLICT DO NOTHING), reads (SELECT), releases (DELETE) and
  completes (UPDATE) claims. No sequence grants needed (uuid default).

4. Notes
- Re-runnable: CREATE TABLE IF NOT EXISTS.
*/

CREATE TABLE IF NOT EXISTS public.lead_submission_claims (
  dedupe_key text PRIMARY KEY,
  lead_id uuid REFERENCES public.leads(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.lead_submission_claims ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.lead_submission_claims TO service_role;

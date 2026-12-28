/*
# Phase 11 workspace backend: follow-up tasks + inspection report workflow RPCs

1. New Tables
- `follow_up_tasks`
  - `id` (uuid, pk) — task identifier.
  - `lead_id` (uuid, FK leads ON DELETE CASCADE, nullable) — linked lead, if any.
  - `contact_id` (uuid, FK contacts ON DELETE CASCADE) — the customer the task is about.
  - `task` (text, not null) — what must be done (factual operational note).
  - `due_date` (date, nullable) — requested follow-up date.
  - `assigned_to` (uuid, FK auth.users, nullable) — staff member responsible
    (the Manager may assign follow-up tasks to the Admin per the approved spec).
  - `status` (text: 'open' | 'done' | 'cancelled', default 'open').
  - `created_by` (uuid, FK auth.users, nullable), `created_at`, `updated_at`.

2. New Functions (SECURITY DEFINER, fixed search_path, capabilities checked
   inside — the Manager boundary stays enforced at the database layer)
- `submit_inspection_report(p_inspection_id, p_stage_entries jsonb, p_operational_outcome text, p_lead_note text)`
  - Requires has_cap('inspection.report') (Manager and Admin).
  - p_stage_entries: JSON array of {stage:int, field_key:text, field_value:text,
    classification:text}. classification must be 'customer_statement' |
    'manager_observation' | 'manager_assessment' (Stage 4 evidence separation —
    subjective assessments are never stored as customer facts).
  - Writes: inspection_reports row (next report_version), all entries,
    inspection_report_amendments NOT touched (this is a new report, not an
    amendment). Updates the linked inspection's scheduling_state from the
    operational outcome mapping: 'completed'->'completed', 'customer_did_not_attend'->'no_show',
    'cancelled'->'cancelled', 'rescheduled'/'additional_information_requested'->'requested'
    (returns to the requested queue). Never touches lead status (no auto
    closed-won, no auto-confirmation). Appends a factual note to the lead only
    via lead_status_history? No — lead status is untouched; p_lead_note is
    recorded as an interactions row (type 'inspection') on the linked contact.
  - Returns jsonb {report_id, report_version, inspection_state}.
- `amend_inspection_report(p_report_id, p_amendment_note, p_entries jsonb)`
  - Requires has_cap('inspection.review') (Admin only).
  - Marks the prior report superseded, creates the next version, copies
    unchanged entries when p_entries is NULL, records the amendment with
    prior/new version numbers. Original history preserved (append-only).

3. Security
- follow_up_tasks: RLS enabled. SELECT/INSERT/UPDATE for authenticated with
  has_cap('lead.view') / has_cap('interaction.record'); no DELETE for staff
  (records are preserved; tasks are closed, not erased). service_role full.
- New functions: REVOKE from PUBLIC/anon; GRANT to authenticated. auth.uid()
  records the acting staff member.

4. Notes
- Idempotent: IF NOT EXISTS / CREATE OR REPLACE / DROP POLICY IF EXISTS.
- The lead-status trigger (0002/0010) remains the only writer of
  lead_status_history on status changes; these functions deliberately do not
  change lead status.
*/

CREATE TABLE IF NOT EXISTS public.follow_up_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES public.leads(id) ON DELETE CASCADE,
  contact_id uuid NOT NULL REFERENCES public.contacts(id) ON DELETE CASCADE,
  task text NOT NULL,
  due_date date,
  assigned_to uuid REFERENCES auth.users(id),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','done','cancelled')),
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.follow_up_tasks ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON public.follow_up_tasks TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.follow_up_tasks TO service_role;

DROP POLICY IF EXISTS "follow-up tasks view" ON public.follow_up_tasks;
CREATE POLICY "follow-up tasks view"
ON public.follow_up_tasks FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "follow-up tasks create" ON public.follow_up_tasks;
CREATE POLICY "follow-up tasks create"
ON public.follow_up_tasks FOR INSERT TO authenticated WITH CHECK (public.has_cap('interaction.record'));

DROP POLICY IF EXISTS "follow-up tasks update" ON public.follow_up_tasks;
CREATE POLICY "follow-up tasks update"
ON public.follow_up_tasks FOR UPDATE TO authenticated
USING (public.has_cap('lead.view')) WITH CHECK (public.has_cap('lead.view'));

CREATE INDEX IF NOT EXISTS idx_follow_up_tasks_contact ON public.follow_up_tasks (contact_id);

-- === Inspection report submission (Manager + Admin) ===

CREATE OR REPLACE FUNCTION public.submit_inspection_report(
  p_inspection_id uuid,
  p_stage_entries jsonb,
  p_operational_outcome text,
  p_lead_note text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_inspection inspections%ROWTYPE;
  v_report_id uuid;
  v_version integer;
  v_entry jsonb;
  v_new_state text;
  v_staff uuid := auth.uid();
BEGIN
  IF NOT public.has_cap('inspection.report') THEN
    RAISE EXCEPTION 'Submitting an inspection report requires the inspection.report capability';
  END IF;

  SELECT * INTO v_inspection FROM inspections WHERE id = p_inspection_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Inspection not found';
  END IF;

  SELECT COALESCE(max(report_version), 0) + 1 INTO v_version
  FROM inspection_reports WHERE inspection_id = p_inspection_id;

  INSERT INTO inspection_reports (inspection_id, report_version, submitted_by)
  VALUES (p_inspection_id, v_version, v_staff)
  RETURNING id INTO v_report_id;

  FOR v_entry IN SELECT * FROM jsonb_array_elements(p_stage_entries) LOOP
    IF (v_entry->>'classification') NOT IN ('customer_statement','manager_observation','manager_assessment') THEN
      RAISE EXCEPTION 'Every report entry must be classified as a customer statement, manager observation or manager assessment';
    END IF;
    IF (v_entry->>'stage')::int NOT BETWEEN 1 AND 7 THEN
      RAISE EXCEPTION 'Report stage must be between 1 and 7';
    END IF;
    INSERT INTO inspection_report_entries (report_id, stage, field_key, field_value, declared_by_visitor)
    VALUES (
      v_report_id,
      (v_entry->>'stage')::int,
      v_entry->>'field_key',
      v_entry->>'field_value',
      (v_entry->>'classification') = 'customer_statement'
    );
  END LOOP;

  v_new_state := CASE p_operational_outcome
    WHEN 'completed' THEN 'completed'
    WHEN 'customer_did_not_attend' THEN 'no_show'
    WHEN 'cancelled' THEN 'cancelled'
    WHEN 'rescheduled' THEN 'requested'
    WHEN 'additional_information_requested' THEN 'requested'
    ELSE NULL
  END;
  IF v_new_state IS NULL THEN
    RAISE EXCEPTION 'Unknown operational outcome';
  END IF;

  UPDATE inspections
  SET scheduling_state = v_new_state, updated_at = now()
  WHERE id = p_inspection_id;

  -- Outcome note is a factual interaction record, never a silent status change.
  IF p_lead_note IS NOT NULL AND p_lead_note <> '' THEN
    INSERT INTO interactions (contact_id, lead_id, interaction_type, summary, recorded_by)
    VALUES (v_inspection.lead_id::uuid, v_inspection.lead_id, 'inspection', p_lead_note, v_staff);
  END IF;

  RETURN jsonb_build_object('report_id', v_report_id, 'report_version', v_version, 'inspection_state', v_new_state);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.submit_inspection_report(uuid, jsonb, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_inspection_report(uuid, jsonb, text, text) TO authenticated;

-- === Report amendment (Admin only — corrections never overwrite history) ===

CREATE OR REPLACE FUNCTION public.amend_inspection_report(
  p_report_id uuid,
  p_amendment_note text,
  p_entries jsonb DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_prior inspection_reports%ROWTYPE;
  v_new_report_id uuid;
  v_version integer;
  v_staff uuid := auth.uid();
BEGIN
  IF NOT public.has_cap('inspection.review') THEN
    RAISE EXCEPTION 'Amending an inspection report requires the inspection.review capability (Admin only)';
  END IF;
  IF p_amendment_note IS NULL OR length(trim(p_amendment_note)) = 0 THEN
    RAISE EXCEPTION 'An amendment note is required';
  END IF;

  SELECT * INTO v_prior FROM inspection_reports WHERE id = p_report_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Report not found';
  END IF;

  v_version := v_prior.report_version + 1;

  UPDATE inspection_reports SET superseded = true WHERE id = p_report_id;

  INSERT INTO inspection_reports (inspection_id, report_version, submitted_by)
  VALUES (v_prior.inspection_id, v_version, v_staff)
  RETURNING id INTO v_new_report_id;

  IF p_entries IS NULL THEN
    -- No replacement content supplied: copy the prior entries verbatim.
    INSERT INTO inspection_report_entries (report_id, stage, field_key, field_value, declared_by_visitor)
    SELECT v_new_report_id, stage, field_key, field_value, declared_by_visitor
    FROM inspection_report_entries WHERE report_id = p_report_id;
  ELSE
    DECLARE
      v_entry jsonb;
    BEGIN
      FOR v_entry IN SELECT * FROM jsonb_array_elements(p_entries) LOOP
        IF (v_entry->>'classification') NOT IN ('customer_statement','manager_observation','manager_assessment') THEN
          RAISE EXCEPTION 'Every report entry must be classified as a customer statement, manager observation or manager assessment';
        END IF;
        INSERT INTO inspection_report_entries (report_id, stage, field_key, field_value, declared_by_visitor)
        VALUES (
          v_new_report_id,
          (v_entry->>'stage')::int,
          v_entry->>'field_key',
          v_entry->>'field_value',
          (v_entry->>'classification') = 'customer_statement'
        );
      END LOOP;
    END;
  END IF;

  INSERT INTO inspection_report_amendments (report_id, amended_by, amendment_note, prior_version, new_version)
  VALUES (v_new_report_id, v_staff, p_amendment_note, v_prior.report_version, v_version);

  RETURN jsonb_build_object('report_id', v_new_report_id, 'report_version', v_version);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.amend_inspection_report(uuid, text, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.amend_inspection_report(uuid, text, jsonb) TO authenticated;

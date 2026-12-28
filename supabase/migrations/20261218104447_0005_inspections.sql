/*
# Classy Homes — Inspections: visitor requests and staff operational reports

1. Plain-English summary
Creates the two separate inspection structures required by the documents:
- Visitor inspection requests (five-stage form data) — stored on leads/enquiries
  via the lead-capture path; scheduling semantics live here.
- Staff operational inspection reports (seven-stage structure), with append-only
  amendment history.

Implements D-018/REQ-030: a visitor request is never automatically a confirmed
appointment; report amendments preserve history; a report never auto-creates a
closed-won lead.

2. New tables
- inspections — scheduling record linking a lead; requested vs confirmed states.
- inspection_reports — seven-stage structured report header.
- inspection_report_entries — stage-structured report content.
- inspection_report_amendments — append-only amendment history.

3. Security
- RLS with capability checks; report submission needs inspection.report,
  review/amendment needs inspection.review.
- service_role granted for edge functions.

4. Notes
- Idempotent throughout.
*/

CREATE TABLE IF NOT EXISTS inspections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  scheduling_state text NOT NULL DEFAULT 'requested'
    CHECK (scheduling_state IN ('requested','confirmed','completed','cancelled','no_show')),
  requested_date date,
  requested_time text,
  confirmed_date date,
  confirmed_time text,
  confirmed_by uuid REFERENCES auth.users(id),
  confirmed_at timestamptz,
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS inspection_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id uuid NOT NULL REFERENCES inspections(id) ON DELETE CASCADE,
  report_version integer NOT NULL DEFAULT 1,
  submitted_by uuid REFERENCES auth.users(id),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  superseded boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS inspection_report_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id uuid NOT NULL REFERENCES inspection_reports(id) ON DELETE CASCADE,
  stage integer NOT NULL CHECK (stage BETWEEN 1 AND 7),
  field_key text NOT NULL,
  field_value text,
  declared_by_visitor boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS inspection_report_amendments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id uuid NOT NULL REFERENCES inspection_reports(id) ON DELETE CASCADE,
  amended_by uuid REFERENCES auth.users(id),
  amendment_note text NOT NULL,
  prior_version integer NOT NULL,
  new_version integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspection_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspection_report_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspection_report_amendments ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON inspections TO authenticated;
GRANT SELECT, INSERT ON inspection_reports, inspection_report_entries, inspection_report_amendments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON inspections, inspection_reports, inspection_report_entries, inspection_report_amendments TO service_role;

DROP POLICY IF EXISTS "inspections view" ON inspections;
CREATE POLICY "inspections view"
ON inspections FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "inspections insert" ON inspections;
CREATE POLICY "inspections insert"
ON inspections FOR INSERT TO authenticated WITH CHECK (public.has_cap('lead.create'));

DROP POLICY IF EXISTS "inspections update" ON inspections;
CREATE POLICY "inspections update"
ON inspections FOR UPDATE TO authenticated USING (public.has_cap('lead.advance'));

DROP POLICY IF EXISTS "reports view" ON inspection_reports;
CREATE POLICY "reports view"
ON inspection_reports FOR SELECT TO authenticated
USING (public.has_cap('inspection.report') OR public.has_cap('inspection.review'));

DROP POLICY IF EXISTS "reports insert" ON inspection_reports;
CREATE POLICY "reports insert"
ON inspection_reports FOR INSERT TO authenticated WITH CHECK (public.has_cap('inspection.report'));

DROP POLICY IF EXISTS "report entries view" ON inspection_report_entries;
CREATE POLICY "report entries view"
ON inspection_report_entries FOR SELECT TO authenticated
USING (public.has_cap('inspection.report') OR public.has_cap('inspection.review'));

DROP POLICY IF EXISTS "report entries insert" ON inspection_report_entries;
CREATE POLICY "report entries insert"
ON inspection_report_entries FOR INSERT TO authenticated WITH CHECK (public.has_cap('inspection.report'));

DROP POLICY IF EXISTS "amendments view" ON inspection_report_amendments;
CREATE POLICY "amendments view"
ON inspection_report_amendments FOR SELECT TO authenticated USING (public.has_cap('inspection.review'));

DROP POLICY IF EXISTS "amendments insert" ON inspection_report_amendments;
CREATE POLICY "amendments insert"
ON inspection_report_amendments FOR INSERT TO authenticated WITH CHECK (public.has_cap('inspection.review'));

CREATE INDEX IF NOT EXISTS idx_inspections_lead ON inspections (lead_id);
CREATE INDEX IF NOT EXISTS idx_reports_inspection ON inspection_reports (inspection_id);

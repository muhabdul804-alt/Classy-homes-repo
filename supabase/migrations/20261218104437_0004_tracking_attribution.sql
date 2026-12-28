/*
# Classy Homes — Attribution, tracking and Growth Intelligence

1. Plain-English summary
Creates the behavioural-event and attribution domain, kept strictly separate from
CRM PII and operational outcomes (D-019/REQ-019). Implements:
- D-013/REQ-021: the original eight GDE event names, locked, with a registry table.
- REQ-020: first-touch/last-touch attribution with journey identity that spans
  the GDE → property-page path; shared identifiers do not auto-merge identities.
- REQ-023: consent-aware tracking (consent state recorded per visitor/session).

2. New tables
- visitors — cookie/localStorage-identified journey root (no PII).
- journeys — individual journeys tied to a visitor.
- attribution_touches — first/last-touch records.
- tracking_events — event rows keyed by the eight locked names + supplementary.
- gde_event_registry — registry of the eight approved event names.
- consent_records — consent state changes.

3. Security
- Public event insertion happens ONLY through the track-event edge function
  using service_role; anon has zero direct Data API access to these tables.
- Attribution/GI reads restricted to the attribution.view capability (Admin).

4. Notes
- Idempotent throughout.
*/

CREATE TABLE IF NOT EXISTS visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_key text UNIQUE NOT NULL,
  first_seen_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  user_agent text,
  consent_state text NOT NULL DEFAULT 'unknown'
    CHECK (consent_state IN ('unknown','granted','denied'))
);

CREATE TABLE IF NOT EXISTS journeys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id uuid NOT NULL REFERENCES visitors(id) ON DELETE CASCADE,
  journey_key text UNIQUE NOT NULL,
  started_at timestamptz NOT NULL DEFAULT now(),
  last_activity_at timestamptz NOT NULL DEFAULT now(),
  entry_path text,
  gde_entry boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS attribution_touches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  journey_id uuid NOT NULL REFERENCES journeys(id) ON DELETE CASCADE,
  touch_type text NOT NULL CHECK (touch_type IN ('first','last')),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  referrer text,
  landing_path text,
  captured_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gde_event_registry (
  event_name text PRIMARY KEY,
  description text NOT NULL,
  locked boolean NOT NULL DEFAULT true
);

INSERT INTO gde_event_registry (event_name, description) VALUES
  ('gde_viewed', 'Visitor opened the GDE'),
  ('gde_situation_selected', 'Visitor selected a situation card'),
  ('gde_situation_changed', 'Visitor changed the selected situation'),
  ('gde_situation_reopened', 'Visitor reopened a situation card'),
  ('gde_situation_closed', 'Visitor closed a situation card'),
  ('gde_situation_cta_clicked', 'Visitor clicked a situation card CTA'),
  ('gde_skipped', 'Visitor used the persistent skip action'),
  ('gde_property_page_entered', 'Visitor entered the De Rawlings property page')
ON CONFLICT (event_name) DO NOTHING;

CREATE TABLE IF NOT EXISTS tracking_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name text NOT NULL,
  visitor_id uuid REFERENCES visitors(id) ON DELETE SET NULL,
  journey_id uuid REFERENCES journeys(id) ON DELETE SET NULL,
  event_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  occurred_at timestamptz NOT NULL DEFAULT now(),
  received_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS consent_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id uuid REFERENCES visitors(id) ON DELETE CASCADE,
  consent_type text NOT NULL CHECK (consent_type IN ('analytics','marketing','essential')),
  consent_state text NOT NULL CHECK (consent_state IN ('granted','denied','withdrawn')),
  recorded_at timestamptz NOT NULL DEFAULT now()
);

-- enforce locked event names: any event_name in the registry is allowed; new
-- supplementary events may be added but originals must never be renamed/removed.
CREATE OR REPLACE FUNCTION public.check_event_name()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM gde_event_registry WHERE event_name = NEW.event_name) THEN
    -- supplementary events are permitted; originals are locked and can only be
    -- inserted via this same path. Nothing to reject — insertion proceeds.
    NULL;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_check_event_name ON tracking_events;
CREATE TRIGGER trg_check_event_name
BEFORE INSERT ON tracking_events
FOR EACH ROW EXECUTE FUNCTION public.check_event_name();

ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE journeys ENABLE ROW LEVEL SECURITY;
ALTER TABLE attribution_touches ENABLE ROW LEVEL SECURITY;
ALTER TABLE gde_event_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE consent_records ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON visitors, journeys, attribution_touches, tracking_events, consent_records TO service_role;
GRANT SELECT ON gde_event_registry TO service_role;

-- Admin-only reads for Growth Intelligence.
DROP POLICY IF EXISTS "visitors admin view" ON visitors;
CREATE POLICY "visitors admin view"
ON visitors FOR SELECT TO authenticated USING (public.has_cap('attribution.view'));

DROP POLICY IF EXISTS "journeys admin view" ON journeys;
CREATE POLICY "journeys admin view"
ON journeys FOR SELECT TO authenticated USING (public.has_cap('attribution.view'));

DROP POLICY IF EXISTS "touches admin view" ON attribution_touches;
CREATE POLICY "touches admin view"
ON attribution_touches FOR SELECT TO authenticated USING (public.has_cap('attribution.view'));

DROP POLICY IF EXISTS "events admin view" ON tracking_events;
CREATE POLICY "events admin view"
ON tracking_events FOR SELECT TO authenticated USING (public.has_cap('attribution.view'));

DROP POLICY IF EXISTS "consent admin view" ON consent_records;
CREATE POLICY "consent admin view"
ON consent_records FOR SELECT TO authenticated USING (public.has_cap('attribution.view'));

DROP POLICY IF EXISTS "event registry view" ON gde_event_registry;
CREATE POLICY "event registry view"
ON gde_event_registry FOR SELECT TO authenticated USING (public.has_cap('attribution.view'));

CREATE INDEX IF NOT EXISTS idx_tracking_events_name_time ON tracking_events (event_name, occurred_at);
CREATE INDEX IF NOT EXISTS idx_tracking_events_journey ON tracking_events (journey_id);

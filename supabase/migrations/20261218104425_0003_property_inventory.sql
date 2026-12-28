/*
# Classy Homes — Property and inventory backend

1. Plain-English summary
Creates the reusable property model: developments, units, features, pricing and
availability history, media metadata, and verification records. Not hardcoded to
one development, but only De Rawlings is seeded (later migration) and no future
development is populated without verified data and approval (DOC-005 Phase 5).

2. New tables
- developments, units, unit_features, unit_pricing_history, availability_history,
  development_media, verification_records.

3. Security
- RLS on all tables with capability checks.
- INSERT policies use WITH CHECK only (previous attempt's USING clause on an
  INSERT policy was rejected).
- service_role granted for edge functions and public-site reads.

4. Notes
- Idempotent throughout.
*/

CREATE TABLE IF NOT EXISTS developments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  name text NOT NULL,
  location_text text,
  description text,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS units (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  development_id uuid NOT NULL REFERENCES developments(id) ON DELETE CASCADE,
  unit_code text NOT NULL,
  unit_label text NOT NULL,
  configuration text NOT NULL,
  bedrooms integer,
  bathrooms integer,
  size_sqm numeric,
  package_tier text CHECK (package_tier IN ('fully_fitted','fully_furnished')),
  price_naira numeric,
  status text NOT NULL DEFAULT 'available'
    CHECK (status IN ('available','reserved','sold','occupied','withheld')),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (development_id, unit_code)
);

CREATE TABLE IF NOT EXISTS unit_features (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id uuid REFERENCES units(id) ON DELETE CASCADE,
  development_id uuid REFERENCES developments(id) ON DELETE CASCADE,
  feature_text text NOT NULL,
  category text,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS unit_pricing_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id uuid NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  price_naira numeric NOT NULL,
  effective_from timestamptz NOT NULL DEFAULT now(),
  recorded_by uuid REFERENCES auth.users(id),
  note text
);

CREATE TABLE IF NOT EXISTS availability_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id uuid NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  from_status text,
  to_status text NOT NULL,
  changed_by uuid REFERENCES auth.users(id),
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS development_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  development_id uuid NOT NULL REFERENCES developments(id) ON DELETE CASCADE,
  unit_id uuid REFERENCES units(id) ON DELETE CASCADE,
  media_kind text NOT NULL CHECK (media_kind IN ('image','video','document')),
  storage_path text NOT NULL,
  alt_text text,
  sort_order integer NOT NULL DEFAULT 0,
  verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS verification_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_kind text NOT NULL CHECK (subject_kind IN ('development','unit','media','fact','amenity')),
  subject_id uuid,
  claim text NOT NULL,
  verification_status text NOT NULL DEFAULT 'unverified'
    CHECK (verification_status IN ('unverified','verified','rejected','superseded')),
  verified_by uuid REFERENCES auth.users(id),
  evidence_note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE developments ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE unit_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE unit_pricing_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE development_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE verification_records ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON developments, units, unit_features, development_media TO authenticated;
GRANT SELECT, INSERT, UPDATE ON units TO authenticated;
GRANT SELECT, INSERT ON unit_pricing_history, availability_history, verification_records TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON developments, units, unit_features, unit_pricing_history, availability_history, development_media, verification_records TO service_role;

DROP POLICY IF EXISTS "developments staff view" ON developments;
CREATE POLICY "developments staff view"
ON developments FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "developments admin write" ON developments;
CREATE POLICY "developments admin write"
ON developments FOR UPDATE TO authenticated USING (public.has_cap('user.manage'));

DROP POLICY IF EXISTS "units staff view" ON units;
CREATE POLICY "units staff view"
ON units FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "units staff write" ON units;
CREATE POLICY "units staff write"
ON units FOR UPDATE TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "unit features view" ON unit_features;
CREATE POLICY "unit features view"
ON unit_features FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "pricing history view" ON unit_pricing_history;
CREATE POLICY "pricing history view"
ON unit_pricing_history FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "pricing history insert" ON unit_pricing_history;
CREATE POLICY "pricing history insert"
ON unit_pricing_history FOR INSERT TO authenticated WITH CHECK (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "availability history view" ON availability_history;
CREATE POLICY "availability history view"
ON availability_history FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "availability history insert" ON availability_history;
CREATE POLICY "availability history insert"
ON availability_history FOR INSERT TO authenticated WITH CHECK (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "media view" ON development_media;
CREATE POLICY "media view"
ON development_media FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "media admin write" ON development_media;
CREATE POLICY "media admin write"
ON development_media FOR INSERT TO authenticated WITH CHECK (public.has_cap('document.manage'));

DROP POLICY IF EXISTS "verification view" ON verification_records;
CREATE POLICY "verification view"
ON verification_records FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "verification insert" ON verification_records;
CREATE POLICY "verification insert"
ON verification_records FOR INSERT TO authenticated WITH CHECK (public.has_cap('lead.view'));

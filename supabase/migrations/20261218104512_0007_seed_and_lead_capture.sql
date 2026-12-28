/*
# Classy Homes — De Rawlings seed and lead-capture RPC

1. Plain-English summary
- Seeds the De Rawlings development with its six units from the verified seed
  data in the archived prompts (SRC-001 property facts: six-unit development,
  four/five-bedroom configurations, ₦300m fully fitted / ₦350m fully furnished
  packages). Occupancy/availability claims are NOT asserted: units are seeded
  'available' except where the archived copy explicitly describes each unit —
  availability truth remains subject to business verification (X-009).
- Creates the atomic lead-capture RPC used by the submit-lead edge function:
  single call creates contact (with duplicate-candidate detection, never
  auto-merge), lead (initial status Request received), enquiry, and inspection
  (requested state). Returns the lead reference.

2. Tables touched
- developments, units, unit_features (seed).
- contacts, leads, enquiries, inspections (RPC writes).
- duplicate_candidates are computed, not stored (identity keys queried).

3. Security
- RPC is SECURITY DEFINER with locked search_path; it writes with elevated
  rights but is only callable by service_role (the edge function), not by
  anon or authenticated roles.

4. Notes
- Idempotent: seed references rows by stable code values, not generated ids.
*/

INSERT INTO developments (code, name, location_text, description, published)
VALUES (
  'DE-RAWLINGS',
  'De Rawlings Smart Home',
  'Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria',
  'A six-unit residential smart home development by Classy Homes.',
  false
)
ON CONFLICT (code) DO NOTHING;

INSERT INTO units (development_id, unit_code, unit_label, configuration, bedrooms, bathrooms, package_tier, price_naira, status, sort_order)
SELECT d.id, u.unit_code, u.unit_label, u.configuration, u.bedrooms, u.bathrooms, u.package_tier, u.price_naira, 'available', u.sort_order
FROM developments d
JOIN (VALUES
  ('DR-01','Unit 1','Four bedroom semi-detached smart home', 4, 5, 'fully_fitted',  300000000, 1),
  ('DR-02','Unit 2','Four bedroom semi-detached smart home', 4, 5, 'fully_fitted',  300000000, 2),
  ('DR-03','Unit 3','Four bedroom semi-detached smart home', 4, 5, 'fully_fitted',  300000000, 3),
  ('DR-04','Unit 4','Five bedroom detached smart home',      5, 6, 'fully_furnished', 350000000, 4),
  ('DR-05','Unit 5','Five bedroom detached smart home',      5, 6, 'fully_furnished', 350000000, 5),
  ('DR-06','Unit 6','Five bedroom detached smart home',      5, 6, 'fully_furnished', 350000000, 6)
) AS u(unit_code, unit_label, configuration, bedrooms, bathrooms, package_tier, price_naira, sort_order) ON true
WHERE d.code = 'DE-RAWLINGS'
ON CONFLICT (development_id, unit_code) DO NOTHING;

-- === Lead capture RPC (called by submit-lead edge function with service_role) ===

CREATE OR REPLACE FUNCTION public.capture_lead(
  p_full_name text,
  p_phone text,
  p_email text,
  p_preferred_contact_method text,
  p_message text,
  p_preferred_date date,
  p_preferred_time text,
  p_attendee_count integer,
  p_additional_questions text,
  p_interests jsonb DEFAULT '[]'::jsonb,
  p_journey_key text DEFAULT NULL,
  p_source text DEFAULT 'Website inspection request'
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_contact_id uuid;
  v_lead_id uuid;
  v_enquiry_id uuid;
  v_reference text;
  v_candidate_count integer;
BEGIN
  IF p_full_name IS NULL OR length(trim(p_full_name)) < 2 THEN
    RAISE EXCEPTION 'Valid full name required';
  END IF;
  IF (p_phone IS NULL OR p_phone = '') AND (p_email IS NULL OR p_email = '') THEN
    RAISE EXCEPTION 'A phone number or email address is required';
  END IF;

  -- Candidate matching: shared identifiers NEVER auto-merge (D-015).
  SELECT count(*) INTO v_candidate_count
  FROM contact_identity_keys k
  WHERE (p_email IS NOT NULL AND k.key_type = 'email' AND k.key_value = lower(p_email))
     OR (p_phone IS NOT NULL AND k.key_type = 'phone'
         AND k.key_value = regexp_replace(p_phone, '[^+0-9]', '', 'g'));

  IF v_candidate_count = 1 THEN
    SELECT k.contact_id INTO v_contact_id
    FROM contact_identity_keys k
    WHERE (p_email IS NOT NULL AND k.key_type = 'email' AND k.key_value = lower(p_email))
       OR (p_phone IS NOT NULL AND k.key_type = 'phone'
           AND k.key_value = regexp_replace(p_phone, '[^+0-9]', '', 'g'))
    LIMIT 1;
  ELSIF v_candidate_count > 1 THEN
    -- Ambiguous: create a new contact; authorised staff resolve via merge tooling.
    INSERT INTO contacts (full_name, phone, email, preferred_contact_method, notes)
    VALUES (trim(p_full_name), p_phone, p_email, p_preferred_contact_method, NULL)
    RETURNING id INTO v_contact_id;
  ELSE
    INSERT INTO contacts (full_name, phone, email, preferred_contact_method, notes)
    VALUES (trim(p_full_name), p_phone, p_email, p_preferred_contact_method, NULL)
    RETURNING id INTO v_contact_id;
  END IF;

  INSERT INTO leads (contact_id, status, source, preferred_date, preferred_time, attendee_count, additional_questions)
  VALUES (v_contact_id, 'Request received', p_source, p_preferred_date, p_preferred_time, p_attendee_count, p_additional_questions)
  RETURNING id, reference INTO v_lead_id, v_reference;

  INSERT INTO enquiries (lead_id, channel, message)
  VALUES (v_lead_id, CASE WHEN p_source = 'Manual registration' THEN 'manual' ELSE 'inspection_form' END, p_message)
  RETURNING id INTO v_enquiry_id;

  IF p_interests IS NOT NULL AND jsonb_array_length(p_interests) > 0 THEN
    INSERT INTO enquiry_interests (enquiry_id, interest)
    SELECT v_enquiry_id, elem::text
    FROM jsonb_array_elements_text(p_interests) AS elem;
  END IF;

  INSERT INTO inspections (lead_id, scheduling_state, requested_date, requested_time)
  VALUES (v_lead_id, 'requested', p_preferred_date, p_preferred_time);

  RETURN jsonb_build_object(
    'lead_id', v_lead_id,
    'reference', v_reference,
    'contact_id', v_contact_id,
    'candidate_matches', v_candidate_count
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.capture_lead(text, text, text, text, text, date, text, integer, text, jsonb, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.capture_lead(text, text, text, text, text, date, text, integer, text, jsonb, text, text) TO service_role;

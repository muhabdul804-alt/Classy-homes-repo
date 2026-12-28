-- Atomic website capture and staff manual registration.
-- Existing capture_lead remains available for compatibility; new edge code uses
-- the wrapper below. Existing unresolved claims are not automatically released.

CREATE TABLE IF NOT EXISTS public.lead_qualification_answers (
  lead_id uuid PRIMARY KEY REFERENCES public.leads(id) ON DELETE CASCADE,
  schema_version integer NOT NULL DEFAULT 1,
  answers jsonb NOT NULL CHECK (jsonb_typeof(answers) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.lead_qualification_answers ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.lead_qualification_answers TO authenticated;
GRANT SELECT, INSERT ON public.lead_qualification_answers TO service_role;
CREATE POLICY "qualification staff view" ON public.lead_qualification_answers
  FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

CREATE OR REPLACE FUNCTION public.capture_inspection_atomic(
  p_dedupe_key text, p_capture jsonb, p_answers jsonb
) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp
AS $$
DECLARE v_claim public.lead_submission_claims%ROWTYPE; v_result jsonb;
BEGIN
  IF p_dedupe_key IS NULL OR length(trim(p_dedupe_key)) < 16 THEN
    RAISE EXCEPTION 'Invalid submission key';
  END IF;
  IF jsonb_typeof(p_capture) IS DISTINCT FROM 'object'
     OR jsonb_typeof(p_answers) IS DISTINCT FROM 'object' THEN
    RAISE EXCEPTION 'Invalid capture payload';
  END IF;
  INSERT INTO public.lead_submission_claims(dedupe_key)
  VALUES (p_dedupe_key) ON CONFLICT DO NOTHING;
  IF NOT FOUND THEN
    SELECT * INTO v_claim FROM public.lead_submission_claims
    WHERE dedupe_key = p_dedupe_key;
    IF v_claim.lead_id IS NULL THEN
      RETURN jsonb_build_object('pending', true);
    END IF;
    RETURN jsonb_build_object('duplicate', true, 'lead_id', v_claim.lead_id,
      'reference', (SELECT reference FROM public.leads WHERE id = v_claim.lead_id));
  END IF;

  v_result := public.capture_lead(
    p_capture->>'full_name', p_capture->>'phone', p_capture->>'email',
    p_capture->>'preferred_contact_method', p_capture->>'message',
    (p_capture->>'preferred_date')::date, p_capture->>'preferred_time',
    (p_capture->>'attendee_count')::integer, p_capture->>'additional_questions',
    COALESCE(p_capture->'interests', '[]'::jsonb), p_capture->>'journey_key',
    'Website inspection request'
  );
  INSERT INTO public.lead_qualification_answers(lead_id, answers)
  VALUES ((v_result->>'lead_id')::uuid, p_answers);
  UPDATE public.lead_submission_claims SET lead_id = (v_result->>'lead_id')::uuid
  WHERE dedupe_key = p_dedupe_key;
  RETURN v_result;
END;
$$;
REVOKE ALL ON FUNCTION public.capture_inspection_atomic(text,jsonb,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.capture_inspection_atomic(text,jsonb,jsonb) TO service_role;

CREATE TABLE IF NOT EXISTS public.manual_lead_registration_claims (
  request_id uuid PRIMARY KEY,
  staff_id uuid NOT NULL REFERENCES auth.users(id),
  lead_id uuid NOT NULL REFERENCES public.leads(id)
);
ALTER TABLE public.manual_lead_registration_claims ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.register_manual_lead_atomic(
  p_request_id uuid, p_full_name text, p_phone text, p_email text,
  p_method text, p_message text, p_date date, p_time text
) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp
AS $$
DECLARE v_contact uuid; v_lead uuid; v_reference text; v_existing public.manual_lead_registration_claims%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_cap('contact.create')
     OR NOT public.has_cap('lead.create') THEN
    RAISE EXCEPTION 'Manual registration requires contact.create and lead.create';
  END IF;
  IF p_request_id IS NULL OR p_full_name IS NULL OR length(trim(p_full_name)) < 2
     OR p_phone IS NULL OR nullif(trim(p_phone),'') IS NULL THEN
    RAISE EXCEPTION 'Valid name, phone and request ID required';
  END IF;
  IF p_method IS NULL OR p_method NOT IN ('phone','whatsapp','email')
     OR (p_time IS NOT NULL AND p_date IS NULL) THEN
    RAISE EXCEPTION 'Invalid contact method or inspection preference';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(p_request_id::text, 0));
  SELECT * INTO v_existing FROM public.manual_lead_registration_claims WHERE request_id = p_request_id;
  IF FOUND THEN
    IF v_existing.staff_id <> auth.uid() THEN RAISE EXCEPTION 'Request belongs to another staff account'; END IF;
    RETURN jsonb_build_object('reference', (SELECT reference FROM public.leads WHERE id=v_existing.lead_id), 'duplicate', true);
  END IF;
  INSERT INTO public.contacts(full_name,phone,email,preferred_contact_method,created_by)
  VALUES(trim(p_full_name),trim(p_phone),nullif(trim(p_email),''),p_method,auth.uid()) RETURNING id INTO v_contact;
  INSERT INTO public.leads(contact_id,source,preferred_date,preferred_time,created_by)
  VALUES(v_contact,'Manual registration',p_date,p_time,auth.uid()) RETURNING id,reference INTO v_lead,v_reference;
  INSERT INTO public.enquiries(lead_id,channel,message) VALUES(v_lead,'manual',p_message);
  IF p_date IS NOT NULL THEN
    INSERT INTO public.inspections(lead_id,scheduling_state,requested_date,requested_time)
    VALUES(v_lead,'requested',p_date,p_time);
  END IF;
  INSERT INTO public.manual_lead_registration_claims VALUES(p_request_id,auth.uid(),v_lead);
  RETURN jsonb_build_object('reference',v_reference);
END;
$$;
REVOKE ALL ON FUNCTION public.register_manual_lead_atomic(uuid,text,text,text,text,text,date,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.register_manual_lead_atomic(uuid,text,text,text,text,text,date,text) TO authenticated;

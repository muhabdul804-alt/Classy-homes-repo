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

ALTER TABLE public.lead_submission_claims ADD COLUMN IF NOT EXISTS request_fingerprint text;

CREATE OR REPLACE FUNCTION public.capture_inspection_atomic(
  p_dedupe_key text, p_capture jsonb, p_answers jsonb
) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp
AS $$
DECLARE v_claim public.lead_submission_claims%ROWTYPE; v_result jsonb;
  v_fingerprint text := md5((p_capture - 'journey_key')::text || p_answers::text);
BEGIN
  IF p_dedupe_key IS NULL OR length(trim(p_dedupe_key)) < 16 THEN
    RAISE EXCEPTION 'Invalid submission key';
  END IF;
  IF jsonb_typeof(p_capture) IS DISTINCT FROM 'object'
     OR jsonb_typeof(p_answers) IS DISTINCT FROM 'object' THEN
    RAISE EXCEPTION 'Invalid capture payload';
  END IF;
  INSERT INTO public.lead_submission_claims(dedupe_key,request_fingerprint)
  VALUES (p_dedupe_key,v_fingerprint) ON CONFLICT DO NOTHING;
  IF NOT FOUND THEN
    SELECT * INTO v_claim FROM public.lead_submission_claims
    WHERE dedupe_key = p_dedupe_key;
    IF v_claim.request_fingerprint IS NOT NULL AND v_claim.request_fingerprint <> v_fingerprint THEN
      RAISE EXCEPTION 'Submission key does not match the original request';
    END IF;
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

-- Preserve all three evidence classifications for new report entries. Historical
-- false flags cannot distinguish observation from assessment; do not infer either.
ALTER TABLE public.inspection_report_entries ADD COLUMN IF NOT EXISTS evidence_classification text;
UPDATE public.inspection_report_entries SET evidence_classification='customer_statement'
WHERE declared_by_visitor AND evidence_classification IS NULL;
ALTER TABLE public.inspection_report_entries ADD CONSTRAINT report_entry_evidence_classification
CHECK (evidence_classification IS NULL OR evidence_classification IN
  ('customer_statement','manager_observation','manager_assessment'));
CREATE UNIQUE INDEX IF NOT EXISTS inspection_report_version_unique
ON public.inspection_reports(inspection_id,report_version);

CREATE OR REPLACE FUNCTION public.submit_inspection_report(
  p_inspection_id uuid, p_stage_entries jsonb, p_operational_outcome text, p_lead_note text DEFAULT NULL
) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE v_inspection public.inspections%ROWTYPE; v_report uuid; v_version integer;
  v_entry jsonb; v_state text; v_class text; v_stage integer;
BEGIN
  IF NOT public.has_cap('inspection.report') THEN RAISE EXCEPTION 'Inspection report capability required'; END IF;
  SELECT * INTO v_inspection FROM public.inspections WHERE id=p_inspection_id FOR UPDATE;
  IF NOT FOUND OR v_inspection.scheduling_state <> 'confirmed' THEN
    RAISE EXCEPTION 'Inspection is not available for reporting';
  END IF;
  IF jsonb_typeof(p_stage_entries) IS DISTINCT FROM 'array' OR jsonb_array_length(p_stage_entries)=0 THEN
    RAISE EXCEPTION 'Report entries required';
  END IF;
  v_state := CASE p_operational_outcome WHEN 'completed' THEN 'completed'
    WHEN 'customer_did_not_attend' THEN 'no_show' WHEN 'cancelled' THEN 'cancelled'
    WHEN 'rescheduled' THEN 'requested' WHEN 'additional_information_requested' THEN 'requested' END;
  IF v_state IS NULL THEN RAISE EXCEPTION 'Unknown operational outcome'; END IF;
  SELECT COALESCE(max(report_version),0)+1 INTO v_version FROM public.inspection_reports WHERE inspection_id=p_inspection_id;
  INSERT INTO public.inspection_reports(inspection_id,report_version,submitted_by)
  VALUES(p_inspection_id,v_version,auth.uid()) RETURNING id INTO v_report;
  FOR v_entry IN SELECT * FROM jsonb_array_elements(p_stage_entries) LOOP
    v_class:=v_entry->>'classification'; v_stage:=(v_entry->>'stage')::integer;
    IF v_class IS NULL OR v_class NOT IN ('customer_statement','manager_observation','manager_assessment')
       OR v_stage IS NULL OR v_stage NOT BETWEEN 1 AND 7
       OR nullif(trim(v_entry->>'field_key'),'') IS NULL THEN RAISE EXCEPTION 'Invalid report entry'; END IF;
    INSERT INTO public.inspection_report_entries(report_id,stage,field_key,field_value,declared_by_visitor,evidence_classification)
    VALUES(v_report,v_stage,v_entry->>'field_key',v_entry->>'field_value',v_class='customer_statement',v_class);
  END LOOP;
  UPDATE public.inspections SET scheduling_state=v_state,updated_at=now() WHERE id=p_inspection_id;
  IF nullif(trim(p_lead_note),'') IS NOT NULL THEN
    INSERT INTO public.interactions(contact_id,lead_id,interaction_type,summary,recorded_by)
    SELECT l.contact_id,l.id,'inspection',p_lead_note,auth.uid() FROM public.leads l WHERE l.id=v_inspection.lead_id;
  END IF;
  RETURN jsonb_build_object('report_id',v_report,'report_version',v_version,'inspection_state',v_state);
END;
$$;
REVOKE EXECUTE ON FUNCTION public.submit_inspection_report(uuid,jsonb,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.submit_inspection_report(uuid,jsonb,text,text) TO authenticated;

CREATE OR REPLACE FUNCTION public.amend_inspection_report(
  p_report_id uuid, p_amendment_note text, p_entries jsonb DEFAULT NULL
) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE v_prior public.inspection_reports%ROWTYPE; v_new uuid; v_version integer; v_entry jsonb; v_class text; v_stage integer;
BEGIN
  IF NOT public.has_cap('inspection.review') THEN RAISE EXCEPTION 'Inspection review capability required'; END IF;
  IF nullif(trim(p_amendment_note),'') IS NULL THEN RAISE EXCEPTION 'Amendment note required'; END IF;
  SELECT * INTO v_prior FROM public.inspection_reports WHERE id=p_report_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Report not found'; END IF;
  PERFORM 1 FROM public.inspections WHERE id=v_prior.inspection_id FOR UPDATE;
  IF v_prior.superseded OR EXISTS(SELECT 1 FROM public.inspection_reports
    WHERE inspection_id=v_prior.inspection_id AND report_version>v_prior.report_version) THEN
    RAISE EXCEPTION 'Report is no longer the latest version';
  END IF;
  v_version:=v_prior.report_version+1;
  UPDATE public.inspection_reports SET superseded=true WHERE id=p_report_id;
  INSERT INTO public.inspection_reports(inspection_id,report_version,submitted_by)
  VALUES(v_prior.inspection_id,v_version,auth.uid()) RETURNING id INTO v_new;
  IF p_entries IS NULL THEN
    INSERT INTO public.inspection_report_entries(report_id,stage,field_key,field_value,declared_by_visitor,evidence_classification)
    SELECT v_new,stage,field_key,field_value,declared_by_visitor,evidence_classification
    FROM public.inspection_report_entries WHERE report_id=p_report_id;
  ELSE
    IF jsonb_typeof(p_entries) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Invalid entries'; END IF;
    FOR v_entry IN SELECT * FROM jsonb_array_elements(p_entries) LOOP
      v_class:=v_entry->>'classification'; v_stage:=(v_entry->>'stage')::integer;
      IF v_class IS NULL OR v_class NOT IN ('customer_statement','manager_observation','manager_assessment')
        OR v_stage IS NULL OR v_stage NOT BETWEEN 1 AND 7 OR nullif(trim(v_entry->>'field_key'),'') IS NULL
      THEN RAISE EXCEPTION 'Invalid report entry'; END IF;
      INSERT INTO public.inspection_report_entries(report_id,stage,field_key,field_value,declared_by_visitor,evidence_classification)
      VALUES(v_new,v_stage,v_entry->>'field_key',v_entry->>'field_value',v_class='customer_statement',v_class);
    END LOOP;
  END IF;
  INSERT INTO public.inspection_report_amendments(report_id,amended_by,amendment_note,prior_version,new_version)
  VALUES(v_new,auth.uid(),p_amendment_note,v_prior.report_version,v_version);
  RETURN jsonb_build_object('report_id',v_new,'report_version',v_version);
END;
$$;
REVOKE EXECUTE ON FUNCTION public.amend_inspection_report(uuid,text,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.amend_inspection_report(uuid,text,jsonb) TO authenticated;

-- D-015 / REQ-017: matching phone/email produces candidates only. Public capture
-- cannot establish verified identity, so it always creates a distinct contact.
CREATE OR REPLACE FUNCTION public.capture_lead(
  p_full_name text,p_phone text,p_email text,p_preferred_contact_method text,p_message text,
  p_preferred_date date,p_preferred_time text,p_attendee_count integer,p_additional_questions text,
  p_interests jsonb DEFAULT '[]'::jsonb,p_journey_key text DEFAULT NULL,
  p_source text DEFAULT 'Website inspection request'
) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE v_contact uuid; v_lead uuid; v_enquiry uuid; v_reference text; v_candidates integer;
BEGIN
  IF p_full_name IS NULL OR length(trim(p_full_name))<2 THEN RAISE EXCEPTION 'Valid full name required'; END IF;
  IF nullif(trim(p_phone),'') IS NULL AND nullif(trim(p_email),'') IS NULL THEN
    RAISE EXCEPTION 'A phone number or email address is required';
  END IF;
  SELECT count(DISTINCT k.contact_id) INTO v_candidates FROM public.contact_identity_keys k
  WHERE (nullif(trim(p_email),'') IS NOT NULL AND k.key_type='email' AND k.key_value=lower(trim(p_email)))
     OR (nullif(trim(p_phone),'') IS NOT NULL AND k.key_type='phone'
       AND k.key_value=regexp_replace(p_phone,'[^+0-9]','','g'));
  INSERT INTO public.contacts(full_name,phone,email,preferred_contact_method,notes)
  VALUES(trim(p_full_name),p_phone,p_email,p_preferred_contact_method,NULL) RETURNING id INTO v_contact;
  INSERT INTO public.leads(contact_id,status,source,preferred_date,preferred_time,attendee_count,additional_questions)
  VALUES(v_contact,'Request received',p_source,p_preferred_date,p_preferred_time,p_attendee_count,p_additional_questions)
  RETURNING id,reference INTO v_lead,v_reference;
  INSERT INTO public.enquiries(lead_id,channel,message)
  VALUES(v_lead,CASE WHEN p_source='Manual registration' THEN 'manual' ELSE 'inspection_form' END,p_message)
  RETURNING id INTO v_enquiry;
  IF p_interests IS NOT NULL AND jsonb_array_length(p_interests)>0 THEN
    INSERT INTO public.enquiry_interests(enquiry_id,interest)
    SELECT v_enquiry,elem FROM jsonb_array_elements_text(p_interests) AS elem;
  END IF;
  INSERT INTO public.inspections(lead_id,scheduling_state,requested_date,requested_time)
  VALUES(v_lead,'requested',p_preferred_date,p_preferred_time);
  RETURN jsonb_build_object('lead_id',v_lead,'reference',v_reference,'contact_id',v_contact,'candidate_matches',v_candidates);
END;
$$;
REVOKE EXECUTE ON FUNCTION public.capture_lead(text,text,text,text,text,date,text,integer,text,jsonb,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.capture_lead(text,text,text,text,text,date,text,integer,text,jsonb,text,text) TO service_role;

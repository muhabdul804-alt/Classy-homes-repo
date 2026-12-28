-- SRC-005 section 6: structured offline enquiry provenance.
CREATE TABLE public.manual_lead_details (
  lead_id uuid PRIMARY KEY REFERENCES public.leads(id),
  whatsapp_number text,
  source_channel text NOT NULL CHECK (source_channel IN ('walk-in','phone','whatsapp','referral','direct introduction','other')),
  source_detail text,
  property_interest text,
  unit_interest text,
  requirements text,
  assigned_staff uuid REFERENCES auth.users(id),
  next_action text,
  follow_up_date date,
  factual_notes text,
  recorded_by uuid NOT NULL REFERENCES auth.users(id),
  recorded_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.manual_lead_details ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.manual_lead_details TO authenticated;
CREATE POLICY manual_lead_details_staff_read ON public.manual_lead_details
  FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

CREATE FUNCTION public.register_manual_lead_with_details(
  p_request_id uuid,p_full_name text,p_phone text,p_email text,p_method text,
  p_message text,p_date date,p_time text,p_details jsonb
) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE v_result jsonb; v_lead uuid; v_channel text;
BEGIN
  IF jsonb_typeof(p_details) IS DISTINCT FROM 'object' THEN RAISE EXCEPTION 'Manual enquiry details required'; END IF;
  v_channel := p_details->>'source_channel';
  IF v_channel IS NULL OR v_channel NOT IN ('walk-in','phone','whatsapp','referral','direct introduction','other') THEN
    RAISE EXCEPTION 'Invalid manual enquiry source';
  END IF;
  v_result := public.register_manual_lead_atomic(p_request_id,p_full_name,p_phone,p_email,p_method,p_message,p_date,p_time);
  SELECT id INTO STRICT v_lead FROM public.leads WHERE reference=v_result->>'reference';
  INSERT INTO public.manual_lead_details(lead_id,whatsapp_number,source_channel,source_detail,property_interest,unit_interest,requirements,assigned_staff,next_action,follow_up_date,factual_notes,recorded_by)
  VALUES(v_lead,nullif(trim(p_details->>'whatsapp_number'),''),v_channel,
    nullif(trim(p_details->>'source_detail'),''),nullif(trim(p_details->>'property_interest'),''),
    nullif(trim(p_details->>'unit_interest'),''),nullif(trim(p_details->>'requirements'),''),
    (p_details->>'assigned_staff')::uuid,nullif(trim(p_details->>'next_action'),''),
    (p_details->>'follow_up_date')::date,nullif(trim(p_details->>'factual_notes'),''),auth.uid())
  ON CONFLICT (lead_id) DO NOTHING;
  RETURN v_result;
END $$;
REVOKE ALL ON FUNCTION public.register_manual_lead_with_details(uuid,text,text,text,text,text,date,text,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.register_manual_lead_with_details(uuid,text,text,text,text,text,date,text,jsonb) TO authenticated;

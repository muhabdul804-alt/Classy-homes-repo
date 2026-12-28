-- SRC-005: candidate-only identity resolution and independent opportunity lifecycle.
ALTER TABLE public.contact_merges ADD COLUMN evidence_reference text;
ALTER TABLE public.contact_merges ADD COLUMN merge_method text;
ALTER TABLE public.contact_merges ADD CONSTRAINT contact_merge_distinct CHECK(primary_contact_id <> merged_contact_id);
CREATE UNIQUE INDEX contact_merge_once ON public.contact_merges(merged_contact_id);

CREATE FUNCTION public.merge_verified_contacts(p_primary uuid,p_duplicate uuid,p_method text,p_evidence text,p_reason text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE v_id uuid; v_count integer;
BEGIN
  IF NOT public.has_cap('contact.merge') THEN RAISE EXCEPTION 'Contact merge capability required'; END IF;
  IF p_primary IS NULL OR p_duplicate IS NULL OR p_primary=p_duplicate
     OR nullif(trim(p_method),'') IS NULL OR nullif(trim(p_evidence),'') IS NULL
     OR nullif(trim(p_reason),'') IS NULL THEN RAISE EXCEPTION 'Verified merge evidence, method and reason required'; END IF;
  PERFORM 1 FROM public.contacts WHERE id IN (p_primary,p_duplicate) ORDER BY id FOR UPDATE;
  SELECT count(*) INTO v_count FROM public.contacts WHERE id IN (p_primary,p_duplicate);
  IF v_count<>2 THEN RAISE EXCEPTION 'Contacts not found'; END IF;
  IF EXISTS(SELECT 1 FROM public.contacts WHERE id IN (p_primary,p_duplicate) AND merged_into IS NOT NULL)
     OR EXISTS(SELECT 1 FROM public.contacts WHERE merged_into=p_duplicate) THEN
    RAISE EXCEPTION 'Merge chain requires separate authorised review';
  END IF;
  INSERT INTO public.contact_merges(primary_contact_id,merged_contact_id,merged_by,reason,evidence_reference,merge_method)
  VALUES(p_primary,p_duplicate,auth.uid(),trim(p_reason),trim(p_evidence),trim(p_method)) RETURNING id INTO v_id;
  UPDATE public.contacts SET merged_into=p_primary WHERE id=p_duplicate;
  -- Original records and their lead/enquiry provenance remain intact.
  RETURN v_id;
END $$;
REVOKE ALL ON FUNCTION public.merge_verified_contacts(uuid,uuid,text,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.merge_verified_contacts(uuid,uuid,text,text,text) TO authenticated;

CREATE TABLE public.opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id uuid NOT NULL REFERENCES public.contacts(id),
  lead_id uuid UNIQUE REFERENCES public.leads(id),
  stage text NOT NULL DEFAULT 'Qualified' CHECK(stage IN ('Qualified','Inspection scheduled','Inspected','Offer/negotiation','Transaction progressing','Closed-won','Closed-lost')),
  created_by uuid NOT NULL REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.opportunity_stage_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id uuid NOT NULL REFERENCES public.opportunities(id),
  from_stage text,
  to_stage text NOT NULL,
  changed_by uuid NOT NULL REFERENCES auth.users(id),
  changed_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunity_stage_history ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.opportunities,public.opportunity_stage_history TO authenticated;
CREATE POLICY opportunity_admin_read ON public.opportunities FOR SELECT TO authenticated USING(public.is_admin());
CREATE POLICY opportunity_history_admin_read ON public.opportunity_stage_history FOR SELECT TO authenticated USING(public.is_admin());
-- No client writes or commercial activation are granted here. Lead closure does not create a transaction.

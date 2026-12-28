-- Explicit Admin opportunity workflow; never inferred from lead closure.
CREATE FUNCTION public.create_opportunity(p_contact uuid,p_lead uuid DEFAULT NULL)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE v_id uuid;
BEGIN
 IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin required'; END IF;
 PERFORM 1 FROM public.contacts WHERE id=p_contact AND merged_into IS NULL;
 IF NOT FOUND THEN RAISE EXCEPTION 'Active contact required'; END IF;
 IF p_lead IS NOT NULL AND NOT EXISTS(SELECT 1 FROM public.leads WHERE id=p_lead AND contact_id=p_contact) THEN RAISE EXCEPTION 'Lead must belong to contact'; END IF;
 INSERT INTO public.opportunities(contact_id,lead_id,created_by) VALUES(p_contact,p_lead,auth.uid()) RETURNING id INTO v_id;
 INSERT INTO public.opportunity_stage_history(opportunity_id,to_stage,changed_by) VALUES(v_id,'Qualified',auth.uid());
 RETURN v_id;
END $$;
CREATE FUNCTION public.advance_opportunity(p_id uuid,p_expected text,p_next text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE v_current text;
BEGIN
 IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin required'; END IF;
 SELECT stage INTO STRICT v_current FROM public.opportunities WHERE id=p_id FOR UPDATE;
 IF v_current<>p_expected THEN RAISE EXCEPTION 'Opportunity changed; refresh required'; END IF;
 IF p_next NOT IN ('Qualified','Inspection scheduled','Inspected','Offer/negotiation','Transaction progressing','Closed-won','Closed-lost') OR p_next=v_current THEN RAISE EXCEPTION 'Invalid opportunity stage'; END IF;
 UPDATE public.opportunities SET stage=p_next,updated_at=now() WHERE id=p_id;
 INSERT INTO public.opportunity_stage_history(opportunity_id,from_stage,to_stage,changed_by) VALUES(p_id,v_current,p_next,auth.uid());
END $$;
REVOKE ALL ON FUNCTION public.create_opportunity(uuid,uuid),public.advance_opportunity(uuid,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.create_opportunity(uuid,uuid),public.advance_opportunity(uuid,text,text) TO authenticated;

-- Preserve the existing canonical task table; do not copy or delete historical tasks.
-- Replace only the untested parallel workflow introduced on the audit branch.
DROP FUNCTION IF EXISTS public.create_lead_followup(uuid,uuid,text,date);
DROP FUNCTION IF EXISTS public.complete_lead_followup(uuid);
DROP TABLE IF EXISTS public.lead_followups;
CREATE FUNCTION public.create_lead_followup(p_lead uuid,p_staff uuid,p_action text,p_due date) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE v_id uuid; v_contact uuid;
BEGIN
 IF NOT public.has_cap('interaction.record') OR NOT EXISTS(SELECT 1 FROM public.assignable_staff() WHERE id=p_staff) OR length(trim(coalesce(p_action,'')))=0 OR p_due IS NULL THEN RAISE EXCEPTION 'Invalid or unauthorised follow-up'; END IF;
 SELECT contact_id INTO STRICT v_contact FROM public.leads WHERE id=p_lead;
 INSERT INTO public.follow_up_tasks(lead_id,contact_id,task,due_date,assigned_to,created_by)
 VALUES(p_lead,v_contact,trim(p_action),p_due,p_staff,auth.uid()) RETURNING id INTO v_id;
 RETURN v_id;
END $$;
CREATE FUNCTION public.complete_lead_followup(p_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
BEGIN
 IF NOT public.has_cap('interaction.record') THEN RAISE EXCEPTION 'Not authorised'; END IF;
 UPDATE public.follow_up_tasks SET status='done',updated_at=now() WHERE id=p_id AND status='open';
 IF NOT FOUND THEN RAISE EXCEPTION 'Follow-up already completed or unavailable'; END IF;
END $$;
REVOKE ALL ON FUNCTION public.create_lead_followup(uuid,uuid,text,date),public.complete_lead_followup(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.create_lead_followup(uuid,uuid,text,date),public.complete_lead_followup(uuid) TO authenticated;

-- Authorised staff picker and lead follow-up workflow.
CREATE FUNCTION public.assignable_staff() RETURNS TABLE(id uuid,email text)
LANGUAGE sql SECURITY DEFINER SET search_path=public,auth,pg_temp AS $$
 SELECT u.id,u.email::text FROM auth.users u JOIN public.authorized_accounts a ON lower(a.email::text)=lower(u.email)
 WHERE a.role_id IN ('admin','manager') AND a.provisioned_at IS NOT NULL AND public.has_cap('lead.view') ORDER BY u.email
$$;
REVOKE ALL ON FUNCTION public.assignable_staff() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.assignable_staff() TO authenticated;
CREATE TABLE public.lead_followups(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),lead_id uuid NOT NULL REFERENCES public.leads(id),
 assigned_staff uuid NOT NULL REFERENCES auth.users(id),next_action text NOT NULL CHECK(length(trim(next_action))>0),
 due_date date NOT NULL,completed_at timestamptz,created_by uuid NOT NULL REFERENCES auth.users(id),created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.lead_followups ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.lead_followups TO authenticated;
CREATE POLICY staff_followups_read ON public.lead_followups FOR SELECT TO authenticated USING(public.has_cap('lead.view'));
CREATE FUNCTION public.create_lead_followup(p_lead uuid,p_staff uuid,p_action text,p_due date) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,auth,pg_temp AS $$
DECLARE v_id uuid;
BEGIN
 IF NOT public.has_cap('lead.advance') OR NOT EXISTS(SELECT 1 FROM public.assignable_staff() WHERE id=p_staff) OR length(trim(coalesce(p_action,'')))=0 OR p_due IS NULL THEN RAISE EXCEPTION 'Invalid or unauthorised follow-up'; END IF;
 INSERT INTO public.lead_followups(lead_id,assigned_staff,next_action,due_date,created_by) VALUES(p_lead,p_staff,trim(p_action),p_due,auth.uid()) RETURNING id INTO v_id;
 RETURN v_id;
END $$;
CREATE FUNCTION public.complete_lead_followup(p_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
BEGIN
 IF NOT public.has_cap('lead.advance') THEN RAISE EXCEPTION 'Not authorised'; END IF;
 UPDATE public.lead_followups SET completed_at=now() WHERE id=p_id AND completed_at IS NULL;
 IF NOT FOUND THEN RAISE EXCEPTION 'Follow-up already completed or unavailable'; END IF;
END $$;
REVOKE ALL ON FUNCTION public.create_lead_followup(uuid,uuid,text,date),public.complete_lead_followup(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.create_lead_followup(uuid,uuid,text,date),public.complete_lead_followup(uuid) TO authenticated;

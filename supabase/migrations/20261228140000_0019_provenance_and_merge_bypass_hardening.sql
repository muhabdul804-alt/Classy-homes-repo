-- The detailed wrapper is the only authenticated manual-registration entry point.
-- Its security-definer owner can still invoke the original atomic implementation.
REVOKE EXECUTE ON FUNCTION public.register_manual_lead_atomic(uuid,text,text,text,text,text,date,text) FROM authenticated;

-- Existing contact UPDATE policy must not allow staff to bypass verified merge.
CREATE FUNCTION public.guard_contact_merge_pointer() RETURNS trigger
LANGUAGE plpgsql SET search_path=public,pg_temp AS $$
BEGIN
  IF NEW.merged_into IS DISTINCT FROM OLD.merged_into AND current_user='authenticated' THEN
    RAISE EXCEPTION 'Contact merge pointer requires verified merge workflow';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER guard_contact_merge_pointer BEFORE UPDATE OF merged_into ON public.contacts
FOR EACH ROW EXECUTE FUNCTION public.guard_contact_merge_pointer();
REVOKE INSERT,UPDATE,DELETE ON public.contact_merges FROM authenticated;

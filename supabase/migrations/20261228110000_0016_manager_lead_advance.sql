-- Authorised operational Manager lead progression.
-- SRC-005 permits Manager to update permitted lead statuses / Update Lead Outcome.
-- The existing transition trigger remains the authority for legal transitions and
-- reserves every closing or reopening transition for lead.close.

INSERT INTO public.role_capabilities (role_id, capability_id)
SELECT 'manager', 'lead.advance'
WHERE EXISTS (SELECT 1 FROM public.roles WHERE id = 'manager')
  AND EXISTS (SELECT 1 FROM public.capabilities WHERE id = 'lead.advance')
ON CONFLICT (role_id, capability_id) DO NOTHING;

-- Staff clients may update only the status column. Other lead data remains
-- outside this operation and must use its own authorised workflow.
REVOKE UPDATE ON public.leads FROM authenticated;
GRANT UPDATE (status) ON public.leads TO authenticated;

DROP POLICY IF EXISTS "leads update with cap" ON public.leads;
CREATE POLICY "leads update with cap" ON public.leads
FOR UPDATE TO authenticated
USING (public.has_cap('lead.advance') OR public.has_cap('lead.close'))
WITH CHECK (public.has_cap('lead.advance') OR public.has_cap('lead.close'));

-- No lead.close grant is added. The existing BEFORE trigger checks the
-- transition matrix and rejects closing/reopening without lead.close.

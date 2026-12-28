/*
# Privilege hardening — revoke broad grants on roles/role_capabilities, grant scoped service_role

1. Purpose
   Phase 14 privilege-escalation review found that the `roles` and
   `role_capabilities` tables (which define the permission model) carried
   broad blanket grants to anon and authenticated — including TRUNCATE —
   left from the original grant-all migration step. Nothing in the
   application reads these tables directly: all capability checks go through
   the has_cap / is_admin SECURITY DEFINER functions, and no client code
   queries them.

2. Changes
   - Revoke ALL privileges on public.roles and public.role_capabilities from
     anon, authenticated and PUBLIC.
   - Grant SELECT only on both tables to service_role (used by
     edge functions via has_cap/ownership logic and any server-side checks).

3. Security changes
   - Removes TRUNCATE/DELETE/UPDATE/INSERT capability on the permission
     tables from every client-facing role. Privilege escalation through
     these tables is no longer possible even in principle.

4. Notes
   - Idempotent (REVOKE/GRANT are naturally so). No data modified.
   - RLS was already enabled on both tables with no client policies, so the
     Data API previously returned zero rows anyway; this removes the
     underlying grant surface as well.
*/

REVOKE ALL ON public.roles FROM anon, authenticated, PUBLIC;
REVOKE ALL ON public.role_capabilities FROM anon, authenticated, PUBLIC;

GRANT SELECT ON public.roles TO service_role;
GRANT SELECT ON public.role_capabilities TO service_role;

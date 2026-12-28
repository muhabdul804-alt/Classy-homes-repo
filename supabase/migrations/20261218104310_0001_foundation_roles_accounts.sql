/*
# Classy Homes — Foundation: roles, accounts, capabilities

1. Plain-English summary
Creates the security foundation for the rebuilt Classy Homes system: the
two-account operating model (Admin and Manager), the capability catalogue used by
RLS policies, and the account allowlist. Public self-registration stays disabled;
accounts are provisioned only into the allowlist by an Admin.

2. New tables
- `roles` — the two approved roles: admin, manager.
- `capabilities` — capability keys used in policies (e.g. lead.view).
- `role_capabilities` — which role holds which capability. Only confirmed
  capabilities are seeded; the granular matrix (CE-003/P-001) remains pending.
- `authorized_accounts` — email allowlist. Empty by design; no invented credentials.

3. Security
- RLS enabled on all four tables.
- Capability tables are read-only reference data for authenticated users.
- Allowlist access restricted to Admin via is_admin().
- is_admin() is SECURITY DEFINER with locked search_path; execute revoked from
  PUBLIC/anon. Defined AFTER the tables and BEFORE the policies that use it.

4. Notes
- Idempotent: safe to re-run with the same filename.
- No auto-provisioning trigger; provisioning is an explicit Admin action.
*/

CREATE SCHEMA IF NOT EXISTS extensions;
CREATE EXTENSION IF NOT EXISTS citext WITH SCHEMA extensions;

CREATE TABLE IF NOT EXISTS roles (
  id text PRIMARY KEY,
  description text NOT NULL
);

CREATE TABLE IF NOT EXISTS capabilities (
  id text PRIMARY KEY,
  description text NOT NULL
);

CREATE TABLE IF NOT EXISTS role_capabilities (
  role_id text NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  capability_id text NOT NULL REFERENCES capabilities(id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, capability_id)
);

CREATE TABLE IF NOT EXISTS authorized_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email extensions.citext NOT NULL UNIQUE,
  role_id text NOT NULL REFERENCES roles(id),
  provisioned_at timestamptz,
  provisioned_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO roles (id, description) VALUES
  ('admin', 'Full administrative control of the Admin Control Center'),
  ('manager', 'Restricted Manager workspace with operational-only capabilities')
ON CONFLICT (id) DO NOTHING;

INSERT INTO capabilities (id, description) VALUES
  ('contact.create', 'Register a new contact/customer'),
  ('contact.view', 'View contact records'),
  ('contact.merge', 'Merge contact identities (Admin only)'),
  ('lead.create', 'Register a lead manually or via website'),
  ('lead.view', 'View lead records'),
  ('lead.advance', 'Move a lead between approved statuses'),
  ('lead.close', 'Mark a lead Closed-won or Closed-lost (Admin only)'),
  ('interaction.record', 'Record a customer interaction'),
  ('inspection.report', 'Submit an operational inspection report'),
  ('inspection.review', 'Review and amend inspection reports with history'),
  ('attribution.view', 'View attribution and Growth Intelligence data (Admin only)'),
  ('user.manage', 'Provision accounts and manage the allowlist (Admin only)'),
  ('export.data', 'Export CRM data (pending decision)'),
  ('document.manage', 'Manage private customer documents')
ON CONFLICT (id) DO NOTHING;

-- Confirmed capability assignments only (CE-003: granular matrix pending).
INSERT INTO role_capabilities (role_id, capability_id) VALUES
  ('admin', 'contact.create'),
  ('admin', 'contact.view'),
  ('admin', 'contact.merge'),
  ('admin', 'lead.create'),
  ('admin', 'lead.view'),
  ('admin', 'lead.advance'),
  ('admin', 'lead.close'),
  ('admin', 'interaction.record'),
  ('admin', 'inspection.report'),
  ('admin', 'inspection.review'),
  ('admin', 'attribution.view'),
  ('admin', 'user.manage'),
  ('admin', 'export.data'),
  ('admin', 'document.manage'),
  ('manager', 'contact.create'),
  ('manager', 'contact.view'),
  ('manager', 'lead.create'),
  ('manager', 'lead.view'),
  ('manager', 'interaction.record'),
  ('manager', 'inspection.report')
ON CONFLICT (role_id, capability_id) DO NOTHING;

ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE capabilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_capabilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE authorized_accounts ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON roles, capabilities, role_capabilities TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON authorized_accounts TO authenticated;

-- Helper: server-side role check from the allowlist. Created before the policies
-- that call it; SECURITY DEFINER so allowlist RLS does not recurse.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, pg_temp
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM authorized_accounts
    WHERE email = (SELECT email FROM auth.users WHERE id = auth.uid())
      AND role_id = 'admin'
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

DROP POLICY IF EXISTS "roles readable by authenticated" ON roles;
CREATE POLICY "roles readable by authenticated"
ON roles FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "capabilities readable by authenticated" ON capabilities;
CREATE POLICY "capabilities readable by authenticated"
ON capabilities FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "role capabilities readable by authenticated" ON role_capabilities;
CREATE POLICY "role capabilities readable by authenticated"
ON role_capabilities FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "accounts allowlist admin only" ON authorized_accounts;
CREATE POLICY "accounts allowlist admin only"
ON authorized_accounts FOR SELECT TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "accounts allowlist admin insert" ON authorized_accounts;
CREATE POLICY "accounts allowlist admin insert"
ON authorized_accounts FOR INSERT TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "accounts allowlist admin update" ON authorized_accounts;
CREATE POLICY "accounts allowlist admin update"
ON authorized_accounts FOR UPDATE TO authenticated
USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "accounts allowlist admin delete" ON authorized_accounts;
CREATE POLICY "accounts allowlist admin delete"
ON authorized_accounts FOR DELETE TO authenticated
USING (public.is_admin());

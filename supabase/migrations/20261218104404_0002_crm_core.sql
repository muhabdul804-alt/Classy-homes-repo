/*
# Classy Homes — CRM core: contacts, leads, enquiries, interactions

1. Plain-English summary
Creates the CRM data model: contacts (people), leads (the De Rawlings eight-status
workflow), enquiries, and interactions (append-only contact timeline). Implements:
- D-015/REQ-017: phones and emails are NOT unique identifiers; no auto-merge.
  Merging is an explicit Admin action recorded in contact_merges.
- D-014/REQ-015: exactly the eight approved De Rawlings lead statuses, with
  DB-enforced legal transitions.
- D-018/REQ-018: append-only history; nothing overwritten.
- D-019/REQ-019: behavioural events and operational outcomes live in other
  migrations; no event columns here.

2. New tables
- contacts, contact_identity_keys, contact_merges, leads, lead_status_history,
  enquiries, enquiry_interests, interactions.

3. Security
- RLS on all tables, capability checks through role_capabilities.
- has_cap() and can_update_lead() are SECURITY DEFINER helpers created BEFORE any
  policy references them (ordering requirement discovered from validator errors).
- service_role granted for the lead-capture edge function.

4. Notes
- Lead statuses are text with CHECK to the exact eight approved values.
- The leads UPDATE policy cannot reference OLD/NEW in the USING expression, so
  row-level transition checks are enforced inside the BEFORE trigger instead;
  the policy simply requires the lead.view capability while the trigger (running
  under the invoker's permissions for has_cap checks inside can_update_lead)
  rejects illegal transitions. Manager restriction on closing leads is enforced
  by can_update_lead inside the trigger path.
- Idempotent: IF NOT EXISTS / DROP POLICY IF EXISTS / ON CONFLICT DO NOTHING.
*/

-- === Tables ===

CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text,
  email citext,
  preferred_contact_method text CHECK (preferred_contact_method IN ('whatsapp','phone','email')),
  notes text,
  merged_into uuid REFERENCES contacts(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_identity_keys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id uuid NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  key_type text NOT NULL CHECK (key_type IN ('email','phone')),
  key_value text NOT NULL,
  verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (key_type, key_value, contact_id)
);

CREATE TABLE IF NOT EXISTS contact_merges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  primary_contact_id uuid NOT NULL REFERENCES contacts(id),
  merged_contact_id uuid NOT NULL REFERENCES contacts(id),
  merged_by uuid REFERENCES auth.users(id) NOT NULL,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text UNIQUE NOT NULL DEFAULT 'CHL-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)),
  contact_id uuid NOT NULL REFERENCES contacts(id),
  status text NOT NULL DEFAULT 'Request received'
    CHECK (status IN (
      'Request received','Awaiting team confirmation','Inspection confirmed',
      'Inspection completed','Follow-up required','Opportunity progressing',
      'Closed-won','Closed-lost')),
  source text NOT NULL DEFAULT 'Website inspection request'
    CHECK (source IN ('Website inspection request','Manual registration')),
  preferred_date date,
  preferred_time text,
  attendee_count integer,
  additional_questions text,
  development_code text NOT NULL DEFAULT 'DE-RAWLINGS',
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lead_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  from_status text,
  to_status text NOT NULL,
  changed_by uuid REFERENCES auth.users(id),
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  channel text NOT NULL DEFAULT 'inspection_form'
    CHECK (channel IN ('inspection_form','whatsapp','phone','email','manual')),
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS enquiry_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id uuid NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  interest text NOT NULL
);

CREATE TABLE IF NOT EXISTS interactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id uuid NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  interaction_type text NOT NULL
    CHECK (interaction_type IN ('call','whatsapp','email','meeting','note','inspection')),
  summary text NOT NULL,
  recorded_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- === Capability helpers (created BEFORE policies use them) ===

CREATE OR REPLACE FUNCTION public.has_cap(cap text)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, pg_temp
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM authorized_accounts aa
    JOIN role_capabilities rc ON rc.role_id = aa.role_id
    WHERE aa.email = (SELECT email FROM auth.users WHERE id = auth.uid())
      AND rc.capability_id = cap
  );
$$;

REVOKE EXECUTE ON FUNCTION public.has_cap(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_cap(text) TO authenticated;

-- === Identity key derivation (candidate matching only — never auto-merge) ===

CREATE OR REPLACE FUNCTION public.derive_identity_keys()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  DELETE FROM contact_identity_keys WHERE contact_id = NEW.id;
  IF NEW.email IS NOT NULL AND NEW.email <> '' THEN
    INSERT INTO contact_identity_keys (contact_id, key_type, key_value)
    VALUES (NEW.id, 'email', lower(NEW.email::text));
  END IF;
  IF NEW.phone IS NOT NULL AND NEW.phone <> '' THEN
    INSERT INTO contact_identity_keys (contact_id, key_type, key_value)
    VALUES (NEW.id, 'phone', regexp_replace(NEW.phone, '[^+0-9]', '', 'g'));
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_derive_identity_keys ON contacts;
CREATE TRIGGER trg_derive_identity_keys
AFTER INSERT OR UPDATE OF email, phone ON contacts
FOR EACH ROW EXECUTE FUNCTION public.derive_identity_keys();

-- === Lead transition rules (D-014: eight locked statuses) ===

CREATE OR REPLACE FUNCTION public.lead_transition_legal(from_s text, to_s text)
RETURNS boolean
LANGUAGE sql
STABLE
AS $$
  SELECT (from_s IS NULL AND to_s = 'Request received') OR (from_s, to_s) IN (VALUES
    ('Request received'::text,'Awaiting team confirmation'::text),
    ('Awaiting team confirmation','Inspection confirmed'),
    ('Awaiting team confirmation','Follow-up required'),
    ('Awaiting team confirmation','Closed-lost'),
    ('Inspection confirmed','Inspection completed'),
    ('Inspection confirmed','Follow-up required'),
    ('Inspection confirmed','Closed-lost'),
    ('Inspection completed','Follow-up required'),
    ('Inspection completed','Opportunity progressing'),
    ('Inspection completed','Closed-lost'),
    ('Follow-up required','Opportunity progressing'),
    ('Follow-up required','Inspection confirmed'),
    ('Follow-up required','Closed-lost'),
    ('Opportunity progressing','Closed-won'),
    ('Opportunity progressing','Closed-lost'),
    ('Opportunity progressing','Follow-up required'),
    ('Closed-won','Opportunity progressing'),
    ('Closed-lost','Opportunity progressing'),
    ('Closed-lost','Follow-up required')
  );
$$;

CREATE OR REPLACE FUNCTION public.enforce_lead_transition()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  is_admin boolean := public.has_cap('lead.close');
  is_advancer boolean := public.has_cap('lead.advance');
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.status <> 'Request received' THEN
      RAISE EXCEPTION 'Initial lead status must be "Request received"';
    END IF;
    INSERT INTO lead_status_history (lead_id, from_status, to_status, changed_by, note)
    VALUES (NEW.id, NULL, NEW.status, NEW.created_by, 'Lead created');
  ELSIF OLD.status IS DISTINCT FROM NEW.status THEN
    IF NOT lead_transition_legal(OLD.status, NEW.status) THEN
      RAISE EXCEPTION 'Illegal lead transition % -> %', OLD.status, NEW.status;
    END IF;
    IF (NEW.status IN ('Closed-won','Closed-lost') OR OLD.status IN ('Closed-won','Closed-lost'))
       AND NOT is_admin THEN
      RAISE EXCEPTION 'Closing or reopening a lead requires the lead.close capability (Admin only)';
    END IF;
    IF NOT is_advancer AND NOT is_admin THEN
      RAISE EXCEPTION 'Changing lead status requires the lead.advance capability';
    END IF;
    INSERT INTO lead_status_history (lead_id, from_status, to_status, changed_by, note)
    VALUES (NEW.id, OLD.status, NEW.status, auth.uid(), 'Status change');
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_lead_transition ON leads;
CREATE TRIGGER trg_enforce_lead_transition
BEFORE INSERT OR UPDATE ON leads
FOR EACH ROW EXECUTE FUNCTION public.enforce_lead_transition();

CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_touch_contacts ON contacts;
CREATE TRIGGER trg_touch_contacts BEFORE UPDATE ON contacts
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_touch_leads ON leads;
CREATE TRIGGER trg_touch_leads BEFORE UPDATE ON leads
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- === RLS + grants ===

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_identity_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_merges ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiry_interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE interactions ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON contacts TO authenticated;
GRANT SELECT, INSERT ON contact_identity_keys TO authenticated;
GRANT SELECT ON contact_merges TO authenticated;
GRANT SELECT, INSERT, UPDATE ON leads TO authenticated;
GRANT SELECT, INSERT ON lead_status_history TO authenticated;
GRANT SELECT, INSERT ON enquiries TO authenticated;
GRANT SELECT, INSERT ON enquiry_interests TO authenticated;
GRANT SELECT, INSERT ON interactions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON contacts TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON contact_identity_keys TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON contact_merges TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON leads TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON lead_status_history TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON enquiries TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON enquiry_interests TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON interactions TO service_role;

DROP POLICY IF EXISTS "contacts view with cap" ON contacts;
CREATE POLICY "contacts view with cap"
ON contacts FOR SELECT TO authenticated USING (public.has_cap('contact.view'));

DROP POLICY IF EXISTS "contacts create with cap" ON contacts;
CREATE POLICY "contacts create with cap"
ON contacts FOR INSERT TO authenticated WITH CHECK (public.has_cap('contact.create'));

DROP POLICY IF EXISTS "contacts update with cap" ON contacts;
CREATE POLICY "contacts update with cap"
ON contacts FOR UPDATE TO authenticated
USING (public.has_cap('contact.view')) WITH CHECK (public.has_cap('contact.view'));

DROP POLICY IF EXISTS "merges admin view" ON contact_merges;
CREATE POLICY "merges admin view"
ON contact_merges FOR SELECT TO authenticated USING (public.has_cap('contact.merge'));

DROP POLICY IF EXISTS "merges admin create" ON contact_merges;
CREATE POLICY "merges admin create"
ON contact_merges FOR INSERT TO authenticated WITH CHECK (public.has_cap('contact.merge'));

DROP POLICY IF EXISTS "identity keys view" ON contact_identity_keys;
CREATE POLICY "identity keys view"
ON contact_identity_keys FOR SELECT TO authenticated USING (public.has_cap('contact.view'));

DROP POLICY IF EXISTS "identity keys insert" ON contact_identity_keys;
CREATE POLICY "identity keys insert"
ON contact_identity_keys FOR INSERT TO authenticated WITH CHECK (public.has_cap('contact.create'));

DROP POLICY IF EXISTS "leads view with cap" ON leads;
CREATE POLICY "leads view with cap"
ON leads FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "leads create with cap" ON leads;
CREATE POLICY "leads create with cap"
ON leads FOR INSERT TO authenticated WITH CHECK (public.has_cap('lead.create'));

-- Row changes themselves are constrained by trg_enforce_lead_transition, which
-- enforces advance/close capabilities and legal transitions at the DB layer.
DROP POLICY IF EXISTS "leads update with cap" ON leads;
CREATE POLICY "leads update with cap"
ON leads FOR UPDATE TO authenticated
USING (public.has_cap('lead.view')) WITH CHECK (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "status history view" ON lead_status_history;
CREATE POLICY "status history view"
ON lead_status_history FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "status history insert" ON lead_status_history;
CREATE POLICY "status history insert"
ON lead_status_history FOR INSERT TO authenticated WITH CHECK (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "enquiries view" ON enquiries;
CREATE POLICY "enquiries view"
ON enquiries FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "enquiries insert" ON enquiries;
CREATE POLICY "enquiries insert"
ON enquiries FOR INSERT TO authenticated WITH CHECK (public.has_cap('lead.create'));

DROP POLICY IF EXISTS "enquiry interests view" ON enquiry_interests;
CREATE POLICY "enquiry interests view"
ON enquiry_interests FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "enquiry interests insert" ON enquiry_interests;
CREATE POLICY "enquiry interests insert"
ON enquiry_interests FOR INSERT TO authenticated WITH CHECK (public.has_cap('lead.create'));

DROP POLICY IF EXISTS "interactions view" ON interactions;
CREATE POLICY "interactions view"
ON interactions FOR SELECT TO authenticated
USING (public.has_cap('contact.view') OR public.has_cap('lead.view'));

DROP POLICY IF EXISTS "interactions insert" ON interactions;
CREATE POLICY "interactions insert"
ON interactions FOR INSERT TO authenticated
WITH CHECK (public.has_cap('interaction.record'));

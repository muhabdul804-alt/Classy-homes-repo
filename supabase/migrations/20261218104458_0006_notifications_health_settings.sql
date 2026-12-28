/*
# Classy Homes — Notifications, System Health, site settings, publication

1. Plain-English summary
Creates the operational support structures:
- notifications/email_records: delivery records with status, retries and failure
  isolation (D-020 — a created lead is never rolled back if email fails).
- system_health: honest status reporting for integrations and configuration.
- site_settings: non-secret configuration (e.g. contact destinations once verified;
  unverified values stay absent — never invented).
- publication_versions: versioned publication records with safe fallback support
  for the SEO/publishing phase (D-021/CE-005 — static pre-rendering unapproved).

2. New tables
- notifications, email_records, system_health, site_settings, publication_versions.

3. Security
- All admin-facing; service_role writes delivery records from the edge function.
- site_settings readable by authenticated staff; secrets are NEVER stored here —
  only non-secret configuration and placeholders explicitly marked unverified.

4. Notes
- Idempotent throughout.
*/

CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  notification_kind text NOT NULL
    CHECK (notification_kind IN ('visitor_ack','internal_notify','system_alert')),
  delivery_status text NOT NULL DEFAULT 'pending'
    CHECK (delivery_status IN ('pending','queued','sent','failed','suppressed')),
  attempts integer NOT NULL DEFAULT 0,
  last_error text,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS email_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  notification_id uuid REFERENCES notifications(id) ON DELETE CASCADE,
  resend_id text,
  to_address text NOT NULL,
  subject text NOT NULL,
  status text NOT NULL DEFAULT 'queued'
    CHECK (status IN ('queued','sent','delivered','bounced','failed','suppressed')),
  provider_response jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  sent_at timestamptz
);

CREATE TABLE IF NOT EXISTS system_health (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  component text NOT NULL,
  status text NOT NULL DEFAULT 'unknown'
    CHECK (status IN ('unknown','operational','degraded','unconfigured','error')),
  detail text,
  checked_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key text PRIMARY KEY,
  value text NOT NULL,
  verified boolean NOT NULL DEFAULT false,
  note text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS publication_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  version_label text NOT NULL,
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  published_by uuid REFERENCES auth.users(id),
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_health ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE publication_versions ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON notifications, email_records TO authenticated;
GRANT SELECT ON system_health, site_settings, publication_versions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON notifications, email_records, system_health, site_settings, publication_versions TO service_role;

DROP POLICY IF EXISTS "notifications view" ON notifications;
CREATE POLICY "notifications view"
ON notifications FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "email records view" ON email_records;
CREATE POLICY "email records view"
ON email_records FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "system health view" ON system_health;
CREATE POLICY "system health view"
ON system_health FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "site settings view" ON site_settings;
CREATE POLICY "site settings view"
ON site_settings FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "publication view" ON publication_versions;
CREATE POLICY "publication view"
ON publication_versions FOR SELECT TO authenticated USING (public.has_cap('lead.view'));

DROP POLICY IF EXISTS "publication manage" ON publication_versions;
CREATE POLICY "publication manage"
ON publication_versions FOR INSERT TO authenticated WITH CHECK (public.has_cap('user.manage'));

CREATE INDEX IF NOT EXISTS idx_notifications_lead ON notifications (lead_id);

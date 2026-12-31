alter table public.consent_records
  add column if not exists policy_version text,
  add column if not exists decision_at timestamptz;

create unique index if not exists consent_records_visitor_type_decision_uidx
  on public.consent_records (visitor_id, consent_type, decision_at);

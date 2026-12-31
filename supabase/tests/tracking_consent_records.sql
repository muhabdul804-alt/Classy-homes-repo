begin;
do $test$
declare
  v uuid;
  n int;
  d timestamptz := '2026-12-31T12:00:00Z';
begin
  insert into public.visitors(visitor_key, consent_state)
  values (gen_random_uuid()::text, 'granted')
  returning id into v;

  insert into public.consent_records(visitor_id, consent_type, consent_state, policy_version, decision_at)
  values
    (v, 'analytics', 'granted', 'CH-PRIVACY-001-v1.0-draft', d),
    (v, 'marketing', 'denied', 'CH-PRIVACY-001-v1.0-draft', d)
  on conflict (visitor_id, consent_type, decision_at) do nothing;

  insert into public.consent_records(visitor_id, consent_type, consent_state, policy_version, decision_at)
  values
    (v, 'analytics', 'granted', 'CH-PRIVACY-001-v1.0-draft', d),
    (v, 'marketing', 'denied', 'CH-PRIVACY-001-v1.0-draft', d)
  on conflict (visitor_id, consent_type, decision_at) do nothing;

  select count(*) into n from public.consent_records where visitor_id = v;
  if n <> 2 then raise exception 'consent decision retry created duplicates'; end if;
  if not exists (
    select 1 from public.consent_records
    where visitor_id = v and consent_type = 'analytics'
      and consent_state = 'granted' and policy_version = 'CH-PRIVACY-001-v1.0-draft'
      and decision_at = d
  ) or not exists (
    select 1 from public.consent_records
    where visitor_id = v and consent_type = 'marketing'
      and consent_state = 'denied' and policy_version = 'CH-PRIVACY-001-v1.0-draft'
      and decision_at = d
  ) then
    raise exception 'consent metadata not persisted';
  end if;
end
$test$;
rollback;

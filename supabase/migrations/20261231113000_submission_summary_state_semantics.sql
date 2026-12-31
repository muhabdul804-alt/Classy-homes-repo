-- Correct reporting semantics without rewriting the earlier applied migration.
-- NULL means the source has no corresponding state; zero means measured and empty.
create or replace function public.get_submission_operational_summary()
returns table (
  submission_type text,
  persisted_records bigint,
  notification_pending bigint,
  notification_processing bigint,
  notification_sent bigint,
  notification_failed bigint,
  notification_uncertain bigint,
  notification_suppressed bigint
)
language plpgsql
security definer
set search_path = public, pg_temp
stable
as $$
begin
  if auth.uid() is null or not public.has_cap('attribution.view') then
    raise exception 'not authorised' using errcode = '42501';
  end if;

  return query
  select
    'De Rawlings inspection requests'::text,
    count(distinct l.id),
    count(n.id) filter (where n.delivery_status = 'pending'),
    count(n.id) filter (where n.delivery_status = 'queued'),
    count(n.id) filter (where n.delivery_status = 'sent'),
    count(n.id) filter (where n.delivery_status = 'failed'),
    null::bigint,
    count(n.id) filter (where n.delivery_status = 'suppressed')
  from public.leads l
  left join public.notifications n on n.lead_id = l.id
  where l.source = 'Website inspection request'

  union all

  select
    'Buyer assessment submissions'::text,
    (select count(*) from public.buyer_assessments),
    count(*) filter (where o.status = 'pending'),
    count(*) filter (where o.status = 'processing'),
    count(*) filter (where o.status = 'sent'),
    count(*) filter (where o.status = 'failed' and o.failure_code is distinct from 'uncertain_delivery'),
    count(*) filter (where o.status = 'failed' and o.failure_code = 'uncertain_delivery'),
    null::bigint
  from public.buyer_notification_outbox o

  union all

  select
    'Seller assessment submissions'::text,
    (select count(*) from public.seller_assessments),
    count(*) filter (where o.state = 'pending'),
    count(*) filter (where o.state = 'leased'),
    count(*) filter (where o.state = 'sent'),
    count(*) filter (where o.state = 'failed'),
    count(*) filter (where o.state = 'uncertain'),
    count(*) filter (where o.state = 'suppressed')
  from public.seller_notification_outbox o

  union all

  select
    'Contact assessment submissions'::text,
    (select count(*) from public.contact_assessment_submissions),
    count(*) filter (where o.status = 'pending'),
    count(*) filter (where o.status = 'processing'),
    count(*) filter (where o.status = 'sent'),
    count(*) filter (where o.status = 'failed'),
    null::bigint,
    null::bigint
  from public.contact_notification_outbox o;
end
$$;

revoke all on function public.get_submission_operational_summary() from public, anon;
grant execute on function public.get_submission_operational_summary() to authenticated;

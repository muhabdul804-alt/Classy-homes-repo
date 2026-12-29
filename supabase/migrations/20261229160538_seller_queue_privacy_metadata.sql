create or replace function public.list_seller_assessment_queue_v2()
returns table(
 assessment_id uuid,
 received_at timestamptz,
 context text,
 answers jsonb,
 origin text,
 source_context jsonb,
 reviewed_at timestamptz,
 internal_notification text,
 receipt_notification text,
 privacy_version text,
 privacy_acknowledged_at timestamptz,
 marketing_consent boolean
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
 if auth.uid() is null or not public.has_cap('lead.view') then
  raise exception 'not authorised' using errcode='42501';
 end if;
 return query
 select a.id,a.created_at,a.context,a.answers,a.origin,a.source_context,
        r.reviewed_at,
        (select o.state from public.seller_notification_outbox o where o.assessment_id=a.id and o.kind='internal'),
        (select o.state from public.seller_notification_outbox o where o.assessment_id=a.id and o.kind='receipt'),
        a.privacy_version,a.privacy_acknowledged_at,a.marketing_consent
 from public.seller_assessments a
 left join public.seller_assessment_reviews r on r.assessment_id=a.id
 order by a.created_at desc limit 100;
end;
$$;
revoke all on function public.list_seller_assessment_queue_v2() from public, anon;
grant execute on function public.list_seller_assessment_queue_v2() to authenticated, service_role;

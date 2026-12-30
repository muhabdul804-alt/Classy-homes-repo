create table if not exists public.buyer_assessment_reviews (
 id uuid primary key default gen_random_uuid(),
 assessment_id uuid not null unique references public.buyer_assessments(id),
 reviewed_by uuid not null references auth.users(id),
 reviewed_at timestamptz not null default now()
);
alter table public.buyer_assessment_reviews enable row level security;
revoke all on public.buyer_assessment_reviews from public,anon,authenticated;
grant select,insert on public.buyer_assessment_reviews to service_role;
create or replace function public.list_buyer_assessment_queue()
returns table(assessment_id uuid,received_at timestamptz,pathway text,answers jsonb,source_context jsonb,consent_at timestamptz,marketing_consent boolean,reviewed_at timestamptz,internal_notification text,buyer_notification text)
language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if auth.uid() is null or not public.has_cap('lead.view') then raise exception 'not authorised' using errcode='42501'; end if;
 return query select a.id,a.created_at,a.pathway,a.answers,a.source_context,a.consent_at,a.marketing_consent,r.reviewed_at,
 (select o.status from public.buyer_notification_outbox o where o.assessment_id=a.id and o.notification_kind='internal'),
 (select o.status from public.buyer_notification_outbox o where o.assessment_id=a.id and o.notification_kind='buyer')
 from public.buyer_assessments a left join public.buyer_assessment_reviews r on r.assessment_id=a.id order by a.created_at desc limit 100;
end $$;
create or replace function public.mark_buyer_assessment_reviewed(p_id uuid)
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if auth.uid() is null or not public.has_cap('lead.advance') then raise exception 'not authorised' using errcode='42501'; end if;
 if not exists(select 1 from public.buyer_assessments where id=p_id) then return false; end if;
 insert into public.buyer_assessment_reviews(assessment_id,reviewed_by) values(p_id,auth.uid()) on conflict(assessment_id) do nothing;
 return true;
end $$;
revoke all on function public.list_buyer_assessment_queue(),public.mark_buyer_assessment_reviewed(uuid) from public,anon;
grant execute on function public.list_buyer_assessment_queue(),public.mark_buyer_assessment_reviewed(uuid) to authenticated;

create table public.seller_assessment_reviews(assessment_id uuid primary key references public.seller_assessments(id),reviewed_at timestamptz not null default now(),reviewed_by uuid not null);
alter table public.seller_assessment_reviews enable row level security;
revoke all on public.seller_assessment_reviews from public,anon,authenticated;
create function public.list_seller_assessment_queue() returns table(assessment_id uuid,received_at timestamptz,context text,answers jsonb,origin text,reviewed_at timestamptz,internal_notification text,receipt_notification text) language plpgsql security definer set search_path=public,pg_temp as $$
begin if auth.uid() is null or not public.has_cap('lead.view') then raise exception 'not authorised' using errcode='42501'; end if;
return query select a.id,a.created_at,a.context,a.answers,a.origin,r.reviewed_at,(select o.state from public.seller_notification_outbox o where o.assessment_id=a.id and o.kind='internal'),(select o.state from public.seller_notification_outbox o where o.assessment_id=a.id and o.kind='receipt') from public.seller_assessments a left join public.seller_assessment_reviews r on r.assessment_id=a.id order by a.created_at desc limit 100; end $$;
create function public.mark_seller_assessment_reviewed(p_id uuid) returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
begin if auth.uid() is null or not public.has_cap('lead.advance') then raise exception 'not authorised' using errcode='42501'; end if; if not exists(select 1 from public.seller_assessments where id=p_id) then return false; end if; insert into public.seller_assessment_reviews(assessment_id,reviewed_by) values(p_id,auth.uid()) on conflict do nothing; return true; end $$;
revoke all on function public.list_seller_assessment_queue(),public.mark_seller_assessment_reviewed(uuid) from public,anon;
grant execute on function public.list_seller_assessment_queue(),public.mark_seller_assessment_reviewed(uuid) to authenticated;

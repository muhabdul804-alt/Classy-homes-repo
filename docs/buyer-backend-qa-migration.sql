-- Applied to Classy Homes QA only, 2026-12-29. No public write policy or endpoint.
create table public.buyer_assessments (id uuid primary key default gen_random_uuid(), submission_key uuid not null unique, created_at timestamptz not null default now(), schema_version text not null, pathway text not null check(pathway in ('normal','distress')), source_context jsonb not null default '{}'::jsonb, answers jsonb not null, consent_notice_version text not null, marketing_consent boolean not null default false);
alter table public.buyer_assessments enable row level security;
revoke all on public.buyer_assessments from anon, authenticated;
create table public.buyer_notification_outbox (id uuid primary key default gen_random_uuid(), assessment_id uuid not null references public.buyer_assessments(id), notification_kind text not null check(notification_kind in ('internal','buyer')), status text not null default 'pending' check(status in ('pending','processing','sent','failed')), attempts integer not null default 0, created_at timestamptz not null default now(), unique(assessment_id,notification_kind));
alter table public.buyer_notification_outbox enable row level security;
revoke all on public.buyer_notification_outbox from anon, authenticated;
-- QA atomic persistence migration applied 2026-12-29.
alter table public.buyer_assessments add column if not exists request_hash text, add column if not exists consent_at timestamptz;
create or replace function public.submit_buyer_assessment(p_key uuid,p_hash text,p_path text,p_answers jsonb,p_source jsonb,p_notice text,p_marketing boolean) returns uuid language plpgsql security invoker set search_path='' as $$
declare v_id uuid; v_hash text;
begin
 if p_hash !~ '^[0-9a-f]{64}$' or p_path not in ('normal','distress') or p_notice is null or p_notice='' then raise exception 'invalid submission'; end if;
 insert into public.buyer_assessments(submission_key,request_hash,schema_version,pathway,source_context,answers,consent_notice_version,consent_at,marketing_consent) values(p_key,p_hash,'buyer-v1',p_path,p_source,p_answers,p_notice,now(),p_marketing) on conflict(submission_key) do nothing returning id into v_id;
 if v_id is null then select id,request_hash into v_id,v_hash from public.buyer_assessments where submission_key=p_key; if v_hash is distinct from p_hash then raise exception 'idempotency conflict' using errcode='23505'; end if;
 else insert into public.buyer_notification_outbox(assessment_id,notification_kind) values(v_id,'internal'),(v_id,'buyer'); end if;
 return v_id;
end $$;
revoke all on function public.submit_buyer_assessment(uuid,text,text,jsonb,jsonb,text,boolean) from public,anon,authenticated;
grant execute on function public.submit_buyer_assessment(uuid,text,text,jsonb,jsonb,text,boolean) to service_role;

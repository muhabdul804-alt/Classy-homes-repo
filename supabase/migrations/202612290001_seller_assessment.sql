-- Seller submissions are independent of Buyer and Contact records.
create table if not exists public.seller_assessments (
 id uuid primary key default gen_random_uuid(),
 idempotency_key uuid not null unique,
 payload_hash text not null,
 context text not null check(context in ('ordinary','distress')),
 answers jsonb not null,
 privacy_version text not null,
 origin text not null check(origin in ('hero','assessment','distress','closing','direct')),
 created_at timestamptz not null default now()
);
alter table public.seller_assessments enable row level security;
revoke all on public.seller_assessments from public, anon, authenticated;
grant select, insert on public.seller_assessments to service_role;
create or replace function public.submit_seller_assessment(p_key uuid,p_hash text,p_context text,p_answers jsonb,p_privacy_version text,p_origin text)
returns uuid language plpgsql security invoker set search_path=public,pg_temp as $$
declare v_id uuid; v_hash text;
begin
 insert into public.seller_assessments(idempotency_key,payload_hash,context,answers,privacy_version,origin)
 values(p_key,p_hash,p_context,p_answers,p_privacy_version,p_origin)
 on conflict(idempotency_key) do nothing returning id into v_id;
 if v_id is null then
  select id,payload_hash into v_id,v_hash from public.seller_assessments where idempotency_key=p_key;
  if v_hash<>p_hash then raise exception 'idempotency conflict' using errcode='23505'; end if;
 end if;
 return v_id;
end $$;
revoke all on function public.submit_seller_assessment(uuid,text,text,jsonb,text,text) from public,anon,authenticated;
grant execute on function public.submit_seller_assessment(uuid,text,text,jsonb,text,text) to service_role;

create table public.seller_notification_outbox (
 id uuid primary key default gen_random_uuid(),
 assessment_id uuid not null references public.seller_assessments(id),
 kind text not null check(kind in ('internal','receipt')),
 state text not null default 'pending' check(state in ('pending','leased','sent','failed','uncertain','suppressed')),
 attempts integer not null default 0,
 available_at timestamptz not null default now(),
 lease_token uuid,
 lease_until timestamptz,
 last_error text,
 created_at timestamptz not null default now(),
 unique(assessment_id,kind)
);
alter table public.seller_notification_outbox enable row level security;
revoke all on public.seller_notification_outbox from public,anon,authenticated;
grant select,insert,update on public.seller_notification_outbox to service_role;
create or replace function public.enqueue_seller_notifications() returns trigger language plpgsql security invoker set search_path=public,pg_temp as $$
begin
 insert into public.seller_notification_outbox(assessment_id,kind) values(new.id,'internal');
 if nullif(new.answers->>'email','') is not null then insert into public.seller_notification_outbox(assessment_id,kind) values(new.id,'receipt'); end if;
 return new;
end $$;
create trigger seller_notification_enqueue after insert on public.seller_assessments for each row execute function public.enqueue_seller_notifications();

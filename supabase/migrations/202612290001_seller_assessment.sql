-- Seller submissions are independent of Buyer and Contact records.
create table if not exists public.seller_assessments (
 id uuid primary key default gen_random_uuid(),
 idempotency_key uuid not null unique,
 payload_hash text not null,
 context text not null check(context in ('ordinary','distress')),
 answers jsonb not null,
 privacy_version text not null,
 created_at timestamptz not null default now()
);
alter table public.seller_assessments enable row level security;
revoke all on public.seller_assessments from public, anon, authenticated;
grant select, insert on public.seller_assessments to service_role;
create or replace function public.submit_seller_assessment(p_key uuid,p_hash text,p_context text,p_answers jsonb,p_privacy_version text)
returns uuid language plpgsql security invoker set search_path=public,pg_temp as $$
declare v_id uuid; v_hash text;
begin
 insert into public.seller_assessments(idempotency_key,payload_hash,context,answers,privacy_version)
 values(p_key,p_hash,p_context,p_answers,p_privacy_version)
 on conflict(idempotency_key) do nothing returning id into v_id;
 if v_id is null then
  select id,payload_hash into v_id,v_hash from public.seller_assessments where idempotency_key=p_key;
  if v_hash<>p_hash then raise exception 'idempotency conflict' using errcode='23505'; end if;
 end if;
 return v_id;
end $$;
revoke all on function public.submit_seller_assessment(uuid,text,text,jsonb,text) from public,anon,authenticated;
grant execute on function public.submit_seller_assessment(uuid,text,text,jsonb,text) to service_role;

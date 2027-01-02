alter table public.seller_assessments add column source_context jsonb not null default '{}'::jsonb;
create or replace function public.submit_seller_assessment(p_key uuid,p_hash text,p_context text,p_answers jsonb,p_privacy_version text,p_origin text,p_source jsonb)
returns uuid language plpgsql security invoker set search_path=public,pg_temp as $$
declare v_id uuid; v_hash text;
begin insert into public.seller_assessments(idempotency_key,payload_hash,context,answers,privacy_version,origin,source_context) values(p_key,p_hash,p_context,p_answers,p_privacy_version,p_origin,p_source) on conflict(idempotency_key) do nothing returning id into v_id;
if v_id is null then select id,payload_hash into v_id,v_hash from public.seller_assessments where idempotency_key=p_key; if v_hash<>p_hash then raise exception 'idempotency conflict' using errcode='23505'; end if; end if; return v_id;end $$;
revoke all on function public.submit_seller_assessment(uuid,text,text,jsonb,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.submit_seller_assessment(uuid,text,text,jsonb,text,text,jsonb) to service_role;

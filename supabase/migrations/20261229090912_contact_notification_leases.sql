-- Service-only notification lease/retry controls; no provider or dispatch activation.
alter table public.contact_notification_outbox add column if not exists lease_token uuid, add column if not exists lease_expires_at timestamptz, add column if not exists next_attempt_at timestamptz not null default now(), add column if not exists sent_at timestamptz, add column if not exists last_error_code text;
create index if not exists contact_notification_ready_idx on public.contact_notification_outbox(next_attempt_at,id) where status in ('pending','failed','processing');
create or replace function public.contact_claim_notifications(p_limit integer default 10)
returns table(id bigint,submission_id uuid,message_type text,lease_token uuid) language plpgsql security definer set search_path='' as $$
begin
 if p_limit not between 1 and 50 then raise exception 'invalid limit' using errcode='22023'; end if;
 return query with ready as (
  select o.id from public.contact_notification_outbox o where o.attempts<5 and o.next_attempt_at<=now() and (o.status in ('pending','failed') or (o.status='processing' and o.lease_expires_at<now())) order by o.id for update skip locked limit p_limit
 ), claimed as (
  update public.contact_notification_outbox o set status='processing',attempts=o.attempts+1,lease_token=gen_random_uuid(),lease_expires_at=now()+interval '5 minutes' from ready r where o.id=r.id returning o.id,o.submission_id,o.message_type,o.lease_token
 ) select * from claimed;
end $$;
create or replace function public.contact_finish_notification(p_id bigint,p_lease uuid,p_sent boolean,p_error_code text default null)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if p_id is null or p_lease is null or p_sent is null or (not p_sent and (p_error_code is null or p_error_code !~ '^[a-z0-9_]{1,40}$')) then raise exception 'invalid result' using errcode='22023'; end if;
 update public.contact_notification_outbox o set status=case when p_sent then 'sent' else 'failed' end,sent_at=case when p_sent then now() else null end,last_error_code=case when p_sent then null else p_error_code end,next_attempt_at=case when p_sent then o.next_attempt_at else now()+make_interval(secs=>least(3600,60*power(2,o.attempts-1)::integer)) end,lease_token=null,lease_expires_at=null where o.id=p_id and o.status='processing' and o.lease_token=p_lease and o.lease_expires_at>=now();
 return found;
end $$;
revoke all on function public.contact_claim_notifications(integer),public.contact_finish_notification(bigint,uuid,boolean,text) from public,anon,authenticated;
grant execute on function public.contact_claim_notifications(integer),public.contact_finish_notification(bigint,uuid,boolean,text) to service_role;

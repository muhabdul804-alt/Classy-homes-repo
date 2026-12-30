-- Close exhausted notification leases so abandoned fifth attempts remain visible.
create or replace function public.contact_claim_notifications(p_limit integer default 10)
returns table(id bigint,submission_id uuid,message_type text,lease_token uuid)
language plpgsql security definer set search_path='' as $$
begin
 if p_limit not between 1 and 50 then raise exception 'invalid limit' using errcode='22023'; end if;
 update public.contact_notification_outbox o
 set status='failed',last_error_code='lease_expired_max_attempts',lease_token=null,lease_expires_at=null
 where o.status='processing' and o.attempts>=5 and o.lease_expires_at<now();
 return query with ready as (
  select o.id from public.contact_notification_outbox o
  where o.attempts<5 and o.next_attempt_at<=now()
   and (o.status in ('pending','failed') or (o.status='processing' and o.lease_expires_at<now()))
  order by o.id for update skip locked limit p_limit
 ), claimed as (
  update public.contact_notification_outbox o
  set status='processing',attempts=o.attempts+1,lease_token=gen_random_uuid(),lease_expires_at=now()+interval '5 minutes'
  from ready r where o.id=r.id returning o.id,o.submission_id,o.message_type,o.lease_token
 ) select * from claimed;
end $$;
revoke all on function public.contact_claim_notifications(integer) from public,anon,authenticated;
grant execute on function public.contact_claim_notifications(integer) to service_role;

-- Isolated QA only; rolls back all test rows.
begin;
do $test$
declare a jsonb; c record;
begin
 if exists(select 1 from public.contact_notification_outbox where status<>'sent') then raise exception 'QA outbox not empty; refusing lease test'; end if;
 a:=public.submit_contact_assessment('00000000-0000-4000-8000-000000000007',repeat('d',64),'unsure','QA Test','08000000000','{}','{}','{}');
 select * into c from public.contact_claim_notifications(1);
 if c.id is null or c.message_type<>'internal_review' then raise exception 'claim failed'; end if;
 if public.contact_finish_notification(c.id,gen_random_uuid(),true) then raise exception 'wrong lease accepted'; end if;
 if not public.contact_finish_notification(c.id,c.lease_token,false,'provider_unavailable') then raise exception 'failure not recorded'; end if;
 if exists(select 1 from public.contact_claim_notifications(1)) then raise exception 'backoff bypassed'; end if;
 update public.contact_notification_outbox set next_attempt_at=now() where id=c.id;
 select * into c from public.contact_claim_notifications(1);
 if c.id is null or not public.contact_finish_notification(c.id,c.lease_token,true) then raise exception 'retry failed'; end if;
 if exists(select 1 from public.contact_claim_notifications(1)) then raise exception 'sent message reclaimed'; end if;
end $test$;
rollback;

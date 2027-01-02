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

-- An abandoned fifth attempt is terminal and visible, not stranded in processing.
begin;
do $test$
declare c record;
begin
 if exists(select 1 from public.contact_notification_outbox where status<>'sent') then raise exception 'QA outbox not empty'; end if;
 perform public.submit_contact_assessment('00000000-0000-4000-8000-000000000009',repeat('e',64),'unsure','QA Test','08000000000','{}','{}','{}');
 select * into c from public.contact_claim_notifications(1);
 if c.id is null then raise exception 'claim missing'; end if;
 update public.contact_notification_outbox set attempts=5,lease_expires_at=now()-interval '1 second' where id=c.id;
 if exists(select 1 from public.contact_claim_notifications(1)) then raise exception 'exhausted job reclaimed'; end if;
 if not exists(select 1 from public.contact_notification_outbox where id=c.id and status='failed' and last_error_code='lease_expired_max_attempts' and lease_token is null) then raise exception 'exhausted job not surfaced'; end if;
end $test$;
rollback;

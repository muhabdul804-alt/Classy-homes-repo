-- Run against isolated QA after Contact migrations. Always rolls back.
begin;
do $test$
declare
 a jsonb; b jsonb; n int; i int; h text:=repeat('a',64);
 r uuid:='00000000-0000-4000-8000-000000000001';
 k text:=repeat('c',64);
begin
 a:=public.submit_contact_assessment(r,h,'property_buying','QA Test','qa@example.invalid','{}','{}','{}');
 b:=public.submit_contact_assessment(r,h,'property_buying','QA Test','qa@example.invalid','{}','{}','{}');
 if a->>'created'<>'true' or b->>'created'<>'false' or a->>'receipt'<>b->>'receipt' then raise exception 'idempotency'; end if;
 select count(*) into n from public.contact_notification_outbox where submission_id=(a->>'receipt')::uuid;
 if n<>2 then raise exception 'email outbox'; end if;
 select count(*) into n from public.contact_conversion_outbox where submission_id=(a->>'receipt')::uuid;
 if n<>1 then raise exception 'conversion outbox'; end if;
 begin
  perform public.submit_contact_assessment(r,repeat('b',64),'property_buying','QA Test','qa@example.invalid','{}','{}','{}');
  raise exception 'conflict accepted';
 exception when unique_violation then null; end;
 a:=public.submit_contact_assessment('00000000-0000-4000-8000-000000000002',h,'property_letting','QA Test','08000000000','{}','{"property_context":"de_rawlings","lead_subtype":"de_rawlings_leasing"}','{}');
 select count(*) into n from public.contact_notification_outbox where submission_id=(a->>'receipt')::uuid;
 if n<>1 then raise exception 'phone outbox'; end if;
 if not exists(select 1 from public.contact_assessment_submissions where id=(a->>'receipt')::uuid and service_category='property_letting' and property_context='de_rawlings' and lead_subtype='de_rawlings_leasing') then raise exception 'service mapping'; end if;
 for i in 1..5 loop if not public.contact_consume_rate_limit(k) then raise exception 'early throttle'; end if; end loop;
 if public.contact_consume_rate_limit(k) then raise exception 'sixth accepted'; end if;
 update public.contact_intake_rate_limits set window_started=now()-interval '11 minutes' where key_hash=k;
 if not public.contact_consume_rate_limit(k) then raise exception 'window reset'; end if;
end $test$;
rollback;

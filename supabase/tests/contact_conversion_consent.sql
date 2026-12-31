-- Run after Contact migrations; rollback leaves no test records.
begin;
do $$ declare a uuid;b uuid;c uuid;begin
 insert into public.contact_assessment_submissions(request_id,request_hash,service,contact_name,contact_detail,answers,source_context) values(gen_random_uuid(),repeat('a',64),'unsure','QA','qa@example.invalid','{}','{"analytics_consent":true}') returning id into a;
 insert into public.contact_assessment_submissions(request_id,request_hash,service,contact_name,contact_detail,answers,source_context) values(gen_random_uuid(),repeat('b',64),'unsure','QA','qa@example.invalid','{}','{"analytics_consent":false}') returning id into b;
 insert into public.contact_assessment_submissions(request_id,request_hash,service,contact_name,contact_detail,answers,source_context) values(gen_random_uuid(),repeat('c',64),'unsure','QA','qa@example.invalid','{}','{}') returning id into c;
 if not exists(select 1 from public.contact_assessment_submission_outbox where submission_id=a and event_name='assessment_submitted') or exists(select 1 from public.contact_assessment_submission_outbox where submission_id in(b,c)) then raise exception 'Contact assessment tracking consent gate failed';end if;
end $$;
rollback;

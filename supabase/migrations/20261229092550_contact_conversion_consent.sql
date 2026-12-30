-- Contact conversion eligibility: no analytics event for a submission without consent.
-- Existing unsent rows without recorded consent are removed; sent history is not rewritten.
delete from public.contact_conversion_outbox o
using public.contact_assessment_submissions s
where o.submission_id=s.id and o.dispatched_at is null
  and s.source_context->'analytics_consent' is distinct from 'true'::jsonb;

create or replace function public.contact_enqueue_conversion() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if new.source_context->'analytics_consent' = 'true'::jsonb then
  insert into public.contact_conversion_outbox(submission_id)
  values(new.id) on conflict do nothing;
 end if;
 return new;
end $$;
revoke all on function public.contact_enqueue_conversion() from public,anon,authenticated;
grant execute on function public.contact_enqueue_conversion() to service_role;

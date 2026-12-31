alter table public.contact_conversion_outbox rename to contact_assessment_submission_outbox;

alter table public.contact_assessment_submission_outbox
  drop constraint contact_conversion_outbox_event_name_check;

update public.contact_assessment_submission_outbox
set event_name = 'assessment_submitted'
where event_name <> 'assessment_submitted';

alter table public.contact_assessment_submission_outbox
  add constraint contact_assessment_submission_outbox_event_name_check
  check (event_name = 'assessment_submitted');

alter table public.contact_assessment_submission_outbox
  alter column event_name set default 'assessment_submitted';

drop trigger if exists contact_enqueue_conversion on public.contact_assessment_submissions;
drop function if exists public.contact_enqueue_conversion();

create or replace function public.contact_enqueue_assessment_submission()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.source_context->'analytics_consent' = 'true'::jsonb then
    insert into public.contact_assessment_submission_outbox(submission_id)
    values (new.id)
    on conflict do nothing;
  end if;
  return new;
end
$$;

revoke all on function public.contact_enqueue_assessment_submission() from public, anon, authenticated;
grant execute on function public.contact_enqueue_assessment_submission() to service_role;

create trigger contact_enqueue_assessment_submission
after insert on public.contact_assessment_submissions
for each row execute function public.contact_enqueue_assessment_submission();

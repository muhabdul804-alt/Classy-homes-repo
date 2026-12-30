-- Provisional category and server-side conversion outbox; not an analytics dispatch.
alter table public.contact_assessment_submissions add column if not exists service_category text;
update public.contact_assessment_submissions set service_category=case
 when service in ('property_buying','property_selling','distress_property_buying','distress_property_selling') then 'property_sales_acquisition'
 when service in ('property_development','smart_homes') then 'property_development_smart_homes'
 when service='facility_management' then 'property_facility_management'
 when service in ('land_banking','investment_consultancy') then 'property_investment_land_banking'
 when service in ('property_letting','real_estate_consultancy') then service else null end;
create table if not exists public.contact_conversion_outbox(
 submission_id uuid primary key references public.contact_assessment_submissions(id),
 event_name text not null default 'lead_created' check(event_name='lead_created'),
 created_at timestamptz not null default now(),
 dispatched_at timestamptz
);
alter table public.contact_conversion_outbox enable row level security;
revoke all on public.contact_conversion_outbox from public,anon,authenticated;
-- A trigger makes the server-confirmed insert the sole event source.
create or replace function public.contact_enqueue_conversion() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.contact_conversion_outbox(submission_id) values(new.id) on conflict do nothing;
 return new;
end $$;
drop trigger if exists contact_enqueue_conversion on public.contact_assessment_submissions;
create trigger contact_enqueue_conversion after insert on public.contact_assessment_submissions for each row execute function public.contact_enqueue_conversion();

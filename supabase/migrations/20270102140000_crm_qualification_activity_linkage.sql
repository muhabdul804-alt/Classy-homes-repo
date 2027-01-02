-- Source-aware activity and follow-up linkage for Buyer/Seller/Contact qualification leads.
-- Existing De Rawlings lead_id relationships and contact-only records remain unchanged.

alter table public.interactions
  add column if not exists crm_lead_id uuid null
  references public.crm_lead_records(id) on update restrict on delete set null;

alter table public.follow_up_tasks
  add column if not exists crm_lead_id uuid null
  references public.crm_lead_records(id) on update restrict on delete set null;

alter table public.interactions
  drop constraint if exists interactions_single_lead_source_check;
alter table public.interactions
  add constraint interactions_single_lead_source_check
  check (not (lead_id is not null and crm_lead_id is not null));

alter table public.follow_up_tasks
  drop constraint if exists follow_up_tasks_single_lead_source_check;
alter table public.follow_up_tasks
  add constraint follow_up_tasks_single_lead_source_check
  check (not (lead_id is not null and crm_lead_id is not null));

create index if not exists interactions_crm_lead_created_idx
  on public.interactions(crm_lead_id, created_at desc)
  where crm_lead_id is not null;
create index if not exists follow_up_tasks_crm_lead_created_idx
  on public.follow_up_tasks(crm_lead_id, created_at desc)
  where crm_lead_id is not null;

create or replace function public.validate_crm_activity_contact_link()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  v_contact_id uuid;
begin
  if new.crm_lead_id is null then
    return new;
  end if;

  if new.lead_id is not null then
    raise exception 'A record cannot link to both an inspection lead and a qualification lead'
      using errcode = '23514';
  end if;

  select l.contact_id into v_contact_id
  from public.crm_lead_records l
  where l.id = new.crm_lead_id;

  if not found then
    raise exception 'Qualification lead not found' using errcode = '23503';
  end if;
  if v_contact_id is null or v_contact_id is distinct from new.contact_id then
    raise exception 'Activity contact must match the qualification lead contact association'
      using errcode = '23514';
  end if;
  return new;
end;
$function$;

drop trigger if exists interactions_validate_crm_contact_link on public.interactions;
create trigger interactions_validate_crm_contact_link
before insert or update of contact_id, lead_id, crm_lead_id
on public.interactions
for each row execute function public.validate_crm_activity_contact_link();

drop trigger if exists follow_up_tasks_validate_crm_contact_link on public.follow_up_tasks;
create trigger follow_up_tasks_validate_crm_contact_link
before insert or update of contact_id, lead_id, crm_lead_id
on public.follow_up_tasks
for each row execute function public.validate_crm_activity_contact_link();

create or replace function public.create_crm_lead_followup(
  p_crm_lead_id uuid,
  p_contact_id uuid,
  p_staff uuid,
  p_action text,
  p_due date
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_id uuid;
  v_contact_id uuid;
begin
  if auth.uid() is null
     or not public.has_cap('interaction.record')
     or p_crm_lead_id is null
     or p_contact_id is null
     or p_staff is null
     or nullif(trim(coalesce(p_action, '')), '') is null
     or p_due is null then
    raise exception 'Invalid or unauthorised qualification follow-up'
      using errcode = '42501';
  end if;

  select l.contact_id into v_contact_id
  from public.crm_lead_records l
  where l.id = p_crm_lead_id;

  if not found then
    raise exception 'Qualification lead not found' using errcode = 'P0002';
  end if;
  if v_contact_id is null or v_contact_id is distinct from p_contact_id then
    raise exception 'Qualification lead is not associated with the selected contact'
      using errcode = '23514';
  end if;
  if not exists (select 1 from public.assignable_staff() s where s.id = p_staff) then
    raise exception 'Assigned staff member is not eligible' using errcode = '42501';
  end if;

  insert into public.follow_up_tasks(
    lead_id, crm_lead_id, contact_id, task, due_date, assigned_to, created_by
  ) values (
    null, p_crm_lead_id, p_contact_id, trim(p_action), p_due, p_staff, auth.uid()
  )
  returning id into v_id;

  return v_id;
end;
$function$;

revoke all on function public.create_crm_lead_followup(uuid,uuid,uuid,text,date) from public, anon;
grant execute on function public.create_crm_lead_followup(uuid,uuid,uuid,text,date) to authenticated;

comment on column public.interactions.crm_lead_id is
  'Optional Buyer/Seller/Contact qualification lead link; mutually exclusive with De Rawlings lead_id.';
comment on column public.follow_up_tasks.crm_lead_id is
  'Optional Buyer/Seller/Contact qualification lead link; mutually exclusive with De Rawlings lead_id.';

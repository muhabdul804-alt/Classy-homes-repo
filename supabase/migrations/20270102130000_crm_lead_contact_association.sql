-- Reviewed qualification-lead to shared-contact association.
-- No automatic identity matching, identity-key verification, or contact merging is performed.

create table if not exists public.crm_lead_contact_association_history (
  id uuid primary key default gen_random_uuid(),
  crm_lead_id uuid not null references public.crm_lead_records(id) on update restrict on delete restrict,
  previous_contact_id uuid null references public.contacts(id) on update restrict on delete restrict,
  contact_id uuid not null references public.contacts(id) on update restrict on delete restrict,
  action text not null check (action in ('associated_existing','created_and_associated','reassociated')),
  changed_by uuid not null references auth.users(id) on update restrict on delete restrict,
  reason text null,
  created_at timestamptz not null default now()
);
create index if not exists crm_lead_contact_association_history_lead_created_idx
  on public.crm_lead_contact_association_history(crm_lead_id,created_at desc);

alter table public.crm_lead_contact_association_history enable row level security;
drop policy if exists crm_lead_contact_association_history_view on public.crm_lead_contact_association_history;
create policy crm_lead_contact_association_history_view
  on public.crm_lead_contact_association_history for select to authenticated
  using (public.has_cap('lead.view'));
revoke all on public.crm_lead_contact_association_history from anon,authenticated;
grant select on public.crm_lead_contact_association_history to authenticated;

create or replace function public.search_crm_contacts(p_query text)
returns table(contact_id uuid,full_name text,email text,phone text,preferred_contact_method text)
language plpgsql security definer set search_path=''
as $function$
declare v_query text := nullif(trim(coalesce(p_query,'')),'');
begin
  if auth.uid() is null or not public.has_cap('lead.view') or not public.has_cap('contact.view') then
    raise exception 'not authorised' using errcode='42501';
  end if;
  if v_query is null or length(v_query)<2 then
    return;
  end if;
  return query
  select c.id,c.full_name,c.email::text,c.phone,c.preferred_contact_method
  from public.contacts c
  where c.merged_into is null
    and (
      c.full_name ilike '%' || replace(replace(replace(v_query,'\','\\'),'%','\%'),'_','\_') || '%' escape '\'
      or coalesce(c.email::text,'') ilike '%' || replace(replace(replace(v_query,'\','\\'),'%','\%'),'_','\_') || '%' escape '\'
      or coalesce(c.phone,'') ilike '%' || replace(replace(replace(v_query,'\','\\'),'%','\%'),'_','\_') || '%' escape '\'
    )
  order by c.full_name asc
  limit 25;
end;
$function$;
revoke all on function public.search_crm_contacts(text) from public,anon;
grant execute on function public.search_crm_contacts(text) to authenticated;

create or replace function public.associate_crm_lead_contact(
  p_crm_lead_id uuid,
  p_contact_id uuid default null,
  p_full_name text default null,
  p_email text default null,
  p_phone text default null,
  p_preferred_contact_method text default null,
  p_reason text default null
)
returns uuid
language plpgsql security definer set search_path=''
as $function$
declare
  v_actor uuid := auth.uid();
  v_existing_contact uuid;
  v_contact_id uuid;
  v_action text;
begin
  if v_actor is null or not public.has_cap('lead.view') then
    raise exception 'not authorised' using errcode='42501';
  end if;
  if p_crm_lead_id is null then
    raise exception 'qualification lead is required' using errcode='22023';
  end if;

  perform 1 from public.crm_lead_records where id=p_crm_lead_id for update;
  if not found then
    raise exception 'qualification lead not found' using errcode='P0002';
  end if;
  select contact_id into v_existing_contact from public.crm_lead_records where id=p_crm_lead_id;

  if p_contact_id is not null then
    if not public.has_cap('contact.view') then
      raise exception 'contact view capability required' using errcode='42501';
    end if;
    perform 1 from public.contacts where id=p_contact_id and merged_into is null;
    if not found then
      raise exception 'contact not found or merged' using errcode='P0002';
    end if;
    v_contact_id := p_contact_id;
    v_action := case when v_existing_contact is null then 'associated_existing' else 'reassociated' end;
  else
    if not public.has_cap('contact.create') then
      raise exception 'contact create capability required' using errcode='42501';
    end if;
    if nullif(trim(coalesce(p_full_name,'')),'') is null then
      raise exception 'full name is required to create a contact' using errcode='22023';
    end if;
    if p_preferred_contact_method is not null
       and p_preferred_contact_method not in ('whatsapp','phone','email') then
      raise exception 'invalid preferred contact method' using errcode='22023';
    end if;
    insert into public.contacts(full_name,email,phone,preferred_contact_method,created_by)
    values(trim(p_full_name),nullif(trim(p_email),''),nullif(trim(p_phone),''),p_preferred_contact_method,v_actor)
    returning id into v_contact_id;
    v_action := 'created_and_associated';
  end if;

  if v_existing_contact is not distinct from v_contact_id then
    return v_contact_id;
  end if;

  update public.crm_lead_records
  set contact_id=v_contact_id,updated_at=now()
  where id=p_crm_lead_id;

  insert into public.crm_lead_contact_association_history(
    crm_lead_id,previous_contact_id,contact_id,action,changed_by,reason
  ) values (
    p_crm_lead_id,v_existing_contact,v_contact_id,v_action,v_actor,nullif(trim(p_reason),'')
  );

  return v_contact_id;
end;
$function$;
revoke all on function public.associate_crm_lead_contact(uuid,uuid,text,text,text,text,text) from public,anon;
grant execute on function public.associate_crm_lead_contact(uuid,uuid,text,text,text,text,text) to authenticated;

-- Canonical assessment-to-CRM lead foundation.
-- Source-native Buyer, Seller and Contact qualification records remain authoritative.
-- De Rawlings public.leads and its eight-status workflow are intentionally untouched.

create table if not exists public.crm_lead_records (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('CHQ-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))),
  source_type text not null check (source_type in ('buyer_assessment','seller_assessment','contact_assessment')),
  source_record_id uuid not null,
  contact_id uuid null references public.contacts(id) on update restrict on delete restrict,
  purpose_id text null,
  service_context text null,
  lead_subtype text null,
  source_context jsonb not null default '{}'::jsonb,
  business_status text null,
  business_status_updated_at timestamptz null,
  business_status_updated_by uuid null references auth.users(id) on update restrict on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (source_type, source_record_id)
);
create index if not exists crm_lead_records_source_created_idx on public.crm_lead_records(source_type,created_at desc);
create index if not exists crm_lead_records_contact_idx on public.crm_lead_records(contact_id) where contact_id is not null;

create table if not exists public.crm_lead_status_history (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.crm_lead_records(id) on update restrict on delete restrict,
  from_status text null,
  to_status text not null,
  changed_by uuid null references auth.users(id) on update restrict on delete restrict,
  reason text null,
  created_at timestamptz not null default now()
);
create index if not exists crm_lead_status_history_lead_created_idx on public.crm_lead_status_history(lead_id,created_at desc);

alter table public.crm_lead_records enable row level security;
alter table public.crm_lead_status_history enable row level security;
drop policy if exists crm_lead_records_view_with_cap on public.crm_lead_records;
create policy crm_lead_records_view_with_cap on public.crm_lead_records for select to authenticated using (public.has_cap('lead.view'));
drop policy if exists crm_lead_status_history_view_with_cap on public.crm_lead_status_history;
create policy crm_lead_status_history_view_with_cap on public.crm_lead_status_history for select to authenticated using (public.has_cap('lead.view'));
revoke all on public.crm_lead_records from anon,authenticated;
revoke all on public.crm_lead_status_history from anon,authenticated;
grant select on public.crm_lead_records to authenticated;
grant select on public.crm_lead_status_history to authenticated;

create or replace function public.sync_assessment_to_crm_lead()
returns trigger language plpgsql security definer set search_path=''
as $function$
declare v_source_type text; v_purpose_id text; v_service_context text; v_lead_subtype text; v_source_context jsonb;
begin
  if tg_table_name='buyer_assessments' then
    v_source_type:='buyer_assessment'; v_service_context:='property_buying';
    v_lead_subtype:=coalesce(new.pathway,'normal');
    v_purpose_id:=case when new.pathway='distress' then 'distress_property_buying' else 'property_buying' end;
    v_source_context:=coalesce(new.source_context,'{}'::jsonb);
  elsif tg_table_name='seller_assessments' then
    v_source_type:='seller_assessment'; v_service_context:='property_selling';
    v_lead_subtype:=case when new.context='distress' then 'distress' else 'ordinary' end;
    v_purpose_id:=case when new.context='distress' then 'distress_property_selling' else 'property_selling' end;
    v_source_context:=coalesce(new.source_context,'{}'::jsonb);
  elsif tg_table_name='contact_assessment_submissions' then
    v_source_type:='contact_assessment'; v_purpose_id:=new.purpose_id;
    v_service_context:=coalesce(new.service_category,new.service);
    v_lead_subtype:=new.lead_subtype; v_source_context:=coalesce(new.source_context,'{}'::jsonb);
  else raise exception 'Unsupported assessment source table: %',tg_table_name;
  end if;
  insert into public.crm_lead_records(source_type,source_record_id,purpose_id,service_context,lead_subtype,source_context,created_at,updated_at)
  values(v_source_type,new.id,v_purpose_id,v_service_context,v_lead_subtype,v_source_context,new.created_at,new.created_at)
  on conflict(source_type,source_record_id) do nothing;
  return new;
end;
$function$;
revoke all on function public.sync_assessment_to_crm_lead() from public,anon,authenticated;

drop trigger if exists buyer_assessment_to_crm_lead on public.buyer_assessments;
create trigger buyer_assessment_to_crm_lead after insert on public.buyer_assessments for each row execute function public.sync_assessment_to_crm_lead();
drop trigger if exists seller_assessment_to_crm_lead on public.seller_assessments;
create trigger seller_assessment_to_crm_lead after insert on public.seller_assessments for each row execute function public.sync_assessment_to_crm_lead();
drop trigger if exists contact_assessment_to_crm_lead on public.contact_assessment_submissions;
create trigger contact_assessment_to_crm_lead after insert on public.contact_assessment_submissions for each row execute function public.sync_assessment_to_crm_lead();

insert into public.crm_lead_records(source_type,source_record_id,purpose_id,service_context,lead_subtype,source_context,created_at,updated_at)
select 'buyer_assessment',a.id,case when a.pathway='distress' then 'distress_property_buying' else 'property_buying' end,'property_buying',coalesce(a.pathway,'normal'),coalesce(a.source_context,'{}'::jsonb),a.created_at,a.created_at from public.buyer_assessments a
on conflict(source_type,source_record_id) do nothing;
insert into public.crm_lead_records(source_type,source_record_id,purpose_id,service_context,lead_subtype,source_context,created_at,updated_at)
select 'seller_assessment',a.id,case when a.context='distress' then 'distress_property_selling' else 'property_selling' end,'property_selling',case when a.context='distress' then 'distress' else 'ordinary' end,coalesce(a.source_context,'{}'::jsonb),a.created_at,a.created_at from public.seller_assessments a
on conflict(source_type,source_record_id) do nothing;
insert into public.crm_lead_records(source_type,source_record_id,purpose_id,service_context,lead_subtype,source_context,created_at,updated_at)
select 'contact_assessment',a.id,a.purpose_id,coalesce(a.service_category,a.service),a.lead_subtype,coalesce(a.source_context,'{}'::jsonb),a.created_at,a.created_at from public.contact_assessment_submissions a
on conflict(source_type,source_record_id) do nothing;

create or replace function public.list_crm_qualification_leads(p_source_type text)
returns table(crm_lead_id uuid,lead_reference text,source_type text,source_record_id uuid,contact_id uuid,purpose_id text,service_context text,lead_subtype text,source_context jsonb,received_at timestamptz,contact_name text,contact_detail text,qualification_answers jsonb,review_status text,business_status text,business_status_updated_at timestamptz)
language plpgsql security definer set search_path=''
as $function$
begin
  if auth.uid() is null or not public.has_cap('lead.view') then raise exception 'not authorised' using errcode='42501'; end if;
  if p_source_type not in ('buyer_assessment','seller_assessment','contact_assessment') then raise exception 'invalid qualification source' using errcode='22023'; end if;
  return query
  select c.id,c.reference,c.source_type,c.source_record_id,c.contact_id,c.purpose_id,c.service_context,c.lead_subtype,c.source_context,a.created_at,coalesce(a.answers->>'name',a.answers->>'full_name'),coalesce(a.answers->>'email',a.answers->>'phone'),a.answers,case when r.reviewed_at is null then 'Awaiting review' else 'Reviewed' end,c.business_status,c.business_status_updated_at
  from public.crm_lead_records c join public.buyer_assessments a on c.source_type='buyer_assessment' and a.id=c.source_record_id left join public.buyer_assessment_reviews r on r.assessment_id=a.id where p_source_type='buyer_assessment'
  union all
  select c.id,c.reference,c.source_type,c.source_record_id,c.contact_id,c.purpose_id,c.service_context,c.lead_subtype,c.source_context,a.created_at,coalesce(a.answers->>'name',a.answers->>'full_name'),coalesce(a.answers->>'email',a.answers->>'phone'),a.answers,case when r.reviewed_at is null then 'Awaiting review' else 'Reviewed' end,c.business_status,c.business_status_updated_at
  from public.crm_lead_records c join public.seller_assessments a on c.source_type='seller_assessment' and a.id=c.source_record_id left join public.seller_assessment_reviews r on r.assessment_id=a.id where p_source_type='seller_assessment'
  union all
  select c.id,c.reference,c.source_type,c.source_record_id,c.contact_id,c.purpose_id,c.service_context,c.lead_subtype,c.source_context,a.created_at,a.contact_name,a.contact_detail,a.answers,a.status,c.business_status,c.business_status_updated_at
  from public.crm_lead_records c join public.contact_assessment_submissions a on c.source_type='contact_assessment' and a.id=c.source_record_id where p_source_type='contact_assessment'
  order by received_at desc;
end;
$function$;
revoke all on function public.list_crm_qualification_leads(text) from public,anon;
grant execute on function public.list_crm_qualification_leads(text) to authenticated;

-- Contact intake: idempotent service-only RPC and durable notification outbox.
alter table public.contact_assessment_submissions
 add column if not exists purpose_id text,
 add column if not exists property_context text,
 add column if not exists lead_subtype text,
 add column if not exists qualification_summary jsonb not null default '{}'::jsonb;
create table if not exists public.contact_notification_outbox (
 id bigint generated always as identity primary key,
 submission_id uuid not null references public.contact_assessment_submissions(id),
 message_type text not null check(message_type in ('prospect_confirmation','internal_review')),
 status text not null default 'pending' check(status in ('pending','processing','sent','failed')),
 attempts integer not null default 0,
 created_at timestamptz not null default now(),
 unique(submission_id,message_type)
);
alter table public.contact_notification_outbox enable row level security;
revoke all on public.contact_notification_outbox from public,anon,authenticated;
create or replace function public.submit_contact_assessment(p_request_id uuid,p_hash text,p_service text,p_name text,p_contact text,p_answers jsonb,p_source jsonb,p_summary jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare v_id uuid; v_hash text; v_new boolean:=false;
begin
 if p_request_id is null or p_hash !~ '^[a-f0-9]{64}$' or length(trim(p_name)) not between 1 and 200 or length(trim(p_contact)) not between 1 and 320 or p_service not in ('property_buying','property_selling','distress_property_buying','distress_property_selling','property_development','smart_homes','facility_management','land_banking','investment_consultancy','property_letting','real_estate_consultancy','unsure') or jsonb_typeof(p_answers)<>'object' or octet_length(p_answers::text)>16000 or jsonb_typeof(p_source)<>'object' or octet_length(p_source::text)>3000 or jsonb_typeof(p_summary)<>'object' or octet_length(p_summary::text)>6000 then raise exception 'invalid submission' using errcode='22023'; end if;
 insert into public.contact_assessment_submissions(request_id,request_hash,service,purpose_id,contact_name,contact_detail,answers,source_context,qualification_summary,property_context,lead_subtype)
 values(p_request_id,p_hash,p_service,nullif(p_service,'unsure'),trim(p_name),trim(p_contact),p_answers,p_source,p_summary,p_source->>'property_context',p_source->>'lead_subtype')
 on conflict(request_id) do nothing returning id into v_id;
 v_new:=found;
 if not v_new then
  select id,request_hash into v_id,v_hash from public.contact_assessment_submissions where request_id=p_request_id;
  if v_hash is distinct from p_hash then raise exception 'conflicting retry' using errcode='23505'; end if;
 else
  insert into public.contact_notification_outbox(submission_id,message_type) values(v_id,'internal_review');
  if trim(p_contact) ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then insert into public.contact_notification_outbox(submission_id,message_type) values(v_id,'prospect_confirmation'); end if;
 end if;
 return jsonb_build_object('confirmed',true,'created',v_new,'receipt',v_id);
end $$;
revoke all on function public.submit_contact_assessment(uuid,text,text,text,text,jsonb,jsonb,jsonb) from public,anon,authenticated;
grant execute on function public.submit_contact_assessment(uuid,text,text,text,text,jsonb,jsonb,jsonb) to service_role;

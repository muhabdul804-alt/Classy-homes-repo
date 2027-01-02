-- Preserve both Buyer/Seller email and phone in the CRM lead-information table.
-- Contact enquiries retain their source-native single contact_detail field.
create or replace function public.list_crm_qualification_leads(p_source_type text)
returns table(crm_lead_id uuid,lead_reference text,source_type text,source_record_id uuid,contact_id uuid,purpose_id text,service_context text,lead_subtype text,source_context jsonb,received_at timestamptz,contact_name text,contact_detail text,qualification_answers jsonb,review_status text,business_status text,business_status_updated_at timestamptz)
language plpgsql security definer set search_path=''
as $function$
begin
  if auth.uid() is null or not public.has_cap('lead.view') then raise exception 'not authorised' using errcode='42501'; end if;
  if p_source_type is null or p_source_type not in ('buyer_assessment','seller_assessment','contact_assessment') then raise exception 'invalid qualification source' using errcode='22023'; end if;
  return query
  select c.id,c.reference,c.source_type,c.source_record_id,c.contact_id,c.purpose_id,c.service_context,c.lead_subtype,c.source_context,a.created_at,coalesce(a.answers->>'name',a.answers->>'full_name'),concat_ws(' · ',nullif(a.answers->>'email',''),nullif(a.answers->>'phone','')),a.answers,case when r.reviewed_at is null then 'Awaiting review' else 'Reviewed' end,c.business_status,c.business_status_updated_at
  from public.crm_lead_records c join public.buyer_assessments a on c.source_type='buyer_assessment' and a.id=c.source_record_id left join public.buyer_assessment_reviews r on r.assessment_id=a.id where p_source_type='buyer_assessment'
  union all
  select c.id,c.reference,c.source_type,c.source_record_id,c.contact_id,c.purpose_id,c.service_context,c.lead_subtype,c.source_context,a.created_at,coalesce(a.answers->>'name',a.answers->>'full_name'),concat_ws(' · ',nullif(a.answers->>'email',''),nullif(a.answers->>'phone','')),a.answers,case when r.reviewed_at is null then 'Awaiting review' else 'Reviewed' end,c.business_status,c.business_status_updated_at
  from public.crm_lead_records c join public.seller_assessments a on c.source_type='seller_assessment' and a.id=c.source_record_id left join public.seller_assessment_reviews r on r.assessment_id=a.id where p_source_type='seller_assessment'
  union all
  select c.id,c.reference,c.source_type,c.source_record_id,c.contact_id,c.purpose_id,c.service_context,c.lead_subtype,c.source_context,a.created_at,a.contact_name,a.contact_detail,a.answers,a.status,c.business_status,c.business_status_updated_at
  from public.crm_lead_records c join public.contact_assessment_submissions a on c.source_type='contact_assessment' and a.id=c.source_record_id where p_source_type='contact_assessment'
  order by 10 desc;
end;
$function$;
revoke all on function public.list_crm_qualification_leads(text) from public,anon;
grant execute on function public.list_crm_qualification_leads(text) to authenticated;
alter table public.buyer_notification_outbox add column if not exists lease_token uuid, add column if not exists claimed_at timestamptz, add column if not exists next_attempt_at timestamptz, add column if not exists provider_receipt text, add column if not exists failure_code text;
create or replace function public.claim_buyer_notification(p_token uuid) returns jsonb language plpgsql security invoker set search_path=public as $$
declare v_row public.buyer_notification_outbox; v_assessment public.buyer_assessments;
begin
 update public.buyer_notification_outbox set status='failed',failure_code='uncertain_delivery',lease_token=null where status='processing' and claimed_at<now()-interval '15 minutes';
 select * into v_row from public.buyer_notification_outbox where status='pending' and coalesce(next_attempt_at,created_at)<=now() and attempts<3 order by created_at for update skip locked limit 1;
 if not found then return null; end if;
 update public.buyer_notification_outbox set status='processing',lease_token=p_token,claimed_at=now(),attempts=attempts+1 where id=v_row.id returning * into v_row;
 select * into v_assessment from public.buyer_assessments where id=v_row.assessment_id;
 return jsonb_build_object('id',v_row.id,'kind',v_row.notification_kind,'attempts',v_row.attempts,'assessment',jsonb_build_object('id',v_assessment.id,'pathway',v_assessment.pathway,'answers',v_assessment.answers,'sourceContext',v_assessment.source_context,'consentAt',v_assessment.consent_at,'noticeVersion',v_assessment.consent_notice_version,'marketingConsent',v_assessment.marketing_consent));
end $$;
create or replace function public.finish_buyer_notification(p_id uuid,p_token uuid,p_status text,p_code text default null,p_receipt text default null) returns boolean language plpgsql security invoker set search_path=public as $$
begin
 if p_status not in ('sent','retry','failed') then raise exception 'invalid status'; end if;
 update public.buyer_notification_outbox set status=case when p_status='retry' and attempts<3 then 'pending' when p_status='sent' then 'sent' else 'failed' end,next_attempt_at=case when p_status='retry' and attempts<3 then now()+interval '5 minutes' end,failure_code=p_code,provider_receipt=p_receipt,lease_token=null where id=p_id and status='processing' and lease_token=p_token;
 return found;
end $$;
revoke all on function public.claim_buyer_notification(uuid),public.finish_buyer_notification(uuid,uuid,text,text,text) from public,anon,authenticated;
grant execute on function public.claim_buyer_notification(uuid),public.finish_buyer_notification(uuid,uuid,text,text,text) to service_role;

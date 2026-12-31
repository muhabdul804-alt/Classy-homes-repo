begin;
set local role service_role;

do $test$
declare
  v_buyer_id uuid;
  v_buyer_key uuid;
  v_buyer_token uuid;
  v_buyer_retry_token uuid;
  v_buyer_job jsonb;
  v_buyer_outbox uuid;
  v_seller_key uuid;
  v_seller_job record;
  v_seller_retry record;
  v_seller_id uuid;
begin
  if exists (
    select 1 from public.buyer_notification_outbox
    where status in ('pending', 'processing')
  ) or exists (
    select 1 from public.seller_notification_outbox
    where state in ('pending', 'leased')
  ) then
    raise exception 'QA outboxes are not idle; refusing notification recovery test';
  end if;

  v_buyer_key := gen_random_uuid();
  v_buyer_id := public.submit_buyer_assessment(
    v_buyer_key, repeat('d', 64), 'normal', '{"name":"Synthetic Buyer"}',
    '{}', 'qa-privacy-v1', false
  );
  update public.buyer_notification_outbox
  set status = 'sent'
  where assessment_id = v_buyer_id and notification_kind = 'buyer';

  v_buyer_token := gen_random_uuid();
  v_buyer_job := public.claim_buyer_notification(v_buyer_token);
  v_buyer_outbox := (v_buyer_job->>'id')::uuid;
  if v_buyer_outbox is null or v_buyer_job->>'attempts' <> '1' then
    raise exception 'Buyer notification was not claimed';
  end if;
  if not public.finish_buyer_notification(v_buyer_outbox, v_buyer_token, 'retry', 'qa_retry') then
    raise exception 'Buyer retry outcome was not recorded';
  end if;
  if not exists (
    select 1 from public.buyer_notification_outbox
    where id = v_buyer_outbox and status = 'pending' and next_attempt_at > now()
  ) then
    raise exception 'Buyer retry backoff was not applied';
  end if;

  update public.buyer_notification_outbox set next_attempt_at = now()
  where id = v_buyer_outbox;
  v_buyer_retry_token := gen_random_uuid();
  v_buyer_job := public.claim_buyer_notification(v_buyer_retry_token);
  if (v_buyer_job->>'id')::uuid <> v_buyer_outbox
     or v_buyer_job->>'attempts' <> '2'
     or not public.finish_buyer_notification(v_buyer_outbox, v_buyer_retry_token, 'sent') then
    raise exception 'Buyer retry could not be completed';
  end if;
  if exists (
    select 1 from public.buyer_notification_outbox
    where id = v_buyer_outbox and status <> 'sent'
  ) then
    raise exception 'Sent Buyer notification was not terminal';
  end if;

  v_buyer_id := public.submit_buyer_assessment(
    gen_random_uuid(), repeat('e', 64), 'normal', '{"name":"Synthetic Buyer"}',
    '{}', 'qa-privacy-v1', false
  );
  update public.buyer_notification_outbox
  set status = 'sent'
  where assessment_id = v_buyer_id and notification_kind = 'buyer';
  v_buyer_token := gen_random_uuid();
  v_buyer_job := public.claim_buyer_notification(v_buyer_token);
  v_buyer_outbox := (v_buyer_job->>'id')::uuid;
  update public.buyer_notification_outbox
  set claimed_at = now() - interval '16 minutes'
  where id = v_buyer_outbox;
  if public.claim_buyer_notification(gen_random_uuid()) is not null then
    raise exception 'Expired Buyer lease was automatically resent';
  end if;
  if not exists (
    select 1 from public.buyer_notification_outbox
    where id = v_buyer_outbox and status = 'failed'
      and failure_code = 'uncertain_delivery' and lease_token is null
  ) then
    raise exception 'Expired Buyer lease was not surfaced for reconciliation';
  end if;

  v_seller_key := gen_random_uuid();
  v_seller_id := public.submit_seller_assessment(
    v_seller_key, repeat('f', 64), 'ordinary', '{"name":"Synthetic Seller"}',
    'qa-privacy-v1', 'direct', '{}', false
  );
  select * into v_seller_job from public.claim_seller_notifications();
  if v_seller_job.assessment_id <> v_seller_id or v_seller_job.lease is null then
    raise exception 'Seller notification was not claimed';
  end if;
  if not public.settle_seller_notification(
    v_seller_job.outbox_id, v_seller_job.lease, 'pending', 'qa_retry'
  ) then
    raise exception 'Seller retry outcome was not recorded';
  end if;
  if not exists (
    select 1 from public.seller_notification_outbox
    where id = v_seller_job.outbox_id and state = 'pending'
      and available_at > now()
  ) then
    raise exception 'Seller retry backoff was not applied';
  end if;
  update public.seller_notification_outbox set available_at = now()
  where id = v_seller_job.outbox_id;
  select * into v_seller_retry from public.claim_seller_notifications();
  if v_seller_retry.outbox_id <> v_seller_job.outbox_id
     or not public.settle_seller_notification(
       v_seller_retry.outbox_id, v_seller_retry.lease, 'sent'
     ) then
    raise exception 'Seller retry could not be completed';
  end if;

  v_seller_id := public.submit_seller_assessment(
    gen_random_uuid(), repeat('1', 64), 'ordinary', '{"name":"Synthetic Seller"}',
    'qa-privacy-v1', 'direct', '{}', false
  );
  select * into v_seller_job from public.claim_seller_notifications();
  if v_seller_job.assessment_id <> v_seller_id then
    raise exception 'Second Seller notification was not claimed';
  end if;
  update public.seller_notification_outbox
  set lease_until = now() - interval '1 second'
  where id = v_seller_job.outbox_id;
  if exists (select 1 from public.claim_seller_notifications()) then
    raise exception 'Expired Seller lease was automatically resent';
  end if;
  if not exists (
    select 1 from public.seller_notification_outbox
    where id = v_seller_job.outbox_id and state = 'uncertain'
      and lease_token is null
  ) then
    raise exception 'Expired Seller lease was not surfaced for reconciliation';
  end if;
end
$test$;

rollback;

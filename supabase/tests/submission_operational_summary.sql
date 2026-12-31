begin;

do $test$
declare
  v_admin uuid := gen_random_uuid();
  v_manager uuid := gen_random_uuid();
  v_buyer_key uuid := gen_random_uuid();
  v_seller_key uuid := gen_random_uuid();
  v_contact_key uuid := gen_random_uuid();
  v_buyer_id uuid;
  v_seller_id uuid;
  v_contact jsonb;
  v_inspection jsonb;
  v_before bigint;
  v_pending_before bigint;
  v_processing_before bigint;
  v_suppressed_before bigint;
  v_failed_before bigint;
  v_uncertain_before bigint;
  v_summary record;
begin
  insert into auth.users(id, email, created_at, updated_at)
  values
    (v_admin, 'summary-admin@qa.invalid', now(), now()),
    (v_manager, 'summary-manager@qa.invalid', now(), now());
  insert into public.authorized_accounts(email, role_id, provisioned_at)
  values
    ('summary-admin@qa.invalid', 'admin', now()),
    ('summary-manager@qa.invalid', 'manager', now());

  perform set_config('request.jwt.claim.sub', v_admin::text, true);

  select persisted_records, notification_pending
    into v_before, v_pending_before
  from public.get_submission_operational_summary()
  where submission_type = 'Buyer assessment submissions';

  v_buyer_id := public.submit_buyer_assessment(
    v_buyer_key, repeat('a', 64), 'normal', '{"name":"Synthetic Buyer"}',
    '{}', 'qa-privacy-v1', false
  );
  select * into v_summary from public.get_submission_operational_summary()
  where submission_type = 'Buyer assessment submissions';
  if v_summary.persisted_records <> v_before + 1
     or v_summary.notification_pending <> v_pending_before + 2 then
    raise exception 'Buyer receipt or notification counts are inaccurate';
  end if;

  select notification_failed, notification_uncertain into v_failed_before, v_uncertain_before
  from public.get_submission_operational_summary()
  where submission_type = 'Buyer assessment submissions';
  update public.buyer_notification_outbox
  set status = 'failed', failure_code = 'uncertain_delivery'
  where assessment_id = v_buyer_id and notification_kind = 'internal';
  update public.buyer_notification_outbox
  set status = 'failed', failure_code = 'qa_failure'
  where assessment_id = v_buyer_id and notification_kind = 'buyer';
  select * into v_summary from public.get_submission_operational_summary()
  where submission_type = 'Buyer assessment submissions';
  if v_summary.notification_uncertain <> v_uncertain_before + 1
     or v_summary.notification_failed <> v_failed_before + 1
     or v_summary.notification_suppressed is not null then
    raise exception 'Buyer uncertain, ordinary failed, or unavailable state is inaccurate';
  end if;

  select persisted_records, notification_pending
    into v_before, v_pending_before
  from public.get_submission_operational_summary()
  where submission_type = 'Seller assessment submissions';
  v_seller_id := public.submit_seller_assessment(
    v_seller_key, repeat('b', 64), 'ordinary', '{"name":"Synthetic Seller"}',
    'qa-privacy-v1', 'direct', '{}', false
  );
  select * into v_summary from public.get_submission_operational_summary()
  where submission_type = 'Seller assessment submissions';
  if v_summary.persisted_records <> v_before + 1
     or v_summary.notification_pending <> v_pending_before + 1 then
    raise exception 'Seller receipt or notification counts are inaccurate';
  end if;

  select persisted_records, notification_pending
    into v_before, v_pending_before
  from public.get_submission_operational_summary()
  where submission_type = 'Contact assessment submissions';
  v_contact := public.submit_contact_assessment(
    v_contact_key, repeat('c', 64), 'unsure', 'Synthetic Contact',
    '08000000000', '{}', '{}', '{}'
  );
  select * into v_summary from public.get_submission_operational_summary()
  where submission_type = 'Contact assessment submissions';
  if v_summary.persisted_records <> v_before + 1
     or v_summary.notification_pending <> v_pending_before + 1 then
    raise exception 'Contact receipt or notification counts are inaccurate';
  end if;

  if v_summary.notification_uncertain is not null or v_summary.notification_suppressed is not null then
    raise exception 'Contact unsupported notification states must be unavailable';
  end if;

  select persisted_records, notification_pending, notification_processing, notification_suppressed
    into v_before, v_pending_before, v_processing_before, v_suppressed_before
  from public.get_submission_operational_summary()
  where submission_type = 'De Rawlings inspection requests';
  v_inspection := public.capture_inspection_atomic(
    'qa-summary-' || gen_random_uuid()::text,
    jsonb_build_object(
      'full_name', 'Synthetic Inspection',
      'phone', '+15550000001',
      'email', null,
      'preferred_contact_method', 'phone',
      'message', 'QA submission',
      'preferred_date', null,
      'preferred_time', null,
      'attendee_count', 1,
      'additional_questions', null,
      'interests', '[]'::jsonb,
      'journey_key', null
    ),
    '{"source":"qa"}'
  );
  insert into public.notifications(lead_id, notification_kind, delivery_status, payload)
  values
    ((v_inspection->>'lead_id')::uuid, 'visitor_ack', 'suppressed', '{"reason":"QA placeholder"}'),
    ((v_inspection->>'lead_id')::uuid, 'internal_notify', 'suppressed', '{"reason":"QA placeholder"}');
  select * into v_summary from public.get_submission_operational_summary()
  where submission_type = 'De Rawlings inspection requests';
  if v_summary.persisted_records <> v_before + 1
     or v_summary.notification_pending <> v_pending_before
     or v_summary.notification_processing <> v_processing_before
     or v_summary.notification_suppressed <> v_suppressed_before + 2
     or v_summary.notification_uncertain is not null then
    raise exception 'Inspection request was misclassified or counted as an outbox delivery';
  end if;

  if has_function_privilege('anon', 'public.get_submission_operational_summary()', 'EXECUTE') then
    raise exception 'Anonymous execution is unexpectedly enabled';
  end if;

  perform set_config('request.jwt.claim.sub', v_manager::text, true);
  begin
    perform 1 from public.get_submission_operational_summary();
    raise exception 'Manager unexpectedly accessed Admin-only attribution summary';
  exception when insufficient_privilege then
    null;
  end;
end
$test$;

rollback;

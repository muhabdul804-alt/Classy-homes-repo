begin;
set local role service_role;
do $test$
declare
  buyer_key uuid := gen_random_uuid();
  seller_key uuid := gen_random_uuid();
  buyer_id uuid;
  buyer_retry uuid;
  seller_id uuid;
  seller_retry uuid;
  existing_leads bigint;
begin
  select count(*) into existing_leads from public.leads;

  buyer_id := public.submit_buyer_assessment(
    buyer_key, repeat('a', 64), 'normal', '{"name":"Synthetic Buyer"}',
    '{}', 'qa-privacy-v1', false
  );
  buyer_retry := public.submit_buyer_assessment(
    buyer_key, repeat('a', 64), 'normal', '{"name":"Synthetic Buyer"}',
    '{}', 'qa-privacy-v1', false
  );
  if buyer_id is null or buyer_retry <> buyer_id then
    raise exception 'Buyer submission idempotency failed';
  end if;
  if (select count(*) from public.buyer_assessments where id = buyer_id) <> 1 then
    raise exception 'Buyer assessment was duplicated';
  end if;

  seller_id := public.submit_seller_assessment(
    seller_key, repeat('b', 64), 'ordinary', '{"name":"Synthetic Seller"}',
    'qa-privacy-v1', 'direct', '{}', false
  );
  seller_retry := public.submit_seller_assessment(
    seller_key, repeat('b', 64), 'ordinary', '{"name":"Synthetic Seller"}',
    'qa-privacy-v1', 'direct', '{}', false
  );
  if seller_id is null or seller_retry <> seller_id then
    raise exception 'Seller submission idempotency failed';
  end if;
  if (select count(*) from public.seller_assessments where id = seller_id) <> 1 then
    raise exception 'Seller assessment was duplicated';
  end if;

  if (select count(*) from public.leads) <> existing_leads then
    raise exception 'Buyer or Seller assessment created an inspection lead';
  end if;
end
$test$;
rollback;

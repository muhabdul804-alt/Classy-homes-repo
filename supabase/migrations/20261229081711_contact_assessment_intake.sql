create table if not exists public.contact_assessment_submissions (
 id uuid primary key default gen_random_uuid(),
 request_id uuid not null unique,
 request_hash text not null check (request_hash ~ '^[a-f0-9]{64}$'),
 service text not null check (service in ('property_buying','property_selling','distress_property_buying','distress_property_selling','property_development','smart_homes','facility_management','land_banking','investment_consultancy','property_letting','real_estate_consultancy','unsure')),
 contact_name text not null check(length(contact_name) between 1 and 200),
 contact_detail text not null check(length(contact_detail) between 1 and 320),
 answers jsonb not null check(jsonb_typeof(answers)='object' and octet_length(answers::text)<16000),
 source_context jsonb not null default '{}'::jsonb check(jsonb_typeof(source_context)='object'),
 status text not null default 'received' check(status in ('received','triaged','closed')),
 created_at timestamptz not null default now()
);
alter table public.contact_assessment_submissions enable row level security;
revoke all on public.contact_assessment_submissions from public, anon, authenticated;
-- No public write policy. A verified server-side intake must own validation,
-- abuse prevention, idempotency and transactional insert before activation.

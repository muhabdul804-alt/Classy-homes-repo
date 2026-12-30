-- Atomic per-client Contact intake throttle. No raw network identifiers are stored.
create table if not exists public.contact_intake_rate_limits (
 key_hash text primary key check(key_hash ~ '^[a-f0-9]{64}$'),
 window_started timestamptz not null default now(),
 attempts integer not null default 1 check(attempts>0)
);
alter table public.contact_intake_rate_limits enable row level security;
revoke all on public.contact_intake_rate_limits from public,anon,authenticated;
create or replace function public.contact_consume_rate_limit(p_key text)
returns boolean language plpgsql security definer set search_path='' as $$
declare v_attempts integer;
begin
 if p_key is null or p_key !~ '^[a-f0-9]{64}$' then return false; end if;
 insert into public.contact_intake_rate_limits(key_hash) values(p_key)
 on conflict(key_hash) do update set
 window_started=case when contact_intake_rate_limits.window_started < now()-interval '10 minutes' then now() else contact_intake_rate_limits.window_started end,
 attempts=case when contact_intake_rate_limits.window_started < now()-interval '10 minutes' then 1 else least(contact_intake_rate_limits.attempts+1,6) end
 returning attempts into v_attempts;
 return v_attempts<=5;
end $$;
revoke all on function public.contact_consume_rate_limit(text) from public,anon,authenticated;
grant execute on function public.contact_consume_rate_limit(text) to service_role;
-- Expired buckets are safe to delete; operational cleanup can be scheduled separately.

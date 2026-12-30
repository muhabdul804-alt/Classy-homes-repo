-- Trigger functions are internal and must not be directly callable by API roles.
revoke all on function public.contact_enqueue_conversion() from public,anon,authenticated;
revoke all on function public.contact_assign_service_category() from public,anon,authenticated;

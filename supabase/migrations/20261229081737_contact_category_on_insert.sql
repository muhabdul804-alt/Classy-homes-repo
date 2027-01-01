-- Ensure category is populated on new submissions, not only historical rows.
create or replace function public.contact_assign_service_category() returns trigger language plpgsql set search_path='' as $$
begin
 new.service_category:=case
 when new.service in ('property_buying','property_selling','distress_property_buying','distress_property_selling') then 'property_sales_acquisition'
 when new.service in ('property_development','smart_homes') then 'property_development_smart_homes'
 when new.service='facility_management' then 'property_facility_management'
 when new.service in ('land_banking','investment_consultancy') then 'property_investment_land_banking'
 when new.service in ('property_letting','real_estate_consultancy') then new.service else null end;
 return new;
end $$;
drop trigger if exists contact_assign_service_category on public.contact_assessment_submissions;
create trigger contact_assign_service_category before insert or update of service on public.contact_assessment_submissions for each row execute function public.contact_assign_service_category();

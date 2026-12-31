-- Prevent concurrent tracking requests from creating duplicate attribution rows.
-- Historical QA duplicate audit: zero duplicate journey/touch pairs and event IDs.
create unique index if not exists attribution_touches_journey_type_uidx
  on public.attribution_touches (journey_id, touch_type);

-- Legacy rows without an event ID remain valid; new clients supply UUIDs.
create unique index if not exists tracking_events_event_id_uidx
  on public.tracking_events ((event_data->>'event_id'))
  where event_data->>'event_id' is not null;

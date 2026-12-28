/*
# Backfill: lead creation-history trigger split (AFTER INSERT)

1. Purpose
- Captures, as a replay-safe migration, the two ad-hoc SQL corrections applied
  to the live database during lead-capture debugging. The migration chain could
  not previously reproduce the live schema from scratch on this point.

2. Problem being fixed
- Migration 0002 created `enforce_lead_transition()` as a BEFORE INSERT OR
  UPDATE trigger on `leads` whose INSERT branch wrote the creation row into
  `lead_status_history`. That INSERT references the lead row being inserted
  (its foreign key), which does not exist yet during a BEFORE trigger — so
  every lead creation failed with a foreign-key violation.

3. Exact changes this migration makes (matching live database state)
- a) Recreates `enforce_lead_transition()` with the INSERT branch's history
  write REMOVED. It now enforces only: initial status must be 'Request
  received'; UPDATE transitions must be legal and capability-checked. The
  UPDATE branch's history write is unchanged (the lead row exists on UPDATE).
- b) Creates `log_lead_creation()` — AFTER INSERT trigger on `leads` writing
  the creation row into `lead_status_history` once the lead row exists.
- c) Creates trigger `log_lead_creation` AFTER INSERT ON leads.

4. Idempotency / replay safety
- CREATE OR REPLACE for both functions; DROP TRIGGER IF EXISTS before each
  CREATE TRIGGER. Re-running this migration on the live database is a no-op
  that re-asserts the identical definitions. A fresh database replaying the
  full chain (0001…0009) now ends in exactly the live state.

5. Security
- No policy, grant or table changes. Both functions keep SECURITY DEFINER with
  a fixed search_path, matching their definitions in 0002.
*/

CREATE OR REPLACE FUNCTION public.enforce_lead_transition()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  is_admin boolean := public.has_cap('lead.close');
  is_advancer boolean := public.has_cap('lead.advance');
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.status <> 'Request received' THEN
      RAISE EXCEPTION 'Initial lead status must be "Request received"';
    END IF;
  ELSIF OLD.status IS DISTINCT FROM NEW.status THEN
    IF NOT lead_transition_legal(OLD.status, NEW.status) THEN
      RAISE EXCEPTION 'Illegal lead transition % -> %', OLD.status, NEW.status;
    END IF;
    IF (NEW.status IN ('Closed-won','Closed-lost') OR OLD.status IN ('Closed-won','Closed-lost'))
       AND NOT is_admin THEN
      RAISE EXCEPTION 'Closing or reopening a lead requires the lead.close capability (Admin only)';
    END IF;
    IF NOT is_advancer AND NOT is_admin THEN
      RAISE EXCEPTION 'Changing lead status requires the lead.advance capability';
    END IF;
    INSERT INTO lead_status_history (lead_id, from_status, to_status, changed_by, note)
    VALUES (NEW.id, OLD.status, NEW.status, auth.uid(), 'Status change');
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_lead_transition ON leads;
CREATE TRIGGER trg_enforce_lead_transition
BEFORE INSERT OR UPDATE ON leads
FOR EACH ROW EXECUTE FUNCTION public.enforce_lead_transition();

CREATE OR REPLACE FUNCTION public.log_lead_creation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  INSERT INTO lead_status_history (lead_id, from_status, to_status, changed_by, note)
  VALUES (NEW.id, NULL, NEW.status, NEW.created_by, 'Lead created');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS log_lead_creation ON leads;
CREATE TRIGGER log_lead_creation
AFTER INSERT ON leads
FOR EACH ROW EXECUTE FUNCTION public.log_lead_creation();

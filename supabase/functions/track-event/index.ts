// track-event — receives zero-PII behavioural events from the tracking client
// and writes them to tracking_events with service_role (anon has no direct
// Data API access to tracking tables per D-019). Validates event names against
// the locked GDE taxonomy plus the approved property-page taxonomy, upserts
// the visitor and journey, and records attribution touches (first/last).
import { createClient } from 'npm:@supabase/supabase-js@2.57.4';
import { isSequence, isSituation, isTimestamp, isTrackingConsent, isUuidV4, safeAttributionText } from './validation.ts';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const GDE_EVENTS = new Set([
  'gde_viewed',
  'gde_situation_selected',
  'gde_situation_changed',
  'gde_situation_reopened',
  'gde_situation_closed',
  'gde_situation_cta_clicked',
  'gde_skipped',
  'gde_property_page_entered',
]);

const PROPERTY_EVENTS = new Set([
  'property_page_viewed',
  'property_video_started',
  'property_video_progress',
  'property_video_completed',
  'buyer_identity_section_viewed',
  'buyer_identity_card_opened',
  'property_overview_expanded',
  'property_feature_opened',
  'property_feature_closed',
  'location_category_opened',
  'configuration_enquiry_clicked',
  'pricing_package_enquiry_clicked',
  'investment_pathway_enquiry_clicked',
  'general_enquiry_clicked',
  'referral_enquiry_clicked',
  'de_rawlings_leasing_offer_clicked',
  'de_rawlings_leasing_service_details_clicked',
  'inspection_modal_opened',
  'inspection_step_completed',
  'inspection_step_revisited',
  'inspection_form_abandoned',
  'inspection_form_submitted',
  'inspection_thankyou_viewed',
  'whatsapp_handoff_clicked',
  'whatsapp_handoff_confirmed',
  'phone_handoff_clicked',
  'phone_handoff_confirmed',
]);

// Fields that must never appear in a tracking payload (PII guard).
const PII_KEYS = ['full_name', 'fullname', 'name', 'phone', 'email', 'message', 'notes', 'answer'];

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}

function sanitize(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(sanitize);
  if (obj && typeof obj === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      if (PII_KEYS.includes(k.toLowerCase())) continue;
      out[k] = sanitize(v);
    }
    return out;
  }
  return obj;
}

function safeNavigationSource(value: unknown): string | null {
  if (typeof value !== 'string' || !value) return null;
  try {
    const url = new URL(value, 'https://classyhomes.classygroups.com');
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    return url.origin === 'https://classyhomes.classygroups.com' ? url.pathname : url.origin;
  } catch { return null; }
}

function nonEmpty(v: unknown): v is string {
  return typeof v === 'string' && v.length > 0 && v.length <= 256;
}

interface EventBody {
  event_name?: string;
  event_id?: string;
  occurred_at?: string;
  visitor_key?: string;
  session_key?: string;
  journey_key?: string;
  journey_type?: string;
  property?: string;
  situation_id?: string | null;
  previous_situation_id?: string | null;
  interaction_sequence?: number;
  navigation_source?: string | null;
  consent_state?: { analytics?: boolean; marketing?: boolean; version?: string; decidedAt?: string };
  attribution?: Record<string, unknown>;
  first_attribution?: Record<string, unknown>;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  try {
    const body = (await req.json()) as EventBody;
    const eventName = body.event_name ?? '';

    if (!GDE_EVENTS.has(eventName) && !PROPERTY_EVENTS.has(eventName)) {
      return json({ error: 'Unknown event' }, 400);
    }
    if (!isUuidV4(body.event_id)) {
      return json({ error: 'Invalid event identifier' }, 400);
    }
    if (!isUuidV4(body.visitor_key) || !isUuidV4(body.session_key) || !isUuidV4(body.journey_key)) {
      return json({ error: 'Invalid tracking identifiers' }, 400);
    }
    if ((body.journey_type != null && (typeof body.journey_type !== 'string' || !['de_rawlings_buyer', 'de_rawlings_leasing'].includes(body.journey_type))) ||
        (body.property != null && body.property !== 'DE-RAWLINGS') ||
        !isSituation(body.situation_id, GDE_EVENTS.has(eventName)) ||
        !isSituation(body.previous_situation_id, GDE_EVENTS.has(eventName)) ||
        !isSequence(body.interaction_sequence) ||
        (body.occurred_at != null && !isTimestamp(body.occurred_at))) {
      return json({ error: 'Invalid tracking context' }, 400);
    }

    if (body.consent_state?.analytics !== true) {
      return json({ error: 'Analytics consent required' }, 403);
    }
    if (!isTrackingConsent(body.consent_state)) {
      return json({ error: 'Invalid consent record' }, 400);
    }
    const consent = body.consent_state;

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Visitor upsert by stable key.
    const { data: visitor, error: visitorErr } = await supabase
      .from('visitors')
      .upsert(
        {
          visitor_key: body.visitor_key,
          consent_state: consent ? 'granted' : 'denied',
          last_seen_at: new Date().toISOString(),
        },
        { onConflict: 'visitor_key' }
      )
      .select('id')
      .maybeSingle();
    if (visitorErr || !visitor) {
      console.error('visitor upsert failed:', visitorErr?.message);
      return json({ error: 'Tracking unavailable', detail: 'visitor record unavailable' }, 500);
    }

    const { error: consentErr } = await supabase.from('consent_records').upsert(
      [
        {
          visitor_id: visitor.id,
          consent_type: 'analytics',
          consent_state: 'granted',
          policy_version: consent.version,
          decision_at: consent.decidedAt,
        },
        {
          visitor_id: visitor.id,
          consent_type: 'marketing',
          consent_state: consent.marketing ? 'granted' : 'denied',
          policy_version: consent.version,
          decision_at: consent.decidedAt,
        },
      ],
      { onConflict: 'visitor_id,consent_type,decision_at', ignoreDuplicates: true }
    );
    if (consentErr) {
      console.error('consent record upsert failed:', consentErr.message);
      return json({ error: 'Tracking unavailable', detail: 'consent record unavailable' }, 500);
    }

    // Journey upsert by stable key.
    let { data: journey } = await supabase
      .from('journeys')
      .select('id')
      .eq('journey_key', body.journey_key)
      .maybeSingle();

    if (!journey) {
      let { data: created, error: jErr } = await supabase
        .from('journeys')
        .insert({
          visitor_id: visitor.id,
          journey_key: body.journey_key,
          entry_path: eventName === 'gde_viewed' ? '/gde' : '/gde/de-rawlings',
          gde_entry: GDE_EVENTS.has(eventName),
        })
        .select('id')
        .maybeSingle();
      if (jErr?.code === '23505') {
        const retry = await supabase.from('journeys').select('id').eq('journey_key', body.journey_key).maybeSingle();
        created = retry.data;
        jErr = retry.error;
      }
      if (jErr || !created) {
        console.error('journey insert failed:', jErr?.message);
        return json({ error: 'Tracking unavailable', detail: 'journey record unavailable' }, 500);
      }
      journey = created;
    } else {
      await supabase
        .from('journeys')
        .update({ last_activity_at: new Date().toISOString() })
        .eq('id', journey.id);
    }

    // First-touch / last-touch attribution (only when consent granted).
    if (consent && body.attribution && typeof body.attribution === 'object') {
      const attr = sanitize(body.attribution) as Record<string, unknown>;
      const toTouch = (attr: Record<string, unknown>) => ({
        utm_source: safeAttributionText(attr.utm_source),
        utm_medium: safeAttributionText(attr.utm_medium),
        utm_campaign: safeAttributionText(attr.utm_campaign),
        utm_content: safeAttributionText(attr.utm_content),
        utm_term: safeAttributionText(attr.utm_term),
        referrer: safeNavigationSource(attr.referrer),
        landing_path: typeof attr.landing_page === 'string' ? safeNavigationSource(attr.landing_page) : null,
      });
      const touch = toTouch(attr);
      const firstTouch = toTouch(sanitize(body.first_attribution ?? body.attribution) as Record<string, unknown>);
      const { error: firstErr } = await supabase.from('attribution_touches').upsert(
        { journey_id: journey.id, touch_type: 'first', ...firstTouch },
        { onConflict: 'journey_id,touch_type', ignoreDuplicates: true }
      );
      if (firstErr) {
        console.error('first touch upsert failed:', firstErr.message);
        return json({ error: 'Tracking unavailable' }, 500);
      }
      const { error: lastErr } = await supabase.from('attribution_touches').upsert(
        { journey_id: journey.id, touch_type: 'last', ...touch, captured_at: new Date().toISOString() },
        { onConflict: 'journey_id,touch_type' }
      );
      if (lastErr) {
        console.error('last touch upsert failed:', lastErr.message);
        return json({ error: 'Tracking unavailable' }, 500);
      }
    }

    // Event record: no PII, chronological, never overwritten.
    const eventData = sanitize({
      event_id: body.event_id ?? null,
      session_key: nonEmpty(body.session_key) ? body.session_key : null,
      journey_type: nonEmpty(body.journey_type) ? body.journey_type : null,
      property: nonEmpty(body.property) ? body.property : null,
      situation_id: body.situation_id ?? null,
      previous_situation_id: body.previous_situation_id ?? null,
      interaction_sequence:
        typeof body.interaction_sequence === 'number' ? body.interaction_sequence : null,
      navigation_source: safeNavigationSource(body.navigation_source),
      consent_granted: consent,
      consent_policy_version: consent.version,
      consent_decided_at: consent.decidedAt,
      marketing_consent: consent.marketing,
    });

    const { error: eventErr } = await supabase.from('tracking_events').insert({
      event_name: eventName,
      visitor_id: visitor.id,
      journey_id: journey.id,
      event_data: eventData,
      occurred_at: isTimestamp(body.occurred_at) ? body.occurred_at : new Date().toISOString(),
    });
    if (eventErr?.code === '23505') return json({ ok: true, duplicate: true }, 200);
    if (eventErr) {
      console.error('event insert failed:', eventErr.message);
      return json({ error: 'Tracking unavailable', detail: 'event record unavailable' }, 500);
    }

    return json({ ok: true }, 200);
  } catch (e) {
    console.error('track-event error:', e instanceof Error ? e.message : 'unknown');
    return json({ error: 'Unexpected error', detail: 'tracking request could not be processed' }, 500);
  }
});

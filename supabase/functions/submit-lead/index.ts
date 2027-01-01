// submit-lead — receives the five-stage inspection request from the property
// page, calls the atomic capture_lead RPC with service_role, queues the
// visitor acknowledgement email with the approved subject only, and queues the
// internal notification record (body pending — never invented).
// Zero PII in events; PII lives only in contacts/leads per D-019.
import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const APPROVED_VISITOR_SUBJECT = "We've Received Your De Rawlings Inspection Request";
const APPROVED_INTERNAL_SUBJECT_TEMPLATE = 'New De Rawlings Inspection Request — {{lead_reference}}';
// Owner-confirmed internal inspection notification recipient.
const INTERNAL_RECIPIENT = 'classyroofing.co@gmail.com';

const CONTACT_METHODS: Record<string, string> = {
  'Phone Call': 'phone',
  'WhatsApp': 'whatsapp',
  'Email': 'email',
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}

interface LeadBody {
  fullName?: string;
  phone?: string;
  email?: string | null;
  preferredContactMethod?: string | null;
  lookingFor?: string | null;
  lookingForOther?: string | null;
  propertyPreference?: string | null;
  inspectionInterest?: string | null;
  purchaseTimeframe?: string | null;
  fundingPosition?: string | null;
  priceComfort?: string | null;
  decisionRole?: string | null;
  leaseRequirements?: string | null;
  preferredDate?: string | null;
  preferredTime?: string | null;
  attendeeCount?: number | null;
  anythingElse?: string | null;
  journey_key?: string;
  dedupe_key?: string;
}

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isNonEmptyString(v: unknown, min = 1): v is string {
  return typeof v === 'string' && v.trim().length >= min;
}

function validPhone(v: string): boolean {
  return /^[+0-9][0-9\s\-()]{6,}$/.test(v);
}

function validEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  try {
    const body = (await req.json()) as LeadBody;

    // Server-side validation at the boundary — never trust the client.
    if (!isNonEmptyString(body.fullName, 2)) return json({ error: 'Invalid name' }, 400);
    if (!isNonEmptyString(body.phone) || !validPhone(body.phone)) {
      return json({ error: 'Invalid phone' }, 400);
    }
    if (body.email && !validEmail(body.email)) return json({ error: 'Invalid email' }, 400);
    if (!body.preferredContactMethod || !(body.preferredContactMethod in CONTACT_METHODS)) {
      return json({ error: 'Invalid contact method' }, 400);
    }
    const isLeasing = body.lookingFor === 'Looking to Lease a Property';
    const requiredAnswers = isLeasing
      ? [body.lookingFor, body.propertyPreference, body.leaseRequirements]
      : [body.lookingFor, body.propertyPreference, body.purchaseTimeframe,
        body.fundingPosition, body.priceComfort, body.decisionRole];
    if (requiredAnswers.some((answer) => !isNonEmptyString(answer))) {
      return json({ error: 'Missing required qualification answer' }, 400);
    }
    if (!isNonEmptyString(body.preferredDate) || !isNonEmptyString(body.preferredTime)
      || !Number.isInteger(body.attendeeCount) || (body.attendeeCount ?? 0) < 1) {
      return json({ error: 'Invalid inspection preferences' }, 400);
    }


    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // The claim, CRM capture, qualification answers and claim finalization are
    // committed together. A failed RPC rolls back the entire new attempt.
    if (!isNonEmptyString(body.dedupe_key)) return json({ error: 'Missing submission key' }, 400);
    if (body.journey_key !== undefined && !UUID_V4.test(body.journey_key)) {
      return json({ error: 'Invalid tracking context' }, 400);
    }
    const dedupeKey = body.dedupe_key;
    const { data, error } = await supabase.rpc('capture_inspection_atomic', {
      p_dedupe_key: dedupeKey,
      p_capture: {
        full_name: body.fullName.trim(),
        phone: body.phone.trim(),
        email: body.email ?? null,
        preferred_contact_method: body.preferredContactMethod
          ? (CONTACT_METHODS[body.preferredContactMethod] ?? null) : null,
        message: [
          body.inspectionInterest ? `Inspection interest: ${body.inspectionInterest}` : null,
          body.anythingElse ? `Additional notes: ${body.anythingElse}` : null,
        ].filter(Boolean).join('\\n') || null,
        preferred_date: body.preferredDate ?? null,
        preferred_time: body.preferredTime ?? null,
        attendee_count: body.attendeeCount ?? null,
        additional_questions: null,
        interests: [
          body.lookingFor ? `Looking for: ${body.lookingFor}` : null,
          body.lookingForOther ? `More detail: ${body.lookingForOther}` : null,
          body.propertyPreference ? `Property preference: ${body.propertyPreference}` : null,
          body.purchaseTimeframe ? `Timeframe: ${body.purchaseTimeframe}` : null,
          body.fundingPosition ? `Funding: ${body.fundingPosition}` : null,
          body.priceComfort ? `Price comfort: ${body.priceComfort}` : null,
          body.decisionRole ? `Role: ${body.decisionRole}` : null,
          body.leaseRequirements ? `Leasing requirements: ${body.leaseRequirements}` : null,
        ].filter((s): s is string => s !== null),
        journey_key: isNonEmptyString(body.journey_key) ? body.journey_key : null,
      },
      p_answers: {
        looking_for: body.lookingFor ?? null,
        looking_for_other: body.lookingForOther ?? null,
        property_preference: body.propertyPreference ?? null,
        inspection_interest: body.inspectionInterest ?? null,
        purchase_timeframe: body.purchaseTimeframe ?? null,
        funding_position: body.fundingPosition ?? null,
        price_comfort: body.priceComfort ?? null,
        decision_role: body.decisionRole ?? null,
        lease_requirements: body.leaseRequirements?.trim() || null,
        anything_else: body.anythingElse?.trim() || null,
      },
    });
    if (error) {
      console.error('atomic capture failed:', error.message);
      return json({ error: 'Submission failed' }, 500);
    }
    if (data?.pending) return json({ error: 'Submission needs review' }, 409);
    const reference = data?.reference;
    const leadId = data?.lead_id;
    if (!reference || !leadId) return json({ error: 'Submission could not be confirmed' }, 503);
    if (data?.duplicate) return json({ ok: true, duplicate: true, reference });

    // Email queuing: visitor acknowledgement (approved subject; body pairing
    // pending confirmation — record created but not sent), internal
    // notification (body genuinely missing — record created but not sent).
    await supabase.from('notifications').insert({
      lead_id: leadId,
      notification_kind: 'visitor_ack',
      delivery_status: 'suppressed',
      payload: {
        reason: 'body/subject pairing pending confirmation (D-class)',
        subject: APPROVED_VISITOR_SUBJECT,
        dedupe_key: dedupeKey,
      },
    });

    await supabase.from('notifications').insert({
      lead_id: leadId,
      notification_kind: 'internal_notify',
      delivery_status: 'suppressed',
      payload: {
        reason: 'internal email body not yet supplied (E-class copy gap)',
        to: INTERNAL_RECIPIENT,
        subject: APPROVED_INTERNAL_SUBJECT_TEMPLATE.replace('{{lead_reference}}', reference),
      },
    });

    return json({ ok: true, reference }, 200);
  } catch (e) {
    console.error('submit-lead error:', e instanceof Error ? e.message : 'unknown');
    return json(
      { error: 'Unexpected error', detail: e instanceof Error ? e.message : 'unknown' },
      500
    );
  }
});

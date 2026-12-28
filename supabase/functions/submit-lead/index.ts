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
  preferredDate?: string | null;
  preferredTime?: string | null;
  attendeeCount?: number | null;
  anythingElse?: string | null;
  journey_key?: string;
  visitor_key?: string;
  dedupe_key?: string;
}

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

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // A unique claim owns one capture attempt. Never delete or steal an
    // incomplete claim: its owner may still be processing or may have committed
    // the lead before losing the response. Uncertain attempts fail closed.
    if (!isNonEmptyString(body.dedupe_key)) return json({ error: 'Missing submission key' }, 400);
    const dedupeKey = body.dedupe_key;
    const { data: claim, error: claimErr } = await supabase
      .from('lead_submission_claims')
      .upsert({ dedupe_key: dedupeKey, lead_id: null }, { onConflict: 'dedupe_key', ignoreDuplicates: true })
      .select('lead_id')
      .maybeSingle();
    if (claimErr) {
      console.error('submission claim failed:', claimErr.message);
      return json({ error: 'Could not reserve submission' }, 503);
    }
    if (!claim) {
      const { data: existing, error: existingErr } = await supabase
        .from('lead_submission_claims').select('lead_id').eq('dedupe_key', dedupeKey).maybeSingle();
      if (existingErr || !existing) return json({ error: 'Could not verify submission' }, 503);
      if (!existing.lead_id) return json({ error: 'Submission is still being processed or needs review' }, 409);
      const { data: dupLead, error: dupErr } = await supabase
        .from('leads').select('reference').eq('id', existing.lead_id).maybeSingle();
      if (dupErr || !dupLead?.reference) return json({ error: 'Could not verify previous submission' }, 503);
      return json({ ok: true, duplicate: true, reference: dupLead.reference });
    }

    const { data, error } = await supabase.rpc('capture_lead', {
      p_full_name: body.fullName.trim(),
      p_phone: body.phone.trim(),
      p_email: body.email ?? null,
      p_preferred_contact_method: body.preferredContactMethod
        ? (CONTACT_METHODS[body.preferredContactMethod] ?? null)
        : null,
      p_message: [
        body.inspectionInterest ? `Inspection interest: ${body.inspectionInterest}` : null,
        body.anythingElse ? `Additional notes: ${body.anythingElse}` : null,
      ].filter(Boolean).join('\n') || null,
      p_preferred_date: body.preferredDate ?? null,
      p_preferred_time: body.preferredTime ?? null,
      p_attendee_count: body.attendeeCount ?? null,
      p_additional_questions: null,
      p_interests: [
          body.lookingFor ? `Looking for: ${body.lookingFor}` : null,
          body.lookingForOther ? `More detail: ${body.lookingForOther}` : null,
          body.propertyPreference ? `Property preference: ${body.propertyPreference}` : null,
          body.purchaseTimeframe ? `Timeframe: ${body.purchaseTimeframe}` : null,
          body.fundingPosition ? `Funding: ${body.fundingPosition}` : null,
          body.priceComfort ? `Price comfort: ${body.priceComfort}` : null,
          body.decisionRole ? `Role: ${body.decisionRole}` : null,
        ].filter((s): s is string => s !== null),
      p_journey_key: isNonEmptyString(body.journey_key) ? body.journey_key : null,
      p_source: 'Website inspection request',
    });

    if (error) {
      console.error('capture_lead failed:', error.message, JSON.stringify(error));
      return json({ error: 'Submission failed', detail: error.message }, 500);
    }

    const reference = (data as { reference?: string })?.reference ?? '';
    const leadId = (data as { lead_id?: string })?.lead_id ?? null;

    if (!leadId || !reference) {
      console.error('capture_lead returned no lead id or reference');
      return json({ error: 'Submission could not be confirmed' }, 503);
    }
    const { error: finalizeError } = await supabase
      .from('lead_submission_claims').update({ lead_id: leadId })
      .eq('dedupe_key', dedupeKey).is('lead_id', null);
    if (finalizeError) {
      // The lead exists. Keep the claim rather than risk a second capture.
      console.error('submission claim finalization failed:', finalizeError.message);
    }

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

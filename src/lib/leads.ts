import { useState, useCallback } from 'react';
import { supabase } from './auth';
import { getJourneyKey, getOrCreateVisitorKey } from './tracking';

export interface LeadSubmission {
  fullName: string;
  phone: string;
  email: string | null;
  preferredContactMethod: string | null;
  lookingFor: string | null;
  lookingForOther: string | null;
  propertyPreference: string | null;
  inspectionInterest: string | null;
  purchaseTimeframe: string | null;
  fundingPosition: string | null;
  priceComfort: string | null;
  decisionRole: string | null;
  preferredDate: string | null;
  preferredTime: string | null;
  attendeeCount: number | null;
  anythingElse: string | null;
}

export interface LeadSubmissionResult {
  ok: boolean;
  reference?: string;
  duplicate?: boolean;
  error?: string;
}

// Deduplication id for idempotent retries: visitor key + journey + date + time.
function dedupeKey(): string {
  const params = new URLSearchParams(window.location.search);
  const src = params.get('src') ?? '';
  return `${getOrCreateVisitorKey()}_${getJourneyKey()}_${src}`;
}

export function useLeadSubmission() {
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  const submit = useCallback(
    async (lead: LeadSubmission): Promise<LeadSubmissionResult> => {
      setSubmitting(true);
      try {
        const { data, error } = await supabase.functions.invoke('submit-lead', {
          body: {
            ...lead,
            journey_key: getJourneyKey(),
            visitor_key: getOrCreateVisitorKey(),
            dedupe_key: dedupeKey(),
          },
        });
        if (error) {
          const r: LeadSubmissionResult = { ok: false, error: error.message };
          setResult(r);
          return r;
        }
        if (!data || typeof data.reference !== 'string') {
          const r: LeadSubmissionResult = { ok: false, error: 'Unexpected response' };
          setResult(r);
          return r;
        }
        const r: LeadSubmissionResult = { ok: true, reference: data.reference, duplicate: data.duplicate === true };
        setResult(r);
        return r;
      } catch (e) {
        const r: LeadSubmissionResult = { ok: false, error: e instanceof Error ? e.message : 'Submission failed' };
        setResult(r);
        return r;
      } finally {
        setSubmitting(false);
      }
    },
    []
  );

  return { submit, submitting, result };
}

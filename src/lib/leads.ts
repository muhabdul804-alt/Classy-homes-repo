import { useState, useCallback, useRef } from 'react';
import { supabase } from './auth';
import { getConsent, getJourneyKey } from './tracking';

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
  leaseRequirements: string | null;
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

export function useLeadSubmission() {
  const [submitting, setSubmitting] = useState(false);
  const inFlight = useRef(false);
  const attempt = useRef<{ payload: string; key: string } | null>(null);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  const submit = useCallback(
    async (lead: LeadSubmission): Promise<LeadSubmissionResult> => {
      if (import.meta.env.VITE_DEPLOY_PREVIEW_READ_ONLY === 'true') return { ok: false, error: 'Review preview — submissions are disabled.' };
      if (inFlight.current) return { ok: false, error: 'Submission is already in progress' };
      inFlight.current = true;
      setSubmitting(true);
      const payload = JSON.stringify(lead);
      if (!attempt.current || attempt.current.payload !== payload) {
        attempt.current = { payload, key: crypto.randomUUID() };
      }
      try {
        const trackingContext = getConsent().analytics ? { journey_key: getJourneyKey() } : {};
        const { data, error } = await supabase.functions.invoke('submit-lead', {
          body: {
            ...lead,
            ...trackingContext,
            dedupe_key: attempt.current.key,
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
        inFlight.current = false;
        setSubmitting(false);
      }
    },
    []
  );

  return { submit, submitting, result };
}

import { useEffect, useRef, useState } from 'react';
import { MODAL_INTRO, STAGE_1, STAGE_2, STAGE_3, STAGE_4, STAGE_5, FORM_NAV } from '@/content/inspection-form';
import { trackEvent } from '@/lib/tracking';
import { useLeadSubmission, type LeadSubmission } from '@/lib/leads';

// Five-stage inspection modal. Pending refinements are not active.
// State remains mounted when closed so an active request can be resumed.

type FormState = LeadSubmission;

const EMPTY: FormState = {
  fullName: '',
  phone: '',
  email: null,
  preferredContactMethod: null,
  lookingFor: null,
  lookingForOther: null,
  propertyPreference: null,
  inspectionInterest: null,
  purchaseTimeframe: null,
  fundingPosition: null,
  priceComfort: null,
  decisionRole: null,
  leaseRequirements: null,
  preferredDate: null,
  preferredTime: null,
  attendeeCount: null,
  anythingElse: null,
};

type Phase = 'intro' | 'stage' | 'submitting' | 'done' | 'error';
const previewReadOnly = import.meta.env.VITE_DEPLOY_PREVIEW_READ_ONLY === 'true';

export default function InspectionModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [submissionReference, setSubmissionReference] = useState<string>();
  const [stage, setStage] = useState(1);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const { submit, submitting } = useLeadSubmission();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isOpen) scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [isOpen, phase, stage]);

  useEffect(() => {
    if (isOpen) trackEvent({ eventName: 'inspection_modal_opened' });
  }, [isOpen]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const require = (condition: boolean, message: string) => {
    if (!condition) {
      setError(message);
      return false;
    }
    return true;
  };

  const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const validPhone = (v: string) => /^[+0-9][0-9\s\-()]{6,}$/.test(v);

  const continueStage = async () => {
    if (previewReadOnly && stage === 5) return;
    if (submitting) return;
    setError(null);
    if (stage === 1) {
      if (!require(form.fullName.trim().length >= 2, FORM_NAV.validation.requiredField)) return;
      if (!require(validPhone(form.phone), FORM_NAV.validation.invalidPhone)) return;
      if (form.email !== null && form.email !== '' && !require(validEmail(form.email), FORM_NAV.validation.invalidEmail)) return;
      if (!require(form.preferredContactMethod !== null, FORM_NAV.validation.selectOption)) return;
      setStage(2);
      trackEvent({ eventName: 'inspection_step_completed', situationId: 'stage-1' });
      return;
    }
    if (stage === 2) {
      if (!require(form.lookingFor !== null, FORM_NAV.validation.selectOption)) return;
      setStage(3);
      trackEvent({ eventName: 'inspection_step_completed', situationId: 'stage-2' });
      return;
    }
    if (stage === 3) {
      if (!require(form.propertyPreference !== null, FORM_NAV.validation.selectOption)) return;
      setStage(4);
      trackEvent({ eventName: 'inspection_step_completed', situationId: 'stage-3' });
      return;
    }
    if (stage === 4) {
      if (form.lookingFor === 'Looking to Lease a Property') {
        if (!require((form.leaseRequirements ?? '').trim().length >= 10, FORM_NAV.validation.requiredField)) return;
      } else {
        if (!require(form.purchaseTimeframe !== null, FORM_NAV.validation.selectOption)) return;
        if (!require(form.fundingPosition !== null, FORM_NAV.validation.selectOption)) return;
        if (!require(form.priceComfort !== null, FORM_NAV.validation.selectOption)) return;
        if (!require(form.decisionRole !== null, FORM_NAV.validation.selectOption)) return;
      }
      setStage(5);
      trackEvent({ eventName: 'inspection_step_completed', situationId: 'stage-4' });
      return;
    }
    if (stage === 5) {
      if (!require(form.preferredDate !== null && form.preferredDate !== '', FORM_NAV.validation.invalidDate)) return;
      if (!require(form.preferredTime !== null && form.preferredTime !== '', FORM_NAV.validation.selectTime)) return;
      if (!require(form.attendeeCount !== null && form.attendeeCount > 0, FORM_NAV.validation.attendees)) return;
      trackEvent({ eventName: 'inspection_step_completed', situationId: 'stage-5' });
      setPhase('submitting');
      const result = await submit({
        ...form,
        email: form.email === '' ? null : form.email,
      });
      if (result.ok && result.reference) {
        trackEvent({ eventName: 'inspection_form_submitted' });
        if (result.reference) {
          try {
            sessionStorage.setItem('ch_last_submission', JSON.stringify({
              reference: result.reference,
              preferred_date: form.preferredDate,
              preferred_time: form.preferredTime,
              attendee_count: form.attendeeCount,
            }));
          } catch {
            // Confirmation remains available even when session storage is unavailable.
          }
        }
        setSubmissionReference(result.reference);
        setPhase('done');
      } else {
        setPhase('error');
      }
    }
  };

  if (!isOpen) return null;

  if (phase === 'done' && submissionReference) {
    return <ThankYouRedirect reference={submissionReference} />;
  }

  return (
    <div className="fixed inset-0 z-50 bg-ink/50 flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true">
      <div ref={scrollRef} className="bg-white w-full sm:max-w-xl rounded-t-sm sm:rounded-sm max-h-[92vh] overflow-y-auto">
        <div className="p-6">
          {previewReadOnly && <p role="status" className="mb-4 rounded-sm border border-line bg-ivory p-3 text-sm text-ink">Review preview — submissions are disabled. You can inspect the form, but no enquiry will be sent.</p>}
          <button type="button" aria-label="Close inspection request" className="float-right text-ink" onClick={onClose}>×</button>
          {phase === 'intro' && (
            <>
              <h2 className="text-3xl font-semibold text-ink">{MODAL_INTRO.heading}</h2>
              {MODAL_INTRO.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 text-ink-soft leading-relaxed">{p}</p>
              ))}
              <button type="button" className="btn-primary mt-6 w-full" onClick={() => setPhase('stage')}>
                {MODAL_INTRO.button}
              </button>
            </>
          )}

          {phase === 'stage' && (
            <>
              {stage === 1 && (
                <>
                  <h2 className="text-2xl font-semibold text-ink">{STAGE_1.heading}</h2>
                  <p className="mt-2 text-ink-soft">{STAGE_1.supportingText}</p>
                  <div className="mt-5 grid gap-4">
                    <label>
                      <span className="field-label">{STAGE_1.fields.fullName.label}</span>
                      <input className="field-input" placeholder={STAGE_1.fields.fullName.placeholder}
                        value={form.fullName} onChange={(e) => set('fullName', e.target.value)} />
                    </label>
                    <label>
                      <span className="field-label">{STAGE_1.fields.phone.label}</span>
                      <input className="field-input" type="tel" placeholder={STAGE_1.fields.phone.placeholder}
                        value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                    </label>
                    <label>
                      <span className="field-label">{STAGE_1.fields.email.label}</span>
                      <input className="field-input" type="email" placeholder={STAGE_1.fields.email.placeholder}
                        value={form.email ?? ''} onChange={(e) => set('email', e.target.value)} />
                    </label>
                    <div>
                      <span className="field-label">{STAGE_1.fields.preferredContactMethod.label}</span>
                      <div className="grid gap-2">
                        {STAGE_1.fields.preferredContactMethod.options.map((opt) => (
                          <label key={opt} className="flex items-center gap-2 text-[15px] text-ink">
                            <input type="radio" name="preferredContactMethod" checked={form.preferredContactMethod === opt}
                              onChange={() => set('preferredContactMethod', opt)} />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {stage === 2 && (
                <>
                  <h2 className="text-2xl font-semibold text-ink">{STAGE_2.heading}</h2>
                  <p className="mt-2 text-ink-soft">{STAGE_2.supportingText}</p>
                  <p className="mt-4 field-label">{STAGE_2.selectLabel}</p>
                  <div className="grid gap-2">
                    {STAGE_2.options.map((opt) => (
                      <label key={opt} className="flex items-center gap-2 text-[15px] text-ink">
                        <input type="radio" name="lookingFor" checked={form.lookingFor === opt}
                          onChange={() => set('lookingFor', opt)} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </>
              )}

              {stage === 3 && (
                <>
                  <h2 className="text-2xl font-semibold text-ink">{STAGE_3.heading}</h2>
                  <p className="mt-2 text-ink-soft">{STAGE_3.supportingText}</p>
                  <p className="mt-4 field-label">{STAGE_3.selectLabel}</p>
                  <div className="grid gap-2">
                    {(form.lookingFor === 'Looking to Lease a Property' ? STAGE_3.leasingOptions : STAGE_3.options).map((opt) => (
                      <label key={opt} className="flex items-center gap-2 text-[15px] text-ink">
                        <input type="radio" name="propertyPreference" checked={form.propertyPreference === opt}
                          onChange={() => set('propertyPreference', opt)} />
                        {opt}
                      </label>
                    ))}
                  </div>
                  <label className="block mt-4">
                    <span className="field-label">{(form.lookingFor === 'Looking to Lease a Property' ? STAGE_3.leasingAdditionalQuestion : STAGE_3.additionalQuestion).label}</span>
                    <textarea className="field-input" placeholder={(form.lookingFor === 'Looking to Lease a Property' ? STAGE_3.leasingAdditionalQuestion : STAGE_3.additionalQuestion).placeholder}
                      value={form.lookingFor === 'Looking to Lease a Property' ? (form.leaseRequirements ?? '') : (form.inspectionInterest ?? '')}
                      onChange={(e) => form.lookingFor === 'Looking to Lease a Property' ? set('leaseRequirements', e.target.value) : set('inspectionInterest', e.target.value)} />
                  </label>
                </>
              )}

              {stage === 4 && (
                <>
                  <h2 className="text-2xl font-semibold text-ink">{STAGE_4.heading}</h2>
                  <p className="mt-2 text-ink-soft">{STAGE_4.supportingText}</p>
                  <div className="mt-5 grid gap-5">
                    {form.lookingFor === 'Looking to Lease a Property' ? (
                      <p className="text-sm text-ink-soft">Your leasing requirements will be reviewed with the Classy Homes team. Purchase funding and price questions do not apply to this enquiry.</p>
                    ) : STAGE_4.questions.map((q, qi) => (
                      <div key={q.label}>
                        <p className="field-label">{`${qi + 1}. ${q.label}`}</p>
                        <div className="grid gap-2">
                          {q.options.map((opt) => (
                            <label key={opt} className="flex items-center gap-2 text-[15px] text-ink">
                              <input type="radio" name={`q${qi}`} checked={
                                (qi === 0 && form.purchaseTimeframe === opt) ||
                                (qi === 1 && form.fundingPosition === opt) ||
                                (qi === 2 && form.priceComfort === opt) ||
                                (qi === 3 && form.decisionRole === opt)
                              } onChange={() => {
                                if (qi === 0) set('purchaseTimeframe', opt);
                                if (qi === 1) set('fundingPosition', opt);
                                if (qi === 2) set('priceComfort', opt);
                                if (qi === 3) set('decisionRole', opt);
                              }} />
                              {opt}
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {stage === 5 && (
                <>
                  <h2 className="text-2xl font-semibold text-ink">{STAGE_5.heading}</h2>
                  <p className="mt-2 text-ink-soft">{STAGE_5.supportingText}</p>
                  {previewReadOnly && <p role="status" className="mt-3 rounded-sm border border-line bg-ivory p-3 text-sm text-ink">Review preview — submissions are disabled. You can review the form, but no enquiry will be sent.</p>}
                  <div className="mt-5 grid gap-4">
                    <label>
                      <span className="field-label">{STAGE_5.fields.preferredDate.label}</span>
                      <input className="field-input" type="date" placeholder={STAGE_5.fields.preferredDate.placeholder}
                        value={form.preferredDate ?? ''} onChange={(e) => set('preferredDate', e.target.value)} />
                    </label>
                    <label>
                      <span className="field-label">{STAGE_5.fields.preferredTime.label}</span>
                      <input className="field-input" type="time" placeholder={STAGE_5.fields.preferredTime.placeholder}
                        value={form.preferredTime ?? ''} onChange={(e) => set('preferredTime', e.target.value)} />
                    </label>
                    <label>
                      <span className="field-label">{STAGE_5.fields.attendees.label}</span>
                      <input className="field-input" type="number" min={1} placeholder={STAGE_5.fields.attendees.placeholder}
                        value={form.attendeeCount ?? ''} onChange={(e) => set('attendeeCount', e.target.value ? Number(e.target.value) : null)} />
                    </label>
                    <label>
                      <span className="field-label">{STAGE_5.fields.anythingElse.label}</span>
                      <textarea className="field-input" placeholder={STAGE_5.fields.anythingElse.placeholder}
                        value={form.anythingElse ?? ''} onChange={(e) => set('anythingElse', e.target.value)} />
                    </label>
                  </div>
                  <div className="mt-6 grid gap-3">
                    {[
                      { stage: 1, label: STAGE_1.heading, values: [form.fullName, form.phone, form.email, form.preferredContactMethod] },
                      { stage: 2, label: STAGE_2.heading, values: [form.lookingFor, form.lookingForOther] },
                      { stage: 3, label: STAGE_3.heading, values: [form.propertyPreference, form.inspectionInterest] },
                      { stage: 4, label: STAGE_4.heading, values: [form.purchaseTimeframe, form.fundingPosition, form.priceComfort, form.decisionRole, form.leaseRequirements] },
                    ].map(item => (
                      <div key={item.stage} className="rounded-sm border border-line p-4">
                        <div className="flex items-center justify-between gap-3"><h3 className="font-semibold text-ink">{item.label}</h3><button type="button" className="btn-ghost" onClick={() => { trackEvent({ eventName: 'inspection_step_revisited', situationId: `stage-${item.stage}` }); setStage(item.stage); }}>Edit</button></div>
                        <p className="mt-2 text-sm text-ink-soft whitespace-pre-wrap">{item.values.filter(value => value !== null && value !== '').join(' · ')}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[13px] text-ink-mute">{STAGE_5.supportingNote}</p>
                </>
              )}

              {error && <p className="field-error mt-4">{error}</p>}

              <div className="mt-6 flex gap-3">
                {stage > 1 && (
                  <button type="button" className="btn-ghost" onClick={() => { trackEvent({ eventName: 'inspection_step_revisited', situationId: `stage-${stage - 1}` }); setStage(stage - 1); }}>
                    {FORM_NAV.back}
                  </button>
                )}
                <button type="button" className="btn-primary flex-1" disabled={submitting || (previewReadOnly && stage === 5)} onClick={continueStage}>
                  {previewReadOnly && stage === 5 ? 'Review preview — submissions disabled' : stage === 5 ? FORM_NAV.submit : FORM_NAV.continue}
                </button>
              </div>
            </>
          )}

          {phase === 'submitting' && (
            <>
              <h2 className="text-2xl font-semibold text-ink">{FORM_NAV.submitting}</h2>
              <p className="mt-3 text-ink-soft">{FORM_NAV.submittingNote}</p>
            </>
          )}

          {phase === 'error' && (
            <>
              <h2 className="text-2xl font-semibold text-ink">{FORM_NAV.errorHeading}</h2>
              <p className="mt-3 text-ink-soft">{FORM_NAV.errorText}</p>
              <button type="button" className="btn-primary mt-6 w-full" onClick={() => setPhase('stage')}>
                {FORM_NAV.back}
              </button>
            </>
          )}
        </div>
      </div>

    </div>
  );
}

function ThankYouRedirect({ reference }: { reference: string }) {
  useEffect(() => {
    if (!reference) return;
    window.location.assign(`/thank-you?ref=${encodeURIComponent(reference)}`);
  }, [reference]);
  return null;
}

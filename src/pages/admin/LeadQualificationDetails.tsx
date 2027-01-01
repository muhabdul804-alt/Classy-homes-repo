import { useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';
import { STAGE_2, STAGE_3, STAGE_4 } from '@/content/inspection-form';

// Internal read-only presentation of the captured schema-v1 answers.
// Labels are sourced from the inspection form; this does not approve
// the underlying copy for public release.
const fields = [
  ['looking_for', STAGE_2.heading],
  ['looking_for_other', STAGE_2.somethingElse.optionalField],
  ['property_preference', STAGE_3.heading],
  ['inspection_interest', STAGE_3.additionalQuestion.label],
  ['purchase_timeframe', STAGE_4.questions[0].label],
  ['funding_position', STAGE_4.questions[1].label],
  ['price_comfort', STAGE_4.questions[2].label],
  ['decision_role', STAGE_4.questions[3].label],
  ['anything_else', 'Additional notes'],
] as const;

type LoadState =
  | { status: 'idle' | 'loading' }
  | { status: 'error' }
  | { status: 'missing' }
  | { status: 'unsupported' }
  | { status: 'ready'; answers: Record<string, unknown> };

export default function LeadQualificationDetails({ leadId }: { leadId: string }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<LoadState>({ status: 'idle' });

  useEffect(() => {
    if (!open || state.status !== 'idle') return;
    let active = true;
    void (async () => {
      const { data, error } = await supabase
        .from('lead_qualification_answers')
        .select('schema_version, answers')
        .eq('lead_id', leadId)
        .maybeSingle();
      if (!active) return;
      if (error) { setState({ status: 'error' }); return; }
      if (!data) { setState({ status: 'missing' }); return; }
      if (data.schema_version !== 1 || !data.answers || typeof data.answers !== 'object' || Array.isArray(data.answers)) {
        setState({ status: 'unsupported' });
        return;
      }
      setState({ status: 'ready', answers: data.answers as Record<string, unknown> });
    })();
    return () => { active = false; };
  }, [leadId, open, state.status]);

  return (
    <details className="mt-3" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="text-[13px] text-brand-blue cursor-pointer">Qualification answers</summary>
      <div className="mt-3 text-[13px]">
        {(state.status === 'idle' || state.status === 'loading') && <p>Loading qualification answers…</p>}
        {state.status === 'error' && <p className="field-error">Could not load qualification answers.</p>}
        {state.status === 'missing' && <p>No structured qualification answers are available for this lead.</p>}
        {state.status === 'unsupported' && <p>This qualification record uses an unsupported schema version.</p>}
        {state.status === 'ready' && (
          <dl className="space-y-2">
            {fields.map(([key, label]) => {
              const value = state.answers[key];
              if (typeof value !== 'string' || !value.trim()) return null;
              return <div key={key}><dt className="font-semibold text-ink">{label}</dt><dd className="text-ink-soft whitespace-pre-wrap">{value}</dd></div>;
            })}
          </dl>
        )}
      </div>
    </details>
  );
}

import { useMemo, useState } from 'react';
import { submitInspectionReportClient } from '@/lib/inspectionReports';
import { type InspectionRow } from '@/lib/crm';

// Seven-stage staff inspection report — the stage structure is verbatim from
// the archived operational specification (SRC-005 Stage 1–7). Stage 4
// classification is enforced: every entry is a customer statement, manager
// observation or manager assessment, stored distinctly.

interface EntryDraft {
  stage: number;
  field_key: string;
  field_value: string;
  classification: 'customer_statement' | 'manager_observation' | 'manager_assessment';
}

const OUTCOMES = [
  { value: 'completed', label: 'Completed' },
  { value: 'customer_did_not_attend', label: 'Customer did not attend' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'rescheduled', label: 'Customer requested rescheduling' },
  { value: 'additional_information_requested', label: 'Additional information requested' },
] as const;

function TextEntry({ stage, fieldKey, label, rows, entries, setEntries }: {
  stage: number;
  fieldKey: string;
  label: string;
  rows?: number;
  entries: EntryDraft[];
  setEntries: React.Dispatch<React.SetStateAction<EntryDraft[]>>;
}) {
  const value = entries.find((e) => e.stage === stage && e.field_key === fieldKey)?.field_value ?? '';
  const classification =
    entries.find((e) => e.stage === stage && e.field_key === fieldKey)?.classification ?? 'manager_observation';
  const set = (field_value: string) => {
    setEntries((prev) => {
      const rest = prev.filter((e) => !(e.stage === stage && e.field_key === fieldKey));
      if (!field_value) return rest;
      return [...rest, { stage, field_key: fieldKey, field_value, classification }];
    });
  };
  const setClass = (c: EntryDraft['classification']) => {
    setEntries((prev) =>
      prev.map((e) => (e.stage === stage && e.field_key === fieldKey ? { ...e, classification: c } : e))
    );
  };
  return (
    <label className="grid gap-1">
      <span className="field-label">{label}</span>
      {rows ? (
        <textarea className="field-input" rows={rows} value={value} onChange={(e) => set(e.target.value)} />
      ) : (
        <input className="field-input" value={value} onChange={(e) => set(e.target.value)} />
      )}
      <select
        className="field-input text-[13px]"
        value={classification}
        onChange={(e) => setClass(e.target.value as EntryDraft['classification'])}
        aria-label={`${label} — evidence classification`}
      >
        <option value="customer_statement">Customer statement</option>
        <option value="manager_observation">Manager observation</option>
        <option value="manager_assessment">Manager assessment / recommendation</option>
      </select>
    </label>
  );
}

export default function InspectionReportForm({
  inspection,
  onSubmitted,
}: {
  inspection: InspectionRow;
  onSubmitted: () => void;
}) {
  const [entries, setEntries] = useState<EntryDraft[]>([]);
  const [outcome, setOutcome] = useState<string>('completed');
  const [leadNote, setLeadNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ report_version: number } | null>(null);

  const stageEntries = useMemo(() => entries.filter((e) => e.field_value), [entries]);

  if (done) {
    return (
      <div className="bg-white border border-line rounded-sm p-6">
        <p className="eyebrow">Report submitted</p>
        <p className="mt-2 text-ink">
          Inspection report version {done.report_version} saved. The inspection record was updated; lead
          status was not changed automatically.
        </p>
        <button type="button" className="btn-ghost mt-4" onClick={onSubmitted}>Close</button>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    const result = await submitInspectionReportClient({
      inspectionId: inspection.id,
      entries: stageEntries,
      operationalOutcome: outcome,
      leadNote: leadNote.trim() || null,
    });
    setBusy(false);
    if (result.error) {
      setError(`Submission failed: ${result.error}`);
      return;
    }
    if (typeof result.report_version !== 'number') {
      setError('Submission could not be confirmed.');
      return;
    }
    setDone({ report_version: result.report_version });
  };

  return (
    <form onSubmit={submit} className="bg-white border border-line rounded-sm p-6 grid gap-6">
      <div>
        <p className="eyebrow">Stage 1 — Inspection identification</p>
        <div className="mt-2 grid gap-2 text-[15px] text-ink-soft">
          <p>Requested: {inspection.requested_date ?? 'not specified'} {inspection.requested_time ?? ''}</p>
          <p>Confirmed: {inspection.confirmed_date ?? 'not confirmed'} {inspection.confirmed_time ?? ''}</p>
          <p>State: {inspection.scheduling_state}</p>
        </div>
      </div>

      <div>
        <p className="eyebrow">Stage 2 — Inspection occurrence</p>
        <div className="mt-2 grid gap-3">
          <TextEntry stage={2} fieldKey="actual_date" label="Actual inspection date" entries={entries} setEntries={setEntries} />
          <TextEntry stage={2} fieldKey="actual_time" label="Actual inspection time" entries={entries} setEntries={setEntries} />
          <TextEntry stage={2} fieldKey="conducted_by" label="Conducted by" entries={entries} setEntries={setEntries} />
          <TextEntry stage={2} fieldKey="attendance" label="Customer attendance / participants" entries={entries} setEntries={setEntries} />
          <label className="grid gap-1">
            <span className="field-label">Operational outcome</span>
            <select className="field-input" value={outcome} onChange={(e) => setOutcome(e.target.value)}>
              {OUTCOMES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div>
        <p className="eyebrow">Stage 3 — Customer response and feedback</p>
        <div className="mt-2 grid gap-3">
          <TextEntry stage={3} fieldKey="overall_reaction" label="Overall customer reaction" entries={entries} setEntries={setEntries} />
          <TextEntry stage={3} fieldKey="features_attracted" label="Features that attracted attention" entries={entries} setEntries={setEntries} />
          <TextEntry stage={3} fieldKey="concerns" label="Concerns or objections" entries={entries} setEntries={setEntries} />
          <TextEntry stage={3} fieldKey="questions" label="Questions asked" entries={entries} setEntries={setEntries} rows={2} />
        </div>
      </div>

      <div>
        <p className="eyebrow">Stage 4 — Evidence classification</p>
        <p className="mt-2 text-[13px] text-ink-mute">
          Every entry above is classified. Customer statements, manager observations and manager
          assessments are stored separately; assessments are never recorded as customer facts.
        </p>
      </div>

      <div>
        <p className="eyebrow">Stage 5 — Purchase progress</p>
        <div className="mt-2 grid gap-3">
          <TextEntry stage={5} fieldKey="still_interested" label="Does the customer remain interested?" entries={entries} setEntries={setEntries} />
          <TextEntry stage={5} fieldKey="package" label="Package under consideration" entries={entries} setEntries={setEntries} />
          <TextEntry stage={5} fieldKey="timing" label="Purchase timing as stated by the customer" entries={entries} setEntries={setEntries} />
          <TextEntry stage={5} fieldKey="decision_makers" label="Other decision-makers involved" entries={entries} setEntries={setEntries} />
        </div>
      </div>

      <div>
        <p className="eyebrow">Stage 6 — Next action</p>
        <div className="mt-2 grid gap-3">
          <TextEntry stage={6} fieldKey="next_action" label="Agreed next action" entries={entries} setEntries={setEntries} />
          <TextEntry stage={6} fieldKey="responsible" label="Responsible person" entries={entries} setEntries={setEntries} />
          <TextEntry stage={6} fieldKey="follow_up_date" label="Follow-up date" entries={entries} setEntries={setEntries} />
          <TextEntry stage={6} fieldKey="escalation" label="Escalation reason, where applicable" entries={entries} setEntries={setEntries} />
        </div>
      </div>

      <div>
        <p className="eyebrow">Stage 7 — Submission</p>
        <label className="grid gap-1 mt-2">
          <span className="field-label">Factual note for the customer record, if any</span>
          <textarea className="field-input" rows={2} value={leadNote} onChange={(e) => setLeadNote(e.target.value)} />
        </label>
        <p className="mt-2 text-[13px] text-ink-mute">
          Submitting records the report, updates the inspection record and appends the note to the
          customer timeline. It does not confirm an inspection or close a lead automatically.
        </p>
      </div>

      {error && <p className="field-error">{error}</p>}
      <button type="submit" className="btn-primary" disabled={busy || stageEntries.length === 0}>
        {busy ? 'Submitting...' : 'Submit Inspection Report'}
      </button>
    </form>
  );
}

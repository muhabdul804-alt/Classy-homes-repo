import { useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';
import { recordInteraction } from '@/lib/crm';

const TYPES = ['call', 'whatsapp', 'email', 'meeting', 'note', 'inspection'] as const;
type Staff = { id: string; email: string };

export default function QualificationLeadActivity({
  contactId, crmLeadId, onDone,
}: { contactId: string; crmLeadId: string; onDone: () => void }) {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [interactionType, setInteractionType] = useState<(typeof TYPES)[number]>('call');
  const [summary, setSummary] = useState('');
  const [task, setTask] = useState('');
  const [due, setDue] = useState('');
  const [owner, setOwner] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    void supabase.rpc('assignable_staff').then(({ data }) => setStaff((data ?? []) as Staff[]));
  }, []);

  async function saveInteraction() {
    if (!summary.trim() || busy) return;
    setBusy(true); setError('');
    const result = await recordInteraction({
      contactId, leadId: null, crmLeadId, interactionType, summary: summary.trim(),
    });
    setBusy(false);
    if (result) { setError('Could not record the interaction. Check your staff permission and qualification lead association.'); return; }
    setSummary('');
    onDone();
  }

  async function saveFollowUp() {
    if (!task.trim() || !due || !owner || busy) return;
    setBusy(true); setError('');
    const { error: saveError } = await supabase.rpc('create_crm_lead_followup', {
      p_crm_lead_id: crmLeadId,
      p_contact_id: contactId,
      p_staff: owner,
      p_action: task.trim(),
      p_due: due,
    });
    setBusy(false);
    if (saveError) { setError('Could not create the qualification follow-up. Check staff permission, assignment and contact association.'); return; }
    setTask(''); setDue(''); setOwner('');
    onDone();
  }

  return (
    <div className="mt-3 grid gap-3 rounded-sm bg-ivory p-3">
      <div className="grid gap-2 sm:grid-cols-[140px_1fr_auto]">
        <label className="grid gap-1 text-xs"><span className="field-label">Interaction type</span>
          <select className="field-input" value={interactionType} onChange={e => setInteractionType(e.target.value as (typeof TYPES)[number])}>
            {TYPES.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-xs"><span className="field-label">Interaction summary</span>
          <input className="field-input" value={summary} onChange={e => setSummary(e.target.value)} placeholder="Record what happened" />
        </label>
        <button type="button" className="btn-ghost self-end text-xs" disabled={busy || !summary.trim()} onClick={() => void saveInteraction()}>Record interaction</button>
      </div>
      <div className="grid gap-2 sm:grid-cols-4">
        <label className="grid gap-1 text-xs"><span className="field-label">Next action</span><input className="field-input" value={task} onChange={e => setTask(e.target.value)} /></label>
        <label className="grid gap-1 text-xs"><span className="field-label">Due date</span><input className="field-input" type="date" value={due} onChange={e => setDue(e.target.value)} /></label>
        <label className="grid gap-1 text-xs"><span className="field-label">Assigned staff</span>
          <select className="field-input" value={owner} onChange={e => setOwner(e.target.value)}><option value="">Select staff</option>{staff.map(person => <option key={person.id} value={person.id}>{person.email}</option>)}</select>
        </label>
        <button type="button" className="btn-primary self-end text-xs" disabled={busy || !task.trim() || !due || !owner} onClick={() => void saveFollowUp()}>Create follow-up</button>
      </div>
      {error && <p role="alert" className="field-error text-xs">{error}</p>}
    </div>
  );
}

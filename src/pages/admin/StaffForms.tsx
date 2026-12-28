import { useEffect, useRef, useState } from 'react';
import { registerManualLead, recordInteraction } from '@/lib/crm';
import { supabase } from '@/lib/auth';

// Two quick-action forms used by both workspaces: manual customer + lead
// registration (approved enquiry sources and collection fields per the
// archived CRM specification) and interaction recording.

const ENQUIRY_SOURCES = ['walk-in', 'phone', 'whatsapp', 'referral', 'direct introduction', 'other'] as const;
const CONTACT_METHODS = ['whatsapp', 'phone', 'email'] as const;

export function ManualRegistrationForm({ onDone }: { onDone: () => void }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState<(typeof CONTACT_METHODS)[number]>('phone');
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [source, setSource] = useState<(typeof ENQUIRY_SOURCES)[number]>('phone');
  const [whatsapp, setWhatsapp] = useState('');
  const [sourceDetail, setSourceDetail] = useState('');
  const [property, setProperty] = useState('');
  const [unit, setUnit] = useState('');
  const [requirements, setRequirements] = useState('');
  const [assignedStaff, setAssignedStaff] = useState('');
  const [staff, setStaff] = useState<{id:string;email:string}[]>([]);
  useEffect(()=>{void supabase.rpc('assignable_staff').then(({data,error})=>{if(!error)setStaff(data??[]);});},[]);
  const [nextAction, setNextAction] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const attempt = useRef<{ payload: string; key: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    const details = {
      whatsapp_number: whatsapp.trim() || null, source_channel: source, source_detail: sourceDetail.trim() || null,
      property_interest: property.trim() || null, unit_interest: unit.trim() || null, requirements: requirements.trim() || null,
      assigned_staff: assignedStaff.trim() || null, next_action: nextAction.trim() || null, follow_up_date: followUp || null, factual_notes: notes.trim() || null,
    };
    const payload = JSON.stringify([fullName.trim(), phone.trim(), email.trim(), method, message.trim(), date, time, details]);
    if (!attempt.current || attempt.current.payload !== payload) {
      attempt.current = { payload, key: crypto.randomUUID() };
    }
    const result = await registerManualLead({
      requestId: attempt.current.key,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || null,
      preferredContactMethod: method,
      enquiryMessage: message.trim() || null,
      preferredDate: date || null,
      preferredTime: time.trim() || null,
      details,
    });
    setBusy(false);
    if (result.error) {
      setError(`Registration failed: ${result.error}`);
      return;
    }
    setReference(result.reference ?? '');
    setFullName('');
    setPhone('');
    setEmail('');
    setMethod('phone');
    setMessage('');
    setDate('');
    setTime('');
    setWhatsapp(''); setSource('phone'); setSourceDetail(''); setProperty(''); setUnit(''); setRequirements(''); setAssignedStaff(''); setNextAction(''); setFollowUp(''); setNotes('');
    attempt.current = null;
    onDone();
  };

  if (reference !== null) {
    return (
      <div className="bg-white border border-line rounded-sm p-6">
        <p className="eyebrow">Registration complete</p>
        <p className="mt-2 text-ink">
          Customer and lead registered. Reference: <span className="font-semibold tabular-nums">{reference}</span>
        </p>
        <button type="button" className="btn-ghost mt-4" onClick={() => setReference(null)}>
          Register another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="bg-white border border-line rounded-sm p-6 grid gap-4">
      <p className="eyebrow">Add Customer &amp; Register Lead — manual source</p>
      <label className="grid gap-1">
        <span className="field-label">Full name</span>
        <input className="field-input" value={fullName} onChange={(e) => setFullName(e.target.value)} required minLength={2} />
      </label>
      <label className="grid gap-1">
        <span className="field-label">Primary telephone</span>
        <input className="field-input" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      </label>
      <label className="grid gap-1">
        <span className="field-label">Email, if available</span>
        <input className="field-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="grid gap-1">
        <span className="field-label">Preferred communication channel</span>
        <select className="field-input" value={method} onChange={(e) => setMethod(e.target.value as (typeof CONTACT_METHODS)[number])}>
          {CONTACT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>
      <label className="grid gap-1">
        <span className="field-label">Customer's stated reason / enquiry notes</span>
        <textarea className="field-input" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="field-label">Preferred inspection date, if any</span>
          <input className="field-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="grid gap-1">
          <span className="field-label">Preferred time</span>
          <input className="field-input" value={time} onChange={(e) => setTime(e.target.value)} />
        </label>
      </div>
      <label className="grid gap-1"><span className="field-label">WhatsApp number, if different</span><input className="field-input" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} /></label>
      <label className="grid gap-1"><span className="field-label">Enquiry source</span><select className="field-input" value={source} onChange={e => setSource(e.target.value as (typeof ENQUIRY_SOURCES)[number])}>{ENQUIRY_SOURCES.map(s => <option key={s} value={s}>{s}</option>)}</select></label>
      {([
        ['Source details, if known', sourceDetail, setSourceDetail],
        ['Property or development of interest', property, setProperty],
        ['Unit of interest, if known', unit, setUnit],
        ['Customer requirements', requirements, setRequirements],

        ['Next action', nextAction, setNextAction],
        ['Additional factual notes', notes, setNotes],
      ] as const).map(([label,value,set]) => <label className="grid gap-1" key={label}><span className="field-label">{label}</span><input className="field-input" value={value} onChange={e => set(e.target.value)} /></label>)}
      <label>Assigned staff<select className="field-input" value={assignedStaff} onChange={e=>setAssignedStaff(e.target.value)}><option value="">Unassigned</option>{staff.map(v=><option key={v.id} value={v.id}>{v.email}</option>)}</select></label>
      <label className="grid gap-1"><span className="field-label">Follow-up date</span><input className="field-input" type="date" value={followUp} onChange={e => setFollowUp(e.target.value)} /></label>
      {error && <p className="field-error">{error}</p>}
      <button type="submit" className="btn-primary" disabled={busy}>
        {busy ? 'Registering...' : 'Register customer and lead'}
      </button>
    </form>
  );
}

const INTERACTION_TYPES = ['call', 'whatsapp', 'email', 'meeting', 'note', 'inspection'] as const;

export function InteractionForm({ contactId, leadId, onDone }: {
  contactId: string;
  leadId: string | null;
  onDone: () => void;
}) {
  const [type, setType] = useState<(typeof INTERACTION_TYPES)[number]>('call');
  const [summary, setSummary] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary.trim()) return;
    setBusy(true);
    setError(null);
    const err = await recordInteraction({
      contactId,
      leadId,
      interactionType: type,
      summary: summary.trim(),
    });
    setBusy(false);
    if (err) {
      setError('Could not record the interaction.');
      return;
    }
    setSummary('');
    onDone();
  };

  return (
    <form onSubmit={submit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="field-label">Type</span>
          <select className="field-input" value={type} onChange={(e) => setType(e.target.value as (typeof INTERACTION_TYPES)[number])}>
            {INTERACTION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label className="grid gap-1">
          <span className="field-label">Summary</span>
          <input className="field-input" value={summary} onChange={(e) => setSummary(e.target.value)} required />
        </label>
      </div>
      {error && <p className="field-error">{error}</p>}
      <button type="submit" className="btn-ghost" disabled={busy}>
        {busy ? 'Saving...' : 'Record Interaction'}
      </button>
    </form>
  );
}

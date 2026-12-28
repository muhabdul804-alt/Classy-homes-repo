import { useRef, useState } from 'react';
import { registerManualLead, recordInteraction } from '@/lib/crm';

// Two quick-action forms used by both workspaces: manual customer + lead
// registration (approved enquiry sources and collection fields per the
// archived CRM specification) and interaction recording.

const CONTACT_METHODS = ['whatsapp', 'phone', 'email'] as const;

export function ManualRegistrationForm({ onDone }: { onDone: () => void }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState<(typeof CONTACT_METHODS)[number]>('phone');
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const attempt = useRef<{ payload: string; key: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    const payload = JSON.stringify([fullName.trim(), phone.trim(), email.trim(), method, message.trim(), date, time]);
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

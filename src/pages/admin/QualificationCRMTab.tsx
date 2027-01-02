import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';

type SourceType = 'buyer_assessment' | 'seller_assessment' | 'contact_assessment';
type LeadRow = {
  crm_lead_id: string;
  lead_reference: string;
  source_type: SourceType;
  source_record_id: string;
  contact_id: string | null;
  purpose_id: string | null;
  service_context: string | null;
  lead_subtype: string | null;
  source_context: Record<string, unknown>;
  received_at: string;
  contact_name: string | null;
  contact_detail: string | null;
  qualification_answers: Record<string, unknown>;
  review_status: string;
  business_status: string | null;
  business_status_updated_at: string | null;
};
type ContactMatch = {
  contact_id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  preferred_contact_method: string | null;
};
type ContactSummary = {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  preferred_contact_method: string | null;
};
type AssociationEvent = {
  id: string;
  action: string;
  changed_by: string;
  reason: string | null;
  created_at: string;
};

export default function QualificationCRMTab({ sourceType, title }: { sourceType: SourceType; title: string }) {
  const [rows, setRows] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: queryError } = await supabase.rpc('list_crm_qualification_leads', {
      p_source_type: sourceType,
    });
    if (queryError) {
      setError('Could not load these qualification records. Check your staff access and try again.');
      setRows([]);
    } else {
      setRows((data ?? []) as LeadRow[]);
      setError('');
    }
    setLoading(false);
  }, [sourceType]);

  useEffect(() => { void load(); }, [load]);

  const markReviewed = async (row: LeadRow) => {
    if (sourceType === 'contact_assessment') return;
    setBusyId(row.crm_lead_id);
    setError('');
    const rpc = sourceType === 'buyer_assessment'
      ? 'mark_buyer_assessment_reviewed'
      : 'mark_seller_assessment_reviewed';
    const { data, error: actionError } = await supabase.rpc(rpc, { p_id: row.source_record_id });
    if (actionError || data !== true) {
      setError('The review state could not be updated. Refresh the record and try again.');
    }
    setBusyId('');
    await load();
  };

  const fmt = (value: string | null | undefined) => value ? new Date(value).toLocaleString() : '—';
  const empty = rows.length === 0 && !loading && !error;

  return (
    <section className="max-w-7xl space-y-8">
      <header>
        <p className="eyebrow">CRM · Qualification records</p>
        <h2 className="text-2xl font-semibold text-ink">{title} leads</h2>
        <p className="mt-2 text-sm text-ink-mute">
          Each canonical lead retains its original {title.toLowerCase()} assessment as the source record.
          Contact identity is associated only after an authorised staff member reviews and selects it.
        </p>
      </header>
      {error && <p role="alert" className="field-error">{error}</p>}

      <section className="space-y-3" aria-labelledby={`${sourceType}-lead-info`}>
        <div>
          <h3 id={`${sourceType}-lead-info`} className="text-xl font-semibold text-ink">Lead information</h3>
          <p className="text-sm text-ink-mute">One row per canonical lead, with source, purpose and submitted contact details.</p>
        </div>
        <div className="overflow-x-auto rounded-sm border border-line bg-white">
          <table className="w-full min-w-[1120px] text-left text-sm">
            <thead className="bg-ivory text-[12px] uppercase tracking-wide text-ink-mute">
              <tr>
                <th className="px-3 py-3">Lead reference</th>
                <th className="px-3 py-3">Name submitted</th>
                <th className="px-3 py-3">Contact detail submitted</th>
                <th className="px-3 py-3">Purpose</th>
                <th className="px-3 py-3">Service context</th>
                <th className="px-3 py-3">Subtype</th>
                <th className="px-3 py-3">Received</th>
                <th className="px-3 py-3">Qualification</th>
                <th className="px-3 py-3">Shared contact</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.crm_lead_id} className="border-t border-line align-top">
                  <td className="px-3 py-3 font-semibold tabular-nums text-ink">{row.lead_reference}</td>
                  <td className="px-3 py-3">{row.contact_name || 'Not supplied'}</td>
                  <td className="px-3 py-3 break-all">{row.contact_detail || 'Not supplied'}</td>
                  <td className="px-3 py-3">{row.purpose_id || '—'}</td>
                  <td className="px-3 py-3">{row.service_context || '—'}</td>
                  <td className="px-3 py-3">{row.lead_subtype || '—'}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{fmt(row.received_at)}</td>
                  <td className="px-3 py-3">
                    <details>
                      <summary className="cursor-pointer text-brand-blue">View answers</summary>
                      <div className="mt-2 max-w-xl space-y-3">
                        <pre className="whitespace-pre-wrap break-words rounded-sm bg-ivory p-3 text-xs">{JSON.stringify(row.qualification_answers, null, 2)}</pre>
                        <p className="text-xs text-ink-mute">Acquisition context: {JSON.stringify(row.source_context)}</p>
                      </div>
                    </details>
                  </td>
                  <td className="px-3 py-3 min-w-[260px]">
                    <ContactAssociationPanel row={row} onSaved={load} />
                  </td>
                </tr>
              ))}
              {empty && <tr><td colSpan={9} className="px-4 py-6 text-ink-soft">No {title.toLowerCase()} qualification leads have been received.</td></tr>}
              {loading && <tr><td colSpan={9} className="px-4 py-6 text-ink-soft">Loading lead records…</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3" aria-labelledby={`${sourceType}-lead-status`}>
        <div>
          <h3 id={`${sourceType}-lead-status`} className="text-xl font-semibold text-ink">Business status &amp; transition tracking</h3>
          <p className="text-sm text-ink-mute">
            Business progression is separate from the assessment review or source-intake state. Each lead has its own row;
            status changes will be enabled against this qualification type’s approved transition matrix.
          </p>
        </div>
        <div className="overflow-x-auto rounded-sm border border-line bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-ivory text-[12px] uppercase tracking-wide text-ink-mute">
              <tr>
                <th className="px-3 py-3">Lead reference</th>
                <th className="px-3 py-3">Business status</th>
                <th className="px-3 py-3">{sourceType === 'contact_assessment' ? 'Source intake status' : 'Qualification review'}</th>
                <th className="px-3 py-3">Last business update</th>
                <th className="px-3 py-3">Transition availability</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.crm_lead_id} className="border-t border-line">
                  <td className="px-3 py-3 font-semibold tabular-nums">{row.lead_reference}</td>
                  <td className="px-3 py-3">{row.business_status || 'Not assigned'}</td>
                  <td className="px-3 py-3">
                    <span className={row.review_status === 'Reviewed' ? 'rounded-sm bg-brand-blue/10 px-2 py-1 text-brand-blue' : 'rounded-sm bg-ivory px-2 py-1 text-ink-soft'}>
                      {row.review_status}
                    </span>
                    {row.review_status === 'Awaiting review' && sourceType !== 'contact_assessment' && (
                      <button type="button" className="ml-2 text-brand-blue underline disabled:opacity-50" disabled={busyId === row.crm_lead_id} onClick={() => void markReviewed(row)}>
                        {busyId === row.crm_lead_id ? 'Saving…' : 'Mark reviewed'}
                      </button>
                    )}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">{fmt(row.business_status_updated_at)}</td>
                  <td className="px-3 py-3 text-ink-mute">Awaiting this source’s approved transition matrix</td>
                </tr>
              ))}
              {empty && <tr><td colSpan={5} className="px-4 py-6 text-ink-soft">No business-status rows yet.</td></tr>}
              {loading && <tr><td colSpan={5} className="px-4 py-6 text-ink-soft">Loading status records…</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-ink-mute">
          The current database stores business-status history separately and does not invent a shared Buyer, Seller or Contact lifecycle.
          Contact intake state is shown from its source record. Transition controls remain unavailable until each source-specific business-status model is defined and approved.
        </p>
      </section>
    </section>
  );
}

function ContactAssociationPanel({ row, onSaved }: { row: LeadRow; onSaved: () => Promise<void> }) {
  const [current, setCurrent] = useState<ContactSummary | null>(null);
  const [search, setSearch] = useState('');
  const [matches, setMatches] = useState<ContactMatch[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [confirmNoMatch, setConfirmNoMatch] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [mode, setMode] = useState<'existing' | 'create'>('existing');
  const [fullName, setFullName] = useState(row.contact_name ?? '');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferred, setPreferred] = useState('');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [history, setHistory] = useState<AssociationEvent[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      if (row.contact_id) {
        const { data } = await supabase.from('contacts')
          .select('id,full_name,email,phone,preferred_contact_method')
          .eq('id', row.contact_id).maybeSingle();
        if (active && data) setCurrent(data as ContactSummary);
      } else if (active) setCurrent(null);
      const { data: events } = await supabase.from('crm_lead_contact_association_history')
        .select('id,action,changed_by,reason,created_at')
        .eq('crm_lead_id', row.crm_lead_id)
        .order('created_at', { ascending: false }).limit(3);
      if (active) setHistory((events ?? []) as AssociationEvent[]);
    })();
    return () => { active = false; };
  }, [row.contact_id, row.crm_lead_id]);

  const findContacts = async () => {
    setError('');
    setNotice('');
    setHasSearched(false);
    setConfirmNoMatch(false);
    if (search.trim().length < 2) {
      setError('Enter at least two characters to search the Contacts directory.');
      return;
    }
    const { data, error: queryError } = await supabase.rpc('search_crm_contacts', { p_query: search.trim() });
    if (queryError) {
      setError('Could not search the Contacts directory. Check your staff access and try again.');
      setMatches([]);
      return;
    }
    setMatches((data ?? []) as ContactMatch[]);
    setHasSearched(true);
    if (!data?.length) setNotice('No matching active contact was found. You can create a contact after checking the submitted details.');
  };

  const save = async () => {
    setBusy(true);
    setError('');
    setNotice('');
    const args = mode === 'existing'
      ? {
          p_crm_lead_id: row.crm_lead_id,
          p_contact_id: selectedId || null,
          p_full_name: null,
          p_email: null,
          p_phone: null,
          p_preferred_contact_method: null,
          p_reason: reason.trim() || null,
        }
      : {
          p_crm_lead_id: row.crm_lead_id,
          p_contact_id: null,
          p_full_name: fullName.trim(),
          p_email: email.trim() || null,
          p_phone: phone.trim() || null,
          p_preferred_contact_method: preferred || null,
          p_reason: reason.trim() || null,
        };
    const { data, error: actionError } = await supabase.rpc('associate_crm_lead_contact', args);
    if (actionError || !data) {
      setError(actionError?.message?.includes('capability') || actionError?.code === '42501'
        ? 'Your account does not have permission to make this contact association.'
        : 'The contact association could not be saved. Refresh the record and try again.');
      setBusy(false);
      return;
    }
    setNotice(mode === 'create' ? 'New contact created and associated with this lead.' : 'Existing contact associated with this lead.');
    setSelectedId('');
    setMatches([]);
    setSearch('');
    setReason('');
    await onSaved();
    setBusy(false);
  };

  return (
    <div className="space-y-2">
      <p className="text-xs text-ink-mute">
        {current ? <><span className="font-semibold text-ink">{current.full_name}</span><br />{current.email || current.phone || 'No contact detail'}</> : 'No shared contact associated'}
      </p>
      <details>
        <summary className="cursor-pointer text-brand-blue underline">{current ? 'Review / change association' : 'Associate a contact'}</summary>
        <div className="mt-3 space-y-3 rounded-sm border border-line bg-ivory p-3">
          <div className="flex flex-wrap gap-3 text-xs">
            <label className="inline-flex items-center gap-1">
              <input type="radio" checked={mode === 'existing'} onChange={() => setMode('existing')} />
              Select existing
            </label>
            <label className="inline-flex items-center gap-1">
              <input type="radio" checked={mode === 'create'} onChange={() => setMode('create')} />
              Create new
            </label>
          </div>
          {mode === 'existing' ? (
            <div className="space-y-2">
              <label className="grid gap-1 text-xs">
                <span className="font-medium text-ink">Search name, email or phone</span>
                <input className="field-input" value={search} onChange={(e) => { setSearch(e.target.value); setHasSearched(false); setConfirmNoMatch(false); setMatches([]); }} placeholder="Enter at least two characters" />
              </label>
              <button type="button" className="btn-ghost text-xs" onClick={() => void findContacts()}>Search contacts</button>
              {matches.length > 0 && (
                <label className="grid gap-1 text-xs">
                  <span className="font-medium text-ink">Select the correct contact</span>
                  <select className="field-input" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                    <option value="">Choose a contact</option>
                    {matches.map((contact) => (
                      <option key={contact.contact_id} value={contact.contact_id}>
                        {contact.full_name} · {contact.email || contact.phone || 'No contact detail'}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          ) : (
            <div className="grid gap-2">
              <label className="grid gap-1 text-xs"><span className="font-medium text-ink">Full name</span><input className="field-input" value={fullName} onChange={(e) => setFullName(e.target.value)} required /></label>
              <label className="grid gap-1 text-xs"><span className="font-medium text-ink">Email (optional)</span><input className="field-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
              <label className="grid gap-1 text-xs"><span className="font-medium text-ink">Phone (optional)</span><input className="field-input" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
              <label className="grid gap-1 text-xs">
                <span className="font-medium text-ink">Preferred contact method (optional)</span>
                <select className="field-input" value={preferred} onChange={(e) => setPreferred(e.target.value)}>
                  <option value="">Not specified</option><option value="whatsapp">WhatsApp</option><option value="phone">Phone</option><option value="email">Email</option>
                </select>
              </label>
              <p className="text-[11px] text-ink-mute">Review the submitted assessment first. Contact details entered here are saved to the shared Contacts directory; the original assessment remains unchanged.</p>
              <label className="flex items-start gap-2 text-[11px] text-ink-mute">
                <input type="checkbox" className="mt-0.5" checked={confirmNoMatch} onChange={(e) => setConfirmNoMatch(e.target.checked)} />
                I searched the Contacts directory and reviewed the results. This is not an existing contact.
              </label>
            </div>
          )}
          <label className="grid gap-1 text-xs">
            <span className="font-medium text-ink">Association note (optional)</span>
            <input className="field-input" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Why this contact was selected / created" />
          </label>
          <button
            type="button"
            className="btn-primary text-xs disabled:opacity-50"
            disabled={busy || (mode === 'existing' ? !selectedId : (!fullName.trim() || !hasSearched || !confirmNoMatch))}
            onClick={() => void save()}
          >
            {busy ? 'Saving…' : mode === 'create' ? 'Create contact & associate' : 'Associate selected contact'}
          </button>
          {error && <p role="alert" className="field-error text-xs">{error}</p>}
          {notice && <p role="status" className="text-xs text-ink-mute">{notice}</p>}
        </div>
      </details>
      {history.length > 0 && (
        <details className="text-xs">
          <summary className="cursor-pointer text-ink-mute">Association history ({history.length})</summary>
          <ul className="mt-2 space-y-1">
            {history.map((event) => (
              <li key={event.id} className="border-l border-line pl-2">
                {new Date(event.created_at).toLocaleString()} · {event.action.replace(/_/g, ' ')} · staff {event.changed_by.slice(0, 8)}
                {event.reason ? <span className="block">{event.reason}</span> : null}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

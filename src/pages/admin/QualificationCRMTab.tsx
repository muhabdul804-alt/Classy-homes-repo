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
          This tab contains the canonical CRM lead record linked to its original {title.toLowerCase()} assessment.
          Qualification answers remain source-native; identity is not automatically merged across enquiries.
        </p>
      </header>
      {error && <p role="alert" className="field-error">{error}</p>}

      <section className="space-y-3" aria-labelledby={`${sourceType}-lead-info`}>
        <div>
          <h3 id={`${sourceType}-lead-info`} className="text-xl font-semibold text-ink">Lead information</h3>
          <p className="text-sm text-ink-mute">One row per canonical lead, with the source, purpose and contact details available for review.</p>
        </div>
        <div className="overflow-x-auto rounded-sm border border-line bg-white">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="bg-ivory text-[12px] uppercase tracking-wide text-ink-mute">
              <tr>
                <th className="px-3 py-3">Lead reference</th>
                <th className="px-3 py-3">Name</th>
                <th className="px-3 py-3">Contact detail</th>
                <th className="px-3 py-3">Purpose</th>
                <th className="px-3 py-3">Service context</th>
                <th className="px-3 py-3">Subtype</th>
                <th className="px-3 py-3">Received</th>
                <th className="px-3 py-3">Qualification</th>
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
                </tr>
              ))}
              {empty && <tr><td colSpan={8} className="px-4 py-6 text-ink-soft">No {title.toLowerCase()} qualification leads have been received.</td></tr>}
              {loading && <tr><td colSpan={8} className="px-4 py-6 text-ink-soft">Loading lead records…</td></tr>}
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

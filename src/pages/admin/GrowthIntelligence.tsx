import { useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';
import type { LeadRow } from '@/lib/crm';

// Internal first-release reporting foundation. No synthetic campaign or cost metrics.
const notificationCount = (value: number | null) => value === null ? 'N/A' : value;

type EventRow = { event_name: string; occurred_at: string };
type SubmissionSummary = {
  submission_type: string;
  persisted_records: number;
  notification_pending: number | null;
  notification_processing: number | null;
  notification_sent: number | null;
  notification_failed: number | null;
  notification_uncertain: number | null;
  notification_suppressed: number | null;
};
export default function GrowthIntelligence({ leads }: { leads: LeadRow[] }) {
  const [events, setEvents] = useState<EventRow[] | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionSummary[] | null>(null);
  const [selected,setSelected]=useState('');
  const [timeline,setTimeline]=useState<{from_status:string|null;to_status:string;created_at:string}[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    void (async () => {
      const result = await supabase.from('tracking_events').select('event_name,occurred_at').order('occurred_at',{ascending:false}).limit(1000);
      if (!active) return;
      if (result.error) { setError('Tracking records could not be loaded.'); return; }
      setEvents(result.data ?? []);
    })();
    return () => { active = false; };
  }, []);
  useEffect(() => {
    let active = true;
    void (async () => {
      const result = await supabase.rpc('get_submission_operational_summary');
      if (!active) return;
      if (result.error) {
        setSubmissionError('Submission and notification summaries could not be loaded.');
        return;
      }
      setSubmissions((result.data ?? []) as SubmissionSummary[]);
    })();
    return () => { active = false; };
  }, []);
  useEffect(()=>{if(!selected){setTimeline([]);return;}void supabase.from('lead_status_history').select('from_status,to_status,created_at').eq('lead_id',selected).order('created_at').then(({data,error})=>{if(error)setError(error.message);else setTimeline(data??[]);});},[selected]);
  const counts = new Map<string,number>();
  const sources=new Map<string,number>();leads.forEach(l=>sources.set(l.source,(sources.get(l.source)??0)+1));
  events?.forEach(e => counts.set(e.event_name,(counts.get(e.event_name) ?? 0)+1));
  return <section className="grid gap-6">
    <h2 className="text-2xl font-semibold text-ink">Growth Intelligence</h2>
    <p className="text-sm text-ink-soft">Internal records only. Platform spend, campaign performance and creative attribution are not represented by these event counts.</p>
    <h3 className="font-semibold">1. Campaign Performance</h3><p>Platform-reported campaign metrics are not connected. Recorded lead sources (loaded lead sample):</p><ul>{[...sources].map(([name,n])=><li key={name}>{name}: {n}</li>)}</ul>
    <h3 className="font-semibold">2. Motivation and Creative Performance</h3><p>Verified creative and motivation attribution is not available.</p>
    <h3 className="font-semibold">3. Funnel Progression</h3>
    {error && <p className="field-error">{error}</p>}
    {!events && !error && <p>Loading recorded events…</p>}
    {events && <><p>Latest {events.length} behavioral events, grouped by event name. These are not unique visitors, persisted submissions or business conversions.</p><ul>{[...counts].map(([name,count]) => <li key={name}>{name}: {count}</li>)}</ul></>}
    <h4 className="font-semibold">Persisted submission records and notification outboxes</h4>
    <p>Each count comes from its authoritative source table. Buyer, Seller and Contact assessment receipts are not De Rawlings inspection leads. Notification delivery state does not change successful persistence; uncertain delivery requires reconciliation, not an automatic resend. N/A means the source does not support that state, not that its count is zero. Inspection processing includes queued notifications; Contact failed notifications may be retried under the existing worker policy.</p>
    {submissionError && <p role="alert" className="field-error">{submissionError}</p>}
    {!submissions && !submissionError && <p>Loading persisted submission summaries…</p>}
    {submissions && <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th scope="col">Source record</th><th scope="col">Persisted</th><th scope="col">Pending</th><th scope="col">Processing</th><th scope="col">Sent</th><th scope="col">Failed</th><th scope="col">Uncertain</th><th scope="col">Suppressed</th></tr></thead><tbody>{submissions.map(row=><tr key={row.submission_type}><th scope="row">{row.submission_type}</th><td>{row.persisted_records}</td><td>{notificationCount(row.notification_pending)}</td><td>{notificationCount(row.notification_processing)}</td><td>{notificationCount(row.notification_sent)}</td><td>{notificationCount(row.notification_failed)}</td><td>{notificationCount(row.notification_uncertain)}</td><td>{notificationCount(row.notification_suppressed)}</td></tr>)}</tbody></table></div>}
    <h3 className="font-semibold">4. Individual Lead Profiles</h3>
    <ul>{leads.map(l => <li key={l.id}><button onClick={()=>setSelected(l.id)}>{l.reference} — {l.status}</button></li>)}</ul>
    <h3 className="font-semibold">5. Individual Journey Timeline</h3>
    <p>Lead status timeline only; anonymous events and unverified attribution are not linked.</p>{selected&&<ul>{timeline.map((t,i)=><li key={i}>{t.created_at}: {t.from_status??'Created'} → {t.to_status}</li>)}</ul>}
  </section>;
}

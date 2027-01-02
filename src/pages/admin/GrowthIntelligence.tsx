import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/auth';
import type { LeadRow } from '@/lib/crm';

const notificationCount = (value: number | null) => value === null ? 'N/A' : value.toLocaleString();
type AttributionTouch = { id: string; journey_id: string; touch_type: string; utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; utm_content: string | null; utm_term: string | null; captured_at: string };
type EventRow = {
  id: string;
  event_name: string;
  visitor_id: string | null;
  journey_id: string | null;
  occurred_at: string;
};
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
const funnelGroups = [
  { label: 'Journey / GDE entry', names: ['gde_viewed', 'gde_property_page_entered'] },
  { label: 'Situation exploration', names: ['gde_situation_selected', 'buyer_identity_card_opened', 'buyer_identity_section_viewed', 'gde_skipped'] },
  { label: 'CTA / handoff intent', names: ['gde_situation_cta_clicked', 'whatsapp_cta_clicked', 'phone_cta_clicked'] },
  { label: 'Inspection form', names: ['inspection_modal_opened', 'inspection_step_completed', 'inspection_step_revisited'] },
  { label: 'Submitted request', names: ['inspection_form_submitted'] },
];
export default function GrowthIntelligence({ leads }: { leads: LeadRow[] }) {
  const [events, setEvents] = useState<EventRow[] | null>(null);
  const [touches, setTouches] = useState<AttributionTouch[] | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionSummary[] | null>(null);
  const [selectedLead, setSelectedLead] = useState('');
  const [selectedJourney, setSelectedJourney] = useState('');
  const [timeline, setTimeline] = useState<{ from_status: string | null; to_status: string; created_at: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void (async () => {
      const result = await supabase.from('tracking_events')
        .select('id,event_name,visitor_id,journey_id,occurred_at')
        .order('occurred_at', { ascending: false }).limit(2000);
      if (!active) return;
      if (result.error) setError('Tracking records could not be loaded.');
      else setEvents((result.data ?? []) as EventRow[]);
    })();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      const result = await supabase.from('attribution_touches').select('id,journey_id,touch_type,utm_source,utm_medium,utm_campaign,utm_content,utm_term,captured_at').order('captured_at', { ascending: false }).limit(2000);
      if (!active) return;
      if (result.error) setError('Attribution touch records could not be loaded.');
      else setTouches((result.data ?? []) as AttributionTouch[]);
    })();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      const result = await supabase.rpc('get_submission_operational_summary');
      if (!active) return;
      if (result.error) setSubmissionError('Submission and notification summaries could not be loaded.');
      else setSubmissions((result.data ?? []) as SubmissionSummary[]);
    })();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!selectedLead) { setTimeline([]); return; }
    let active = true;
    void supabase.from('lead_status_history')
      .select('from_status,to_status,created_at').eq('lead_id', selectedLead)
      .order('created_at', { ascending: true })
      .then(({ data, error: queryError }) => {
        if (!active) return;
        if (queryError) setError('The selected lead status history could not be loaded.');
        else setTimeline(data ?? []);
      });
    return () => { active = false; };
  }, [selectedLead]);

  const eventCounts = useMemo(() => {
    const counts = new Map<string, number>();
    events?.forEach((event) => counts.set(event.event_name, (counts.get(event.event_name) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [events]);
  const sources = useMemo(() => {
    const counts = new Map<string, number>();
    leads.forEach((lead) => counts.set(lead.source, (counts.get(lead.source) ?? 0) + 1));
    return [...counts.entries()];
  }, [leads]);
  const journeys = useMemo(() => {
    const unique = new Map<string, { id: string; visitor: string | null; last: string }>();
    events?.forEach((event) => {
      if (event.journey_id && !unique.has(event.journey_id)) {
        unique.set(event.journey_id, { id: event.journey_id, visitor: event.visitor_id, last: event.occurred_at });
      }
    });
    return [...unique.values()];
  }, [events]);
  const journeyEvents = useMemo(() => events?.filter((event) => event.journey_id === selectedJourney)
    .slice().sort((a, b) => a.occurred_at.localeCompare(b.occurred_at)) ?? [], [events, selectedJourney]);
  const uniqueVisitors = new Set(events?.map((event) => event.visitor_id).filter(Boolean)).size;
  const uniqueJourneys = journeys.length;
  const campaignRows = useMemo(() => {
    const grouped = new Map<string, { source: string; medium: string; campaign: string; touches: number; journeyIds: Set<string> }>();
    touches?.forEach((touch) => {
      const source = touch.utm_source ?? 'Unattributed';
      const medium = touch.utm_medium ?? 'Unspecified';
      const campaign = touch.utm_campaign ?? 'Unspecified';
      const key = [source, medium, campaign].join('|');
      const row = grouped.get(key) ?? { source, medium, campaign, touches: 0, journeyIds: new Set<string>() };
      row.touches += 1;
      row.journeyIds.add(touch.journey_id);
      grouped.set(key, row);
    });
    return [...grouped.values()].map(({ journeyIds, ...row }) => ({ ...row, journeys: journeyIds.size }));
  }, [touches]);
  const creativeRows = useMemo(() => {
    const grouped = new Map<string, number>();
    touches?.forEach((touch) => { if (touch.utm_content) grouped.set(touch.utm_content, (grouped.get(touch.utm_content) ?? 0) + 1); });
    return [...grouped.entries()].sort((a, b) => b[1] - a[1]);
  }, [touches]);

  return (
    <section className="grid gap-6" aria-labelledby="growth-intelligence-heading">
      <header>
        <h2 id="growth-intelligence-heading" className="text-2xl font-semibold text-ink">Growth Intelligence</h2>
        <p className="mt-2 text-sm text-ink-soft">Five progressive levels. Platform-reported advertising metrics, behavioural events, persisted submissions and operational outcomes remain separate.</p>
      </header>

      <section className="grid gap-3 sm:grid-cols-3" aria-label="Recorded behavioural coverage">
        <Stat label="Events in latest sample" value={events?.length ?? null} />
        <Stat label="Distinct visitors in sample" value={events ? uniqueVisitors : null} />
        <Stat label="Distinct journeys in sample" value={events ? uniqueJourneys : null} />
      </section>

      <section className="grid gap-3" aria-labelledby="campaign-performance-heading">
        <h3 id="campaign-performance-heading" className="text-lg font-semibold">1. Campaign Performance</h3>
        <p className="text-sm text-ink-soft">Internal lead-source counts only. Advertising platform spend, impressions, reach, clicks, CTR, CPC and CPM are not connected and are not estimated.</p>
        {sources.length ? <ul className="grid gap-2 sm:grid-cols-2">{sources.map(([name, count]) => <li className="rounded border border-line bg-white p-3" key={name}>{name}: {count}</li>)}</ul> : <p className="text-sm text-ink-mute">No De Rawlings lead-source records in the current loaded sample.</p>}
        <h4 className="font-semibold">Recorded UTM attribution touches</h4>
        <p className="text-xs text-ink-mute">Internal attribution records only; not platform spend or ad-delivery reporting.</p>
        {touches && <div className="overflow-x-auto rounded border border-line bg-white"><table className="w-full text-left text-sm"><thead><tr><th scope="col" className="p-2">Source</th><th scope="col" className="p-2">Medium</th><th scope="col" className="p-2">Campaign</th><th scope="col" className="p-2">Touches</th><th scope="col" className="p-2">Journeys</th></tr></thead><tbody>{campaignRows.map((row) => <tr className="border-t border-line" key={row.source + row.medium + row.campaign}><td className="p-2">{row.source}</td><td className="p-2">{row.medium}</td><td className="p-2">{row.campaign}</td><td className="p-2">{row.touches}</td><td className="p-2">{row.journeys}</td></tr>)}</tbody></table></div>}
        {!touches && <p className="text-sm text-ink-mute">Loading attribution touches…</p>}
      </section>

      <section className="grid gap-3" aria-labelledby="creative-performance-heading">
        <h3 id="creative-performance-heading" className="text-lg font-semibold">2. Motivation and Creative Performance</h3>
        <p className="text-sm text-ink-soft">Recorded UTM content values are attribution labels only; they are not assumed to be verified creative IDs or advertising motivations. Advertising motivation remains distinct from the visitor’s self-declared GDE situation.</p>
        {touches && <ul className="grid gap-2 sm:grid-cols-2">{creativeRows.map(([content, count]) => <li className="rounded border border-line bg-white p-3" key={content}><span className="font-medium">{content}</span><span className="ml-2 text-ink-mute">{count} touches</span></li>)}</ul>}
        <p className="text-xs text-ink-mute">Platform spend, creative registry, ad-set/ad joins and motivation taxonomy are not connected. This view does not claim to measure creative effectiveness.</p>
      </section>

      <section className="grid gap-3" aria-labelledby="funnel-progression-heading">
        <h3 id="funnel-progression-heading" className="text-lg font-semibold">3. Funnel Progression</h3>
        {error && <p role="alert" className="field-error">{error}</p>}
        {!events && !error && <p>Loading recorded events…</p>}
        {events && <>
          <p className="text-sm text-ink-soft">Raw event counts from the latest {events.length} events. These are not unique visitors, persisted submissions or business conversions. They are not unique people or offline conversions.</p>
          <div className="overflow-x-auto rounded border border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b border-line"><th scope="col" className="p-3">Journey stage</th><th scope="col" className="p-3">Recorded events</th><th scope="col" className="p-3">Event names observed</th></tr></thead>
              <tbody>{funnelGroups.map((group) => {
                const matches = group.names.map((name) => [name, eventCounts.find(([eventName]) => eventName === name)?.[1] ?? 0] as const);
                return <tr key={group.label} className="border-b border-line last:border-0 align-top"><th scope="row" className="p-3">{group.label}</th><td className="p-3 tabular-nums">{matches.reduce((sum, [, count]) => sum + count, 0)}</td><td className="p-3">{matches.filter(([, count]) => count > 0).map(([name, count]) => `${name}: ${count}`).join(' · ') || 'No matching events in sample'}</td></tr>;
              })}</tbody>
            </table>
          </div>
          <ul className="grid gap-1 text-xs text-ink-mute">{eventCounts.map(([name, count]) => <li key={name}>{name}: {count}</li>)}</ul>
        </>}
        <h4 className="font-semibold">Persisted submissions and notification outboxes</h4>
        <p className="text-sm text-ink-soft">Each count comes from its authoritative source table. Buyer, Seller and Contact assessment receipts are not De Rawlings inspection leads. Notification state does not change successful persistence; uncertain delivery requires reconciliation, not automatic resend. N/A means the source does not support that state. Inspection processing includes queued notifications; Contact failed notifications may be retried under the existing worker policy.</p>
        {submissionError && <p role="alert" className="field-error">{submissionError}</p>}
        {!submissions && !submissionError && <p>Loading persisted submission summaries…</p>}
        {submissions && <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{['Source record','Persisted','Pending','Processing','Sent','Failed','Uncertain','Suppressed'].map((label) => <th scope="col" className="p-2" key={label}>{label}</th>)}</tr></thead><tbody>{submissions.map((row) => <tr className="border-t border-line" key={row.submission_type}><th scope="row" className="p-2">{row.submission_type}</th><td className="p-2">{row.persisted_records}</td><td className="p-2">{notificationCount(row.notification_pending)}</td><td className="p-2">{notificationCount(row.notification_processing)}</td><td className="p-2">{notificationCount(row.notification_sent)}</td><td className="p-2">{notificationCount(row.notification_failed)}</td><td className="p-2">{notificationCount(row.notification_uncertain)}</td><td className="p-2">{notificationCount(row.notification_suppressed)}</td></tr>)}</tbody></table></div>}
      </section>

      <section className="grid gap-3" aria-labelledby="individual-lead-heading">
        <h3 id="individual-lead-heading" className="text-lg font-semibold">4. Individual Lead Profiles</h3>
        <p className="text-sm text-ink-soft">De Rawlings inspection leads are shown separately from Buyer/Seller/Contact qualification records in their dedicated CRM tabs. The current profile list does not claim to include anonymous or unverified visitors.</p>
        <label className="grid max-w-xl gap-1"><span className="field-label">Select De Rawlings lead</span><select className="field-input" value={selectedLead} onChange={(event) => setSelectedLead(event.target.value)}><option value="">Choose a lead</option>{leads.map((lead) => <option key={lead.id} value={lead.id}>{lead.reference} — {lead.status}</option>)}</select></label>
        {selectedLead && <ol className="grid gap-2">{timeline.map((item, index) => <li key={index} className="border-l-2 border-line pl-3 text-sm">{new Date(item.created_at).toLocaleString()}: {item.from_status ?? 'Created'} → {item.to_status}</li>)}</ol>}
      </section>

      <section className="grid gap-3" aria-labelledby="journey-timeline-heading">
        <h3 id="journey-timeline-heading" className="text-lg font-semibold">5. Individual Journey Timeline</h3>
        <p className="text-sm text-ink-soft">Append-only behavioural events are displayed by journey ID. Anonymous journey history is not merged into a contact profile unless a permitted identity association exists.</p>
        <label className="grid max-w-2xl gap-1"><span className="field-label">Select recorded journey</span><select className="field-input" value={selectedJourney} onChange={(event) => setSelectedJourney(event.target.value)}><option value="">Choose a journey</option>{journeys.map((journey) => <option key={journey.id} value={journey.id}>{journey.id} · visitor {journey.visitor ?? 'unavailable'} · latest {new Date(journey.last).toLocaleString()}</option>)}</select></label>
        {selectedJourney && <ol className="grid gap-2 rounded border border-line bg-white p-4">{journeyEvents.map((event) => <li key={event.id} className="border-l-2 border-line pl-3 text-sm"><span className="font-medium">{event.event_name}</span><br /><time dateTime={event.occurred_at} className="text-xs text-ink-mute">{new Date(event.occurred_at).toLocaleString()}</time></li>)}</ol>}
        {events && journeys.length === 0 && <p className="text-sm text-ink-mute">No journey-linked behavioural events are available in the current sample.</p>}
      </section>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number | null }) {
  return <div className="rounded border border-line bg-white p-4"><p className="text-xs font-semibold uppercase tracking-wide text-ink-mute">{label}</p><p className="mt-2 text-2xl font-semibold tabular-nums text-ink">{value === null ? '—' : value.toLocaleString()}</p></div>;
}

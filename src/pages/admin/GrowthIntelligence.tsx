import { useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';
import type { LeadRow } from '@/lib/crm';

// Internal first-release reporting foundation. No synthetic campaign or cost metrics.
type EventRow = { event_name: string; occurred_at: string };
export default function GrowthIntelligence({ leads }: { leads: LeadRow[] }) {
  const [events, setEvents] = useState<EventRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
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
  const counts = new Map<string,number>();
  events?.forEach(e => counts.set(e.event_name,(counts.get(e.event_name) ?? 0)+1));
  return <section className="grid gap-6">
    <h2 className="text-2xl font-semibold text-ink">Growth Intelligence</h2>
    <p className="text-sm text-ink-soft">Internal records only. Platform spend, campaign performance and creative attribution are not represented by these event counts.</p>
    <h3 className="font-semibold">1. Campaign Performance</h3><p>Platform-reported campaign metrics are not connected.</p>
    <h3 className="font-semibold">2. Motivation and Creative Performance</h3><p>Verified creative and motivation attribution is not available.</p>
    <h3 className="font-semibold">3. Funnel Progression</h3>
    {error && <p className="field-error">{error}</p>}
    {!events && !error && <p>Loading recorded events…</p>}
    {events && <><p>Latest {events.length} recorded events, grouped by event name. Not unique visitors or conversion rates.</p><ul>{[...counts].map(([name,count]) => <li key={name}>{name}: {count}</li>)}</ul></>}
    <h3 className="font-semibold">4. Individual Lead Profiles</h3>
    <ul>{leads.map(l => <li key={l.id}>{l.reference} — {l.status}</li>)}</ul>
    <h3 className="font-semibold">5. Individual Journey Timeline</h3>
    <p>Lead-linked journey timelines require verified attribution linkage; unlinked events are not assigned to a lead.</p>
  </section>;
}

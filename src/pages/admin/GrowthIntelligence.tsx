import { useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';
import type { LeadRow } from '@/lib/crm';

// Internal first-release reporting foundation. No synthetic campaign or cost metrics.
type EventRow = { event_name: string; occurred_at: string };
export default function GrowthIntelligence({ leads }: { leads: LeadRow[] }) {
  const [events, setEvents] = useState<EventRow[] | null>(null);
  const [selected,setSelected]=useState('');
  const [timeline,setTimeline]=useState<{from_status:string|null;to_status:string;created_at:string}[]>([]);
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
    {events && <><p>Latest {events.length} recorded events, grouped by event name. Not unique visitors or conversion rates.</p><ul>{[...counts].map(([name,count]) => <li key={name}>{name}: {count}</li>)}</ul></>}
    <h3 className="font-semibold">4. Individual Lead Profiles</h3>
    <ul>{leads.map(l => <li key={l.id}><button onClick={()=>setSelected(l.id)}>{l.reference} — {l.status}</button></li>)}</ul>
    <h3 className="font-semibold">5. Individual Journey Timeline</h3>
    <p>Lead status timeline only; anonymous events and unverified attribution are not linked.</p>{selected&&<ul>{timeline.map((t,i)=><li key={i}>{t.created_at}: {t.from_status??'Created'} → {t.to_status}</li>)}</ul>}
  </section>;
}

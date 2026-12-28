import { useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';
import type { ContactRow, LeadRow } from '@/lib/crm';
const stages = ['Qualified','Inspection scheduled','Inspected','Offer/negotiation','Transaction progressing','Closed-won','Closed-lost'] as const;
type Opportunity = { id: string; contact_id: string; lead_id: string | null; stage: string };
export default function OpportunityWorkflow({contacts,leads}:{contacts:ContactRow[];leads:LeadRow[]}) {
 const [rows,setRows]=useState<Opportunity[]>([]); const [contact,setContact]=useState(''); const [lead,setLead]=useState('');
 const [error,setError]=useState<string|null>(null); const [busy,setBusy]=useState(false);
 async function reload(){const q=await supabase.from('opportunities').select('id,contact_id,lead_id,stage');if(q.error)setError(q.error.message);else setRows(q.data??[]);}
 useEffect(()=>{void reload();},[]);
 async function create(){if(!contact||busy)return;setBusy(true);setError(null);const q=await supabase.rpc('create_opportunity',{p_contact:contact,p_lead:lead||null});if(q.error)setError(q.error.message);else{setLead('');await reload();}setBusy(false);}
 async function advance(row:Opportunity,next:string){if(busy)return;setBusy(true);setError(null);const q=await supabase.rpc('advance_opportunity',{p_id:row.id,p_expected:row.stage,p_next:next});if(q.error)setError(q.error.message);await reload();setBusy(false);}
 return <section className="grid gap-4"><h2 className="text-2xl font-semibold">Opportunities</h2><p>Explicit Admin-managed opportunities. Lead status does not automatically create or close an opportunity.</p>
 {error&&<p role="alert" className="field-error">{error}</p>}
 <label>Contact<select className="field-input" value={contact} onChange={e=>{setContact(e.target.value);setLead('');}}><option value="">Select contact</option>{contacts.map(c=><option key={c.id} value={c.id}>{c.full_name} — {c.id}</option>)}</select></label>
 <label>Related lead (optional)<select className="field-input" value={lead} onChange={e=>setLead(e.target.value)}><option value="">None</option>{leads.filter(l=>l.contact_id===contact).map(l=><option key={l.id} value={l.id}>{l.reference}</option>)}</select></label>
 <button type="button" className="btn-primary" disabled={!contact||busy} onClick={()=>void create()}>Create opportunity</button>
 {rows.map(row=>{const i=stages.findIndex(s=>s===row.stage);return <article key={row.id} className="border p-4"><p>{contacts.find(c=>c.id===row.contact_id)?.full_name??row.contact_id} — {row.stage}</p>{row.lead_id&&<p>Lead: {leads.find(l=>l.id===row.lead_id)?.reference??row.lead_id}</p>}{i>=0&&i<4&&<button disabled={busy} onClick={()=>void advance(row,stages[i+1])}>Advance to {stages[i+1]}</button>}{i>=0&&i<5&&<button disabled={busy} onClick={()=>void advance(row,'Closed-lost')}>Close lost</button>}</article>;})}
 </section>;
}

import {useEffect,useState} from 'react';
import {supabase} from '@/lib/auth';
import type {LeadRow} from '@/lib/crm';
type Staff={id:string;email:string}; type Task={id:string;lead_id:string;task:string;due_date:string|null;status:string};
export default function LeadFollowups({leads}:{leads:LeadRow[]}) {
 const [staff,setStaff]=useState<Staff[]>([]);const [tasks,setTasks]=useState<Task[]>([]);const [lead,setLead]=useState('');const [owner,setOwner]=useState('');const [action,setAction]=useState('');const [date,setDate]=useState('');const [error,setError]=useState<string|null>(null);const [busy,setBusy]=useState(false);
 async function load(){const [s,t]=await Promise.all([supabase.rpc('assignable_staff'),supabase.from('follow_up_tasks').select('id,lead_id,task,due_date,status').order('due_date')]);if(s.error||t.error)setError(s.error?.message??t.error?.message??'Could not load');else{setStaff(s.data??[]);setTasks(t.data??[]);}}
 useEffect(()=>{void load();},[]);
 async function create(){if(busy||!lead||!owner||!action.trim()||!date)return;setBusy(true);const q=await supabase.rpc('create_lead_followup',{p_lead:lead,p_staff:owner,p_action:action,p_due:date});if(q.error)setError(q.error.message);else{setAction('');await load();}setBusy(false);}
 async function complete(id:string){if(busy)return;setBusy(true);const q=await supabase.rpc('complete_lead_followup',{p_id:id});if(q.error)setError(q.error.message);await load();setBusy(false);}
 return <section className="mt-8 grid gap-5 rounded-sm border border-line bg-white p-6">
  <h2 className="text-2xl font-semibold text-ink">Lead follow-ups</h2>
  {error && <p role="alert" className="field-error">{error}</p>}
  <div className="grid gap-4 sm:grid-cols-2">
    <label><span className="field-label">Lead</span><select className="field-input" value={lead} onChange={e=>setLead(e.target.value)}><option value="">Select lead</option>{leads.map(l=><option key={l.id} value={l.id}>{l.reference}</option>)}</select></label>
    <label><span className="field-label">Staff</span><select className="field-input" value={owner} onChange={e=>setOwner(e.target.value)}><option value="">Select staff</option>{staff.map(s=><option key={s.id} value={s.id}>{s.email}</option>)}</select></label>
    <label><span className="field-label">Next action</span><input className="field-input" value={action} onChange={e=>setAction(e.target.value)}/></label>
    <label><span className="field-label">Due date</span><input className="field-input" type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
  </div>
  <button type="button" className="btn-primary" disabled={busy||!lead||!owner||!action.trim()||!date} onClick={()=>void create()}>Create follow-up</button>
  {tasks.map(t=><article className="rounded-sm border border-line p-4" key={t.id}><p>{leads.find(l=>l.id===t.lead_id)?.reference??t.lead_id} — {t.task} — {t.due_date??'No due date'}</p>{t.status==='open'?<button type="button" className="btn-ghost mt-3" disabled={busy} onClick={()=>void complete(t.id)}>Complete</button>:<p className="mt-2 text-ink-mute">{t.status}</p>}</article>)}
</section>;
}
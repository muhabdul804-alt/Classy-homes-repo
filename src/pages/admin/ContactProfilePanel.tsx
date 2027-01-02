import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';
import QualificationLeadActivity from './QualificationLeadActivity';

type ContactProfilePanelProps = {
  contact: {
    id: string;
    full_name: string;
    phone: string | null;
    email: string | null;
    preferred_contact_method?: string | null;
    created_at: string;
    merged_into?: string | null;
  };
  onClose: () => void;
};

type QualificationLead = {
  id: string;
  reference: string;
  source_type: string;
  source_record_id: string;
  purpose_id: string | null;
  service_context: string | null;
  lead_subtype: string | null;
  business_status: string | null;
  created_at: string;
};

type InspectionLead = {
  id: string;
  reference: string;
  source: string;
  status: string;
  development_code: string;
  created_at: string;
};

type Interaction = {
  id: string;
  lead_id: string | null;
  crm_lead_id: string | null;
  interaction_type: string;
  summary: string;
  created_at: string;
};

type FollowUp = {
  id: string;
  lead_id: string | null;
  crm_lead_id: string | null;
  task: string;
  due_date: string | null;
  status: string;
  created_at: string;
};

type AssociationEvent = {
  id: string;
  crm_lead_id: string;
  previous_contact_id: string | null;
  action: string;
  reason: string | null;
  created_at: string;
};

export default function ContactProfilePanel({ contact, onClose }: ContactProfilePanelProps) {
  const [qualificationLeads, setQualificationLeads] = useState<QualificationLead[]>([]);
  const [inspectionLeads, setInspectionLeads] = useState<InspectionLead[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [associations, setAssociations] = useState<AssociationEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    const [qualification, inspection, activity, tasks, history] = await Promise.all([
      supabase.from('crm_lead_records')
        .select('id,reference,source_type,source_record_id,purpose_id,service_context,lead_subtype,business_status,created_at')
        .eq('contact_id', contact.id).order('created_at', { ascending: false }),
      supabase.from('leads')
        .select('id,reference,source,status,development_code,created_at')
        .eq('contact_id', contact.id).order('created_at', { ascending: false }),
      supabase.from('interactions')
        .select('id,lead_id,crm_lead_id,interaction_type,summary,created_at')
        .eq('contact_id', contact.id).order('created_at', { ascending: false }).limit(100),
      supabase.from('follow_up_tasks')
        .select('id,lead_id,crm_lead_id,task,due_date,status,created_at')
        .eq('contact_id', contact.id).order('created_at', { ascending: false }).limit(100),
      supabase.from('crm_lead_contact_association_history')
        .select('id,crm_lead_id,previous_contact_id,action,reason,created_at')
        .eq('contact_id', contact.id).order('created_at', { ascending: false }).limit(50),
    ]);

    const nextErrors: string[] = [];
    if (qualification.error) nextErrors.push('Qualification leads could not be loaded.');
    if (inspection.error) nextErrors.push('De Rawlings leads could not be loaded.');
    if (activity.error) nextErrors.push('Interaction history could not be loaded.');
    if (tasks.error) nextErrors.push('Follow-up tasks could not be loaded.');
    if (history.error) nextErrors.push('Contact association history could not be loaded.');

    setQualificationLeads((qualification.data ?? []) as QualificationLead[]);
    setInspectionLeads((inspection.data ?? []) as InspectionLead[]);
    setInteractions((activity.data ?? []) as Interaction[]);
    setFollowUps((tasks.data ?? []) as FollowUp[]);
    setAssociations((history.data ?? []) as AssociationEvent[]);
    setErrors(nextErrors);
    setLoading(false);
  }, [contact.id]);

  useEffect(() => { void load(); }, [load]);

  const leadReference = (leadId: string | null, crmLeadId: string | null) =>
    crmLeadId ? qualificationLeads.find((lead) => lead.id === crmLeadId)?.reference ?? 'Qualification lead'
      : leadId ? inspectionLeads.find((lead) => lead.id === leadId)?.reference ?? 'De Rawlings lead' : 'Contact-level activity';
  const fmt = (value: string | null) => value ? new Date(value).toLocaleString() : 'Not scheduled';

  return (
    <section className="mt-5 rounded-sm border border-brand-blue/30 bg-white p-5" aria-labelledby="unified-contact-profile-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow">Unified customer record</p>
          <h3 id="unified-contact-profile-title" className="text-xl font-semibold text-ink">{contact.full_name}</h3>
          <p className="mt-1 text-sm text-ink-mute">
            {contact.phone || 'No phone'} · {contact.email || 'No email'} · Added {new Date(contact.created_at).toLocaleDateString()}
          </p>
          <p className="mt-1 text-xs text-ink-mute">
            Preferred channel: {contact.preferred_contact_method || 'Not specified'}
            {contact.merged_into ? ' · This record has been merged.' : ''}
          </p>
        </div>
        <button type="button" className="btn-ghost text-sm" onClick={onClose}>Close profile</button>
      </div>

      {errors.length > 0 && (
        <div role="alert" className="mt-4 rounded-sm border border-amber-300 bg-amber-50 p-3 text-sm text-ink">
          {errors.map((message) => <p key={message}>{message}</p>)}
          <button type="button" className="mt-2 text-brand-blue underline" onClick={() => void load()}>Retry profile loading</button>
        </div>
      )}

      {loading ? <p className="mt-5 text-sm text-ink-mute">Loading customer history…</p> : (
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <section className="space-y-3">
            <div>
              <h4 className="font-semibold text-ink">Qualification journeys</h4>
              <p className="text-xs text-ink-mute">Buyer, Seller and Contact enquiries linked by reviewed staff association.</p>
            </div>
            {qualificationLeads.length === 0 ? <p className="text-sm text-ink-soft">No qualification leads are associated with this contact.</p> : (
              <ul className="space-y-2">
                {qualificationLeads.map((lead) => (
                  <li key={lead.id} className="rounded-sm border border-line p-3 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-ink">{lead.reference}</span>
                      <span className="rounded-sm bg-ivory px-2 py-1 text-xs">{lead.source_type.replace(/_assessment$/, '').replace(/_/g, ' ')}</span>
                    </div>
                    <p className="mt-1 text-ink-soft">{lead.purpose_id || 'Purpose not assigned'} · {lead.service_context || 'Service context not recorded'}</p>
                    <p className="mt-1 text-xs text-ink-mute">
                      {lead.lead_subtype || 'No subtype'} · {lead.business_status || 'Business status not assigned'} · {fmt(lead.created_at)}
                    </p>
                    <p className="mt-1 break-all text-[11px] text-ink-mute">Source assessment: {lead.source_record_id}</p>
                    <QualificationLeadActivity contactId={contact.id} crmLeadId={lead.id} onDone={() => void load()} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-3">
            <div>
              <h4 className="font-semibold text-ink">De Rawlings / inspection journeys</h4>
              <p className="text-xs text-ink-mute">Existing eight-status inspection lead lifecycle, displayed without changing its statuses.</p>
            </div>
            {inspectionLeads.length === 0 ? <p className="text-sm text-ink-soft">No De Rawlings leads are associated with this contact.</p> : (
              <ul className="space-y-2">
                {inspectionLeads.map((lead) => (
                  <li key={lead.id} className="rounded-sm border border-line p-3 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-ink">{lead.reference}</span>
                      <span className="rounded-sm bg-ivory px-2 py-1 text-xs">{lead.status}</span>
                    </div>
                    <p className="mt-1 text-ink-soft">{lead.source} · {lead.development_code}</p>
                    <p className="mt-1 text-xs text-ink-mute">Received {fmt(lead.created_at)}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-3">
            <div>
              <h4 className="font-semibold text-ink">Interaction history</h4>
              <p className="text-xs text-ink-mute">Calls, WhatsApp, email, meetings, notes and inspections recorded against this contact.</p>
            </div>
            {interactions.length === 0 ? <p className="text-sm text-ink-soft">No interactions recorded.</p> : (
              <ul className="space-y-2">
                {interactions.map((item) => (
                  <li key={item.id} className="border-l-2 border-brand-blue/30 pl-3 text-sm">
                    <p className="font-medium text-ink">{item.interaction_type.toUpperCase()} · {fmt(item.created_at)}</p>
                    <p className="mt-1 text-ink-soft">{item.summary}</p>
                    <p className="mt-1 text-xs text-ink-mute">Linked to: {leadReference(item.lead_id, item.crm_lead_id)}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-3">
            <div>
              <h4 className="font-semibold text-ink">Follow-up tasks</h4>
              <p className="text-xs text-ink-mute">Existing contact-level tasks and tasks linked to De Rawlings leads.</p>
            </div>
            {followUps.length === 0 ? <p className="text-sm text-ink-soft">No follow-up tasks recorded.</p> : (
              <ul className="space-y-2">
                {followUps.map((task) => (
                  <li key={task.id} className="rounded-sm border border-line p-3 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-ink">{task.task}</span>
                      <span className="rounded-sm bg-ivory px-2 py-1 text-xs">{task.status}</span>
                    </div>
                    <p className="mt-1 text-xs text-ink-mute">Due: {task.due_date || 'Not scheduled'} · {fmt(task.created_at)}</p>
                    <p className="mt-1 text-xs text-ink-mute">Linked to: {leadReference(task.lead_id, task.crm_lead_id)}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-3 xl:col-span-2">
            <div>
              <h4 className="font-semibold text-ink">Contact association history</h4>
              <p className="text-xs text-ink-mute">Audit history for qualification-lead links to this shared contact.</p>
            </div>
            {associations.length === 0 ? <p className="text-sm text-ink-soft">No association changes recorded.</p> : (
              <ul className="grid gap-2 md:grid-cols-2">
                {associations.map((event) => (
                  <li key={event.id} className="rounded-sm border border-line p-3 text-xs">
                    <p className="font-medium text-ink">{event.action.replace(/_/g, ' ')} · {fmt(event.created_at)}</p>
                    <p className="mt-1 text-ink-mute">Qualification lead: {qualificationLeads.find((lead) => lead.id === event.crm_lead_id)?.reference || event.crm_lead_id}</p>
                    {event.previous_contact_id && <p className="mt-1 break-all text-ink-mute">Previous contact: {event.previous_contact_id}</p>}
                    {event.reason && <p className="mt-1 text-ink-soft">{event.reason}</p>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </section>
  );
}

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import RequireStaff from './RequireStaff';
import { useLeadRows, useInspectionRows } from '@/lib/crm';
import { checkCap } from '@/lib/capabilities';
import QualificationCRMTab from './QualificationCRMTab';
import ContactProfilePanel from './ContactProfilePanel';
import LeadStatusControl, { StatusBadge } from './LeadStatusControl';
import LeadQualificationDetails from './LeadQualificationDetails';
import LeadFollowups from './LeadFollowups';
import { ManualRegistrationForm, InteractionForm } from './StaffForms';
import InspectionReportForm from './InspectionReportForm';
import { usePageMeta } from '@/lib/seo';

// Manager workspace — the five approved quick actions only (SRC-005 lines
// 2566–2571). Admin-exclusive modules (Growth Intelligence, Campaign
// Intelligence, User Management, System Settings) are never shown here —
// hidden, not disabled. Every capability is re-checked server-side; this UI
// simply mirrors what the database will enforce.

type Panel = 'overview' | 'contacts' | 'leads' | 'inspections' | 'activity' | 'buyer-assessments' | 'seller-assessments' | 'contact-assessments';

function ManagerDashboard() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const [panel, setPanel] = useState<Panel>('overview');
  const { leads, error: leadErr, reload: reloadLeads } = useLeadRows();
  const { inspections, error: inspErr, reload: reloadInspections } = useInspectionRows();
  const [selectedInspection, setSelectedInspection] = useState<string | null>(null);
  const [reportCap, setReportCap] = useState<boolean | null>(null);
  const [advanceCap, setAdvanceCap] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const [report, advance] = await Promise.all([
        checkCap('inspection.report'),
        checkCap('lead.advance'),
      ]);
      setReportCap(report);
      setAdvanceCap(advance);
    })();
  }, []);

  const email = session?.user?.email ?? '';

  const navItems: Array<{ id: Panel; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'contacts', label: 'Contacts' },
    { id: 'leads', label: 'Leads & Enquiries' },
    { id: 'buyer-assessments', label: 'Buyer CRM' },
    { id: 'seller-assessments', label: 'Seller CRM' },
    { id: 'contact-assessments', label: 'Contact CRM' },
    { id: 'inspections', label: 'Inspection Records' },
    { id: 'activity', label: 'Activity History' },
  ];

  const newLeads = (leads ?? []).filter((l) => l.status === 'Request received');
  const followUp = (leads ?? []).filter((l) => l.status === 'Follow-up required');
  const upcoming = (inspections ?? []).filter((i) => i.scheduling_state === 'confirmed');
  const awaiting = (inspections ?? []).filter((i) => i.scheduling_state === 'requested');

  return (
    <main className="min-h-screen bg-ivory">
      <header className="bg-white border-b border-line">
        <div className="container-content py-5 flex items-center justify-between">
          <div>
            <p className="eyebrow">Manager Workspace</p>
            <h1 className="text-2xl font-semibold text-ink">Operational CRM</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-ink-mute">{email}</span>
            <button type="button" className="btn-ghost" onClick={async () => { await signOut(); navigate('/admin'); }}>
              Sign out
            </button>
          </div>
        </div>
        <nav aria-label="Workspace sections" className="container-content pb-3 flex flex-wrap gap-2">
          {navItems.map((n) => (
            <button
              key={n.id}
              type="button"
              aria-pressed={panel === n.id}
              className={`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue text-[14px] px-3 py-1.5 rounded-sm border ${
                panel === n.id ? 'bg-brand-blue text-white border-brand-blue' : 'bg-white text-ink border-line hover:bg-ivory'
              }`}
              onClick={() => setPanel(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="container-content py-8">
        {panel === 'overview' && (
          <section className="max-w-5xl">
            <h2 className="text-2xl font-semibold text-ink">Today at a glance</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard label="New leads" value={newLeads.length} />
              <SummaryCard label="Leads requiring follow-up" value={followUp.length} />
              <SummaryCard label="Upcoming confirmed inspections" value={upcoming.length} />
              <SummaryCard label="Inspections awaiting confirmation" value={awaiting.length} />
            </div>
            {advanceCap === false && (
              <p className="mt-4 text-[13px] text-ink-mute">
                Status changes you are not permitted to perform are hidden. Closing or reopening a lead
                requires Admin authority.
              </p>
            )}
          </section>
        )}

        {panel === 'buyer-assessments' && <QualificationCRMTab sourceType="buyer_assessment" title="Buyer" />}
        {panel === 'seller-assessments' && <QualificationCRMTab sourceType="seller_assessment" title="Seller" />}
        {panel === 'contact-assessments' && <QualificationCRMTab sourceType="contact_assessment" title="Contact" />}
        {panel === 'contacts' && <ManagerContacts />}

        {panel === 'leads' && (
          <section className="max-w-6xl">
            {leadErr && <p className="field-error">{leadErr}</p>}
            {leads && leads.length === 0 && <p className="text-ink-soft">No leads yet.</p>}
            <div className="grid gap-3">
              {leads?.map((l) => (
                <div key={l.id} className="bg-white border border-line rounded-sm p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-ink tabular-nums">{l.reference}</p>
                      <p className="text-[14px] text-ink-soft">{l.contact?.full_name ?? 'Unknown contact'} · {l.source}</p>
                    </div>
                    <StatusBadge status={l.status} />
                  </div>
                  {advanceCap === true && (
                    <div className="mt-3">
                      <LeadStatusControl leadId={l.id} currentStatus={l.status} onChanged={reloadLeads} />
                    </div>
                  )}
                  <LeadQualificationDetails leadId={l.id} />
                  <details className="mt-3">
                    <summary className="text-[13px] text-brand-blue cursor-pointer">Record interaction</summary>
                    <div className="mt-3">
                      <InteractionForm contactId={l.contact_id} leadId={l.id} onDone={reloadLeads} />
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </section>
        )}

        {panel === 'inspections' && (
          <section className="max-w-6xl">
            {inspErr && <p className="field-error">{inspErr}</p>}
            <div className="grid gap-3">
              {inspections?.map((i) => (
                <div key={i.id} className="bg-white border border-line rounded-sm p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium text-ink">
                        {i.scheduling_state === 'confirmed'
                          ? `Confirmed ${i.confirmed_date ?? ''} ${i.confirmed_time ?? ''}`
                          : `Requested ${i.requested_date ?? ''} ${i.requested_time ?? ''}`}
                      </p>
                      <p className="text-[13px] text-ink-soft">Lead {leads?.find((l) => l.id === i.lead_id)?.reference ?? i.lead_id.slice(0, 8)}</p>
                    </div>
                    <StatusBadge status={i.scheduling_state} />
                  </div>
                  {reportCap === true && i.scheduling_state === 'confirmed' && selectedInspection !== i.id && (
                    <button type="button" className="btn-ghost text-[13px] mt-3" onClick={() => setSelectedInspection(i.id)}>
                      Submit inspection report
                    </button>
                  )}
                  {selectedInspection === i.id && (
                    <div className="mt-4">
                      <InspectionReportForm
                        inspection={i}
                        onSubmitted={() => {
                          setSelectedInspection(null);
                          reloadInspections();
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
              {inspections && inspections.length === 0 && <p className="text-ink-soft">No inspections yet.</p>}
            </div>
          </section>
        )}

        {panel === 'leads' && <LeadFollowups leads={leads ?? []} />}
        {panel === 'activity' && <ManagerActivity />}
      </div>
    </main>
  );
}

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white border border-line rounded-sm p-5">
      <p className="text-[13px] font-semibold text-ink-mute uppercase tracking-wide">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-ink tabular-nums">{value}</p>
    </div>
  );
}

function ManagerContacts() {
  const [mode, setMode] = useState<'list' | 'add'>('list');
  const [contacts, setContacts] = useState<Array<{ id: string; full_name: string; phone: string | null; email: string | null; preferred_contact_method: string | null; created_at: string }> | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [canCreate, setCanCreate] = useState<boolean | null>(null);
  const [profileContactId, setProfileContactId] = useState<string | null>(null);

  const load = async () => {
    const { supabase } = await import('@/lib/auth');
    const { data, error: e } = await supabase
      .from('contacts')
      .select('id, full_name, phone, email, preferred_contact_method, created_at')
      .order('created_at', { ascending: false })
      .limit(100);
    if (e) setErr('Could not load contacts.');
    else setContacts(data ?? []);
  };

  useEffect(() => {
    void load();
    void Promise.all([checkCap('contact.create'), checkCap('lead.create')])
      .then(([contact, lead]) => setCanCreate(contact && lead));
  }, []);

  return (
    <section className="max-w-6xl">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-ink">Contacts</h2>
        {canCreate === true && (
          <button type="button" className="btn-ghost text-[14px]" onClick={() => setMode(mode === 'add' ? 'list' : 'add')}>
            {mode === 'add' ? 'Show list' : 'Add Customer'}
          </button>
        )}
      </div>
      {err && <p className="field-error mt-3">{err}</p>}
      {mode === 'add' && (
        <div className="mt-4 max-w-2xl">
          <ManualRegistrationForm onDone={() => { void load(); }} />
        </div>
      )}
      {mode === 'list' && (
        <div className="mt-4 overflow-x-auto bg-white border border-line rounded-sm">
          <table className="w-full text-left text-[15px]">
            <thead>
              <tr className="border-b border-line text-[13px] uppercase tracking-wide text-ink-mute">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Added</th>
                <th className="px-4 py-3">Profile</th>
              </tr>
            </thead>
            <tbody>
              {contacts?.map((c) => (
                <tr key={c.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium text-ink">{c.full_name}</td>
                  <td className="px-4 py-3 tabular-nums">{c.phone ?? '—'}</td>
                  <td className="px-4 py-3">{c.email ?? '—'}</td>
                  <td className="px-4 py-3">{new Date(c.created_at).toLocaleDateString()}</td>
                <td className="px-4 py-3"><button type="button" className="text-brand-blue underline" onClick={() => setProfileContactId(profileContactId === c.id ? null : c.id)}>{profileContactId === c.id ? "Close profile" : "Open profile"}</button></td>
                </tr>
              ))}
              {contacts && contacts.length === 0 && (
                <tr><td className="px-4 py-4 text-ink-soft" colSpan={5}>No contacts yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      {profileContactId && contacts?.find((contact) => contact.id === profileContactId) && (
        <ContactProfilePanel contact={contacts.find((contact) => contact.id === profileContactId)!} onClose={() => setProfileContactId(null)} />
      )}
    </section>
  );
}

function ManagerActivity() {
  const [rows, setRows] = useState<Array<{ id: string; interaction_type: string; summary: string; created_at: string }> | null>(null);
  useEffect(() => {
    (async () => {
      const { supabase } = await import('@/lib/auth');
      const { data } = await supabase
        .from('interactions')
        .select('id, interaction_type, summary, created_at')
        .order('created_at', { ascending: false })
        .limit(50);
      setRows(data ?? []);
    })();
  }, []);
  return (
    <section className="max-w-4xl">
      <h2 className="text-2xl font-semibold text-ink">Activity History</h2>
      {rows && rows.length === 0 && <p className="mt-3 text-ink-soft">No recorded activity yet.</p>}
      <ul className="mt-4 grid gap-2">
        {rows?.map((r) => (
          <li key={r.id} className="bg-white border border-line rounded-sm p-3 text-[14px]">
            <span className="text-ink-mute">{new Date(r.created_at).toLocaleString()} · {r.interaction_type}</span>
            <br />
            <span className="text-ink">{r.summary}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ManagerWorkspace() {
  usePageMeta({
    title: 'Manager Workspace',
    description: 'Classy Homes Manager Workspace. Restricted to authorised accounts.',
    path: '/admin/manager',
    noindex: true,
  });
  return (
    <RequireStaff>
      <ManagerDashboard />
    </RequireStaff>
  );
}

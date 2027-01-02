import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, useAuth } from '@/lib/auth';
import RequireStaff from './RequireStaff';
import { useLeadRows, useContactRows, useInspectionRows } from '@/lib/crm';
import { useCapabilities, checkCap } from '@/lib/capabilities';
import QualificationCRMTab from './QualificationCRMTab';
import ContactProfilePanel from './ContactProfilePanel';
import LeadStatusControl, { StatusBadge } from './LeadStatusControl';
import LeadQualificationDetails from './LeadQualificationDetails';
import LeadFollowups from './LeadFollowups';
import GrowthIntelligence from './GrowthIntelligence';
import OpportunityWorkflow from './OpportunityWorkflow';
import ContactResolution from './ContactResolution';
import { ManualRegistrationForm, InteractionForm } from './StaffForms';
import InspectionReportForm from './InspectionReportForm';
import { usePageMeta } from '@/lib/seo';

// Admin Control Center — the operational business tool. Admin sees every
// module: CRM, inspection scheduling and review, and the Admin-exclusive
// areas (allowlist/user management, attribution counts). Modules whose
// underlying workflows are not ready (Opportunities, Transactions, Referrals,
// email sending, full Campaign Intelligence) are not rendered as fake
// dashboards — they appear in "Not yet operational" with the honest reason.

type Panel = 'overview' | 'leads' | 'contacts' | 'inspections' | 'users' | 'health' | 'growth' | 'opportunities' | 'buyer-assessments' | 'seller-assessments' | 'contact-assessments';

function AdminDashboard() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const [panel, setPanel] = useState<Panel>('overview');
  const [profileContactId, setProfileContactId] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<string, number | null>>({});
  const { leads, error: leadErr, reload: reloadLeads } = useLeadRows();
  const { contacts, error: contactErr, reload: reloadContacts } = useContactRows();
  const { inspections, error: inspErr, reload: reloadInspections } = useInspectionRows();
  const caps = useCapabilities(['user.manage', 'inspection.review', 'lead.close', 'attribution.view']);
  const [selectedInspection, setSelectedInspection] = useState<string | null>(null);
  const [health, setHealth] = useState<Array<{ component: string; status: string; detail: string | null; checked_at: string }>>([]);

  useEffect(() => {
    (async () => {
      const [contactsQ, leadsQ, inspQ, eventsQ] = await Promise.all([
        supabase.from('contacts').select('id', { count: 'exact', head: true }),
        supabase.from('leads').select('id', { count: 'exact', head: true }),
        supabase.from('inspections').select('id', { count: 'exact', head: true }),
        supabase.from('tracking_events').select('id', { count: 'exact', head: true }),
      ]);
      setCounts({
        contacts: contactsQ.count,
        leads: leadsQ.count,
        inspections: inspQ.count,
        events: eventsQ.count,
      });
    })();
  }, [panel]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('system_health')
        .select('*')
        .order('checked_at', { ascending: false })
        .limit(20);
      setHealth(data ?? []);
    })();
  }, [panel]);

  const email = session?.user?.email ?? '';

  const navItems: Array<{ id: Panel; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'leads', label: 'Leads & Enquiries' },
    { id: 'buyer-assessments', label: 'Buyer CRM' },
    { id: 'seller-assessments', label: 'Seller CRM' },
    { id: 'contact-assessments', label: 'Contact CRM' },
    { id: 'contacts', label: 'Contacts Directory' },
    { id: 'opportunities', label: 'Opportunities' },
    { id: 'inspections', label: 'Inspections' },
    ...(caps['attribution.view'] === true ? [{ id: 'growth' as Panel, label: 'Growth Intelligence' }] : []),
    ...(caps['user.manage'] === true ? [{ id: 'users' as Panel, label: 'Users & Permissions' }] : []),
    { id: 'health', label: 'System Health' },
  ];

  return (
    <main className="min-h-screen bg-ivory">
      <header className="bg-white border-b border-line">
        <div className="container-content py-5 flex items-center justify-between">
          <div>
            <p className="eyebrow">Admin Control Center</p>
            <h1 className="text-2xl font-semibold text-ink">Operate</h1>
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
          <div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl">
              <Stat label="Contacts" value={counts.contacts} />
              <Stat label="Leads" value={counts.leads} />
              <Stat label="Inspections" value={counts.inspections} />
              <Stat label="Tracking events" value={counts.events} />
            </div>
            <section className="mt-10 grid gap-6 lg:grid-cols-2 max-w-5xl">
              <div className="bg-white border border-line rounded-sm p-6">
                <h2 className="text-xl font-semibold text-ink">Register manually sourced customer</h2>
                <p className="mt-1 text-[13px] text-ink-mute">For walk-in, phone, WhatsApp, referral or direct-introduction contacts.</p>
                <div className="mt-4">
                  <ManualRegistrationForm onDone={reloadLeads} />
                </div>
              </div>
              <div className="bg-white border border-line rounded-sm p-6">
                <h2 className="text-xl font-semibold text-ink">Not yet operational</h2>
                <p className="mt-1 text-[13px] text-ink-mute">Honest state — these are not decorative dashboards.</p>
                <ul className="mt-3 list-disc pl-5 text-ink-soft text-[15px] space-y-1">
                  <li>Opportunities &amp; Transactions — unapproved commercial workflows stay dormant.</li>
                  <li>Email sending — awaiting Resend credentials and approved body copy.</li>
                  <li>Campaign Intelligence — attribution views pending the Growth Intelligence surfaces.</li>
                  <li>Referrals — root homepage scope is in the remaining-website register.</li>
                </ul>
              </div>
            </section>
          </div>
        )}

        {panel === 'buyer-assessments' && <QualificationCRMTab sourceType="buyer_assessment" title="Buyer" />}
        {panel === 'seller-assessments' && <QualificationCRMTab sourceType="seller_assessment" title="Seller" />}
        {panel === 'contact-assessments' && <QualificationCRMTab sourceType="contact_assessment" title="Contact" />}
        {panel === 'opportunities' && <OpportunityWorkflow contacts={contacts ?? []} leads={leads ?? []} />}
        {panel === 'growth' && caps['attribution.view'] === true && <GrowthIntelligence leads={leads ?? []} />}
        {panel === 'leads' && (
          <section className="max-w-6xl">
            {leadErr && <p className="field-error">{leadErr}</p>}
            <h2 className="text-2xl font-semibold text-ink">Leads &amp; Enquiries — eight-status lifecycle</h2>
            {leads && leads.length === 0 && <p className="mt-3 text-ink-soft">No leads yet.</p>}
            <div className="mt-4 grid gap-3">
              {leads?.map((l) => (
                <div key={l.id} className="bg-white border border-line rounded-sm p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-ink tabular-nums">{l.reference}</p>
                      <p className="text-[14px] text-ink-soft">
                        {l.contact?.full_name ?? 'Unknown contact'} · {l.source} · received {new Date(l.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <StatusBadge status={l.status} />
                  </div>
                  <div className="mt-3">
                    <LeadStatusControl leadId={l.id} currentStatus={l.status} onChanged={reloadLeads} />
                  </div>
                  <LeadQualificationDetails leadId={l.id} />
                  <details className="mt-3">
                    <summary className="text-[13px] text-brand-blue cursor-pointer">Customer timeline</summary>
                    <LeadTimeline leadId={l.id} contactId={l.contact_id} reloadLead={reloadLeads} />
                  </details>
                </div>
              ))}
            </div>
          </section>
        )}

        {panel === 'contacts' && (
          <section className="max-w-6xl">
            {contactErr && <p className="field-error">{contactErr}</p>}
            <h2 className="text-2xl font-semibold text-ink">Contacts directory</h2>
              <div className="mt-6 max-w-2xl">
                <ManualRegistrationForm onDone={reloadContacts} />
              </div>
            <div className="mt-6 overflow-x-auto bg-white border border-line rounded-sm">
              <table className="w-full text-left text-[15px]">
                <thead>
                  <tr className="border-b border-line text-[13px] uppercase tracking-wide text-ink-mute">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Preferred channel</th>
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
                      <td className="px-4 py-3">{c.preferred_contact_method ?? '—'}</td>
                      <td className="px-4 py-3">{new Date(c.created_at).toLocaleDateString()}</td>
                      <td className="px-4 py-3"><button type="button" className="text-brand-blue underline" onClick={() => setProfileContactId(profileContactId === c.id ? null : c.id)}>{profileContactId === c.id ? "Close profile" : "Open profile"}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {contacts && contacts.length === 0 && (
                <p className="px-4 py-4 text-ink-soft">No contacts yet.</p>
              )}
            </div>
            {profileContactId && contacts?.find((contact) => contact.id === profileContactId) && (
              <ContactProfilePanel contact={contacts.find((contact) => contact.id === profileContactId)!} onClose={() => setProfileContactId(null)} />
            )}
            {caps['contact.merge'] === true && <ContactResolution contacts={contacts ?? []} onDone={reloadContacts} />}
            {caps['contact.merge'] === true && (
              <p className="mt-3 text-[13px] text-ink-mute">
                Identity merging is deliberately not offered as a one-click action: candidate matches are
                reviewed by Admin and merges require the approved resolution workflow.
              </p>
            )}
          </section>
        )}

        {panel === 'leads' && <LeadFollowups leads={leads ?? []} />}
        {panel === 'inspections' && (
          <section className="max-w-6xl">
            {inspErr && <p className="field-error">{inspErr}</p>}
            <h2 className="text-2xl font-semibold text-ink">Inspections — scheduling and reporting</h2>
            <div className="mt-4 grid gap-3">
              {inspections?.map((i) => (
                <div key={i.id} className="bg-white border border-line rounded-sm p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium text-ink">
                        Requested {i.requested_date ?? '—'} {i.requested_time ?? ''}
                      </p>
                      <p className="text-[13px] text-ink-soft">Lead {leads?.find((l) => l.id === i.lead_id)?.reference ?? i.lead_id.slice(0, 8)}</p>
                    </div>
                    <StatusBadge status={i.scheduling_state} />
                  </div>
                  <div className="mt-3">
                    {i.scheduling_state === 'requested' && (
                      <ConfirmInline
                        onConfirm={async (date, time) => {
                          const { confirmInspection } = await import('@/lib/crm');
                          const err = await confirmInspection(i.id, date, time);
                          reloadInspections();
                          return err;
                        }}
                      />
                    )}
                    {i.scheduling_state === 'confirmed' && selectedInspection !== i.id && (
                      <button
                        type="button"
                        className="btn-ghost text-[13px]"
                        onClick={async () => {
                          if (await checkCap('inspection.report')) setSelectedInspection(i.id);
                        }}
                      >
                        Submit inspection report
                      </button>
                    )}
                  </div>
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

        {panel === 'users' && <UsersPanel />}

        {panel === 'health' && (
          <section className="max-w-4xl">
            <h2 className="text-2xl font-semibold text-ink">System Health</h2>
            {health.length === 0 && <p className="mt-3 text-ink-soft">No health records recorded yet.</p>}
            <div className="mt-4 grid gap-2">
              {health.map((h) => (
                <div key={`${h.component}-${h.checked_at}`} className="bg-white border border-line rounded-sm p-4 flex justify-between">
                  <div>
                    <p className="font-medium text-ink">{h.component}</p>
                    {h.detail && <p className="text-[13px] text-ink-mute">{h.detail}</p>}
                  </div>
                  <span className="text-[13px] text-ink-soft">{h.status}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function LeadTimeline({ leadId, contactId, reloadLead }: { leadId: string; contactId: string; reloadLead: () => void }) {
  const [rows, setRows] = useState<Array<{ id: string; interaction_type: string; summary: string; created_at: string }> | null>(null);
  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('interactions')
        .select('id, interaction_type, summary, created_at')
        .eq('lead_id', leadId)
        .order('created_at', { ascending: false });
      setRows(data ?? []);
    })();
  }, [leadId]);

  return (
    <div className="mt-3 grid gap-4">
      {rows && rows.length > 0 && (
        <ul className="grid gap-2">
          {rows.map((r) => (
            <li key={r.id} className="text-[14px] text-ink-soft border-l-2 border-line pl-3">
              <span className="text-ink-mute">{new Date(r.created_at).toLocaleString()} · {r.interaction_type}</span>
              <br />
              {r.summary}
            </li>
          ))}
        </ul>
      )}
      {(!rows || rows.length === 0) && <p className="text-[13px] text-ink-mute">No recorded interactions yet.</p>}
      <InteractionForm contactId={contactId} leadId={leadId} onDone={reloadLead} />
    </div>
  );
}

function ConfirmInline({ onConfirm }: { onConfirm: (date: string, time: string) => Promise<string | null> }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="flex flex-wrap items-end gap-2">
      <label className="grid gap-1">
        <span className="field-label text-[12px]">Confirmed date</span>
        <input className="field-input text-[14px]" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label className="grid gap-1">
        <span className="field-label text-[12px]">Confirmed time</span>
        <input className="field-input text-[14px]" value={time} onChange={(e) => setTime(e.target.value)} placeholder="e.g. 2:00 PM" />
      </label>
      <button
        type="button"
        className="btn-primary text-[13px]"
        disabled={busy || !date || !time.trim()}
        onClick={async () => {
          if (busy) return;
          setBusy(true);
          setError(null);
          try {
            setError(await onConfirm(date, time.trim()));
          } catch {
            setError('Could not confirm the inspection.');
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? 'Confirming...' : 'Confirm inspection'}
      </button>
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
}

function UsersPanel() {
  const [rows, setRows] = useState<Array<{ email: string; role_id: string; provisioned_at: string | null; created_at: string }> | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data, error: e } = await supabase
        .from('authorized_accounts')
        .select('email, role_id, provisioned_at, created_at')
        .order('created_at', { ascending: false });
      if (e) setErr('The allowlist could not be read with this account.');
      else setRows(data ?? []);
    })();
  }, []);

  return (
    <section className="max-w-4xl">
      <h2 className="text-2xl font-semibold text-ink">Users &amp; Permissions</h2>
      <p className="mt-2 text-[13px] text-ink-mute">
        Account provisioning happens out of band: an Admin creates the auth user, then allowlists the
        exact email here. No self-registration exists anywhere in the system.
      </p>
      {err && <p className="field-error mt-3">{err}</p>}
      {rows && (
        <div className="mt-4 overflow-x-auto bg-white border border-line rounded-sm">
          <table className="w-full text-left text-[15px]">
            <thead>
              <tr className="border-b border-line text-[13px] uppercase tracking-wide text-ink-mute">
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Active</th>
                <th className="px-4 py-3">Added</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.email} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">{r.email}</td>
                  <td className="px-4 py-3">{r.role_id}</td>
                  <td className="px-4 py-3">{r.provisioned_at ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-3">{new Date(r.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td className="px-4 py-4 text-ink-soft" colSpan={4}>Allowlist is empty — no accounts provisioned yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number | null | undefined }) {
  return (
    <div className="bg-white border border-line rounded-sm p-5">
      <p className="text-[13px] font-semibold text-ink-mute uppercase tracking-wide">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-ink tabular-nums">
        {value === null || value === undefined ? '—' : value.toLocaleString()}
      </p>
    </div>
  );
}

function AdminGate() {
  const { session, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      if (loading) return;
      if (!session) {
        navigate('/admin', { replace: true });
        return;
      }
      setIsAdmin(await checkCap('user.manage'));
    })();
  }, [session, loading, navigate]);

  if (loading || isAdmin === null) {
    return (
      <main className="min-h-screen bg-ivory flex items-center justify-center">
        <p className="text-ink-mute">Checking your session...</p>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center px-6">
          <p className="eyebrow">Not authorised</p>
          <p className="mt-3 text-ink-soft">This account does not have Admin capabilities.</p>
          <button type="button" className="btn-ghost mt-6" onClick={async () => { await signOut(); navigate('/admin'); }}>
            Sign out
          </button>
        </div>
      </main>
    );
  }

  return <AdminDashboard />;
}

export default function AdminControlCenter() {
  usePageMeta({
    title: 'Admin Control Center',
    description: 'Classy Homes Admin Control Center. Restricted to authorised accounts.',
    path: '/admin/control-center',
    noindex: true,
  });
  return (
    <RequireStaff>
      <AdminGate />
    </RequireStaff>
  );
}

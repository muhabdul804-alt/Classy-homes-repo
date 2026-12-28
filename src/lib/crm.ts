// Shared staff-facing data hooks for the CRM workspaces.

import { useCallback, useEffect, useState } from 'react';
import { supabase } from './auth';

export interface ContactRow {
  id: string;
  full_name: string;
  phone: string | null;
  email: string | null;
  preferred_contact_method: string | null;
  notes: string | null;
  created_at: string;
}

export interface LeadRow {
  id: string;
  reference: string;
  status: string;
  source: string;
  preferred_date: string | null;
  preferred_time: string | null;
  development_code: string;
  created_at: string;
  contact_id: string;
  contact?: ContactRow;
}

export interface InspectionRow {
  id: string;
  lead_id: string;
  scheduling_state: string;
  requested_date: string | null;
  requested_time: string | null;
  confirmed_date: string | null;
  confirmed_time: string | null;
  note: string | null;
  created_at: string;
}

export interface InteractionRow {
  id: string;
  contact_id: string;
  lead_id: string | null;
  interaction_type: string;
  summary: string;
  created_at: string;
}

export function useLeadRows() {
  const [leads, setLeads] = useState<LeadRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    const { data, error: err } = await supabase
      .from('leads')
      .select('*, contact:contacts(*)')
      .order('created_at', { ascending: false })
      .limit(100);
    if (err) {
      setError('Could not load leads.');
      setLeads([]);
    } else {
      setError(null);
      setLeads((data ?? []) as unknown as LeadRow[]);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { leads, error, reload };
}

export function useContactRows() {
  const [contacts, setContacts] = useState<ContactRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    const { data, error: err } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);
    if (err) {
      setError('Could not load contacts.');
      setContacts([]);
    } else {
      setError(null);
      setContacts(data ?? []);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { contacts, error, reload };
}

export function useInspectionRows() {
  const [inspections, setInspections] = useState<InspectionRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    const { data, error: err } = await supabase
      .from('inspections')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
    if (err) {
      setError('Could not load inspections.');
      setInspections([]);
    } else {
      setError(null);
      setInspections(data ?? []);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { inspections, error, reload };
}

export function useInteractionsForLead(leadId: string | null) {
  const [rows, setRows] = useState<InteractionRow[] | null>(null);

  useEffect(() => {
    if (!leadId) {
      setRows([]);
      return;
    }
    (async () => {
      const { data } = await supabase
        .from('interactions')
        .select('*')
        .eq('lead_id', leadId)
        .order('created_at', { ascending: false });
      setRows(data ?? []);
    })();
  }, [leadId]);

  return rows;
}

export async function setLeadStatus(
  leadId: string,
  expectedStatus: string,
  next: string
): Promise<string | null> {
  // Compare-and-set: do not overwrite a status changed by another staff member.
  // The database still enforces the legal transition and capability rules.
  const { data, error } = await supabase
    .from('leads')
    .update({ status: next })
    .eq('id', leadId)
    .eq('status', expectedStatus)
    .select('id')
    .maybeSingle();
  if (error) return error.message;
  return data ? null : 'The lead status changed or is no longer available. Refresh and try again.';
}

export async function confirmInspection(
  inspectionId: string,
  date: string,
  time: string
): Promise<string | null> {
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData.session?.user?.id ?? null;
  const { error } = await supabase
    .from('inspections')
    .update({
      scheduling_state: 'confirmed',
      confirmed_date: date,
      confirmed_time: time,
      confirmed_at: new Date().toISOString(),
      confirmed_by: userId,
    })
    .eq('id', inspectionId)
    .eq('scheduling_state', 'requested')
    .select('id')
    .maybeSingle();
  if (error) return error.message;
  return data ? null : 'The inspection changed or is no longer available. Refresh and try again.';
}

export async function registerManualLead(input: {
  fullName: string;
  phone: string;
  email: string | null;
  preferredContactMethod: string | null;
  enquiryMessage: string | null;
  preferredDate: string | null;
  preferredTime: string | null;
}): Promise<{ reference?: string; error?: string }> {
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData.session?.user?.id ?? null;

  // Staff path: contact + lead + enquiry + inspection created directly under
  // the staff member's own capabilities (RLS-enforced). Contact first, then
  // the lead with source 'Manual registration'.
  const { data: contact, error: contactErr } = await supabase
    .from('contacts')
    .insert({
      full_name: input.fullName,
      phone: input.phone,
      email: input.email,
      preferred_contact_method: input.preferredContactMethod,
      notes: null,
      created_by: userId,
    })
    .select('id')
    .maybeSingle();
  if (contactErr || !contact) return { error: contactErr?.message ?? 'Could not create contact' };

  const { data: lead, error: leadErr } = await supabase
    .from('leads')
    .insert({
      contact_id: contact.id,
      source: 'Manual registration',
      preferred_date: input.preferredDate,
      preferred_time: input.preferredTime,
      created_by: userId,
    })
    .select('id, reference')
    .maybeSingle();
  if (leadErr || !lead) return { error: leadErr?.message ?? 'Could not create lead' };

  const { error: enquiryErr } = await supabase.from('enquiries').insert({
    lead_id: lead.id,
    channel: 'manual',
    message: input.enquiryMessage,
  });
  if (enquiryErr) return { error: enquiryErr.message };

  if (input.preferredDate) {
    const { error: inspErr } = await supabase.from('inspections').insert({
      lead_id: lead.id,
      scheduling_state: 'requested',
      requested_date: input.preferredDate,
      requested_time: input.preferredTime,
    });
    if (inspErr) return { error: inspErr.message };
  }

  return { reference: lead.reference };
}

export async function recordInteraction(input: {
  contactId: string;
  leadId: string | null;
  interactionType: string;
  summary: string;
}): Promise<string | null> {
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData.session?.user?.id ?? null;
  const { error } = await supabase.from('interactions').insert({
    contact_id: input.contactId,
    lead_id: input.leadId,
    interaction_type: input.interactionType,
    summary: input.summary,
    recorded_by: userId,
  });
  return error ? error.message : null;
}

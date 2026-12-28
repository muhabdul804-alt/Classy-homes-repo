import { supabase } from './auth';

// Client wrappers for the Phase 11 SECURITY DEFINER report functions. The
// database re-checks every capability; these wrappers only surface errors.

export interface ReportEntryInput {
  stage: number;
  field_key: string;
  field_value: string;
  classification: 'customer_statement' | 'manager_observation' | 'manager_assessment';
}

export async function submitInspectionReportClient(input: {
  inspectionId: string;
  entries: ReportEntryInput[];
  operationalOutcome: string;
  leadNote: string | null;
}): Promise<{ report_id?: string; report_version?: number; inspection_state?: string; error?: string }> {
  const { data, error } = await supabase.rpc('submit_inspection_report', {
    p_inspection_id: input.inspectionId,
    p_stage_entries: input.entries,
    p_operational_outcome: input.operationalOutcome,
    p_lead_note: input.leadNote,
  });
  if (error) return { error: error.message };
  const result = (data ?? {}) as {
    report_id?: string;
    report_version?: number;
    inspection_state?: string;
  };
  return result;
}

export async function amendInspectionReportClient(input: {
  reportId: string;
  amendmentNote: string;
  entries: ReportEntryInput[] | null;
}): Promise<{ report_id?: string; report_version?: number; error?: string }> {
  const { data, error } = await supabase.rpc('amend_inspection_report', {
    p_report_id: input.reportId,
    p_amendment_note: input.amendmentNote,
    p_entries: input.entries,
  });
  if (error) return { error: error.message };
  return (data ?? {}) as { report_id?: string; report_version?: number };
}

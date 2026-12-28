// Admin-only quick-create actions. The approved documents define the five
// Manager quick actions verbatim (Add Customer, Register Lead, Record
// Interaction, Submit Inspection Report, Update Lead Outcome — SRC-005 lines
// 2566–2571) and require the Manager set to be reconciled against "seven
// previously approved global Admin quick-create actions" (SRC-005 line 3389).
// The seven-action Admin list is NOT defined in any archived document, so it
// is recorded as an unresolved decision (P-001 family) and NOT invented here.
// Admin receives everything the Manager receives plus its own exclusive
// modules (Users & Permissions, attribution views) per DOC-005 Phase 11.

export const MANAGER_QUICK_ACTIONS = [
  { label: 'Add Customer', cap: 'contact.create' },
  { label: 'Register Lead', cap: 'lead.create' },
  { label: 'Record Interaction', cap: 'interaction.record' },
  { label: 'Submit Inspection Report', cap: 'inspection.report' },
  { label: 'Update Lead Outcome', cap: 'lead.advance' },
] as const;

export const ADMIN_ONLY_CAPS = [
  'lead.close',
  'contact.merge',
  'inspection.review',
  'attribution.view',
  'user.manage',
] as const;

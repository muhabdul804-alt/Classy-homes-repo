// Lead lifecycle domain logic — the eight approved statuses, the legal
// transitions between them (verbatim from the database constraint), and which
// transitions a Manager may initiate versus which require Admin authority.

export const LEAD_STATUSES = [
  'Request received',
  'Awaiting team confirmation',
  'Inspection confirmed',
  'Inspection completed',
  'Follow-up required',
  'Opportunity progressing',
  'Closed-won',
  'Closed-lost',
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

// Verbatim from lead_transition_legal() in the database (migration 0002).
const LEGAL_TRANSITIONS: ReadonlyArray<readonly [LeadStatus, LeadStatus]> = [
  ['Request received', 'Awaiting team confirmation'],
  ['Awaiting team confirmation', 'Inspection confirmed'],
  ['Awaiting team confirmation', 'Follow-up required'],
  ['Awaiting team confirmation', 'Closed-lost'],
  ['Inspection confirmed', 'Inspection completed'],
  ['Inspection confirmed', 'Follow-up required'],
  ['Inspection confirmed', 'Closed-lost'],
  ['Inspection completed', 'Follow-up required'],
  ['Inspection completed', 'Opportunity progressing'],
  ['Inspection completed', 'Closed-lost'],
  ['Follow-up required', 'Opportunity progressing'],
  ['Follow-up required', 'Inspection confirmed'],
  ['Follow-up required', 'Closed-lost'],
  ['Opportunity progressing', 'Closed-won'],
  ['Opportunity progressing', 'Closed-lost'],
  ['Opportunity progressing', 'Follow-up required'],
  ['Closed-won', 'Opportunity progressing'],
  ['Closed-lost', 'Opportunity progressing'],
  ['Closed-lost', 'Follow-up required'],
];

export function isLegalTransition(from: LeadStatus, to: LeadStatus): boolean {
  return LEGAL_TRANSITIONS.some(([f, t]) => f === from && t === to);
}

// Closing or reopening a lead (Closed-won / Closed-lost in either direction)
// requires lead.close — Admin only. All other advances require lead.advance.
export function requiresCloseCap(to: LeadStatus, from: LeadStatus): boolean {
  const closed = (s: LeadStatus) => s === 'Closed-won' || s === 'Closed-lost';
  return closed(to) || closed(from);
}

export function nextStatuses(from: LeadStatus): LeadStatus[] {
  return LEAD_STATUSES.filter(
    (s) => s !== from && isLegalTransition(from, s)
  );
}

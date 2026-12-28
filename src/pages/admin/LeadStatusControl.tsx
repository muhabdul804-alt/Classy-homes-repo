import { useEffect, useState } from 'react';
import {
  LEAD_STATUSES,
  nextStatuses,
  requiresCloseCap,
  type LeadStatus,
} from '@/lib/leadStatus';
import { setLeadStatus } from '@/lib/crm';
import { checkCap } from '@/lib/capabilities';

// Lead lifecycle panel: shows a lead's status and offers exactly the legal
// next statuses. Whether the signed-in staff member may perform a closing/
// reopening transition is checked against has_cap('lead.close') — the database
// trigger is the real boundary; this keeps the UI from offering options that
// would fail.

export default function LeadStatusControl({
  leadId,
  currentStatus,
  onChanged,
}: {
  leadId: string;
  currentStatus: string;
  onChanged: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const options = nextStatuses(currentStatus as LeadStatus);
  const [advanceCap, setAdvanceCap] = useState<boolean | null>(null);
  const [closeCap, setCloseCap] = useState<boolean | null>(null);
  useEffect(() => {
    let active = true;
    void Promise.all([checkCap('lead.advance'), checkCap('lead.close')]).then(([advance, close]) => {
      if (active) {
        setAdvanceCap(advance);
        setCloseCap(close);
      }
    });
    return () => { active = false; };
  }, []);

  const apply = async (next: LeadStatus) => {
    setBusy(true);
    setError(null);
    const err = await setLeadStatus(leadId, currentStatus, next);
    setBusy(false);
    if (err) {
      setError(err);
      onChanged();
      return;
    }
    onChanged();
  };

  return (
    <div>
      <p className="text-[13px] text-ink-mute">
        Current status: <span className="font-semibold text-ink">{currentStatus}</span>
      </p>
      {options.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {options.map((s) => {
            const needsClose = requiresCloseCap(s, currentStatus as LeadStatus);
            const allowed = needsClose ? closeCap === true : advanceCap === true || closeCap === true;
            return (
              <button
                key={s}
                type="button"
                className="btn-ghost text-[13px]"
                disabled={busy || !allowed}
                onClick={() => void apply(s)}
              >
                {s}
                {needsClose && !allowed ? ' (Admin only)' : ''}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="mt-2 text-[13px] text-ink-mute">No further approved transitions from this status.</p>
      )}
      {error && <p className="field-error mt-2">{error}</p>}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const closed = status === 'Closed-won' || status === 'Closed-lost';
  return (
    <span
      className={
        closed
          ? 'inline-block px-2 py-0.5 text-[12px] rounded-sm bg-brand-red/10 text-brand-red'
          : 'inline-block px-2 py-0.5 text-[12px] rounded-sm bg-brand-blue/10 text-brand-blue'
      }
    >
      {status}
    </span>
  );
}

export { LEAD_STATUSES };

import { useEffect, useState } from 'react';
import { supabase } from './auth';

// Server-truth capability check: every gate calls has_cap() — a SECURITY
// DEFINER database function reading the allowlist and capability tables.
// UI hiding here is convenience only; the real boundary is the database
// (RLS policies + SECURITY DEFINER functions reject without the capability).

export function useCapabilities(caps: string[]): Record<string, boolean | null> {
  const [state, setState] = useState<Record<string, boolean | null>>(
    () => Object.fromEntries(caps.map((c) => [c, null]))
  );
  const [key, setKey] = useState(caps.join(','));

  useEffect(() => {
    const k = caps.join(',');
    if (k !== key) setKey(k);
    let cancelled = false;
    (async () => {
      const results = await Promise.all(
        caps.map(async (cap) => {
          const { data, error } = await supabase.rpc('has_cap', { cap });
          return [cap, !error && data === true] as const;
        })
      );
      if (!cancelled) setState(Object.fromEntries(results));
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}

export async function checkCap(cap: string): Promise<boolean> {
  const { data, error } = await supabase.rpc('has_cap', { cap });
  return !error && data === true;
}

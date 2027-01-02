import { useEffect, useState } from 'react';
import { getConsent, setConsent, type ConsentState } from '@/lib/tracking';

const VERSION = 'CH-PRIVACY-001-v1.0-draft';
const blank: ConsentState = { analytics: false, marketing: false, version: VERSION, decidedAt: '' };

export default function ConsentManager() {
  const [open, setOpen] = useState(false);
  const [preferences, setPreferences] = useState<ConsentState>(blank);
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    const saved = getConsent();
    if (!saved.decidedAt) setOpen(true);
    else setPreferences(saved);
    const handler = () => { setPreferences(getConsent()); setOpen(true); setShowPreferences(true); };
    window.addEventListener('ch:open-consent', handler);
    return () => window.removeEventListener('ch:open-consent', handler);
  }, []);

  function save(next: ConsentState) {
    const value = { ...next, version: VERSION, decidedAt: new Date().toISOString() };
    setConsent(value);
    setPreferences(value);
    setOpen(false);
    setShowPreferences(false);
  }

  if (!open) return null;
  return <div className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl border border-line bg-white p-5 shadow-2xl sm:inset-x-6 sm:bottom-6" role="region" aria-label="Privacy and cookie preferences">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="max-w-2xl">
        <h2 id="consent-title" className="text-xl font-semibold">Your privacy choices</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">Classy Homes uses necessary browser storage to operate this website. With your permission, we also use optional analytics to understand website activity and improve the experience. You can change your choices at any time in Cookie settings. Read our <a className="underline" href="/privacy-policy">Privacy Policy</a>.</p>
      </div>
      <button type="button" aria-label="Close privacy choices" className="text-xl" onClick={() => setOpen(false)}>×</button>
    </div>
    {showPreferences && <div className="mt-4 space-y-3 border-y border-line py-4 text-sm">
      <label className="flex items-start justify-between gap-4"><span><strong>Necessary storage</strong><span className="block text-ink-soft">Required for core website functions and your saved privacy choices. Always active.</span></span><input type="checkbox" checked disabled aria-label="Necessary storage always active" /></label>
      <label className="flex items-start justify-between gap-4"><span><strong>Analytics</strong><span className="block text-ink-soft">Allows privacy-conscious measurement of website journeys and interactions.</span></span><input type="checkbox" checked={preferences.analytics} onChange={e => setPreferences(p => ({...p,analytics:e.target.checked}))} /></label>
      <label className="flex items-start justify-between gap-4"><span><strong>Advertising and marketing</strong><span className="block text-ink-soft">Allows optional advertising measurement or marketing technologies if they are introduced.</span></span><input type="checkbox" checked={preferences.marketing} onChange={e => setPreferences(p => ({...p,marketing:e.target.checked}))} /></label>
    </div>}
    <div className="mt-4 flex flex-wrap gap-2">
      <button type="button" className="btn bg-[#991b1b] text-white hover:bg-[#7f1d1d] px-6 py-3" onClick={() => save({...preferences,analytics:true,marketing:true})}>Accept optional</button>
      <button type="button" className="btn border border-[#374151] bg-white text-[#111827] hover:bg-[#f3f4f6] px-6 py-3" onClick={() => save({...preferences,analytics:false,marketing:false})}>Reject optional</button>
      {!showPreferences && <button type="button" className="btn border border-[#374151] bg-white text-[#111827] hover:bg-[#f3f4f6] px-6 py-3" onClick={() => setShowPreferences(true)}>Manage preferences</button>}
      {showPreferences && <button type="button" className="btn border border-[#374151] bg-white text-[#111827] hover:bg-[#f3f4f6] px-6 py-3" onClick={() => save(preferences)}>Save choices</button>}
    </div>
  </div>;
}

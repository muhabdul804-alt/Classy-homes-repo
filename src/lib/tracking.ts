// Journey + attribution tracking client.
// Sends zero-PII events to the track-event edge function. No names, phones,
// emails or form answers ever enter this module (D-019 three-way separation).

import { supabase } from './auth';

const VISITOR_KEY_STORAGE = 'ch_visitor_key';
const JOURNEY_KEY_STORAGE = 'ch_journey_key';
const SESSION_KEY_STORAGE = 'ch_session_key';
const CONSENT_VERSION = 'CH-PRIVACY-2027-01-v1.0';

export interface ConsentState {
  analytics: boolean;
  marketing?: boolean;
  version?: string;
  decidedAt?: string;
}

function readConsent(): ConsentState {
  try {
    const raw = localStorage.getItem('ch_consent');
    if (raw) {
      const value = JSON.parse(raw) as Partial<ConsentState>;
      if (value.version === CONSENT_VERSION && typeof value.decidedAt === 'string' && Number.isFinite(Date.parse(value.decidedAt))) {
        return { analytics: value.analytics === true, marketing: value.marketing === true, version: CONSENT_VERSION, decidedAt: value.decidedAt };
      }
    }
  } catch {
    /* ignore */
  }
  return { analytics: false, marketing: false, decidedAt: '' };
}

export function getConsent(): ConsentState {
  return readConsent();
}

export function setConsent(state: ConsentState): void {
  const value: ConsentState = { analytics: state.analytics === true, marketing: state.marketing === true, version: CONSENT_VERSION, decidedAt: state.decidedAt || '' };
  localStorage.setItem('ch_consent', JSON.stringify(value));
  if (value.analytics) persistAttribution();
  if (!value.analytics) {
    cancelPendingContactHandoffs();
    for (const key of ['ch_first_touch', 'ch_last_touch', VISITOR_KEY_STORAGE]) localStorage.removeItem(key);
    sessionStorage.removeItem('ch_seller_acquisition');
    sessionStorage.removeItem('ch_buyer_acquisition_v1');
    for (const key of [JOURNEY_KEY_STORAGE, SESSION_KEY_STORAGE, 'ch_last_acquisition_signature']) sessionStorage.removeItem(key);
  }
}

function uuid(): string {
  if (crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

// The tracking endpoint requires canonical UUIDv4 identifiers. Migrate legacy
// prefixed values in place so a returning browser keeps the same underlying ID.
function trackingKey(storage: Storage, storageKey: string, legacyPrefix: string): string {
  const stored = storage.getItem(storageKey);
  const candidate = stored?.startsWith(legacyPrefix) ? stored.slice(legacyPrefix.length) : stored;
  const key = candidate && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(candidate)
    ? candidate : uuid();
  if (stored !== key) storage.setItem(storageKey, key);
  return key;
}

export function getOrCreateVisitorKey(): string {
  return trackingKey(localStorage, VISITOR_KEY_STORAGE, 'v_');
}

function getSessionKey(): string {
  return trackingKey(sessionStorage, SESSION_KEY_STORAGE, 's_');
}

export interface Attribution {
  src?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  landing_page: string;
  referrer: string;
}

const ACQUISITION_KEYS = ['src', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'] as const;

function externalReferrer(): string {
  if (!document.referrer) return '';
  try {
    const url = new URL(document.referrer);
    return url.origin === window.location.origin ? '' : url.origin;
  } catch { return ''; }
}

export function safeAttributionValue(value: string | null): string | undefined {
  if (!value || value.length > 100 || !/^[\p{L}\p{N} ._~%+:-]+$/u.test(value)) return undefined;
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(value)) return undefined;
  const digitRuns = value.match(/\+?[\d][\d ().-]*\d/g) ?? [];
  if (digitRuns.some(run => run.replace(/\D/g, '').length >= 7)) return undefined;
  return value;
}

function storedAttribution(key: string): Attribution | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const value = JSON.parse(raw) as Attribution;
    return typeof value.landing_page === 'string' && typeof value.referrer === 'string' ? value : null;
  } catch { return null; }
}

export function readAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const attr: Attribution = {
    landing_page: window.location.pathname,
    referrer: externalReferrer(),
  };
  for (const key of ACQUISITION_KEYS) {
    const value = safeAttributionValue(params.get(key));
    if (value) (attr as unknown as Record<string, string>)[key] = value;
  }
  return attr;
}

// Internal navigation is journey context, not a new acquisition touch.
export function persistAttribution(): void {
  if (import.meta.env.VITE_DEPLOY_PREVIEW_READ_ONLY === 'true') return;
  if (!readConsent().analytics) return;
  const attr = readAttribution();
  if (!localStorage.getItem('ch_first_touch')) {
    localStorage.setItem('ch_first_touch', JSON.stringify(attr));
  }
  const last = storedAttribution('ch_last_touch');
  const hasCampaign = ACQUISITION_KEYS.some(key => Boolean(attr[key]));
  const touchSignature = JSON.stringify({ campaign: ACQUISITION_KEYS.map(key => attr[key] ?? ''), referrer: hasCampaign ? '' : attr.referrer });
  if (sessionStorage.getItem('ch_last_acquisition_signature') === touchSignature) return;
  if (!last || hasCampaign || attr.referrer) {
    localStorage.setItem('ch_last_touch', JSON.stringify(attr));
  }
  sessionStorage.setItem('ch_last_acquisition_signature', touchSignature);
}

export function getJourneyKey(): string {
  return trackingKey(sessionStorage, JOURNEY_KEY_STORAGE, 'j_');
}

export function newJourney(): void {
  sessionStorage.setItem(JOURNEY_KEY_STORAGE, uuid());
}

let sequence = 0;

export interface TrackEventInput {
  eventName: string;
  situationId?: string;
  previousSituationId?: string;
  navigationSource?: string;
  journeyType?: 'de_rawlings_buyer' | 'de_rawlings_leasing' | null;
}

function safeNavigationSource(value?: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value, window.location.origin);
    return url.origin === window.location.origin ? url.pathname : url.origin;
  } catch { return null; }
}

export async function trackEvent(input: TrackEventInput): Promise<void> {
  if (import.meta.env.VITE_DEPLOY_PREVIEW_READ_ONLY === 'true') return;
  const consent = readConsent();
  if (!consent.analytics) return;
  sequence += 1;
  const payload = {
    event_name: input.eventName,
    event_id: uuid(),
    occurred_at: new Date().toISOString(),
    visitor_key: getOrCreateVisitorKey(),
    session_key: getSessionKey(),
    journey_key: getJourneyKey(),
    journey_type: input.journeyType === undefined ? 'de_rawlings_buyer' : input.journeyType,
    property: input.journeyType === null ? null : 'DE-RAWLINGS',
    situation_id: input.situationId ?? null,
    previous_situation_id: input.previousSituationId ?? null,
    interaction_sequence: sequence,
    navigation_source: safeNavigationSource(input.navigationSource ?? document.referrer),
    consent_state: consent,
    attribution: storedAttribution('ch_last_touch') ?? readAttribution(),
    first_attribution: storedAttribution('ch_first_touch') ?? readAttribution(),
  };
  try {
    await supabase.functions.invoke('track-event', { body: payload });
  } catch {
    // Event loss is acceptable over blocking the visitor experience; the
    // architecture requires fallback handling, not user-facing errors.
  }
}

// A new click replaces any unconfirmed attempt for the same channel in this page.
const pendingContactHandoffs = new Map<'whatsapp' | 'phone', () => void>();

// A withdrawn consent decision invalidates every outstanding handoff attempt.
function cancelPendingContactHandoffs(): void {
  for (const cancel of [...pendingContactHandoffs.values()]) cancel();
}

/** A click is intent only. A confirmed event means five seconds continuously hidden. */
export function trackContactHandoff(channel: 'whatsapp' | 'phone', situationId?: string, propertyJourney: boolean | 'de_rawlings_leasing' = false): () => void {
  pendingContactHandoffs.get(channel)?.();
  const prefix = channel === 'whatsapp' ? 'whatsapp' : 'phone';
  const options = { situationId, journeyType: propertyJourney === 'de_rawlings_leasing' ? 'de_rawlings_leasing' as const : propertyJourney ? 'de_rawlings_buyer' as const : null };
  void trackEvent({eventName: `${prefix}_handoff_clicked`, ...options});
  let timer: ReturnType<typeof setTimeout> | undefined;
  let finished = false;
  const cleanup = () => {
    finished = true;
    if (timer) clearTimeout(timer);
    document.removeEventListener('visibilitychange', changed);
    window.removeEventListener('pageshow', cleanup);
    if (pendingContactHandoffs.get(channel) === cleanup) pendingContactHandoffs.delete(channel);
  };
  const changed = () => {
    if (document.visibilityState !== 'hidden') {
      if (timer) clearTimeout(timer);
      timer = undefined;
      return;
    }
    if (!timer && !finished) timer = setTimeout(() => {
      if (document.visibilityState === 'hidden' && !finished) {
        void trackEvent({eventName: `${prefix}_handoff_confirmed`, ...options});
        cleanup();
      }
    }, 5000);
  };
  pendingContactHandoffs.set(channel, cleanup);
  document.addEventListener('visibilitychange', changed);
  window.addEventListener('pageshow', cleanup, {once:true});
  return cleanup;
}

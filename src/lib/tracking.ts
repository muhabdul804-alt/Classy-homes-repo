// Journey + attribution tracking client.
// Sends zero-PII events to the track-event edge function. No names, phones,
// emails or form answers ever enter this module (D-019 three-way separation).

import { supabase } from './auth';

const VISITOR_KEY_STORAGE = 'ch_visitor_key';
const JOURNEY_KEY_STORAGE = 'ch_journey_key';
const SESSION_KEY_STORAGE = 'ch_session_key';
const CONSENT_VERSION = 'CH-PRIVACY-001-v1.0-draft';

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
      if (value.version === CONSENT_VERSION && typeof value.decidedAt === 'string' && value.decidedAt) {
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
    for (const key of ['ch_first_touch', 'ch_last_touch', VISITOR_KEY_STORAGE]) localStorage.removeItem(key);
    sessionStorage.removeItem('ch_seller_acquisition');
    sessionStorage.removeItem('ch_buyer_acquisition_v1');
    for (const key of [JOURNEY_KEY_STORAGE, SESSION_KEY_STORAGE]) sessionStorage.removeItem(key);
  }
}

function uuid(): string {
  if (crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export function getOrCreateVisitorKey(): string {
  let key = localStorage.getItem(VISITOR_KEY_STORAGE);
  if (!key) {
    key = `v_${uuid()}`;
    localStorage.setItem(VISITOR_KEY_STORAGE, key);
  }
  return key;
}

function getSessionKey(): string {
  let key = sessionStorage.getItem(SESSION_KEY_STORAGE);
  if (!key) {
    key = `s_${uuid()}`;
    sessionStorage.setItem(SESSION_KEY_STORAGE, key);
  }
  return key;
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

export function readAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const attr: Attribution = {
    landing_page: window.location.pathname,
    referrer: document.referrer || '',
  };
  for (const key of [
    'src',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
    'gclid',
    'fbclid',
  ]) {
    const value = params.get(key);
    if (value) (attr as unknown as Record<string, string>)[key] = value;
  }
  return attr;
}

// First-touch / last-touch preservation: first-touch stored once per visitor,
// last-touch refreshed on every landing.
export function persistAttribution(): void {
  if (!readConsent().analytics) return;
  const attr = readAttribution();
  if (!localStorage.getItem('ch_first_touch')) {
    localStorage.setItem('ch_first_touch', JSON.stringify(attr));
  }
  localStorage.setItem('ch_last_touch', JSON.stringify(attr));
}

export function getJourneyKey(): string {
  let key = sessionStorage.getItem(JOURNEY_KEY_STORAGE);
  if (!key) {
    key = `j_${uuid()}`;
    sessionStorage.setItem(JOURNEY_KEY_STORAGE, key);
  }
  return key;
}

export function newJourney(): void {
  const key = `j_${uuid()}`;
  sessionStorage.setItem(JOURNEY_KEY_STORAGE, key);
}

let sequence = 0;

export interface TrackEventInput {
  eventName: string;
  situationId?: string;
  previousSituationId?: string;
  navigationSource?: string;
}

export async function trackEvent(input: TrackEventInput): Promise<void> {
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
    journey_type: 'de_rawlings_buyer',
    property: 'DE-RAWLINGS',
    situation_id: input.situationId ?? null,
    previous_situation_id: input.previousSituationId ?? null,
    interaction_sequence: sequence,
    navigation_source: input.navigationSource ?? (document.referrer || null),
    consent_state: consent,
    attribution: consent.analytics ? readAttribution() : { landing_page: window.location.pathname, referrer: document.referrer || '' },
  };
  try {
    await supabase.functions.invoke('track-event', { body: payload });
  } catch {
    // Event loss is acceptable over blocking the visitor experience; the
    // architecture requires fallback handling, not user-facing errors.
  }
}

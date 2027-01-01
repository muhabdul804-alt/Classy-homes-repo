const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SITUATIONS = new Set(Array.from({ length: 8 }, (_, i) => `CH-COPY-${1034 + i}`));

export function isUuidV4(value: unknown): value is string {
  return typeof value === 'string' && UUID_V4.test(value);
}

const PROPERTY_CONTEXTS = new Set([
  'General Property Conversation', 'Discuss Available Configurations',
  'Enquire About Fully Fitted', 'Enquire About Fully Furnished',
  'Fully Fitted', 'Fully Furnished', 'Ask Classy Homes a Question',
  'Enquire About Referral Programme', 'property_letting',
]);

export function isSituation(value: unknown, gde = true): boolean {
  if (value == null) return true;
  if (typeof value !== 'string') return false;
  if (gde) return SITUATIONS.has(value);
  return PROPERTY_CONTEXTS.has(value) || value === 'buyer_assessment' ||
    /^(buyer-identity|features|location|investment|why-part-a|why-part-b):[0-9]{1,3}$/.test(value) ||
    /^stage-[1-5]$/.test(value);
}

export function boundedText(value: unknown): string | null {
  return typeof value === 'string' && value.length > 0 && value.length <= 256 ? value : null;
}

export interface TrackingConsent {
  analytics: true;
  marketing: boolean;
  version: string;
  decidedAt: string;
}

export function isTrackingConsent(value: unknown): value is TrackingConsent {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const consent = value as Record<string, unknown>;
  return consent.analytics === true &&
    typeof consent.marketing === 'boolean' &&
    typeof consent.version === 'string' &&
    /^[A-Za-z0-9._-]{1,100}$/.test(consent.version) &&
    isTimestamp(consent.decidedAt);
}

export function safeAttributionText(value: unknown): string | null {
  if (typeof value !== 'string' || value.length === 0 || value.length > 100) return null;
  if (!/^[\p{L}\p{N} ._~%+:-]+$/u.test(value) || /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value)) return null;
  const digitRuns = value.match(/\+?[\d][\d ().-]*\d/g) ?? [];
  if (digitRuns.some(run => run.replace(/\D/g, '').length >= 7)) return null;
  return value;
}

export function isTimestamp(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 64 && Number.isFinite(Date.parse(value));
}

export function isSequence(value: unknown): boolean {
  return value == null || (typeof value === 'number' && Number.isSafeInteger(value) && value > 0);
}

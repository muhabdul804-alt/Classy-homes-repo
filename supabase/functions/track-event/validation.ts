const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SITUATIONS = new Set(Array.from({ length: 8 }, (_, i) => `CH-COPY-${1034 + i}`));

export function isUuidV4(value: unknown): value is string {
  return typeof value === 'string' && UUID_V4.test(value);
}

const PROPERTY_CONTEXTS = new Set([
  'General Property Conversation', 'Discuss Available Configurations',
  'Enquire About Fully Fitted', 'Enquire About Fully Furnished',
  'Fully Fitted', 'Fully Furnished', 'Ask Classy Homes a Question',
  'Enquire About Referral Programme',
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

export function isTimestamp(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 64 && Number.isFinite(Date.parse(value));
}

export function isSequence(value: unknown): boolean {
  return value == null || (typeof value === 'number' && Number.isSafeInteger(value) && value > 0);
}

import { boundedText, isSequence, isSituation, isTimestamp, isUuidV4 } from './validation.ts';

function assert(value: boolean) { if (!value) throw new Error('Assertion failed'); }

Deno.test('tracking identifiers reject PII and malformed UUIDs', () => {
  assert(isUuidV4('550e8400-e29b-41d4-a716-446655440000'));
  for (const value of ['person@example.com', '+2348012345678', '', 'not-a-uuid', null]) assert(!isUuidV4(value));
});
Deno.test('only approved GDE situations are accepted', () => {
  for (let i = 1034; i <= 1041; i++) assert(isSituation('CH-COPY-' + i));
  for (const value of ['CH-COPY-1033', 'CH-COPY-1042', 'personal answer', {}, '']) assert(!isSituation(value));
  assert(isSituation(null));
  for (const value of ['stage-1','stage-5','buyer-identity:0','features:12','Fully Fitted','General Property Conversation']) assert(isSituation(value,false));
  for (const value of ['stage-6','person@example.com','+2348012345678','unknown']) assert(!isSituation(value,false));
});
Deno.test('timestamps, sequence and attribution values are bounded', () => {
  assert(isTimestamp('2026-12-31T12:00:00.000Z'));
  assert(!isTimestamp('not-a-date'));
  assert(isSequence(1) && isSequence(null));
  assert(!isSequence(-1) && !isSequence(1.5));
  assert(boundedText('x'.repeat(256)) !== null);
  assert(boundedText('x'.repeat(257)) === null);
  assert(boundedText({ email: 'person@example.com' }) === null);
});

import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const source = readFileSync('supabase/functions/track-event/validation.ts','utf8');
const js = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const api = {};
vm.runInNewContext(js,{exports:api});

test('tracking identifiers reject PII and malformed UUIDs', () => {
  assert.equal(api.isUuidV4('550e8400-e29b-41d4-a716-446655440000'),true);
  for (const value of ['person@example.com','+2348012345678','','not-a-uuid',null]) assert.equal(api.isUuidV4(value),false);
});
test('only approved GDE situations are accepted', () => {
  for(let i=1034;i<=1041;i++) assert.equal(api.isSituation('CH-COPY-'+i),true);
  for(const value of ['CH-COPY-1033','CH-COPY-1042','personal answer',{},'']) assert.equal(api.isSituation(value),false);
  assert.equal(api.isSituation(null),true);
  for(const value of ['stage-1','stage-5','buyer-identity:0','features:12','Fully Fitted','General Property Conversation']) assert.equal(api.isSituation(value,false),true);
  for(const value of ['stage-6','person@example.com','+2348012345678','unknown']) assert.equal(api.isSituation(value,false),false);
});
test('timestamps, sequences and attribution values are bounded', () => {
  assert.equal(api.isTimestamp('2026-12-31T12:00:00.000Z'),true);
  assert.equal(api.isTimestamp('not-a-date'),false);
  assert.equal(api.isSequence(1),true);
  assert.equal(api.isSequence(null),true);
  assert.equal(api.isSequence(-1),false);
  assert.equal(api.isSequence(1.5),false);
  assert.equal(api.boundedText('x'.repeat(256))!==null,true);
  assert.equal(api.boundedText('x'.repeat(257)),null);
  assert.equal(api.boundedText({email:'person@example.com'}),null);
});

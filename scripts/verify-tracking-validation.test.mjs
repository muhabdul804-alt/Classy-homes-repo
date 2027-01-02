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
test('only approved GDE and Property Letting situations are accepted', () => {
  for(let i=1034;i<=1041;i++) assert.equal(api.isSituation('CH-COPY-'+i),true);
  for(const value of ['CH-COPY-1033','CH-COPY-1042','personal answer',{},'']) assert.equal(api.isSituation(value),false);
  assert.equal(api.isSituation(null),true);
  for(const value of ['stage-1','stage-5','buyer-identity:0','features:12','Fully Fitted','General Property Conversation','buyer_assessment']) assert.equal(api.isSituation(value,false),true);
  for(const value of ['stage-6','person@example.com','+2348012345678','unknown']) assert.equal(api.isSituation(value,false),false);
  assert.equal(api.isSituation('property_letting',false),true);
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
  assert.equal(api.safeAttributionText('spring_launch-2026'),'spring_launch-2026');
  for(const value of ['person@example.com','+234 803 123 4567','08031234567','x'.repeat(101)]) assert.equal(api.safeAttributionText(value),null);
  const consent={analytics:true,marketing:false,version:'CH-PRIVACY-2027-01-v1.0',decidedAt:'2026-12-31T12:00:00.000Z'};
  assert.equal(api.isTrackingConsent(consent),true);
  assert.equal(api.isTrackingConsent({...consent,decidedAt:''}),false);
  assert.equal(api.isTrackingConsent({...consent,analytics:false}),false);
});

test('client tracking keys are canonical UUIDs and migrate legacy storage', () => {
  const source = readFileSync('src/lib/tracking.ts','utf8');
  assert.match(source, /VITE_DEPLOY_PREVIEW_READ_ONLY/);
  const testableSource = source.replaceAll('import.meta.env.VITE_DEPLOY_PREVIEW_READ_ONLY', "'false'");
  const js = ts.transpileModule(testableSource,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  const storage = () => { const values = new Map(); return { getItem:k=>values.get(k)??null, setItem:(k,v)=>values.set(k,v), removeItem:k=>values.delete(k) }; };
  const localStorage=storage(), sessionStorage=storage(), client={};
  const id='550e8400-e29b-41d4-a716-446655440000';
  localStorage.setItem('ch_visitor_key','v_'+id);
  sessionStorage.setItem('ch_journey_key','j_'+id);
  sessionStorage.setItem('ch_session_key','s_'+id);
  const calls=[];
  vm.runInNewContext(js,{exports:client,require:()=>({supabase:{functions:{invoke:async(name,options)=>{calls.push(options.body);}}}}),localStorage,sessionStorage,crypto:{randomUUID:()=>id},window:{location:{origin:'https://example.test',pathname:'/',search:''}},document:{referrer:''},URL,URLSearchParams,Date,Math});
  assert.equal(client.getOrCreateVisitorKey(),id);
  assert.equal(client.getJourneyKey(),id);
  assert.equal(localStorage.getItem('ch_visitor_key'),id);
  assert.equal(client.safeAttributionValue('08031234567'),undefined);
  assert.equal(client.safeAttributionValue('person@example.com'),undefined);
  assert.equal(client.safeAttributionValue('spring_campaign-2026'),'spring_campaign-2026');
  client.setConsent({analytics:true,marketing:false,decidedAt:'2026-12-31T12:00:00.000Z'});
  return client.trackEvent({eventName:'whatsapp_handoff_clicked',situationId:'buyer_assessment',journeyType:null}).then(()=>{
    assert.equal(calls.length,1);
    for(const key of ['event_id','visitor_key','session_key','journey_key']) assert.equal(api.isUuidV4(calls[0][key]),true);
    assert.equal(api.isSituation(calls[0].situation_id,false),true);
    assert.equal(calls[0].consent_state.version,'CH-PRIVACY-2027-01-v1.0');
    assert.equal(calls[0].consent_state.marketing,false);
    client.setConsent({analytics:true,marketing:false,decidedAt:'invalid'});
    assert.equal(client.getConsent().analytics,false);
  });
});

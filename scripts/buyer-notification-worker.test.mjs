import test from 'node:test';import assert from 'node:assert/strict';import {calendlyUrl,renderNotification,processNotification} from '../netlify/functions/buyer-notification-worker.mjs';
const c={sender:'team@example.com',internalRecipient:'ops@example.com',calendly:'https://calendly.com/classy/discovery',internalSubject:'Assessment {{assessment_id}}',internalBody:'{{assessment_json}}',buyerSubject:'Confirmation {{assessment_id}}',buyerBody:'{{calendly_url}}'};
const job={id:'job',kind:'buyer',attempts:1,assessment:{id:'assessment',pathway:'normal',answers:{email:'buyer@example.com',name:'Private Name'}}};
test('buyer receives booking link but no assessment',()=>{const m=renderNotification(job,c);assert.match(m.text,/calendly/);assert.doesNotMatch(m.text,/Private Name/);});
test('internal email includes assessment',()=>assert.match(renderNotification({...job,kind:'internal'},c).text,/Private Name/));
test('unsafe Calendly and private buyer placeholders rejected',()=>{for(const u of ['http://calendly.com/a','https://calendly.com.evil.test/a','https://calendly.com','https://calendly.com/a#x'])assert.throws(()=>calendlyUrl(u));assert.throws(()=>renderNotification(job,{...c,buyerBody:'{{assessment_json}}'}));});
async function run(transport,finish=async()=>true){return processNotification({store:{claim:async()=>job,finish},transport,config:c,token:'lease'});}
test('existing accepted message is not resent',async()=>{const r=await run({lookup:async()=>({status:'accepted'}),send:async()=>{throw Error('duplicate');}});assert.equal(r.status,'sent');});
test('explicit not sent is retryable',async()=>{const r=await run({lookup:async()=>({status:'not_sent'}),send:async()=>({status:'not_sent'})});assert.equal(r.status,'retry');});
test('ambiguous timeout is not retried',async()=>{const r=await run({lookup:async()=>({status:'not_sent'}),send:async()=>{throw Error('timeout');}});assert.equal(r.status,'failed');});
test('unknown status prevents send',async()=>{let sent=false;const r=await run({lookup:async()=>({status:'unknown'}),send:async()=>{sent=true;}});assert.equal(r.status,'failed');assert.equal(sent,false);});
test('lost lease fails closed',async()=>assert.rejects(run({lookup:async()=>({status:'accepted'})},async()=>false)));

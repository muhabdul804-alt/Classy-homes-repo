import test from 'node:test';
import assert from 'node:assert/strict';
import {handler} from '../netlify/functions/buyer-submit.mjs';
const base={httpMethod:'POST',headers:{origin:'https://qa.example.com','idempotency-key':'00000000-0000-4000-8000-000000000001'},body:'{}'};
test('disabled endpoint fails closed',async()=>{delete process.env.BUYER_SUBMISSION_ENABLED;assert.equal((await handler(base)).statusCode,503)});
test('rejects wrong method',async()=>{process.env.BUYER_SUBMISSION_ENABLED='true';assert.equal((await handler({...base,httpMethod:'GET'})).statusCode,405)});
test('rejects unauthorized origin',async()=>{process.env.BUYER_ALLOWED_ORIGINS='https://qa.example.com';assert.equal((await handler({...base,headers:{...base.headers,origin:'https://attacker.example'}})).statusCode,403)});
test('rejects malformed idempotency key',async()=>{assert.equal((await handler({...base,headers:{...base.headers,'idempotency-key':'bad'}})).statusCode,400)});
test('rejects oversized request',async()=>{assert.equal((await handler({...base,body:'x'.repeat(33000)})).statusCode,413)});
test('rejects malformed JSON',async()=>{assert.equal((await handler({...base,body:'{'})).statusCode,400)});
test('rejects unknown top-level field',async()=>{assert.equal((await handler({...base,body:JSON.stringify({unknown:true})})).statusCode,400)});
test('rejects invalid payload',async()=>{assert.equal((await handler(base)).statusCode,400)});

test('valid general submission reaches atomic persistence without exposing personal data',async()=>{
 Object.assign(process.env,{BUYER_SUBMISSION_ENABLED:'true',BUYER_ALLOWED_ORIGINS:'https://qa.example.com',BUYER_PRIVACY_VERSION:'qa-v1',SUPABASE_URL:'https://db.example.com',SUPABASE_SERVICE_ROLE_KEY:'test',TURNSTILE_SECRET_KEY:'test',BUYER_RATE_LIMIT_URL:'https://rate.example.com',BUYER_RATE_LIMIT_TOKEN:'test'});
 const original=globalThis.fetch;let persisted;
 globalThis.fetch=async(url,opts={})=>{if(url.includes('/incr/'))return Response.json({result:1});if(url.includes('/expire/'))return Response.json({result:1});if(url.includes('siteverify'))return Response.json({success:true,hostname:'qa.example.com'});if(url.includes('/rpc/')){persisted=JSON.parse(opts.body);return Response.json('00000000-0000-4000-8000-000000000002');}throw Error('unexpected fetch');};
 try{
 const answers={purpose:'Buying a home for myself or my family.',location:'Abuja',budgetUnknown:true,payment:'My payment approach is still being determined.',timeline:"I'm researching and haven't established a timeline.",readiness:'Just starting my search.',normalState:'I want help finding suitable properties',name:'QA Buyer',email:'qa@example.com',phone:'+2340000000000',residence:'Nigeria',channel:'Email',marketing:false};
 const response=await handler({...base,headers:{...base.headers,'x-nf-client-connection-ip':'192.0.2.1'},body:JSON.stringify({pathway:'normal',answers,sourceContext:{page:'/services/buyer-page',cta:'hero',acquisition:{source:'google',medium:'cpc',campaign:'buyer-test',landing:'/services/buyer-page',capturedAt:'2026-12-29T12:00:00Z'}},noticeVersion:'qa-v1',botToken:'test'})});
 assert.equal(response.statusCode,200);assert.deepEqual(JSON.parse(response.body),{received:true});assert.equal(persisted.p_marketing,false);assert.equal(persisted.p_notice,'qa-v1');assert.equal(persisted.p_answers.name,'QA Buyer');assert.match(persisted.p_hash,/^[a-f0-9]{64}$/);
 }finally{globalThis.fetch=original;}
});

test('rejects unapproved acquisition fields and query-string landing data',async()=>{const payload={pathway:'normal',answers:{},sourceContext:{page:'/services/buyer-page',cta:'hero',acquisition:{landing:'/services/buyer-page?email=x',term:'private'}},noticeVersion:'qa-v1',botToken:'test'};const r=await handler({...base,body:JSON.stringify(payload)});assert.equal(r.statusCode,400);});
test('rejects personal contact details embedded in acquisition attribution',async()=>{const payload={pathway:'normal',answers:{},sourceContext:{page:'/services/buyer-page',cta:'hero',acquisition:{source:'08031234567'}},noticeVersion:'qa-v1',botToken:'test'};const r=await handler({...base,body:JSON.stringify(payload)});assert.equal(r.statusCode,400);});

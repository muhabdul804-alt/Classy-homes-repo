import { createClient } from 'npm:@supabase/supabase-js@2.57.4';
const origin=Deno.env.get('CONTACT_ALLOWED_ORIGIN')??'';
const digestHex=async(value:string)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),x=>x.toString(16).padStart(2,'0')).join('');
const baseHeaders={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin'};
Deno.serve(async req=>{
 const cors=req.headers.get('origin')===origin&&origin?{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'content-type, apikey, authorization, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS'}:{};
 const respond=(status:number,body:object)=>new Response(JSON.stringify(body),{status,headers:{...baseHeaders,...cors}});
 if(!origin||req.headers.get('origin')!==origin)return respond(403,{error:'Forbidden'});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 if(req.method!=='POST')return respond(405,{error:'Method not allowed'});
 if(!Deno.env.get('TURNSTILE_SECRET_KEY')||!Deno.env.get('CONTACT_RATE_LIMIT_PEPPER')||Deno.env.get('CONTACT_SUBMISSIONS_ENABLED')!=='true')return respond(503,{error:'Unavailable'});
 try{
  if(Number(req.headers.get('content-length')??0)>24000)return respond(413,{error:'Too large'});
  const raw=await req.text();if(raw.length>24000)return respond(413,{error:'Too large'});
  const b=JSON.parse(raw);
  if(typeof b.requestId!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(b.requestId)||typeof b.challenge!=='string'||b.challenge.length>4096||typeof b.name!=='string'||typeof b.contact!=='string'||b.name.trim().length<1||b.name.length>200||b.contact.length>320||!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.contact)||(/^\+?[\d ()-]{7,24}$/.test(b.contact)&&b.contact.replace(/\D/g,'').length>=7))||!b.answers||Array.isArray(b.answers)||typeof b.answers!=='object'||!b.source||typeof b.source!=='object')return respond(400,{error:'Invalid enquiry'});
  const ip=req.headers.get('cf-connecting-ip');if(!ip||ip.length>100)return respond(503,{error:'Unavailable'});
  const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const rate=await db.rpc('contact_consume_rate_limit',{p_key:await digestHex(Deno.env.get('CONTACT_RATE_LIMIT_PEPPER')!+'\u0000'+ip)});
  if(rate.error)return respond(503,{error:'Unavailable'});
  if(rate.data!==true)return respond(429,{error:'Too many requests'});
  const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:Deno.env.get('TURNSTILE_SECRET_KEY')!,response:b.challenge})});
  const verification=await verify.json();
  if(!verification.success||verification.hostname!==new URL(origin).hostname)return respond(403,{error:'Verification failed'});
  const cleanTouch=(v:unknown)=>{if(!v||typeof v!=='object')return null;return Object.fromEntries(Object.entries(v).filter(([k,x])=>['src','utm_source','utm_medium','utm_campaign','utm_content','utm_term'].includes(k)&&typeof x==='string'&&x.length<=100));};const attribution=b.source.analytics_consent===true&&b.source.attribution&&typeof b.source.attribution==='object'?{first_touch:cleanTouch(b.source.attribution.first_touch),last_touch:cleanTouch(b.source.attribution.last_touch)}:null;
  const source={attribution,origin_page:['contact','home','about','services'].includes(b.source.origin_page)?b.source.origin_page:'unknown',origin_section:typeof b.source.origin_section==='string'&&/^[a-z0-9_-]{1,80}$/.test(b.source.origin_section)?b.source.origin_section:null,cta_id:typeof b.source.cta_id==='string'&&/^[a-z0-9_-]{1,80}$/.test(b.source.cta_id)?b.source.cta_id:null,entry_mode:b.source.entry_mode==='preselected'?'preselected':'general',property_context:b.service==='property_letting'&&b.source.property_context==='de_rawlings'?'de_rawlings':null,lead_subtype:b.service==='property_letting'&&b.source.property_context==='de_rawlings'?'de_rawlings_leasing':null};
  const entries=Object.entries(b.answers);if(entries.length>20||entries.some(([k,v])=>k.length>300||typeof v!=='string'||v.length>1000))return respond(400,{error:'Invalid answers'});const answers=Object.fromEntries(entries);
  // CONV-CONTACT-001 §6: only the approved buyer example is encoded as a hypothesis.
  const evidence=entries.filter(([,v])=>typeof v==='string'&&v.trim()).slice(0,20).map(([question,answer])=>({question,answer:(answer as string).slice(0,180),source:'prospect_reported'}));
  const buyerStage=answers['What stage are you at?'];
  const buyerPriority=answers['What matters most in your decision?'];
  const buyerLocation=answers['Where are you looking?'];
  const buyerExample=b.service==='property_buying'&&buyerStage==='Ready to inspect/discuss a specific property'&&buyerPriority==='Documentation/ownership confidence'&&typeof buyerLocation==='string'&&buyerLocation.trim().length>0;
  const summary={evidence,hypotheses:buyerExample?[{hypothesis:'Stated readiness to discuss a specific property, with documentation confidence as a priority.',evidence:[{question:'What stage are you at?',answer:buyerStage},{question:'What matters most in your decision?',answer:buyerPriority},{question:'Where are you looking?',answer:buyerLocation.slice(0,180)}],confidence:'moderate',confidence_basis:'Multiple relevant self-reported answers support the stated pattern.',limitations:['Self-reported; location and property availability are not verified.','Readiness is not proof of ability to transact.']}]:[],limitations:['Prospect-reported; no independent verification.',...(!buyerExample?['No approved automated hypothesis matched; absence is not negative evidence.']:[])],unresolved_questions:buyerExample?['Documentation and property context still require human verification.']:[],recommended_next_move:buyerExample?'Review suitable property context and arrange a human conversation if operationally available.':'Review the stated enquiry and determine the appropriate next step.',recommendation_basis:buyerExample?'The prospect stated readiness to discuss a specific property and prioritised documentation confidence.':'Manual review required; no suitability or readiness inference.'};
  const canonical=JSON.stringify({service:b.service,name:b.name.trim(),contact:b.contact.trim(),answers,source,summary});
  const hash=await digestHex(canonical);
  const {data,error}=await db.rpc('submit_contact_assessment',{p_request_id:b.requestId,p_hash:hash,p_service:b.service,p_name:b.name,p_contact:b.contact,p_answers:answers,p_source:source,p_summary:summary});
  if(error?.code==='23505')return respond(409,{error:'Conflicting retry'});
  if(error||!data?.confirmed)return respond(503,{error:'Unavailable'});
  return respond(200,{confirmed:true,created:data.created,receipt:data.receipt});
 }catch{return respond(400,{error:'Invalid request'});}
});

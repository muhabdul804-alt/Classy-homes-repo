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
  const cleanTouch=(v:unknown)=>{if(!v||typeof v!=='object')return null;return Object.fromEntries(Object.entries(v).filter(([k,x])=>['src','utm_source','utm_medium','utm_campaign','utm_content','utm_term'].includes(k)&&typeof x==='string'&&x.length<=100));};const attribution=b.source.attribution&&typeof b.source.attribution==='object'?{first_touch:cleanTouch(b.source.attribution.first_touch),last_touch:cleanTouch(b.source.attribution.last_touch)}:null;
  const source={attribution,origin_page:['contact','home','about','services'].includes(b.source.origin_page)?b.source.origin_page:'unknown',origin_section:typeof b.source.origin_section==='string'&&/^[a-z0-9_-]{1,80}$/.test(b.source.origin_section)?b.source.origin_section:null,cta_id:typeof b.source.cta_id==='string'&&/^[a-z0-9_-]{1,80}$/.test(b.source.cta_id)?b.source.cta_id:null,entry_mode:b.source.entry_mode==='preselected'?'preselected':'general',property_context:b.service==='property_letting'&&b.source.property_context==='de_rawlings'?'de_rawlings':null,lead_subtype:b.service==='property_letting'&&b.source.property_context==='de_rawlings'?'de_rawlings_leasing':null};
  const entries=Object.entries(b.answers);if(entries.length>20||entries.some(([k,v])=>k.length>300||typeof v!=='string'||v.length>1000))return respond(400,{error:'Invalid answers'});const answers=Object.fromEntries(entries);
  const summary={evidence:Object.entries(answers).map(([question,answer])=>({question,answer,source:'prospect_reported'})),hypotheses:[],limitations:['Prospect-reported; no independent verification.','No automated qualification hypothesis has been asserted.'],unresolved_questions:[],recommended_next_move:'Review the stated enquiry and determine the appropriate next step.',recommendation_basis:'Manual review required; no suitability or readiness inference.'};
  const canonical=JSON.stringify({service:b.service,name:b.name.trim(),contact:b.contact.trim(),answers,source,summary});
  const hash=await digestHex(canonical);
  const {data,error}=await db.rpc('submit_contact_assessment',{p_request_id:b.requestId,p_hash:hash,p_service:b.service,p_name:b.name,p_contact:b.contact,p_answers:answers,p_source:source,p_summary:summary});
  if(error?.code==='23505')return respond(409,{error:'Conflicting retry'});
  if(error||!data?.confirmed)return respond(503,{error:'Unavailable'});
  return respond(200,{confirmed:true,created:data.created,receipt:data.receipt});
 }catch{return respond(400,{error:'Invalid request'});}
});

import {createClient} from 'npm:@supabase/supabase-js@2.57.4';
const labels:Record<string,string>={property_buying:'Property Buying',property_selling:'Property Selling',distress_property_buying:'Distress Property Buying',distress_property_selling:'Distress Property Selling',property_development:'Property Development',smart_homes:'Smart Homes',facility_management:'Facility Management',land_banking:'Land Banking',investment_consultancy:'Investment Consultancy',property_letting:'Property Letting',real_estate_consultancy:'Real Estate Consultancy',unsure:"I'm not sure"};
const clean=(v:unknown)=>String(v??'').replace(/[\r\n\t]+/g,' ').trim();
const lines=(v:unknown)=>Array.isArray(v)?v.map(clean).join('\n'):'';
const record=(v:unknown):Record<string,unknown>=>v&&typeof v==='object'&&!Array.isArray(v)?v as Record<string,unknown>:{};
export function message(row:Record<string,unknown>,type:string,replyEnabled:boolean){
 const name=clean(row.contact_name),service=labels[String(row.service??'')];if(!service)throw Error('invalid_service');
 if(type==='prospect_confirmation'){
  const greeting=name.split(/\s+/)[0];
  return {subject:"We've received your enquiry — Classy Homes",text:[
   greeting?'Hello '+greeting+',':'Hello,',
   "Thank you for getting in touch with Classy Homes. We've successfully received your enquiry about "+service+".",
   "The details you shared will help us understand what you're looking for and the next step that may be appropriate.",
   replyEnabled?"If there's anything important you'd like to add or clarify, you can reply to this email once the sending address is configured to receive replies. Otherwise, you can keep this message as confirmation that your enquiry was submitted.":"You can keep this message as confirmation that your enquiry was submitted.",
   'Thank you for considering Classy Homes. Every property decision deserves care and attention, and we appreciate the opportunity to understand what you need.','Classy Homes'].join('\n\n')};
 }
 if(type!=='internal_review')throw Error('invalid_type');
 const s=record(row.qualification_summary),source=record(row.source_context);
 const hypotheses=Array.isArray(s.hypotheses)?s.hypotheses.map((item:unknown)=>{const h=record(item);const evidence=Array.isArray(h.evidence)?h.evidence:[];return [clean(h.hypothesis),'Evidence: '+evidence.map((entry:unknown)=>{const e=record(entry);return clean(e.question)+': '+clean(e.answer)}).join('; '),'Confidence: '+clean(h.confidence),'Limitations: '+lines(h.limitations)].join('\n')}).join('\n\n'):'';
 return {subject:'New '+service+' enquiry — '+name+' — '+row.id,text:[
  'A new enquiry has been successfully created through the Classy Homes assessment.',
  'PROSPECT & ENQUIRY DETAILS',
  ['Name: '+name,'Contact: '+clean(row.contact_detail),'Service: '+service,'Category: '+clean(row.service_category),'Lead ID: '+row.id,'Submitted: '+row.created_at,'Source: '+JSON.stringify(source),'Property/project context: '+clean(row.property_context),'Subtype: '+clean(row.lead_subtype)].join('\n'),
  'WHAT THE PROSPECT TOLD US',
  [lines((Array.isArray(s.evidence)?s.evidence:[]).map((item:unknown)=>{const e=record(item);return clean(e.question)+': '+clean(e.answer)})),'Key submitted answers:',Object.entries(row.answers??{}).map(([k,v])=>clean(k)+': '+clean(v)).join('\n')].join('\n\n'),
  'WORKING HYPOTHESES — NOT CONFIRMED FACTS',hypotheses||'No approved automated hypothesis matched.',
  'WHAT WE STILL NEED TO ESTABLISH',lines(s.unresolved_questions)||'Review the submitted enquiry for missing context.',
  'RECOMMENDED NEXT MOVE',clean(s.recommended_next_move)+'\n\nWhy this is suggested: '+clean(s.recommendation_basis),
  'Please review the submitted information and decide the appropriate handling action in line with current Classy Homes processes. The recommendation is advisory; verify relevant details with the prospect before making commitments.'
 ].join('\n\n')};
}
if(import.meta.main)Deno.serve(async req=>{
 if(req.method!=='POST')return new Response(null,{status:405});
 const secret=Deno.env.get('CONTACT_NOTIFICATION_WORKER_SECRET');
 if(!secret||req.headers.get('authorization')!=='Bearer '+secret)return new Response(null,{status:401});
 if(Deno.env.get('CONTACT_NOTIFICATION_DISPATCH_ENABLED')!=='true')return new Response(JSON.stringify({enabled:false}),{status:503});
 const key=Deno.env.get('RESEND_API_KEY'),sender=Deno.env.get('CONTACT_EMAIL_SENDER'),recipient=Deno.env.get('CONTACT_INTERNAL_RECIPIENT');
 const reply=Deno.env.get('CONTACT_REPLY_TO'),replyEnabled=Deno.env.get('CONTACT_REPLY_ENABLED')==='true';
 if(!key||!sender||!recipient||(replyEnabled&&!reply))return new Response(JSON.stringify({error:'configuration incomplete'}),{status:503});
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
 const {data:jobs,error}=await db.rpc('contact_claim_notifications',{p_limit:10});if(error)return new Response(null,{status:503});
 let sent=0,failed=0;
 for(const job of jobs??[]){
  let ok=false,code='provider_unavailable';
  try{
   const {data:row,error:readError}=await db.from('contact_assessment_submissions').select('id,created_at,contact_name,contact_detail,service,service_category,answers,source_context,qualification_summary,property_context,lead_subtype').eq('id',job.submission_id).single();
   if(readError||!row){code='submission_unavailable';throw Error(code);}
   const prospect=job.message_type==='prospect_confirmation';const to=prospect?row.contact_detail:recipient;
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)){code='invalid_recipient';throw Error(code);}
   const m=message(row,job.message_type,replyEnabled);
   const response=await fetch('https://api.resend.com/emails',{signal:AbortSignal.timeout(15000),method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':'contact-'+job.id},body:JSON.stringify({from:sender,to:[to],subject:m.subject,text:m.text,...(replyEnabled?{reply_to:reply}:{}),tags:[{name:'contact_message_type',value:job.message_type}]})});
   ok=response.ok;code=response.status===429?'provider_rate_limited':response.status>=400&&response.status<500?'provider_rejected':'provider_unavailable';
  }catch{/* notification delivery failure is recorded below */}
  const finish=await db.rpc('contact_finish_notification',{p_id:job.id,p_lease:job.lease_token,p_sent:ok,p_error_code:ok?null:code});
  if(finish.error||finish.data!==true){failed++;continue;}if(ok)sent++;else failed++;
 }
 return Response.json({enabled:true,processed:(jobs??[]).length,sent,failed},{headers:{'Cache-Control':'no-store'}});
});

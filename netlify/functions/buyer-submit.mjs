import { createHash } from 'node:crypto';

const fields = new Set('purpose reason location acceptable types features essentials budgetUnknown min max currency flex payment financial timeline readiness inspection constraints country availability normalState propertyDetails propertyContext multipleProperties support search uncertain distressState hasProperty dLocation dSearch dUnknown listing price priceCurrency priceUnknown sale authority obligations obligationsDetail interest concerns name email phone residence channel additional marketing'.split(' '));
const required = ['purpose','payment','timeline','readiness','name','email','phone','channel'];
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json=(statusCode,body)=>({statusCode,headers:{'content-type':'application/json','cache-control':'no-store'},body:JSON.stringify(body)});
const safeAttribution=value=>typeof value==='string'&&value.length<=100&&/^[\p{L}\p{N} ._~%+:-]+$/u.test(value)&&!(/[^\s@]+@[^\s@]+\.[^\s@]+/.test(value))&&!(value.match(/\+?[\d][\d ().-]*\d/g)??[]).some(run=>run.replace(/\D/g,'').length>=7);
const validSource=s=>{
 if(typeof s.page!=='string'||s.page!=='/services/buyer-page'||typeof s.cta!=='string'||!['','hero','distress','closing','assessment_section'].includes(s.cta))return false;
 const a=s.acquisition;if(!a||typeof a!=='object'||Array.isArray(a)||Object.keys(a).some(k=>!['source','medium','campaign','content','referrer','landing','capturedAt'].includes(k)))return false;
 return Object.entries(a).every(([k,v])=>typeof v==='string'&&(k==='landing'?v.length<=200&&v.startsWith('/')&&!v.includes('?')&&!v.includes('#'):k==='capturedAt'?Number.isFinite(Date.parse(v)):safeAttribution(v)));
};
const present=v=>typeof v==='string'&&v.trim().length>0;
export async function handler(event){
 if(process.env.CONTEXT==='deploy-preview'||process.env.PULL_REQUEST==='true')return json(503,{error:'Review preview — submissions are disabled.'});
 if(process.env.BUYER_SUBMISSION_ENABLED!=='true')return json(503,{error:'Submission unavailable'});
 if(event.httpMethod!=='POST')return json(405,{error:'Method not allowed'});
 const origin=event.headers.origin||event.headers.Origin;
 if(!origin||!process.env.BUYER_ALLOWED_ORIGINS?.split(',').includes(origin))return json(403,{error:'Forbidden'});
 if(Buffer.byteLength(event.body||'')>32768)return json(413,{error:'Request too large'});
 const key=event.headers['idempotency-key'];
 if(!uuid.test(key||''))return json(400,{error:'Invalid request'});
 let body;try{body=JSON.parse(event.body||'')}catch{return json(400,{error:'Invalid request'})}
 if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!['pathway','answers','sourceContext','noticeVersion','botToken'].includes(k)))return json(400,{error:'Invalid request'});
 const {pathway,answers,sourceContext,noticeVersion,botToken}=body;
 if(!['normal','distress'].includes(pathway)||!answers||typeof answers!=='object'||Array.isArray(answers)||Object.keys(answers).some(k=>!fields.has(k))||!sourceContext||typeof sourceContext!=='object'||Array.isArray(sourceContext)||Object.keys(sourceContext).some(k=>!['page','cta','acquisition'].includes(k))||!validSource(sourceContext)||noticeVersion!==process.env.BUYER_PRIVACY_VERSION||!present(botToken))return json(400,{error:'Invalid request'});
 if(required.some(k=>!present(answers[k]))||!/^\S+@\S+\.\S+$/.test(answers.email)||!['Phone call','WhatsApp','Email'].includes(answers.channel))return json(400,{error:'Invalid assessment'});
 if(pathway==='normal'&&!['I have a specific property in mind','I have a shortlist of properties','I want help finding suitable properties','I am still defining what I need / not sure yet'].includes(answers.normalState))return json(400,{error:'Invalid pathway'});
 if(pathway==='distress'&&(!present(answers.distressState)||!['Yes',"No, I'm looking for opportunities.",'I have heard about an opportunity but lack important details.'].includes(answers.hasProperty)))return json(400,{error:'Invalid pathway'});
 const enums={sale:['The seller needs to sell urgently.','The seller is relocating.','The property is being sold due to financial circumstances.','The property is part of an estate or inheritance.','The property is being disposed of for another reason.',"I don't know the reason.",'Other / Prefer to explain.'],authority:['I have received some information.','I have been told the documentation is available.','The relevant matters have been examined by a professional.','I have not received sufficient information.',"I don't know."]};
 for(const [k,options] of Object.entries(enums))if(answers[k]!==undefined&&answers[k]!==''&&!options.includes(answers[k]))return json(400,{error:'Invalid assessment'});
 if(answers.obligations!==undefined&&(!Array.isArray(answers.obligations)||answers.obligations.length>8||answers.obligations.some(x=>!['Repairs or renovation.','Outstanding payments or obligations.','Occupancy or possession concerns.','Ownership or documentation questions.','Unclear transaction terms.','Other concerns.','No known concerns.','Not yet established.'].includes(x))))return json(400,{error:'Invalid assessment'});
 if(pathway==='normal'&&['distressState','hasProperty','dLocation','dSearch','dUnknown','listing','price','priceCurrency','priceUnknown','sale','authority','obligations','obligationsDetail','interest','concerns'].some(k=>answers[k]!==undefined))return json(400,{error:'Invalid pathway'});
 if(pathway==='distress'&&answers.hasProperty!=="No, I'm looking for opportunities."&&answers.dSearch!==undefined||pathway==='distress'&&answers.hasProperty!=='I have heard about an opportunity but lack important details.'&&answers.dUnknown!==undefined)return json(400,{error:'Invalid pathway'});
 if(pathway==='distress'&&answers.hasProperty!=='Yes'&&['dLocation','listing','price','priceCurrency','priceUnknown','sale','authority','obligations','obligationsDetail','interest','concerns'].some(k=>answers[k]!==undefined))return json(400,{error:'Invalid pathway'});
 if(answers.types!==undefined&&(!Array.isArray(answers.types)||answers.types.length>8||answers.types.some(x=>!['Land','Apartment or flat','Detached house','Semi-detached house','Terrace or townhouse','Commercial property','Mixed-use property','Other / Not yet decided'].includes(x))))return json(400,{error:'Invalid assessment'});
 if(answers.budgetUnknown===true&&(present(answers.min)||present(answers.max)||present(answers.currency)||present(answers.flex)))return json(400,{error:'Conflicting budget'});
 if(answers.priceUnknown===true&&(present(answers.price)||present(answers.priceCurrency)))return json(400,{error:'Conflicting price'});
 if(answers.budgetUnknown!==true&&!present(answers.min)&&!present(answers.max))return json(400,{error:'Budget required'});
 if(answers.min&&answers.max&&Number(answers.min)>Number(answers.max))return json(400,{error:'Invalid budget'});
 if((answers.min||answers.max)&&!present(answers.currency))return json(400,{error:'Currency required'});
 for(const [k,v] of Object.entries(answers)){if(['types','obligations','marketing','budgetUnknown','priceUnknown'].includes(k))continue;if(typeof v!=='string'||v.length>1000||(['min','max'].includes(k)&&v!==''&&(!Number.isFinite(Number(v))||Number(v)<0)))return json(400,{error:'Invalid assessment'});}
 if(typeof answers.marketing!=='undefined'&&typeof answers.marketing!=='boolean'||typeof answers.budgetUnknown!=='undefined'&&typeof answers.budgetUnknown!=='boolean'||typeof answers.priceUnknown!=='undefined'&&typeof answers.priceUnknown!=='boolean')return json(400,{error:'Invalid assessment'});
 const requiredConfig=['SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY','TURNSTILE_SECRET_KEY','BUYER_RATE_LIMIT_URL','BUYER_RATE_LIMIT_TOKEN','BUYER_PRIVACY_VERSION'];
 if(requiredConfig.some(k=>!process.env[k]))return json(503,{error:'Submission unavailable'});
 try{
  const ip=event.headers['x-nf-client-connection-ip']||'';
  if(!ip)return json(403,{error:'Forbidden'});
  const bucket=Math.floor(Date.now()/60000);
  const rateKey=createHash('sha256').update('buyer:'+ip+':'+bucket).digest('hex');
  const rate=await fetch(process.env.BUYER_RATE_LIMIT_URL+'/incr/'+rateKey,{headers:{Authorization:'Bearer '+process.env.BUYER_RATE_LIMIT_TOKEN}});
  const count=await rate.json();if(!rate.ok||typeof count.result!=='number')return json(503,{error:'Submission unavailable'});
  if(count.result===1){const exp=await fetch(process.env.BUYER_RATE_LIMIT_URL+'/expire/'+rateKey+'/120',{headers:{Authorization:'Bearer '+process.env.BUYER_RATE_LIMIT_TOKEN}});if(!exp.ok)return json(503,{error:'Submission unavailable'});}
  if(count.result>5)return json(429,{error:'Too many requests'});
  const bot=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({secret:process.env.TURNSTILE_SECRET_KEY,response:botToken,remoteip:ip})});
  const proof=await bot.json();if(!bot.ok||proof.success!==true||proof.hostname!==new URL(origin).hostname)return json(403,{error:'Verification failed'});
  const normalized={pathway,answers,sourceContext,noticeVersion};
  const hash=createHash('sha256').update(JSON.stringify(normalized)).digest('hex');
  const db=await fetch(process.env.SUPABASE_URL+'/rest/v1/rpc/submit_buyer_assessment',{method:'POST',headers:{apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+process.env.SUPABASE_SERVICE_ROLE_KEY,'content-type':'application/json'},body:JSON.stringify({p_key:key,p_hash:hash,p_path:pathway,p_answers:answers,p_source:sourceContext,p_notice:noticeVersion,p_marketing:answers.marketing===true})});
  if(!db.ok)return json(db.status===409?409:503,{error:db.status===409?'Submission conflict':'Submission unavailable'});
  return json(200,{received:true});
 }catch{return json(503,{error:'Submission unavailable'});}
}

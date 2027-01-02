import {createHash} from 'node:crypto';
const json=(statusCode,body)=>({statusCode,headers:{'content-type':'application/json','cache-control':'no-store'},body:JSON.stringify(body)});
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const fields=new Set('role roleOther location propertyType description condition occupancy saleStage reason timing flexibility price support authority otherOwners authorityDetails existingBuyer offerTerms concerns additional deadline deadlineDate constraint constraintDetails name email phone channel marketing'.split(' '));
const present=x=>typeof x==='string'&&x.trim().length>0;
const validPhone=x=>!present(x)||(/^[+()\d .-]+$/.test(x)&&x.replace(/\D/g,'').length>=7&&x.replace(/\D/g,'').length<=15);
const safeAttribution=value=>typeof value==='string'&&value.length<=100&&/^[\p{L}\p{N} ._~%+:-]+$/u.test(value)&&!(/[^\s@]+@[^\s@]+\.[^\s@]+/.test(value))&&!(value.match(/\+?[\d][\d ().-]*\d/g)??[]).some(run=>run.replace(/\D/g,'').length>=7);
export async function handler(event){
 if(process.env.CONTEXT==='deploy-preview'||process.env.PULL_REQUEST==='true')return json(503,{message:'Review preview — submissions are disabled.'});
 if(process.env.SELLER_SUBMISSION_ENABLED!=='true')return json(503,{message:'Submission unavailable'});
 if(event.httpMethod!=='POST')return json(405,{message:'Method not allowed'});
 const origin=event.headers.origin||event.headers.Origin;
 if(!origin||!process.env.SELLER_ALLOWED_ORIGINS?.split(',').includes(origin))return json(403,{message:'Forbidden'});
 if(Buffer.byteLength(event.body||'')>32768)return json(413,{message:'Request too large'});
 const key=event.headers['idempotency-key'];if(!uuid.test(key||''))return json(400,{message:'Invalid request'});
 let body;try{body=JSON.parse(event.body||'')}catch{return json(400,{message:'Invalid request'})}
 if(!body||Object.keys(body).some(k=>!['context','answers','botToken','privacyVersion','privacyAccepted','origin','source'].includes(k))||!['hero','assessment','distress','closing','direct'].includes(body.origin)||!['ordinary','distress'].includes(body.context)||body.privacyAccepted!==true||!body.answers||typeof body.answers!=='object'||Array.isArray(body.answers)||Object.keys(body.answers).some(k=>!fields.has(k)))return json(400,{message:'Invalid request'});
 const source=body.source??{};if(!source||typeof source!=='object'||Array.isArray(source)||Object.keys(source).some(k=>!['source','medium','campaign','content','referrer'].includes(k))||Object.values(source).some(v=>!safeAttribution(v)))return json(400,{message:'Invalid source context'});
 const a=body.answers;
 if(Object.values(a).some(v=>typeof v!=='string'||v.length>1000)||!['Owner','Authorised representative','Joint owner/representative','Developer/business representative','Other'].includes(a.role)||!present(a.location)||!present(a.description)||!['Planning a sale','Preparing property/information','Already marketed','Enquiries received','Buyer interested','Offer received','Agreement in progress','Other/not sure'].includes(a.saleStage)||!present(a.name)||(!present(a.email)&&!present(a.phone))||(a.email&&!/^\S+@\S+\.\S+$/.test(a.email))||!validPhone(a.phone)||(a.channel&&!['Email','Phone'].includes(a.channel))||(a.channel==='Email'&&!present(a.email))||(a.channel==='Phone'&&!present(a.phone)))return json(400,{message:'Please check the required assessment details.'});
 if((a.otherOwners==='No'&&'authorityDetails'in a)||(!['Buyer interested','Offer received','Agreement in progress'].includes(a.saleStage)&&('existingBuyer'in a||'offerTerms'in a))||(a.existingBuyer==='No'&&'offerTerms'in a)||(a.marketing&&a.marketing!=='Yes'))return json(400,{message:'Please check conditional answers.'});
 if(body.context==='ordinary'&&['deadline','deadlineDate','constraint','constraintDetails'].some(k=>k in a)||body.context==='distress'&&(!['Yes','No','Not sure'].includes(a.deadline)||!present(a.constraint)||!['Yes','No','Not sure'].includes(a.flexibility)||!present(a.support)||a.deadline==='Yes'&&!present(a.deadlineDate)||a.deadline!=='Yes'&&'deadlineDate'in a))return json(400,{message:'Please check the selling context.'});
 const cfg=['SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY','TURNSTILE_SECRET_KEY','SELLER_RATE_LIMIT_URL','SELLER_RATE_LIMIT_TOKEN','SELLER_PRIVACY_VERSION'];if(cfg.some(k=>!process.env[k])||body.privacyVersion!==process.env.SELLER_PRIVACY_VERSION||!present(body.botToken))return json(503,{message:'Submission unavailable'});
 try{
 const ip=event.headers['x-nf-client-connection-ip'];if(!ip)return json(403,{message:'Forbidden'});
 const bucket=Math.floor(Date.now()/60000),rateKey=createHash('sha256').update('seller:'+ip+':'+bucket).digest('hex');
 const rate=await fetch(process.env.SELLER_RATE_LIMIT_URL+'/incr/'+rateKey,{headers:{Authorization:'Bearer '+process.env.SELLER_RATE_LIMIT_TOKEN}});const count=await rate.json();if(!rate.ok||typeof count.result!=='number')return json(503,{message:'Submission unavailable'});
 if(count.result===1){const expiry=await fetch(process.env.SELLER_RATE_LIMIT_URL+'/expire/'+rateKey+'/120',{headers:{Authorization:'Bearer '+process.env.SELLER_RATE_LIMIT_TOKEN}});if(!expiry.ok)return json(503,{message:'Submission unavailable'});}if(count.result>5)return json(429,{message:'Too many requests'});
 const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({secret:process.env.TURNSTILE_SECRET_KEY,response:body.botToken,remoteip:ip})});const proof=await verification.json();if(!verification.ok||proof.success!==true||proof.hostname!==new URL(origin).hostname)return json(403,{message:'Verification failed'});
 const answers=Object.fromEntries(Object.entries(a).sort(([x],[y])=>x.localeCompare(y)));const hash=createHash('sha256').update(JSON.stringify({context:body.context,answers,privacyVersion:body.privacyVersion,origin:body.origin,source})).digest('hex');
 const db=await fetch(process.env.SUPABASE_URL+'/rest/v1/rpc/submit_seller_assessment',{method:'POST',headers:{apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+process.env.SUPABASE_SERVICE_ROLE_KEY,'content-type':'application/json'},body:JSON.stringify({p_key:key,p_hash:hash,p_context:body.context,p_answers:answers,p_privacy_version:body.privacyVersion,p_origin:body.origin,p_source:source,p_marketing_consent:a.marketing==='Yes'})});
 if(!db.ok)return json(db.status===409?409:503,{message:db.status===409?'Submission conflict':'Submission unavailable'});
 const reference=await db.json();if(typeof reference!=='string')return json(503,{message:'Submission unavailable'});return json(200,{reference});
 }catch{return json(503,{message:'Submission unavailable'});}
}

import type {BuyerAcquisition} from './buyer-attribution';
type Payload={pathway:string;answers:Record<string,unknown>;sourceContext:{page:string;cta:string;acquisition:BuyerAcquisition}};
const config={enabled:import.meta.env.VITE_BUYER_SUBMISSION_ENABLED==='true',siteKey:import.meta.env.VITE_BUYER_TURNSTILE_SITE_KEY||'',noticeVersion:import.meta.env.VITE_BUYER_PRIVACY_VERSION||'',noticeUrl:import.meta.env.VITE_BUYER_PRIVACY_URL||'https://classyhomes.classygroups.com/privacy-policy',noticeAcknowledgement:import.meta.env.VITE_BUYER_PRIVACY_ACK||''};
export const buyerSubmissionReady=import.meta.env.VITE_DEPLOY_PREVIEW_READ_ONLY!=='true'&&config.enabled&&!!config.siteKey&&!!config.noticeVersion&&!!config.noticeAcknowledgement&&/^https:\/\//.test(config.noticeUrl);
export const buyerPublicConfig=config;
export async function submitBuyer(payload:Payload,botToken:string,key:string){
 if(import.meta.env.VITE_DEPLOY_PREVIEW_READ_ONLY==='true')throw new Error('Review preview — submissions are disabled.');
 if(!buyerSubmissionReady||!botToken)throw new Error('Submission is unavailable.');
 const r=await fetch('/.netlify/functions/buyer-submit',{method:'POST',headers:{'content-type':'application/json','idempotency-key':key},body:JSON.stringify({...payload,noticeVersion:config.noticeVersion,botToken})});
 if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(typeof e.error==='string'?e.error:'Submission could not be completed. Please try again.');}
 const data=await r.json();if(data.received!==true)throw new Error('Submission could not be confirmed.');return true;
}

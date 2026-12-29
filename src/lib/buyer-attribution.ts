import { getConsent } from '@/lib/tracking';
const key='ch_buyer_acquisition_v1';
export type BuyerAcquisition={source?:string;medium?:string;campaign?:string;content?:string;referrer?:string;landing?:string;capturedAt?:string};
const clean=(value:string|null,max=100)=>value&&/^[\p{L}\p{N} ._~%+:-]+$/u.test(value)?value.slice(0,max):undefined;
export function captureBuyerAcquisition(url=window.location.href,referrer=document.referrer):BuyerAcquisition{
 if (!getConsent().analytics) return {};
 try{
  const prior=sessionStorage.getItem(key);
  if(prior){const value=JSON.parse(prior);if(value&&typeof value==='object')return value;}
  const u=new URL(url);let ref:string|undefined;
  try{if(referrer){const r=new URL(referrer);if(r.origin!==u.origin)ref=r.hostname;}}catch{/* Ignore malformed stored or referrer data. */}
  const value:BuyerAcquisition={source:clean(u.searchParams.get('utm_source')),medium:clean(u.searchParams.get('utm_medium')),campaign:clean(u.searchParams.get('utm_campaign')),content:clean(u.searchParams.get('utm_content')),referrer:ref,landing:u.pathname,capturedAt:new Date().toISOString()};
  sessionStorage.setItem(key,JSON.stringify(value));return value;
 }catch{return {};}
}
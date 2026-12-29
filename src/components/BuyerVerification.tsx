import {useEffect,useRef} from 'react';
type TurnstileApi={render:(el:HTMLElement,options:Record<string,unknown>)=>string;remove:(id:string)=>void};
declare global{interface Window{turnstile?:TurnstileApi}}
export default function BuyerVerification({siteKey,onToken}:{siteKey:string;onToken:(token:string)=>void}){
 const root=useRef<HTMLDivElement>(null),callback=useRef(onToken);callback.current=onToken;
 useEffect(()=>{let live=true,id:string|undefined;let script=document.querySelector<HTMLScriptElement>('script[data-buyer-turnstile]');const render=()=>{if(live&&root.current&&window.turnstile&&!id)id=window.turnstile.render(root.current,{sitekey:siteKey,callback:(token:string)=>callback.current(token),'expired-callback':()=>callback.current(''),'error-callback':()=>callback.current('')});};if(!script){script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;script.defer=true;script.dataset.buyerTurnstile='true';document.head.appendChild(script);}script.addEventListener('load',render);render();return()=>{live=false;script?.removeEventListener('load',render);if(id)window.turnstile?.remove(id);callback.current('');};},[siteKey]);
 return <div ref={root}/>;
}

import { useEffect, useState } from 'react';
import { ABOUT } from '@/content/about';
import { persistAttribution } from '@/lib/tracking';
import { usePageMeta } from '@/lib/seo';

const headings = ['The Property Experience You Deserve','What Feeling of Royalty Means','Who We Are','Part of Something Bigger','The Royal Treatment Experience','A More Transparent Property Experience','A Vision for Better Living','Your Next Chapter Starts Here'];
const schema = {'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':'https://classyhomes.classygroups.com/#organization',name:'Classy Homes',parentOrganization:{'@type':'Organization',name:'Classy Group'}},{'@type':'WebPage','@id':'https://classyhomes.classygroups.com/about',url:'https://classyhomes.classygroups.com/about',about:{'@id':'https://classyhomes.classygroups.com/#organization'}}]};
function Copy({lines}:{lines:readonly string[]}) { return <div className="space-y-4 text-ink-soft leading-relaxed">{lines.map((p,i)=><p key={i}>{p}</p>)}</div>; }
export default function AboutPage(){
 const [active,setActive]=useState<number|null>(null);
 useEffect(()=>{persistAttribution()},[]);
 usePageMeta({title:'About Classy Homes',description:ABOUT.sections[0][1],path:'/about',noindex:true,structuredData:schema});
 return <main className="min-h-screen bg-ivory">
 {ABOUT.sections.map((section,index)=><section key={index} id={'about-section-'+(index+1)} className={`section-pad border-b border-line ${index%2?'bg-white':''}`}><div className="container-content">
 {index===0?<h1 className="text-4xl sm:text-5xl font-semibold mb-8">{section[0]}</h1>:<><p className="eyebrow">{headings[index]}</p><h2 className="mt-3 mb-8 text-3xl sm:text-4xl font-semibold max-w-3xl">{section[0]}</h2></>}
 <div className="max-w-3xl"><Copy lines={section.slice(1)}/></div>
 {index===0&&<a className="btn-primary inline-block mt-8" href="/gde">Explore Properties</a>}
 {index===2&&<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-8">{ABOUT.services.map(([title,description])=><article key={title} className="bg-white border border-line p-6"><h3 className="font-semibold text-xl mb-3">{title}</h3><p className="text-ink-soft">{description}</p></article>)}</div>}
 {index===4&&<><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-8">{ABOUT.principles.map(([title,description])=><article key={title} className="bg-white border border-line p-6"><h3 className="font-semibold text-xl mb-3">{title}</h3><p className="text-ink-soft">{description}</p></article>)}</div><aside className="mt-10 border border-line bg-ivory p-6"><h3 className="text-2xl font-semibold mb-4">A Customer's Experience</h3><Copy lines={ABOUT.testimonial}/></aside></>}
 {index===5&&<><div className="grid gap-4 lg:grid-cols-5 mt-8">{ABOUT.stages.map(([title,summary,...details],i)=><article key={title} className="border border-line bg-white p-4"><h3 className="font-semibold mb-3">{String(i+1).padStart(2,'0')}. {title}</h3><p className="text-ink-soft mb-4">{summary}</p><button type="button" aria-expanded={active===i} aria-controls={'about-stage-'+i} onClick={()=>setActive(active===i?null:i)} className="text-brand-blue underline underline-offset-4 focus-visible:outline-2">{active===i?'−':'+'}</button>{active===i&&<div id={'about-stage-'+i} className="mt-4"><Copy lines={details}/></div>}</article>)}</div><h3 className="text-xl font-semibold mt-8 mb-4">Why This Matters</h3><div className="max-w-3xl"><Copy lines={ABOUT.why}/></div></>}
 {index===7&&<><a className="btn-primary inline-block mt-8" href="/gde">Explore Properties</a><p className="mt-8 font-semibold">{ABOUT.closing}</p></>}
 </div></section>)}
 </main>;
}
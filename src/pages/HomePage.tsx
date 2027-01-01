import { useState } from 'react';
import { HomeReviews } from '@/components/CustomerReviews';
import { Link } from 'react-router-dom';
import { persistAttribution } from '@/lib/tracking';
import { useEffect } from 'react';
import { usePageMeta } from '@/lib/seo';
import { whatsappHref } from '@/content/whatsapp';

const journeys = [
  ["I'm Looking to Buy", "Find a property that fits your needs, budget and intended use.", "Explore the Buying Experience"],
  ["I'm Looking to Sell", "Understand your selling options, offers and the next steps.", "Discover How We Help Sellers"],
  ["I'm Looking to Invest", "Explore opportunities and assess the assumptions, costs and risks.", "Explore Investment Opportunities"],
  ["I'm Looking to Develop", "Discuss a development idea, land opportunity or property project.", "Explore Development Services"],
  ["I Need Property Management", "Explore support for property and facility responsibilities.", "Explore Property Management"],
] as const;
const principles = [
  ["Recognised", "Your goals, preferences and circumstances matter. We want to understand what you're actually looking for rather than treat every customer as another enquiry."],
  ["Respected", "Your time, resources and decisions deserve thoughtful attention throughout your property journey."],
  ["Reassured", "You should have the opportunity to understand the property, the relevant information and the decisions ahead of you."],
  ["Relieved", "Property journeys can involve complicated decisions. We aim to make the process easier to understand and navigate."],
  ["Rewarded", "The experience should deliver meaningful value beyond simply completing a transaction."],
  ["Remembered", "Our relationship with you should not end when a transaction is complete."],
] as const;
const faqs = [
  ["What does Classy Homes do?", "Classy Homes provides real estate services spanning property buying and selling, property development, property management, investment opportunities and real estate consultancy.\n\nThe specific services available depend on the nature and location of your requirements."],
  ["Can Classy Homes help me find a property?", "Yes. You can explore available property listings on our website or contact our team to discuss what you're looking for."],
  ["Does Classy Homes work with property sellers?", "Yes. If you're considering selling a property, you can contact our team to discuss your property and explore the available options."],
  ["Does Classy Homes offer property management?", "Property management is part of our service offering. Contact our team to discuss your property, requirements and the scope of support available."],
  ["Can I approach Classy Homes about a property investment opportunity?", "Yes. You can contact our team to discuss your investment interests and explore relevant opportunities. Individual opportunities should be assessed carefully before making a decision."],
  ["Where is Classy Homes located?", "Classy Homes is based in Port Harcourt, Rivers State. You can find our confirmed office location and contact details on this page."],
  ["How do I get started?", "You can begin by exploring our available properties, learning about our services or telling us what you need through our enquiry form. Our team will review your request and get back to you."],
  ["Who is Classy Homes suitable for?", "Our approach is for people who value a property solution that fits their needs, clear guidance and a better experience throughout the decision. If you already know what you want or are still working it out, tell us what matters to you so we can identify the relevant next step."],
  ["Can I get help if I have more than one property need?", "Yes. Explain the needs that overlap, such as buying, letting, developing or managing a property. The team can consider them together and discuss which service or next step is relevant."],
  ["Does Classy Homes guarantee the outcome of a property decision?", "No. Property decisions involve uncertainty and depend on the specific circumstances. The aim is to help you understand your options, relevant risks and the scope of any agreed support before deciding how to proceed."],
] as const;

const section = "section-pad border-b border-line";
const wrap = "container-content";
const card = "border border-line bg-white p-6";
function Cards({ items, destinations }: { items: readonly (readonly [string, string, ...string[]])[]; destinations?: readonly string[] }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-8">{items.map(([title, text, cta], index) => <article key={title} className={card}><h3 className="text-xl font-semibold mb-3">{title}</h3><p className="text-ink-soft">{text}</p>{cta && destinations?.[index] && <Link className="btn-ghost inline-block mt-5" to={destinations[index]}>{cta}</Link>}</article>)}</div>;
}

export default function HomePage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  useEffect(() => { persistAttribution(); }, []);
  usePageMeta({ title: 'Classy Homes | Real Estate Company in Port Harcourt', description: 'Discover Classy Homes, a real estate company in Port Harcourt offering property solutions for buying, selling, investment, development and management.', exactTitle: true, path: '/' });
  return <main className="min-h-screen bg-ivory" data-page-id="homepage" data-page-version="COPY-HOME-001-v1.2">
    <section id="home_hero" className={`${section} relative isolate overflow-hidden`}>
      <img src="/homepage%20hero%20fall%20back%20pic.jpeg" alt="" aria-hidden="true" className="absolute inset-0 -z-30 h-full w-full object-cover" />
      <video autoPlay muted loop playsInline preload="metadata" poster="/property%20tour%20video%20thumbnail%20.png" aria-hidden="true" tabIndex={-1} className="absolute inset-0 -z-20 h-full w-full object-cover">
        <source src="/Property%20tour%20video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/75 to-black/45" aria-hidden="true" />
      <div className={`${wrap} relative z-10 text-white hero-copy`}>
        <style>{`#home_hero .eyebrow,#home_hero .text-ink-soft{color:rgba(255,255,255,.88)} #home_hero .btn-ghost{color:white;background:transparent;border-color:rgba(255,255,255,.7)}`}</style>
      <p className="eyebrow">A BETTER WAY TO EXPERIENCE REAL ESTATE</p>
      <h1 className="text-4xl sm:text-5xl mt-4 mb-8">Make Better Property Decisions. Enjoy a Better Property Experience.</h1>
      <div className="max-w-3xl space-y-4 text-ink-soft">
        <p>Buying, selling, developing or investing in property involves more than finding an option that looks right. You need a decision that fits your needs and a process that gives you clear information, relevant support and room to choose.</p>
        <p>Classy Homes brings together property services and a customer experience designed around what matters to you.</p>
      </div><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/contact/assessment?origin=homepage&section=hero&cta=tell-us-what-you-need">Tell Us What You Need</Link><Link className="btn-ghost" to="/gde">Explore Properties</Link><a className="btn-ghost" href={whatsappHref("Hello Classy Homes, I would like to make an enquiry.") ?? undefined} target="_blank" rel="noreferrer">Chat With Us on WhatsApp</a></div>
    </div></section>
    <section id="home_journeys" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">What Are You Looking to Achieve?</h2><p className="mt-4 text-ink-soft">Choose the journey that best describes what you need. If you are still working it out, tell us about your situation and we will help identify the next step.</p><Cards items={journeys} destinations={["/services/buyer-page","/services/seller-page","/services","/services","/services"]}/><Link className="text-link inline-block mt-6" to="/services">Explore all Classy Homes services</Link></div></section>
    <section id="home_properties" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">Find a Property That Fits Your Next Chapter.</h2><p className="mt-4 text-ink-soft">Explore the properties currently presented by Classy Homes and consider whether an opportunity fits your plans.</p><article className="mt-8 grid overflow-hidden border border-line bg-white md:grid-cols-2"><Link to="/gde/de-rawlings" aria-label="Explore De Rawlings Smart Home" className="block min-h-64"><img src="/Properties%20hero%20fallback%20image.jpeg" alt="Exterior view of the De Rawlings Smart Home development" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="h-full min-h-64 w-full object-cover"/><span className="sr-only">Explore De Rawlings Smart Home</span></Link><div className="flex flex-col justify-center p-6 sm:p-8"><p className="eyebrow">FEATURED DEVELOPMENT</p><h3 className="mt-3 text-2xl font-semibold text-ink">De Rawlings Smart Home</h3><p className="mt-3 text-ink-soft">Explore the development, its residential features, location and available purchase or leasing arrangements.</p><Link className="btn-primary mt-6 self-start" to="/gde/de-rawlings">Explore De Rawlings</Link></div></article><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/gde">Explore All Properties</Link><Link className="btn-ghost" to="/contact/assessment?origin=homepage&section=properties&cta=tell-us-what-you-need">Looking for Something Specific? Tell Us What You Need.</Link></div></div></section>
    <section id="home_why" className={section}><div className={wrap}>
      <p className="eyebrow">WHY CLASSY HOMES</p><h2 className="text-3xl font-semibold mt-4">A Better Property Experience Should Be Clear in the Way We Work.</h2>
      <p className="max-w-3xl mt-5 text-ink-soft">Good property support is more than listing a property or arranging a viewing. It means understanding what you are trying to achieve, making relevant information and uncertainties clear, and agreeing who is responsible for each next step.</p>
      <h3 className="text-2xl font-semibold mt-8">The Customer Experience We Aim to Deliver</h3>
      <Cards items={principles}/>
      <div className="max-w-3xl mt-8 space-y-3 text-ink-soft">
        <h3 className="text-2xl font-semibold text-ink">Confidence Should Come From a Process, Not Just a Promise.</h3>
        <p>Where a property transaction requires it, the Classy Homes Transaction Assurance Framework is intended to make key stages easier to examine: independent legal representation, property and ownership checks, documented agreements, controlled payment and transfer, and documented handover. The checks and responsibilities depend on the transaction and the professionals involved.</p>
      </div>
      <div className="mt-8"><Link to="/about" className="btn-primary">Learn About Classy Homes</Link></div>
    </div></section>
    <section id="home_suitability" className={section}><div className={wrap}>
      <p className="eyebrow">IS THE CLASSY HOMES APPROACH RIGHT FOR YOU?</p>
      <h2 className="text-3xl font-semibold mt-4">The Right Property Company Depends on What You Value.</h2>
      <p className="mt-4 text-ink-soft">Our approach is not intended to be the right fit for everyone. What matters is whether the way we work reflects what you value and the kind of property experience you want.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className={card}>
          <h3 className="text-xl font-semibold">You may be a Classy Homes person if…</h3>
          <p className="mt-3 text-ink-soft"><strong>Solution —</strong> You value a property solution that begins with understanding your objectives, examining what a suitable outcome means for you and helping you make a better-informed decision.</p>
          <p className="mt-3 text-ink-soft"><strong>Convenience —</strong> You appreciate having the agreed work and relevant responsibilities coordinated, so you can focus on other priorities without having to manage every detail yourself.</p>
          <p className="mt-3 text-ink-soft"><strong>Experience —</strong> You value clear communication, considered guidance, respect for your decisions and a customer and transaction experience where relevant concerns, responsibilities and checks are made visible.</p>
        </article>
        <article className={card}>
          <h3 className="text-xl font-semibold">Our approach may not be right for you if…</h3>
          <p className="mt-3 text-ink-soft"><strong>Solution —</strong> You prefer to make property decisions primarily through immediate price, appearance or availability and do not want wider suitability and transaction considerations examined.</p>
          <p className="mt-3 text-ink-soft"><strong>Convenience —</strong> You prefer to manage every part of the process independently and do not value having an agency coordinate the agreed work or provide support.</p>
          <p className="mt-3 text-ink-soft"><strong>Experience —</strong> You prioritise minimal interaction, the lowest immediate cost or speed over communication, guidance and a more considered transaction experience.</p>
          <p className="mt-3 text-ink-soft">Neither preference makes someone a better or worse customer. The important thing is choosing an approach that genuinely fits what you want.</p>
        </article>
      </div>
    </div></section>
    <section id="home_process" className={section}><div className={wrap}>
      <p className="eyebrow">HOW WE WORK</p>
      <h2 className="text-3xl font-semibold mt-4">A Clear Next Step Starts With Understanding Your Situation.</h2>
      <p className="mt-4 text-ink-soft">The right route depends on your goal, the options available and what still needs to be established.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <article className={card}><h3 className="text-xl font-semibold">1. Tell Us What You Need</h3><p className="mt-3 text-ink-soft">Share your goals, requirements, timing and the questions you need answered.</p></article>
        <article className={card}><h3 className="text-xl font-semibold">2. Review the Options</h3><p className="mt-3 text-ink-soft">We consider relevant opportunities, identify gaps and clarify what needs further checking.</p></article>
        <article className={card}><h3 className="text-xl font-semibold">3. Agree the Next Step</h3><p className="mt-3 text-ink-soft">We explain the suitable direction, scope and any applicable costs before additional work begins.</p></article>
      </div>
      <Link className="btn-primary inline-block mt-8" to="/contact/assessment?origin=homepage&section=process&cta=tell-us-what-you-need">Tell Us What You Need</Link>
    </div></section>
    <section id="home_reviews" className={section}><div className={wrap}><p className="eyebrow">EXPERIENCES THAT SPEAK FOR THEMSELVES</p><h2 className="text-3xl font-semibold mt-4">Don't Just Take Our Word for It.</h2><p className="mt-4 text-ink-soft">Read feedback shared by people who have engaged with Classy Homes.</p><HomeReviews/></div></section>
    <section id="home_founder" className={section}><div className={wrap}><p className="eyebrow">THE VISION BEHIND CLASSY HOMES</p><h2 className="text-3xl font-semibold mt-4">Building Businesses People Would Want to Return To.</h2><div className="mt-7 max-w-3xl"><img src="/CAPT-PERRY-AGADA-FOUNDER-CEO-OF-CLASSY.gif" alt="Perry Agada, founder of Classy Homes" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="w-full max-h-[28rem] object-cover object-center rounded-sm"/></div><div className="max-w-3xl mt-8 space-y-4 text-ink-soft"><p>Perry Agada founded Classy Homes as the real-estate arm of Classy Group, with a vision to make the quality of the customer experience matter as much as the service itself.</p><p>That vision shapes the way Classy Homes approaches property decisions and informs its interest in more considered, modern living environments.</p></div><Link to="/about" className="btn-primary inline-block mt-8">Discover the Story Behind Classy Homes</Link></div></section>
    <section id="home_location" className={section}><div className={wrap}><p className="eyebrow">ROOTED IN PORT HARCOURT. CONNECTED TO YOUR PROPERTY GOALS.</p><h2 className="text-3xl font-semibold mt-4">Real Estate Support Across Port Harcourt and Rivers State.</h2><p className="mt-4 text-ink-soft">Classy Homes is based in Port Harcourt, Rivers State. Contact the team to discuss your property requirements and confirm whether the relevant service is available in your location.</p></div></section>
    <section id="home_faq" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">Questions About Your Property Journey?</h2><p className="mt-4 text-ink-soft">Here are answers to some questions you may have as you explore Classy Homes.</p><div className="mt-8 space-y-3">{faqs.map(([q,a],i)=><div key={q} className={card}><button type="button" className="w-full text-left flex justify-between gap-4 font-semibold" aria-expanded={activeFaq===i} aria-controls={`home-faq-${i}`} onClick={()=>setActiveFaq(activeFaq===i?null:i)}>{q}<span aria-hidden="true">{activeFaq===i?'−':'+'}</span></button><div id={`home-faq-${i}`} hidden={activeFaq!==i} className="mt-4 text-ink-soft whitespace-pre-line">{a}</div></div>)}</div><Link className="btn-primary inline-block mt-8" to="/contact/assessment?origin=homepage&section=faq&cta=tell-us-what-you-need">Tell Us What You Need</Link></div></section>
    <section id="home_final" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">Your Property Goals Deserve the Right Attention.</h2><p className="mt-4 text-ink-soft">Tell us what you are trying to achieve. We will review your enquiry and discuss an appropriate next step.</p><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/contact/assessment?origin=homepage&section=final&cta=tell-us-what-you-need">Tell Us What You Need</Link><a className="btn-ghost" href="https://wa.me/2347063141555" target="_blank" rel="noreferrer">Chat With Us on WhatsApp</a></div></div></section>
  </main>;
}

import { useState } from 'react';
import { HomeReviews } from '@/components/CustomerReviews';
import { Link } from 'react-router-dom';
import { persistAttribution } from '@/lib/tracking';
import { useEffect } from 'react';
import { usePageMeta } from '@/lib/seo';
import { whatsappHref } from '@/content/whatsapp';

const journeys = [
  ["I'm Looking to Buy", "Find a property that meets your needs, reflects your standards and makes sense for the future you're planning.", "Explore the Buying Experience"],
  ["I'm Looking to Sell", "Your property deserves more than simply being listed. Explore a more considered approach to presenting your property and connecting with prospective buyers.", "Discover How We Help Sellers"],
  ["I'm Looking to Invest", "Explore property opportunities and consider how they align with your investment objectives, expectations and plans.", "Explore Investment Opportunities"],
  ["I'm Looking to Develop", "Have a development idea, land opportunity or property project in mind? Discover how we can help you explore the next steps.", "Explore Development Services"],
  ["I Need Property Management", "Property ownership comes with ongoing responsibilities. Discover support for managing your property and the needs associated with it.", "Explore Property Management"],
] as const;
const services = [
  ["Property Sales & Acquisition", "Whether you're looking to acquire a property or bring one to market, discover a more considered approach to your buying or selling journey.", "Explore Property Sales & Acquisition"],
  ["Property Development", "Have a property development opportunity or project in mind? Explore how we can support your development objectives and the journey towards bringing your plans to life.", "Explore Property Development"],
  ["Property & Facility Management", "Managing a property involves more than simply owning it. Explore support for overseeing property responsibilities, facilities and ongoing management needs.", "Explore Property Management"],
  ["Property Investment & Land Banking", "Considering property as part of your investment plans? Explore opportunities and discuss how they relate to your objectives and expectations.", "Explore Property Investment"],
  ["Real Estate Consultancy", "Sometimes, the most important step is knowing what to consider before making a property decision. Explore how our real estate consultancy can help you assess your options.", "Explore Real Estate Consultancy"],
] as const;
const principles = [
  ["Recognised", "Your goals, preferences and circumstances matter. We want to understand what you're actually looking for rather than treat every customer as another enquiry."],
  ["Respected", "Your time, resources and decisions deserve thoughtful attention throughout your property journey."],
  ["Reassured", "You should have the opportunity to understand the property, the relevant information and the decisions ahead of you."],
  ["Relieved", "Property journeys can involve complicated decisions. We aim to make the process easier to understand and navigate."],
  ["Rewarded", "The experience should deliver meaningful value beyond simply completing a transaction."],
  ["Remembered", "Our relationship with you should not end when a transaction is complete."],
] as const;
const experience = [
  ["Understand Your Goals", "We begin by understanding your needs, preferences and what a successful outcome looks like to you."],
  ["Explore Your Options", "With a clearer understanding of your objectives, we help you explore relevant property opportunities, services or possible next steps."],
  ["Make Informed Decisions", "Property decisions deserve careful consideration. We aim to give you the information and guidance needed to evaluate your options."],
  ["Move Forward With Confidence", "When you're ready to proceed, we support your next steps and help you navigate the journey towards your intended outcome."],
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
        <p>Buying, selling, developing or investing in property shouldn't mean having to choose between getting the right outcome and receiving the experience you deserve.</p>
        <p>At Classy Homes, we bring together property solutions, thoughtful guidance and a customer experience designed around what matters to you — helping you make more informed decisions and move forward with greater clarity and confidence.</p>
        <p>Whether you're looking to buy a home, sell a property, explore investment opportunities or develop a property, you deserve both a better outcome and a better experience getting there.</p>
      </div><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/contact/assessment?origin=homepage&section=hero&cta=tell-us-what-you-need">Tell Us What You Need</Link><Link className="btn-ghost" to="/gde">Explore Properties</Link><a className="btn-ghost" href={whatsappHref("Hello Classy Homes, I would like to make an enquiry.") ?? undefined} target="_blank" rel="noreferrer">Chat With Us on WhatsApp</a></div>
    </div></section>
    <section id="home_trust" className={section}><div className={wrap}><p className="eyebrow">THE PEOPLE AND EXPERIENCE BEHIND CLASSY HOMES</p><p className="mt-4 text-ink-soft">A property decision deserves a company you can learn about, evaluate and engage with confidently.</p></div></section>
    <section id="home_journeys" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">What Are You Looking to Achieve?</h2><p className="mt-4 text-ink-soft">Every property journey is different. Whether you already know what you want or you're still exploring your options, start with the journey that best describes your situation.</p><Cards items={journeys} destinations={["/services/buyer-page","/services/seller-page","/services","/services","/services"]}/></div></section>
    <section id="home_services" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">Property Solutions Built Around What You Need.</h2><p className="mt-4 text-ink-soft">From finding the right property to developing, managing or investing in one, your requirements deserve more than a one-size-fits-all approach.</p><p className="mt-4 text-ink-soft">Explore the services we provide and discover how Classy Homes can support your property goals.</p><Cards items={services} destinations={["/services","/services","/services","/services","/services"]}/></div></section>
    <section id="home_properties" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">Find a Property That Fits Your Next Chapter.</h2><p className="mt-4 text-ink-soft">A property is more than an address. It can be the beginning of a new home, a business opportunity, an investment or a new direction.</p><p className="mt-4 text-ink-soft">Explore available properties and discover opportunities that align with what matters to you.</p><article className="mt-8 grid overflow-hidden border border-line bg-white md:grid-cols-2"><Link to="/gde/de-rawlings" aria-label="Explore De Rawlings Smart Home" className="block min-h-64"><img src="/Properties%20hero%20fallback%20image.jpeg" alt="Exterior view of the De Rawlings Smart Home development" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="h-full min-h-64 w-full object-cover"/><span className="sr-only">Explore De Rawlings Smart Home</span></Link><div className="flex flex-col justify-center p-6 sm:p-8"><p className="eyebrow">FEATURED DEVELOPMENT</p><h3 className="mt-3 text-2xl font-semibold text-ink">De Rawlings Smart Home</h3><p className="mt-3 text-ink-soft">Explore the development, its residential features, location and available purchase or leasing arrangements.</p><Link className="btn-primary mt-6 self-start" to="/gde/de-rawlings">Explore De Rawlings</Link></div></article><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/gde">Explore All Properties</Link><Link className="btn-ghost" to="/contact/assessment?origin=homepage&section=properties&cta=tell-us-what-you-need">Looking for Something Specific? Tell Us What You Need.</Link></div></div></section>
    <section id="home_why" className={section}><div className={wrap}>
      <p className="eyebrow">A BETTER STANDARD FOR PROPERTY DECISIONS</p><h2 className="text-3xl font-semibold mt-4">Choosing a Real Estate Company Should Be About More Than What It Promises.</h2>
      <div className="max-w-3xl mt-8 space-y-4 text-ink-soft">
        <p>When people choose a real estate company, they often begin with the obvious things: the properties it advertises, the price it offers, how quickly it responds or how confidently it promises to help.</p><p>Those things may matter. But they don't always tell you what your experience will actually be like.</p>
        <p>What happens when you need clearer information? When you have questions about documentation? When something needs to be explained? When your requirements are different from what was initially presented? Or when you need support beyond the first conversation?</p>
        <p>A property decision is too important to be based on promises alone.</p><p>The better question is: What kind of experience, information and process can you expect from the people you choose to work with?</p>
        <p>At Classy Homes, we believe a better property experience should be built around more than completing a transaction.</p><p>It should begin with understanding your needs, giving your decisions the attention they deserve and creating a process in which you feel properly considered.</p>
      </div><h3 className="text-2xl font-semibold mt-8">A Customer Experience That Goes Beyond the Transaction</h3><Cards items={principles}/>
      <div className="max-w-3xl mt-8 space-y-4 text-ink-soft"><h3 className="text-2xl font-semibold text-ink">Confidence Should Come From a Process, Not Just a Promise.</h3><p>Property transactions are significant decisions, and the risks associated with ownership, documentation, payment and transfer should never be overlooked.</p><p>That's why Classy Homes has established the Transaction Assurance Framework — a structured approach designed to support safer, more transparent and better-guided property transactions.</p><p>The framework covers five important areas:</p><ol className="list-decimal pl-6 space-y-2"><li><strong>Independent Legal Representation</strong> — ensuring the buyer has the opportunity for independent legal guidance throughout the transaction.</li><li><strong>Property &amp; Ownership Verification</strong> — examining relevant property and ownership documentation.</li><li><strong>Documented Agreements &amp; Obligations</strong> — ensuring the agreed terms and responsibilities are properly documented.</li><li><strong>Controlled Payment &amp; Transfer</strong> — providing a clearer, documented process for payment and transfer.</li><li><strong>Documented Handover</strong> — establishing a clear record of the property's handover and relevant obligations.</li></ol><p>Together, these principles help move property transactions beyond verbal assurances towards a more structured process in which the important details receive proper attention.</p><p>Because the right property matters. But so does the experience of finding it, acquiring it, selling it or managing it — and having greater confidence in the process along the way.</p></div>
      <div className="mt-8 flex flex-wrap gap-4"><Link to="/about" className="btn-primary">Discover the Classy Homes Experience</Link><Link to="/about" className="btn-ghost">Learn About Our Transaction Assurance Framework</Link></div>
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
    <section id="home_risk" className={section}><div className={wrap}>
      <p className="eyebrow">A MORE CONSIDERED PROPERTY EXPERIENCE</p>
      <h2 className="text-3xl font-semibold mt-4">Property Decisions Carry Risks. The Process Should Help You Manage Them.</h2>
      <p className="mt-4 text-ink-soft">A better property experience isn't just about achieving the desired outcome. It's about understanding what could go wrong, reducing avoidable risks and having a process for managing the things that matter along the way.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <article className={card}><h3 className="text-xl font-semibold">Customer Experience</h3><p className="mt-3 text-ink-soft">Understanding your needs, expectations and concerns, and treating you with the attention and respect you deserve.</p></article>
        <article className={card}><h3 className="text-xl font-semibold">Risk Management</h3><p className="mt-3 text-ink-soft">Identifying relevant risks, considering their potential impact and making important uncertainties visible before you commit.</p></article>
        <article className={card}><h3 className="text-xl font-semibold">Transaction Experience</h3><p className="mt-3 text-ink-soft">Creating greater clarity, accountability and structure around the relevant checks, agreements, payments and handover.</p></article>
      </div>
      <p className="mt-6 text-ink-soft">Risk management does not mean eliminating every risk. It means taking relevant risks seriously, communicating limitations and using appropriate checks and safeguards throughout the property journey.</p>
    </div></section>
    <section id="home_process" className={section}><div className={wrap}>
      <p className="eyebrow">OUR PROCESS</p>
      <h2 className="text-3xl font-semibold mt-4">From Understanding What You Need to Finding a Suitable Direction.</h2>
      <p className="mt-4 text-ink-soft">A property enquiry is the beginning of a conversation. The right next step depends on what you're trying to achieve, the options available and whether a suitable way forward can be developed.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className={card}><h3 className="text-xl font-semibold">1. Tell Us What You Need</h3><p className="mt-3 text-ink-soft">Share your goals, circumstances and preferences so we can understand what matters to you.</p></article>
        <article className={card}><h3 className="text-xl font-semibold">2. Explore Existing Opportunities</h3><p className="mt-3 text-ink-soft">We review relevant options through our existing market connections and sources.</p></article>
        <article className={card}><h3 className="text-xl font-semibold">3. Develop a Suitable Strategy</h3><p className="mt-3 text-ink-soft">Where the initial search does not produce a suitable direction, we consider additional approaches. We discuss their requirements and any additional costs with you before proceeding.</p></article>
        <article className={card}><h3 className="text-xl font-semibold">4. Assess Suitability and Agree the Next Step</h3><p className="mt-3 text-ink-soft">We consider whether the proposed direction fits your objectives and circumstances. If we cannot identify a suitable way forward, we tell you rather than encouraging you to proceed with an unsuitable option.</p></article>
      </div>
      <Link className="btn-primary inline-block mt-8" to="/contact/assessment?origin=homepage&section=process&cta=tell-us-what-you-need">Tell Us What You Need</Link>
    </div></section>
    <section id="home_reviews" className={section}><div className={wrap}><p className="eyebrow">EXPERIENCES THAT SPEAK FOR THEMSELVES</p><h2 className="text-3xl font-semibold mt-4">Don't Just Take Our Word for It.</h2><p className="mt-4 text-ink-soft">A better property experience should be reflected in the experiences of the people who have worked with us.</p><p className="mt-4 text-ink-soft">Hear from customers who have engaged with Classy Homes and discover what their experiences have meant to them.</p><HomeReviews/></div></section>
    <section id="home_experience" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">A Better Property Experience Starts With Understanding You.</h2><p className="mt-4 text-ink-soft">No two property journeys are exactly alike. That's why we believe the experience should begin with understanding what you're trying to achieve — not simply showing you what's available.</p><Cards items={experience}/><Link className="btn-primary inline-block mt-8" to="/contact/assessment?origin=homepage&section=experience&cta=tell-us-what-you-need">Tell Us What You Need</Link></div></section>
    <section id="home_founder" className={section}><div className={wrap}><p className="eyebrow">THE VISION BEHIND CLASSY HOMES</p><h2 className="text-3xl font-semibold mt-4">Building Businesses People Would Want to Return To.</h2><div className="mt-7 max-w-3xl"><img src="/CAPT-PERRY-AGADA-FOUNDER-CEO-OF-CLASSY.gif" alt="Perry Agada, founder of Classy Homes" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="w-full max-h-[28rem] object-cover object-center rounded-sm"/></div><div className="max-w-3xl mt-8 space-y-4 text-ink-soft"><p>For Perry Agada, the vision behind Classy Homes extends beyond helping people buy, sell or develop property.</p><p>It is rooted in a broader ambition: building businesses that customers would genuinely want to return to — businesses where the quality of the experience matters just as much as the service being provided.</p><p>With this vision, Perry founded Classy Homes to bring a more thoughtful, customer-centred property experience to the Port Harcourt and Rivers State real estate market.</p><p>As the founder and head developer, he has helped shape the brand around the belief that people deserve to feel valued, respected and properly considered throughout their property journeys.</p><p>That same vision extends into the properties being developed.</p><p>The De Rawlings Smart Home project is one expression of this ambition: bringing together property development and the possibilities of a more considered, modern living experience.</p></div><Link to="/about" className="btn-primary inline-block mt-8">Discover the Story Behind Classy Homes</Link></div></section>
    <section id="home_location" className={section}><div className={wrap}><p className="eyebrow">ROOTED IN PORT HARCOURT. CONNECTED TO YOUR PROPERTY GOALS.</p><h2 className="text-3xl font-semibold mt-4">Real Estate Support Across Port Harcourt and Rivers State.</h2><p className="mt-4 text-ink-soft">Classy Homes is based in Port Harcourt, Rivers State, and serves customers exploring property opportunities and real estate services across its operating areas.</p><p className="mt-4 text-ink-soft">Whether you're looking to buy, sell, invest, develop or manage property, speak with our team about your requirements and the locations we cover.</p></div></section>
    <section id="home_faq" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">Questions About Your Property Journey?</h2><p className="mt-4 text-ink-soft">Here are answers to some questions you may have as you explore Classy Homes.</p><div className="mt-8 space-y-3">{faqs.map(([q,a],i)=><div key={q} className={card}><button type="button" className="w-full text-left flex justify-between gap-4 font-semibold" aria-expanded={activeFaq===i} aria-controls={`home-faq-${i}`} onClick={()=>setActiveFaq(activeFaq===i?null:i)}>{q}<span aria-hidden="true">{activeFaq===i?'−':'+'}</span></button><div id={`home-faq-${i}`} hidden={activeFaq!==i} className="mt-4 text-ink-soft whitespace-pre-line">{a}</div></div>)}</div><Link className="btn-primary inline-block mt-8" to="/contact/assessment?origin=homepage&section=faq&cta=tell-us-what-you-need">Tell Us What You Need</Link></div></section>
    <section id="home_final" className={section}><div className={wrap}><h2 className="text-3xl font-semibold">Your Property Goals Deserve the Right Attention.</h2><p className="mt-4 text-ink-soft">Whether you're looking to buy, sell, develop, invest or manage property, the first step is understanding what matters to you.</p><p className="mt-4 text-ink-soft">Tell us what you're looking for, and let's explore how Classy Homes can help you move forward.</p><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/contact/assessment?origin=homepage&section=final&cta=tell-us-what-you-need">Tell Us What You Need</Link><a className="btn-ghost" href="https://wa.me/2347063141555" target="_blank" rel="noreferrer">Chat With Us on WhatsApp</a></div></div></section>
  </main>;
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { persistAttribution } from '@/lib/tracking';
import { usePageMeta } from '@/lib/seo';

// COPY-SERVICES-001 v0.2, CH-SERVICES-PKG-001 v1.0.
const serviceIds=['property_buying','property_selling','distress_property_buying','distress_property_selling','property_development','smart_homes','facility_management','land_banking','investment_consultancy','property_letting','real_estate_consultancy'] as const;
const categories = [
  {
    "name": "PROPERTY SALES & ACQUISITION",
    "id": "property-sales-acquisition",
    "services": [
      0,
      1,
      2,
      3
    ]
  },
  {
    "name": "PROPERTY DEVELOPMENT & SMART HOMES",
    "id": "property-development-smart-homes",
    "services": [
      4,
      5
    ]
  },
  {
    "name": "PROPERTY & FACILITY MANAGEMENT",
    "id": "property-facility-management",
    "services": [
      6
    ]
  },
  {
    "name": "PROPERTY INVESTMENT & LAND BANKING",
    "id": "property-investment-land-banking",
    "services": [
      7,
      8
    ]
  },
  {
    "name": "PROPERTY LETTING",
    "id": "property-letting",
    "services": [
      9
    ]
  },
  {
    "name": "REAL ESTATE CONSULTANCY",
    "id": "real-estate-consultancy",
    "services": [
      10
    ]
  }
] as const;
const services = [
  {
    "name": "PROPERTY BUYING",
    "q": "Looking to buy a home or property?",
    "body": "Finding a property you like is one thing. Finding one that genuinely suits your needs, budget and expectations is another. Before you commit, you should understand what you're buying—not just what it looks like or what the asking price says. With the right guidance, you can approach your search with greater clarity and make a decision based on more than first impressions.",
    "bullets": [
      "Your preferred location, budget and property requirements.",
      "The property's condition, features and suitability.",
      "Ownership, title documents and relevant transaction checks.",
      "The costs, obligations and terms involved in the purchase."
    ],
    "cta": "Tell Us What You're Looking For"
  },
  {
    "name": "PROPERTY SELLING",
    "q": "Looking to sell your property?",
    "body": "Putting your property on the market is only the beginning. You also want to attract serious interest, understand the offers you receive and know what's happening throughout the selling process. A successful sale is about more than getting enquiries. It's about finding a suitable buyer and moving towards an agreement that works for you.",
    "bullets": [
      "How your property is presented and positioned.",
      "How interested buyers are reached and engaged.",
      "How enquiries, inspections and offers are followed up.",
      "How you receive updates and understand the progress of your sale.",
      "The terms and next steps involved in completing the transaction."
    ],
    "cta": "Tell Us About Your Property"
  },
  {
    "name": "DISTRESS PROPERTY BUYING",
    "q": "Looking for a property being sold urgently or below its usual market value?",
    "body": "A property offered at a discount may look like an opportunity. But a lower asking price doesn't automatically make it a good deal. You need to understand why the property is being sold, what it is actually worth and whether the full cost of acquiring it makes sense. The goal is not simply to find a cheap property. It's to recognise an opportunity worth pursuing.",
    "bullets": [
      "The reason for the urgent sale and the seller's authority.",
      "The property's condition and realistic market value.",
      "Ownership, title documents and relevant legal checks.",
      "Outstanding obligations, renovation needs and additional costs.",
      "Whether the opportunity makes sense for your objectives."
    ],
    "cta": "Explore Distress Property Opportunities"
  },
  {
    "name": "DISTRESS PROPERTY SELLING",
    "q": "Need to sell your property quickly because of a pressing situation?",
    "body": "Sometimes circumstances make selling sooner more important than waiting for the ideal market conditions. But urgency doesn't mean you should be left without a clear understanding of your options—or feel pressured into accepting the first offer. A considered approach helps you understand your property's position, the buyers you can reach and the terms available to you.",
    "bullets": [
      "Your circumstances and how quickly you need to sell.",
      "Your property's condition and realistic market position.",
      "The type of buyer most likely to be suitable.",
      "The offers, payment arrangements and terms presented.",
      "The steps required to complete the sale."
    ],
    "cta": "Discuss Your Property Sale"
  },
  {
    "name": "PROPERTY DEVELOPMENT",
    "q": "Looking to develop a property or invest in a new development?",
    "body": "A property should offer more than a completed structure. Its design, layout, functionality and surroundings all influence how well it serves the people who will live in it. The decisions made during development shape the experience long after construction is complete. Our development direction places the experience of living in the property at the centre—with smart-home living as an important part of that vision.",
    "bullets": [
      "How the property will be used in everyday life.",
      "Layout, comfort, functionality and practical living needs.",
      "The quality of materials, finishes and construction.",
      "The surrounding environment and relevant infrastructure.",
      "Features that can improve the property's usefulness and appeal."
    ],
    "cta": "Explore Our Developments"
  },
  {
    "name": "SMART HOMES",
    "q": "Looking for a home that makes everyday living easier?",
    "body": "A smart home should do more than give you devices and technology to operate. It should make everyday activities more convenient, comfortable and manageable. The real value is not how many features a home has. It's how well those features work together to improve the way you live. Explore developments designed with smarter, more convenient living in mind.",
    "bullets": [
      "Control relevant home features conveniently.",
      "Improve comfort and everyday functionality.",
      "Monitor aspects of your home and security.",
      "Use technology without making daily life unnecessarily complicated.",
      "Understand how systems work and what support or maintenance they require."
    ],
    "cta": "Explore Smart-Home Developments"
  },
  {
    "name": "FACILITY MANAGEMENT",
    "q": "Do you need help keeping your building or facilities properly maintained?",
    "body": "A building can look impressive and still become difficult to manage when maintenance is neglected, problems keep recurring or issues take too long to resolve. What matters is not simply whether maintenance activities happen. It's whether the facilities continue to function as they should.",
    "bullets": [
      "Identifying maintenance needs before they become bigger problems.",
      "Coordinating attention to faults and repair requirements.",
      "Keeping facilities functional and suitable for their intended use.",
      "Making responsibilities and communication clearer.",
      "Understanding the work required and how it is being handled."
    ],
    "cta": "Discuss Your Facility Management Needs"
  },
  {
    "name": "LAND BANKING",
    "q": "Considering buying land to hold as a long-term investment?",
    "body": "Land banking can be an attractive investment idea, but buying land and waiting for its value to increase is not a complete investment strategy. The location, ownership, accessibility, development potential and demand for the area all matter. So do the costs and uncertainties involved in holding the land. A better land investment decision starts with understanding the land itself, not relying on promises about future appreciation.",
    "bullets": [
      "The location and its present accessibility.",
      "Ownership, title documentation and relevant verification.",
      "Permitted land use and development restrictions.",
      "Existing or planned infrastructure—and what is actually confirmed.",
      "Demand drivers, holding costs and possible exit options."
    ],
    "cta": "Explore Land Investment Opportunities"
  },
  {
    "name": "INVESTMENT CONSULTANCY",
    "q": "Looking for guidance before investing in property?",
    "body": "A property may look attractive and still be the wrong investment for your financial goals. You need to understand what you're investing in, what the numbers assume, what could affect the outcome and how the investment fits your plans. The aim is to help you assess the opportunity more clearly—not to promise returns or treat every property as the right investment.",
    "bullets": [
      "Your investment objectives and expected holding period.",
      "The property's value and the basis for its valuation.",
      "Purchase, development, maintenance and other relevant costs.",
      "Potential income, market assumptions and associated risks.",
      "Possible exit strategies and the conditions that could affect them."
    ],
    "cta": "Discuss Your Investment Plans"
  },
  {
    "name": "PROPERTY LETTING",
    "q": "Looking to rent or lease a home or property?",
    "body": "Finding a property is only part of the decision. You also want to know whether it suits your needs, what it will really cost and whether the terms work for your circumstances. The advertised rent is important, but it shouldn't be the only thing you consider.",
    "bullets": [
      "Location and access to the places that matter to you.",
      "The property's condition, facilities and suitability.",
      "The total costs involved—not just the rent.",
      "The proposed duration, payment arrangements and tenancy terms.",
      "Whether the property fits your intended use and occupancy needs."
    ],
    "cta": "Explore De Rawlings Leasing"
  },
  {
    "name": "REAL ESTATE CONSULTANCY",
    "q": "Need help making sense of a property decision?",
    "body": "Property decisions can involve several moving parts—market conditions, property value, documentation, investment considerations and the options available to you. When you don't have the right information, it's easy to make assumptions or overlook something important. Real estate consultancy provides a way to approach those decisions with more structure and a clearer understanding of the issues involved.",
    "bullets": [
      "Understand a property opportunity or challenge.",
      "Assess relevant market and property information.",
      "Identify questions that need further investigation.",
      "Compare available options and their implications.",
      "Make decisions with a clearer understanding of the factors involved."
    ],
    "cta": "Discuss Your Property Decision"
  }
] as const;
const faqs = [
  [
    "What property services does Classy Homes offer?",
    "Our services cover Property Sales & Acquisition, Property Development & Smart Homes, Property & Facility Management, Property Investment & Land Banking, Property Letting and Real Estate Consultancy. Each service addresses a different property need. You can explore the relevant section above to understand where to begin."
  ],
  [
    "Can I contact Classy Homes if I'm still exploring my options?",
    "Yes. You don't have to have every detail figured out before making an enquiry. Tell us what you're considering and what you need help understanding."
  ],
  [
    "Can I buy or sell a distressed property through Classy Homes?",
    "We provide separate pathways for people interested in acquiring distressed properties and owners who need to sell under pressing circumstances. Each situation requires its own assessment."
  ],
  [
    "Are smart homes part of Classy Homes' property development?",
    "Yes. Smart Homes are an important part of our property development direction, with an emphasis on making everyday living more convenient, comfortable and functional."
  ],
  [
    "Can I lease De Rawlings instead of buying it?",
    "Yes. De Rawlings is available for lease, subject to a suitable offer and agreed terms. Visit the dedicated leasing section on the property page to discuss your intended use, occupancy requirements, preferred duration and proposed offer."
  ],
  [
    "Does property investment consultancy guarantee returns?",
    "No. Property investment involves assumptions, costs and risks that need to be considered. Consultancy should help you assess an opportunity and its implications; it cannot guarantee a particular financial outcome."
  ],
  [
    "I'm not sure which service I need. What should I do?",
    "Tell us what you're trying to achieve or the property situation you're dealing with. We can use that information to help identify the most relevant next step."
  ]
] as const;
const combinedServiceFaq = ["Can I enquire about more than one service?", "Yes. Explain what you are trying to achieve and how the property needs relate to each other. The relevant services can be considered together, and the scope, responsibilities and applicable terms of any agreed work can be discussed before you commit."] as const;
const intro = ["Whether you're buying, selling, developing, letting or investing in property, the decision involves more than finding someone to handle the transaction. ","You want to understand your options, know what to look out for and feel confident about the decisions you're making. ","Explore our services to find the property solution that fits your situation—and a better way to approach what comes next."] as const;
const closing = ["Whether you're looking to buy, sell, develop, let or invest, the right next step begins with understanding what matters to you. ","Tell us what you're looking to achieve, and let's start from there."] as const;
const leasing = "De Rawlings is available for lease, subject to a suitable offer and agreed terms. If you’re interested, explore the dedicated leasing section to understand the property and discuss your intended use, occupancy requirements, preferred duration and proposed offer with Classy Homes.";

export default function ServicesPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  useEffect(() => { persistAttribution(); }, []);
  usePageMeta({ title: 'Classy Homes | Services', description: 'Explore our services to find the property solution that fits your situation—and a better way to approach what comes next.', path: '/services', noindex: true, exactTitle: true, canonicalOrigin: 'https://classyhomes.classygroups.com' });
  const section = 'section-pad border-b border-line scroll-mt-32';
  return <main className="min-h-screen bg-ivory" data-page-id="services" data-page-version="CH-SERVICES-PKG-001-v1.0">
    <section className="section-pad border-b border-line relative isolate overflow-hidden text-white">
      <img src="/homepage%20hero%20fall%20back%20pic.jpeg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover"/><div className="absolute inset-0 -z-10 bg-black/65" aria-hidden="true"/>
      <div className="container-content relative z-10">
      <p className="eyebrow">PROPERTY SOLUTIONS BUILT AROUND WHAT MATTERS TO YOU</p>
      <h1 className="text-4xl sm:text-5xl font-semibold mt-4 mb-8">Looking for the right property solution?</h1>
      <div className="max-w-3xl space-y-4 text-white/90">{intro.map(p=><p key={p}>{p}</p>)}</div>
    </div></section>
    <nav aria-label="Service categories" className="sticky top-0 z-10 bg-ivory border-b border-line"><div className="container-content flex gap-4 overflow-x-auto py-4">{categories.map(c=><a key={c.id} href={`#${c.id}`} className="shrink-0 px-4 py-3 border border-line focus-visible:outline-2 focus-visible:outline-offset-2">{c.name}</a>)}</div></nav>
    {categories.map((c,index)=><section key={c.id} id={c.id} className={`${section} ${index%2?'bg-white':''}`}><div className="container-content">{({"property-development-smart-homes":"property-development","property-facility-management":"property-management","property-investment-land-banking":"property-investment"} as Record<string,string>)[c.id] && <span id={({"property-development-smart-homes":"property-development","property-facility-management":"property-management","property-investment-land-banking":"property-investment"} as Record<string,string>)[c.id]} className="block scroll-mt-32" aria-hidden="true"/>}
      <h2 className="text-3xl sm:text-4xl font-semibold mb-8">{c.name}</h2>
      <div className="space-y-8">{c.services.map(i=>{const item=services[i];return <article key={item.name} className="border border-line p-6">
        <p className="eyebrow">{item.name}</p><h3 className="text-2xl sm:text-3xl font-semibold mt-3 mb-6">{item.q}</h3>
        <div className="grid gap-6 lg:grid-cols-2"><p className="text-ink-soft">{item.body}</p><div><p className="font-semibold mb-3">Considerations:</p><ul className="list-disc pl-5 space-y-2 text-ink-soft">{item.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></div>
        <Link className="btn-primary mt-6" to={i===0?"/services/buyer-page":i===1?"/services/seller-page":i===9?"/gde/de-rawlings#de-rawlings-leasing":`/contact/assessment?service=${serviceIds[i]}&origin=services&section=${c.id}&cta=service-${serviceIds[i]}`}>{item.cta}</Link>
        {i===9&&<div className="mt-8"><h3 className="text-xl font-semibold mb-3">Interested in leasing De Rawlings?</h3><p className="text-ink-soft">{leasing}</p><Link className="btn-ghost mt-4" to="/gde/de-rawlings#de-rawlings-leasing">View De Rawlings leasing details</Link></div>}
      </article>;})}</div>
    </div></section>)}
    <section id="services-process" className={section}><div className="container-content">
      <p className="eyebrow">OUR PROCESS</p>
      <h2 className="text-3xl font-semibold mt-4">A Property Service Should Begin With Your Actual Needs.</h2>
      <p className="mt-4 text-ink-soft">Different property goals require different strategies. We start by understanding your circumstances, then explore suitable options before agreeing how to proceed.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="border border-line bg-white p-6"><h3 className="text-xl font-semibold">1. Discovery</h3><p className="mt-3 text-ink-soft">Tell us what you want to achieve, your requirements and any important constraints. We use this to understand which service and direction may be appropriate.</p></article>
        <article className="border border-line bg-white p-6"><h3 className="text-xl font-semibold">2. Strategy Development</h3><p className="mt-3 text-ink-soft">We explore relevant opportunities through our existing market connections and sources. Where these do not provide a suitable direction, we may consider a tailored paid discovery or advertising strategy to expand the search or reach relevant market participants.</p></article>
        <article className="border border-line bg-white p-6"><h3 className="text-xl font-semibold">3. Suitability Assessment</h3><p className="mt-3 text-ink-soft">We assess whether the proposed direction fits your objectives, requirements and circumstances. If a suitable strategy cannot be developed, we explain that and consider whether another service or direction would be more appropriate.</p></article>
        <article className="border border-line bg-white p-6"><h3 className="text-xl font-semibold">4. Agree the Approach</h3><p className="mt-3 text-ink-soft">We discuss the proposed strategy, responsibilities, requirements and any additional costs before proceeding. The actual engagement and delivery arrangements depend on the service.</p></article>
      </div>
      <Link className="btn-primary inline-block mt-8" to="/contact/assessment?origin=services&section=process&cta=tell-us-what-you-need">Tell Us What You Need</Link>
    </div></section>
    <section className={section}><div className="container-content"><h2 className="text-3xl font-semibold mb-8">FREQUENTLY ASKED QUESTIONS</h2><div className="space-y-3">{[...faqs,combinedServiceFaq].map(([q,a],i)=><div key={q} className="border border-line bg-white p-6"><button type="button" className="w-full text-left flex justify-between gap-4 font-semibold" aria-expanded={activeFaq===i} aria-controls={`services-faq-${i}`} onClick={()=>setActiveFaq(activeFaq===i?null:i)}>{q}<span aria-hidden="true">{activeFaq===i?'−':'+'}</span></button><div id={`services-faq-${i}`} hidden={activeFaq!==i} className="mt-4 text-ink-soft">{a}</div></div>)}</div></div></section>
    <section className={section}><div className="container-content"><h2 className="text-3xl font-semibold mb-8">Your Next Property Decision Deserves a Better Experience.</h2><div className="max-w-3xl space-y-4 text-ink-soft">{closing.map(p=><p key={p}>{p}</p>)}</div><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/contact/assessment?origin=services&section=closing&cta=tell-us-what-you-need">Tell Us What You Need</Link><a className="btn-ghost" href="https://wa.me/2347063141555" target="_blank" rel="noreferrer">Chat With Us on WhatsApp</a></div></div></section>
  </main>;
}

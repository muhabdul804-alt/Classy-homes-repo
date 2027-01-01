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
    "identity": {"solution":"A property decision aligned with your intended use, requirements and financial constraints—not simply a property that looks attractive.","convenience":"A clearer search and decision path, with relevant information and agreed next steps brought together so you can focus on the choices that remain yours.","experience":"A buying journey where your priorities are understood, uncertainties are made visible and you are treated with consideration throughout."},
    "q": "Looking to buy a home or property?",
    "body": "Finding a property you like is one thing. Finding one that genuinely suits your needs, budget and expectations is another. Before you commit, you should understand what you're buying—not just what it looks like or what the asking price says. With the right guidance, you can approach your search with greater clarity and make a decision based on more than first impressions.",
    "bullets": [
      "Your preferred location, budget and property requirements.",
      "The property's condition, features and suitability.",
      "Ownership, title documents and relevant transaction checks.",
      "The costs, obligations and terms involved in the purchase."
    ],
    "cta": "Tell Us What You're Looking For",
    "approach": "We begin with the reason you're buying and the requirements that matter most: intended use, location, budget, timing, non-negotiables and areas where you can be flexible. We then consider relevant opportunities through available property information, existing enquiries and market connections. If those sources do not provide a reasonable direction, a more targeted discovery strategy may be considered and scoped with you before any additional work or cost is agreed. Before you commit, the property, ownership information, documents, obligations and transaction terms should receive appropriate review. You retain the decision to proceed.",
    "risk": "A property's appearance or asking price cannot establish its suitability, ownership status or total cost. Condition, seller authority, title, possible encumbrances, outstanding obligations and other legal or technical matters may require independent professional verification.",
    "outcome": "A clearer view of whether an opportunity fits your purpose and what still needs to be checked—rather than a decision based on first impressions alone."
  },
  {
    "name": "PROPERTY SELLING",
    "identity": {"solution":"A selling direction that considers your objectives, the property's position, suitable buyers and the terms of a possible transaction.","convenience":"A more coordinated route through property information, buyer enquiries, inspections and offers, within an agreed scope and authority.","experience":"A seller experience built around clear communication, respect for your authority and informed decisions—not enquiry volume alone."},
    "q": "Looking to sell your property?",
    "body": "Putting your property on the market is only the beginning. You also want to attract serious interest, understand the offers you receive and know what's happening throughout the selling process. A successful sale is about more than getting enquiries. It's about finding a suitable buyer and moving towards an agreement that works for you.",
    "bullets": [
      "How your property is presented and positioned.",
      "How interested buyers are reached and engaged.",
      "How enquiries, inspections and offers are followed up.",
      "How you receive updates and understand the progress of your sale.",
      "The terms and next steps involved in completing the transaction."
    ],
    "cta": "Tell Us About Your Property",
    "approach": "We start with your objectives, circumstances, authority to sell, property details and expectations. The proposed selling strategy considers how the property should be positioned, which buyer groups may be relevant, and what can be explored through existing buyer connections and enquiries. Where a wider reach is justified, targeted buyer discovery or advertising may be proposed with its objective, scope and costs explained before agreement. Enquiries, inspections, offers and transaction requirements should be considered as one connected journey.",
    "risk": "Asking price, enquiry volume and urgency alone do not establish a good outcome. Buyer authority and ability, payment arrangements, offer conditions, documentation, outstanding obligations and completion requirements all need attention.",
    "outcome": "A more informed route to market and a clearer basis for evaluating buyers and offers, while you retain authority over acceptance and transaction decisions."
  },
  {
    "name": "DISTRESS PROPERTY BUYING",
    "identity": {"solution":"An opportunity worth investigating on its merits, with urgency and discount tested against condition, authority, costs and risk.","convenience":"A structured way to organise the available information and identify which questions require further investigation before commitment.","experience":"A measured acquisition journey that does not use pressure or a low asking price as a substitute for careful consideration."},
    "q": "Looking for a property being sold urgently or below its usual market value?",
    "body": "A property offered at a discount may look like an opportunity. But a lower asking price doesn't automatically make it a good deal. You need to understand why the property is being sold, what it is actually worth and whether the full cost of acquiring it makes sense. The goal is not simply to find a cheap property. It's to recognise an opportunity worth pursuing.",
    "bullets": [
      "The reason for the urgent sale and the seller's authority.",
      "The property's condition and realistic market value.",
      "Ownership, title documents and relevant legal checks.",
      "Outstanding obligations, renovation needs and additional costs.",
      "Whether the opportunity makes sense for your objectives."
    ],
    "cta": "Explore Distress Property Opportunities",
    "approach": "We separate a genuine acquisition opportunity from a low asking price. The proposed assessment examines why the sale is urgent, who has authority to sell, what is known about the property, whether the price reflects a realistic position, and what obligations or costs may sit behind the offer. Where additional opportunities are needed, discovery may extend beyond current listings through relevant connections, targeted research or advertising—but only after the scope and any additional costs are agreed. A discount should never bypass verification or independent legal advice.",
    "risk": "Distress conditions can involve time pressure, unclear authority, title or ownership issues, debts or other obligations, property-condition concerns, disputes, access or occupancy issues and hidden costs. Urgency does not make a transaction safe, and discovery is not legal clearance.",
    "outcome": "The aim is to identify opportunities worth investigating, make material unknowns visible and avoid confusing a low price with a sound acquisition."
  },
  {
    "name": "DISTRESS PROPERTY SELLING",
    "identity": {"solution":"A realistic route to consider the available selling options, offers and terms in light of your circumstances and timeframe.","convenience":"Support in bringing together the relevant property information, buyer discussions and transaction steps that are agreed.","experience":"A respectful process that recognises urgency without pressuring you to accept an offer before you understand it."},
    "q": "Need to sell your property quickly because of a pressing situation?",
    "body": "Sometimes circumstances make selling sooner more important than waiting for the ideal market conditions. But urgency doesn't mean you should be left without a clear understanding of your options—or feel pressured into accepting the first offer. A considered approach helps you understand your property's position, the buyers you can reach and the terms available to you.",
    "bullets": [
      "Your circumstances and how quickly you need to sell.",
      "Your property's condition and realistic market position.",
      "The type of buyer most likely to be suitable.",
      "The offers, payment arrangements and terms presented.",
      "The steps required to complete the sale."
    ],
    "cta": "Discuss Your Property Sale",
    "approach": "We first seek to understand the circumstances, authority, urgency and outcome you need. The proposed strategy considers the property's condition and market position, likely buyer profiles, existing buyer connections and realistic terms. Where existing sources do not produce a suitable direction, a targeted buyer-discovery or marketing strategy may be considered and agreed before expenditure. You should understand the offers, conditions and implications before deciding whether to proceed.",
    "risk": "Pressure can make the first offer feel like the only option. But authority, buyer credibility, payment arrangements, outstanding obligations, documentation, timelines and completion conditions remain important, even when a sale is urgent.",
    "outcome": "A clearer understanding of available routes and trade-offs, without assuming urgency means you must accept any offer or that a fast sale can be guaranteed."
  },
  {
    "name": "PROPERTY DEVELOPMENT",
    "identity": {"solution":"A development direction shaped around how the property is intended to function and serve the people who will use it.","convenience":"A clearer way to consider design, layout, functionality and relevant project dependencies before decisions are made.","experience":"A development experience that values practical living outcomes and transparent assumptions over appearance alone."},
    "q": "Looking to develop a property or invest in a new development?",
    "body": "A property should offer more than a completed structure. Its design, layout, functionality and surroundings all influence how well it serves the people who will live in it. The decisions made during development shape the experience long after construction is complete. Our development direction places the experience of living in the property at the centre—with smart-home living as an important part of that vision.",
    "bullets": [
      "How the property will be used in everyday life.",
      "Layout, comfort, functionality and practical living needs.",
      "The quality of materials, finishes and construction.",
      "The surrounding environment and relevant infrastructure.",
      "Features that can improve the property's usefulness and appeal."
    ],
    "cta": "Explore Our Developments",
    "approach": "We look beyond a completed structure to the experience the development is intended to provide. The proposed development direction begins with the intended users and use, then considers the site and surrounding context, layout, functionality, comfort, construction quality, infrastructure and features that contribute to everyday living. Smart-home living is a defining part of this direction, not an accessory added simply for appearance.",
    "risk": "Development decisions can be affected by land and approval status, design suitability, infrastructure, construction quality, cost assumptions, delivery dependencies and long-term maintenance. Each project requires project-specific feasibility, professional review and a clearly defined scope.",
    "outcome": "A development proposition shaped around how the property is meant to function and serve people, with important assumptions and constraints identified rather than hidden behind visual appeal."
  },
  {
    "name": "SMART HOMES",
    "identity": {"solution":"Smart-home features evaluated by their usefulness, compatibility, reliability and contribution to everyday living.","convenience":"A more understandable view of how relevant home functions may work together, subject to the features and support actually available.","experience":"Technology considered around occupants' needs, comfort and confidence—not novelty or an unverified list of devices."},
    "q": "Looking for a home that makes everyday living easier?",
    "body": "A smart home should do more than give you devices and technology to operate. It should make everyday activities more convenient, comfortable and manageable. The real value is not how many features a home has. It's how well those features work together to improve the way you live. Explore developments designed with smarter, more convenient living in mind.",
    "bullets": [
      "Control relevant home features conveniently.",
      "Improve comfort and everyday functionality.",
      "Monitor aspects of your home and security.",
      "Use technology without making daily life unnecessarily complicated.",
      "Understand how systems work and what support or maintenance they require."
    ],
    "cta": "Explore Smart-Home Developments",
    "approach": "We start with the way people intend to use the home, not a list of gadgets. Smart-home planning should connect relevant functions—comfort, control, monitoring, security and everyday convenience—into a system people can understand and use. The right features depend on the property, the occupants and the practical support available; technology should make living simpler, not create another layer of complexity.",
    "risk": "Device compatibility, network or power dependency, privacy and security, reliability, maintenance, support and future replacement all affect real-world value. Features should not be assumed to be installed or supported unless they are verified for the specific development.",
    "outcome": "A clearer way to evaluate smart-home value through everyday usefulness, reliability and support—not the number of devices or the novelty of the technology."
  },
  {
    "name": "FACILITY MANAGEMENT",
    "identity": {"solution":"A facility-management direction based on the building's needs, agreed responsibilities and the work required to maintain intended function.","convenience":"Clearer coordination of agreed maintenance activities, issues and responsibilities, without implying an unconfirmed response standard.","experience":"A more considered relationship where owners understand what is included, what is outstanding and who is responsible."},
    "q": "Do you need help keeping your building or facilities properly maintained?",
    "body": "A building can look impressive and still become difficult to manage when maintenance is neglected, problems keep recurring or issues take too long to resolve. What matters is not simply whether maintenance activities happen. It's whether the facilities continue to function as they should.",
    "bullets": [
      "Identifying maintenance needs before they become bigger problems.",
      "Coordinating attention to faults and repair requirements.",
      "Keeping facilities functional and suitable for their intended use.",
      "Making responsibilities and communication clearer.",
      "Understanding the work required and how it is being handled."
    ],
    "cta": "Discuss Your Facility Management Needs",
    "approach": "We start by understanding the facility, how it is used, the condition of key systems, recurring issues and the responsibilities that need to be coordinated. A suitable scope should distinguish routine upkeep, fault response, specialist repairs, reporting and any work that remains the owner's or another provider's responsibility. The objective is to support continued functionality, not simply count maintenance activities.",
    "risk": "Unclear scope, deferred maintenance, recurring faults, unplanned costs, contractor performance, safety and compliance obligations can affect building operations. Technical or specialist work must be handled by appropriately qualified parties under an agreed scope.",
    "outcome": "A clearer view of what the facility needs, who is responsible for each agreed task and how maintenance decisions can be approached before small issues become larger disruptions."
  },
  {
    "name": "LAND BANKING",
    "identity": {"solution":"A land decision assessed against your purpose, the land's present characteristics, holding costs and possible exit considerations.","convenience":"A structured way to bring relevant land information and unresolved checks together before you decide whether to proceed.","experience":"An investment discussion that treats uncertainty honestly and does not present appreciation or liquidity as guaranteed."},
    "q": "Considering buying land to hold as a long-term investment?",
    "body": "Land banking can be an attractive investment idea, but buying land and waiting for its value to increase is not a complete investment strategy. The location, ownership, accessibility, development potential and demand for the area all matter. So do the costs and uncertainties involved in holding the land. A better land investment decision starts with understanding the land itself, not relying on promises about future appreciation.",
    "bullets": [
      "The location and its present accessibility.",
      "Ownership, title documentation and relevant verification.",
      "Permitted land use and development restrictions.",
      "Existing or planned infrastructure—and what is actually confirmed.",
      "Demand drivers, holding costs and possible exit options."
    ],
    "cta": "Explore Land Investment Opportunities",
    "approach": "We begin with the investor's purpose, intended holding period, location preferences and financial constraints. Land opportunities should be considered through their present characteristics and available evidence—not only future-development narratives. The assessment should examine access, ownership and title, permitted use, infrastructure, demand drivers, holding costs and realistic exit considerations, with unresolved matters identified for independent verification.",
    "risk": "Future appreciation, infrastructure delivery, zoning, access, title status, liquidity and resale demand are uncertain. Land can carry holding costs and may be difficult to sell. No future value or return should be treated as guaranteed.",
    "outcome": "A more informed basis for deciding whether a land opportunity fits your investment objective and risk tolerance, including what remains uncertain."
  },
  {
    "name": "INVESTMENT CONSULTANCY",
    "identity": {"solution":"A clearer assessment of an investment opportunity, its assumptions, costs, risks and possible routes forward.","convenience":"Relevant information organised around the decision you need to make, with specialist boundaries identified where necessary.","experience":"A considered advisory experience that respects your circumstances and avoids presenting projections as promises."},
    "q": "Looking for guidance before investing in property?",
    "body": "A property may look attractive and still be the wrong investment for your financial goals. You need to understand what you're investing in, what the numbers assume, what could affect the outcome and how the investment fits your plans. The aim is to help you assess the opportunity more clearly—not to promise returns or treat every property as the right investment.",
    "bullets": [
      "Your investment objectives and expected holding period.",
      "The property's value and the basis for its valuation.",
      "Purchase, development, maintenance and other relevant costs.",
      "Potential income, market assumptions and associated risks.",
      "Possible exit strategies and the conditions that could affect them."
    ],
    "cta": "Discuss Your Investment Plans",
    "approach": "We start with the decision the investor is trying to make and the assumptions behind it. The proposed review brings together property information, the basis for valuation, acquisition and ongoing costs, potential income, market assumptions, holding period, risks and possible exit routes. Where specialist legal, tax, valuation or financial advice is needed, that boundary should be made clear and the appropriate professional input sought.",
    "risk": "Projected income, capital growth, occupancy, costs, financing, liquidity and exit values can differ from assumptions. Property investment is not risk-free, and the suitability of an opportunity depends on the investor's circumstances.",
    "outcome": "A clearer understanding of the opportunity, its assumptions and its possible downside—without presenting projections as promises or treating every property as a suitable investment."
  },
  {
    "name": "PROPERTY LETTING",
    "identity": {"solution":"A rental or leasing direction considered against intended use, occupancy, location, total cost and proposed terms.","convenience":"A more organised way to clarify requirements and discuss suitable opportunities and next steps, subject to verified availability and scope.","experience":"A letting journey where practical suitability, costs and responsibilities are explained rather than reduced to advertised rent."},
    "q": "Looking to rent or lease a home or property?",
    "body": "Finding a property is only part of the decision. You also want to know whether it suits your needs, what it will really cost and whether the terms work for your circumstances. The advertised rent is important, but it shouldn't be the only thing you consider.",
    "bullets": [
      "Location and access to the places that matter to you.",
      "The property's condition, facilities and suitability.",
      "The total costs involved—not just the rent.",
      "The proposed duration, payment arrangements and tenancy terms.",
      "Whether the property fits your intended use and occupancy needs."
    ],
    "cta": "Explore De Rawlings Leasing",
    "approach": "We start by understanding the intended use, property type, occupancy needs, timing and terms that matter to the person seeking or offering a property. The service should clarify what is known about the property, what needs to be confirmed and which commercial or occupancy conditions must be agreed before anyone commits. If a suitable option is not immediately available, a tailored search may be considered within an agreed scope.",
    "risk": "Condition, suitability, total costs, deposit and payment arrangements, duration, permitted use, occupancy conditions, responsibilities, documentation and availability all require confirmation. This Services page does not establish a particular property's availability or lease terms.",
    "outcome": "A more considered match between the property, intended use and agreed terms, with fewer surprises about costs or responsibilities."
  },
  {
    "name": "REAL ESTATE CONSULTANCY",
    "identity": {"solution":"A more structured understanding of a property question, the information available and the decisions it may affect.","convenience":"A focused way to organise relevant information, compare options and identify matters needing further investigation.","experience":"A clear, honest discussion that distinguishes general property guidance from legal, tax, valuation or other specialist advice."},
    "q": "Need help making sense of a property decision?",
    "body": "Property decisions can involve several moving parts—market conditions, property value, documentation, investment considerations and the options available to you. When you don't have the right information, it's easy to make assumptions or overlook something important. Real estate consultancy provides a way to approach those decisions with more structure and a clearer understanding of the issues involved.",
    "bullets": [
      "Understand a property opportunity or challenge.",
      "Assess relevant market and property information.",
      "Identify questions that need further investigation.",
      "Compare available options and their implications.",
      "Make decisions with a clearer understanding of the factors involved."
    ],
    "cta": "Discuss Your Property Decision",
    "approach": "We begin by defining the property question or decision, the information already available and the specific uncertainty you want to resolve. The work should be scoped around that decision—for example, understanding a market situation, comparing options, identifying gaps in available information or determining what further professional checks are needed. Guidance should remain within the agreed scope and competence.",
    "risk": "Incomplete or outdated information, assumptions about value or market conditions, unclear legal or technical questions and conflicts between objectives can lead to poor decisions. Matters requiring specialist legal, valuation, tax or technical advice should be referred to appropriately qualified professionals.",
    "outcome": "A more structured understanding of the issue, the options available and the questions that still need to be answered before making a decision."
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
    "A leasing arrangement is being considered for De Rawlings. Interested parties can enquire to discuss the proposed arrangement, duration and terms."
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
const leasing = "De Rawlings is also being considered for a leasing arrangement. If you're interested, you can express your interest and discuss the proposed duration and terms.";

export default function ServicesPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  useEffect(() => { persistAttribution(); }, []);
  usePageMeta({ title: 'Classy Homes | Services', description: 'Explore our services to find the property solution that fits your situation—and a better way to approach what comes next.', path: '/services', exactTitle: true });
  const section = 'section-pad border-b border-line scroll-mt-32';
  return <main className="min-h-screen bg-ivory" data-page-id="services" data-page-version="CH-SERVICES-PKG-001-v1.0+COPY-SERVICES-001-v0.3-APPROVED">
    <section className="section-pad border-b border-line relative isolate overflow-hidden text-white">
      <img src="/homepage%20hero%20fall%20back%20pic.jpeg" alt="" aria-hidden="true" className="absolute inset-0 z-0 h-full w-full object-cover"/><div className="absolute inset-0 z-10 bg-black/75" aria-hidden="true"/>
      <div className="container-content relative z-20 hero-copy">
      <p className="eyebrow">PROPERTY SOLUTIONS BUILT AROUND WHAT MATTERS TO YOU</p>
      <h1 className="text-4xl sm:text-5xl mt-4 mb-8">Looking for the right property solution?</h1>
      <div className="max-w-3xl space-y-4 text-white/90">{intro.map(p=><p key={p}>{p}</p>)}</div>
    </div></section>
    <nav aria-label="Service categories" className="sticky top-0 z-10 bg-ivory border-b border-line"><div className="container-content flex gap-4 overflow-x-auto py-4">{categories.map(c=><a key={c.id} href={`#${c.id}`} className="shrink-0 px-4 py-3 border border-line focus-visible:outline-2 focus-visible:outline-offset-2">{c.name}</a>)}</div></nav>
    {categories.map((c,index)=><section key={c.id} id={c.id} className={`${section} ${index%2?'bg-white':''}`}><div className="container-content">{({"property-development-smart-homes":"property-development","property-facility-management":"property-management","property-investment-land-banking":"property-investment"} as Record<string,string>)[c.id] && <span id={({"property-development-smart-homes":"property-development","property-facility-management":"property-management","property-investment-land-banking":"property-investment"} as Record<string,string>)[c.id]} className="block scroll-mt-32" aria-hidden="true"/>}
      <h2 className="text-3xl sm:text-4xl font-semibold mb-8">{c.name}</h2>
      <div className="space-y-8">{c.services.map(i=>{const item=services[i];return <article key={item.name} className="border border-line p-6">
        <p className="eyebrow">{item.name}</p><h1 className="text-2xl sm:text-3xl font-semibold mt-3 mb-6">{item.q}</h1>
        <div className="grid gap-6 lg:grid-cols-2"><p className="text-ink-soft">{item.body}</p><div><p className="font-semibold mb-3">Considerations:</p><ul className="list-disc pl-5 space-y-2 text-ink-soft">{item.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></div>
        <div className="mt-6 grid gap-4 md:grid-cols-3" aria-label={`Service-specific identity: ${item.name}`}>{Object.entries(item.identity).map(([key,value])=><div key={key} className="border border-line bg-white p-4"><p className="eyebrow">{key}</p><p className="mt-2 text-sm text-ink-soft">{value}</p></div>)}</div>
        <div className="mt-7 border-t border-line pt-6">
          <p className="eyebrow">WHY CLASSY HOMES</p>
          <h4 className="text-xl font-semibold mt-2">A more considered approach to {item.name.toLowerCase()}.</h4>
          <p className="mt-3 text-ink-soft">{item.approach}</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div><h5 className="font-semibold">Risks and important checks</h5><p className="mt-2 text-ink-soft">{item.risk}</p></div>
            <div><h5 className="font-semibold">The outcome we're working towards</h5><p className="mt-2 text-ink-soft">{item.outcome}</p></div>
          </div>
        </div>
        <Link className="btn-primary mt-6" to={i===0?"/services/buyer-page":i===1?"/services/seller-page":i===9?"/gde/de-rawlings":`/contact/assessment?service=${serviceIds[i]}&origin=services&section=${c.id}&cta=service-${serviceIds[i]}`}>{item.cta}</Link>
        {i===9&&<div className="mt-8"><h3 className="text-xl font-semibold mb-3">Interested in leasing De Rawlings?</h3><p className="text-ink-soft">{leasing}</p><Link className="btn-ghost mt-4" to="/gde/de-rawlings">View De Rawlings leasing details</Link></div>}
      </article>;})}</div>
    </div></section>)}
    <section id="why-classy-homes" className={section}><div className="container-content">
      <p className="eyebrow">WHY CLASSY HOMES</p>
      <h2 className="text-3xl sm:text-4xl font-semibold mt-4">The service matters. So does the experience and the way important decisions are handled.</h2>
      <p className="mt-4 max-w-3xl text-ink-soft">Different property needs require different solutions. Across those services, our intended approach brings together how customers are treated, how uncertainty is approached and how important property transactions are handled.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <article className="border border-line bg-white p-6"><p className="eyebrow">01 / CUSTOMER EXPERIENCE</p><h3 className="text-xl font-semibold mt-3">Royal treatment should be experienced, not just promised.</h3><p className="mt-3 text-ink-soft">Our intended Royal Treatment customer-experience standard is built around six principles: Recognised, Respected, Reassured, Relieved, Rewarded and Remembered. That means understanding individual priorities, taking people's time and resources seriously, communicating clearly, reducing avoidable friction and valuing the relationship beyond a single transaction.</p></article>
        <article className="border border-line bg-white p-6"><p className="eyebrow">02 / RISK-AWARE DECISIONS</p><h3 className="text-xl font-semibold mt-3">Confidence should come from understanding, not assumptions.</h3><p className="mt-3 text-ink-soft">Property decisions involve financial commitments, documentation, physical condition, ownership and other uncertainties. Our approach is to make relevant questions visible, distinguish what is known from what still needs to be checked, and identify where independent professional review is appropriate. No process can eliminate every property risk, but important concerns should not be ignored or hidden.</p></article>
        <article className="border border-line bg-white p-6"><p className="eyebrow">03 / TRANSACTION EXPERIENCE</p><h3 className="text-xl font-semibold mt-3">Important transaction stages deserve a clear process.</h3><p className="mt-3 text-ink-soft">For relevant property transactions, the Classy Homes Transaction Assurance Framework is designed to make important stages more transparent and examinable: independent legal representation, property and ownership verification, documented agreements and obligations, controlled payment and transfer, and documented handover. The exact responsibilities and checks must be established for each transaction with the appropriate professionals.</p></article>
      </div>
    </div></section>
    <section id="services-process" className={section}><div className="container-content">
      <p className="eyebrow">OUR PROCESS</p>
      <h2 className="text-3xl sm:text-4xl font-semibold mt-4">A clearer route from your requirement to an agreed next step.</h2>
      <p className="mt-4 max-w-3xl text-ink-soft">The process depends on the service and your circumstances. The sequence below explains the proposed way of moving from an initial requirement to a suitable direction, without assuming that every enquiry needs the same work or that every opportunity will be available.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article className="border border-line bg-white p-6"><p className="eyebrow">01</p><h3 className="text-xl font-semibold mt-2">Understand the requirement</h3><p className="mt-3 text-ink-soft">We begin with what you're trying to achieve, the property or service involved, your requirements, priorities, constraints, timing and decision-making authority. The aim is to understand the actual problem before recommending a direction.</p></article>
        <article className="border border-line bg-white p-6"><p className="eyebrow">02</p><h3 className="text-xl font-semibold mt-2">Explore existing opportunities</h3><p className="mt-3 text-ink-soft">Where relevant, we consider available property information, existing listings and enquiries, current market connections and other reasonable sources. The work should remain proportionate to the enquiry and the scope being considered.</p></article>
        <article className="border border-line bg-white p-6"><p className="eyebrow">03</p><h3 className="text-xl font-semibold mt-2">Assess suitability and uncertainty</h3><p className="mt-3 text-ink-soft">We consider whether the available direction fits your objectives and constraints, what information is missing, which risks or obligations need attention and whether the requirements or strategy need to be refined. Where a suitable direction cannot be established, that should be communicated honestly.</p></article>
        <article className="border border-line bg-white p-6"><p className="eyebrow">04</p><h3 className="text-xl font-semibold mt-2">Expand discovery where justified</h3><p className="mt-3 text-ink-soft">If existing sources do not provide a reasonable direction and additional work may help, a defined discovery engagement—potentially including targeted research, sourcing or advertising—may be proposed. It is not an automatic step and does not guarantee that a suitable property, buyer, tenant or investment opportunity will be found. Any paid discovery work requires its own agreed scope and costs.</p></article>
        <article className="border border-line bg-white p-6"><p className="eyebrow">05</p><h3 className="text-xl font-semibold mt-2">Agree the scope before proceeding</h3><p className="mt-3 text-ink-soft">Before additional work or expenditure begins, the proposed activities, responsibilities, deliverables, boundaries and any external or professional costs should be explained and agreed. No additional expenditure should be incurred beyond the authority given.</p></article>
        <article className="border border-line bg-white p-6"><p className="eyebrow">06</p><h3 className="text-xl font-semibold mt-2">Proceed with the agreed service</h3><p className="mt-3 text-ink-soft">Once the direction and engagement are agreed, the relevant service work can proceed within its defined scope. Where a property transaction is involved, appropriate professional checks, documented terms, payment and transfer arrangements and handover requirements remain part of the wider transaction journey.</p></article>
      </div>
      <p className="mt-6 max-w-3xl text-sm text-ink-soft">Additional discovery, advertising, professional work and commercial arrangements are not included automatically in every service. Any such proposal requires a defined scope, agreed terms and the appropriate business approval.</p>
      <Link className="btn-primary inline-block mt-8" to="/contact/assessment?origin=services&section=process&cta=tell-us-what-you-need">Tell Us What You Need</Link>
    </div></section>
    <section className={section}><div className="container-content"><h2 className="text-3xl font-semibold mb-8">FREQUENTLY ASKED QUESTIONS</h2><div className="space-y-3">{[...faqs,combinedServiceFaq].map(([q,a],i)=><div key={q} className="border border-line bg-white p-6"><button type="button" className="w-full text-left flex justify-between gap-4 font-semibold" aria-expanded={activeFaq===i} aria-controls={`services-faq-${i}`} onClick={()=>setActiveFaq(activeFaq===i?null:i)}>{q}<span aria-hidden="true">{activeFaq===i?'−':'+'}</span></button><div id={`services-faq-${i}`} hidden={activeFaq!==i} className="mt-4 text-ink-soft">{a}</div></div>)}</div></div></section>
    <section className={section}><div className="container-content"><h2 className="text-3xl font-semibold mb-8">Your Next Property Decision Deserves a Better Experience.</h2><div className="max-w-3xl space-y-4 text-ink-soft">{closing.map(p=><p key={p}>{p}</p>)}</div><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/contact/assessment?origin=services&section=closing&cta=tell-us-what-you-need">Tell Us What You Need</Link><a className="btn-ghost" href="https://wa.me/2347063141555" target="_blank" rel="noreferrer">Chat With Us on WhatsApp</a></div></div></section>
  </main>;
}

import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

// Verbatim source fixtures: DOC-002 CH-COPY-1034–1041 and COPY-HOME-001 v1.2.
const gdeExpected = [
  {
    "id": "CH-COPY-1034",
    "title": "BUYING A HOME FOR MY FAMILY",
    "narrative": [
      "Finding a home for your family involves more than choosing a property that looks attractive.",
      "You need a place that suits your household's needs, gives everyone the right kind of space and supports the way your family wants to live. But when property descriptions, layouts and actual finishing don't always tell the full story, it becomes difficult to know whether a property is genuinely suitable.",
      "Choosing the wrong property can mean spending considerably more time and money adapting to a home that never really met your requirements.",
      "Explore De Rawlings and evaluate its layout, features and available configurations to see whether it could be the right fit for your family."
    ],
    "cta": "Explore the Property"
  },
  {
    "id": "CH-COPY-1035",
    "title": "UPGRADING MY LIFESTYLE",
    "narrative": [
      "Sometimes, your current living environment no longer reflects the lifestyle you want.",
      "You may be looking for greater convenience, more functional spaces, better-integrated technology or a home that better supports your everyday routines.",
      "But finding a property that genuinely delivers those things can be difficult when listings focus on attractive descriptions without showing how the property actually works.",
      "You deserve to understand what you're getting before deciding whether an upgrade is worthwhile.",
      "Explore the smart-home features, living spaces and property experience at De Rawlings to see whether it aligns with the standards you're looking for."
    ],
    "cta": "Explore the Property"
  },
  {
    "id": "CH-COPY-1036",
    "title": "BUYING FROM OUTSIDE NIGERIA",
    "narrative": [
      "Buying property in Nigeria while living abroad can be challenging.",
      "You may not be able to visit whenever you want, independently observe every detail or coordinate each part of the transaction yourself.",
      "And when you're making a substantial purchase from a distance, relying entirely on photographs, messages or verbal assurances can leave important questions unanswered.",
      "What you need is a clearer understanding of the property, an opportunity to arrange appropriate physical and legal verification, and a transaction process that allows you to make informed decisions.",
      "Explore De Rawlings and learn about the property, its features and the process for arranging an inspection and discussing a purchase."
    ],
    "cta": "Explore the Property"
  },
  {
    "id": "CH-COPY-1037",
    "title": "PURCHASING FOR INVESTMENT",
    "narrative": [
      "When purchasing property as an investment, the decision should go beyond how attractive the property looks.",
      "You need to understand the acquisition cost, the potential rental market, recurring expenses and the financial implications of owning the property.",
      "Without comparable market information and realistic assumptions, it becomes difficult to determine whether the numbers support the investment.",
      "A better decision starts with evaluating the property and the market opportunity together.",
      "Explore De Rawlings, examine its available configurations and discover the investment information available to help you assess its suitability."
    ],
    "cta": "Explore the Property"
  },
  {
    "id": "CH-COPY-1038",
    "title": "RELOCATING TO PORT HARCOURT",
    "narrative": [
      "Relocating to a new city involves more than finding somewhere to live.",
      "You need to understand the neighbourhood, accessibility, property options and the practical arrangements that will shape your everyday experience.",
      "When you're unfamiliar with the local property market, comparing options and determining what is suitable can become another challenge in an already demanding relocation process.",
      "What matters is finding a property that fits your circumstances and understanding what living there would actually involve.",
      "Explore De Rawlings and evaluate its location, features and available arrangements as part of your relocation decision."
    ],
    "cta": "Explore the Property"
  },
  {
    "id": "CH-COPY-1039",
    "title": "EXPLORING PROPERTY FOR MY BUSINESS",
    "narrative": [
      "When an organisation needs residential accommodation for employees or executives, the decision involves more than finding available houses.",
      "You may need to consider the number of units required, their location, furnishing, maintenance arrangements, occupancy requirements and the commercial terms of acquiring or leasing them.",
      "Without understanding these requirements together, it can be difficult to determine whether a property arrangement is suitable for the organisation.",
      "The first step is to establish what your organisation needs and evaluate whether the available property arrangement can meet those requirements.",
      "Explore De Rawlings and contact Classy Homes to discuss your organisation's accommodation requirements."
    ],
    "cta": "Explore the Property"
  },
  {
    "id": "CH-COPY-1040",
    "title": "REFERRING SOMEONE WHO MAY BE INTERESTED",
    "narrative": [
      "Sometimes, you know someone who is looking for a property even when you're not looking to buy one yourself.",
      "They may be searching for a family home, considering a lifestyle upgrade or exploring a property purchase in Port Harcourt.",
      "If you know someone who could be interested in De Rawlings, you may be able to introduce them to Classy Homes.",
      "Explore the property first so you can understand what is being offered and decide whether someone in your network may find it relevant."
    ],
    "cta": "Explore the Property"
  },
  {
    "id": "CH-COPY-1041",
    "title": "SOMETHING ELSE",
    "narrative": [
      "Your reason for exploring a property doesn't always fit neatly into a predefined category.",
      "You may have a particular requirement, be considering several possibilities or simply want to understand what De Rawlings has to offer before deciding whether it's relevant to you.",
      "That's completely fine.",
      "Explore the property at your own pace, examine the available information and contact Classy Homes if you have a question or a specific requirement."
    ],
    "cta": "Explore the Property"
  }
];
const homeExpected = [
  [
    "Property Sales & Acquisition",
    "Whether you're looking to acquire a property or bring one to market, discover a more considered approach to your buying or selling journey.",
    "Explore Property Sales & Acquisition"
  ],
  [
    "Property Development",
    "Have a property development opportunity or project in mind? Explore how we can support your development objectives and the journey towards bringing your plans to life.",
    "Explore Property Development"
  ],
  [
    "Property & Facility Management",
    "Managing a property involves more than simply owning it. Explore support for overseeing property responsibilities, facilities and ongoing management needs.",
    "Explore Property Management"
  ],
  [
    "Property Investment & Land Banking",
    "Considering property as part of your investment plans? Explore opportunities and discuss how they relate to your objectives and expectations.",
    "Explore Property Investment"
  ],
  [
    "Real Estate Consultancy",
    "Sometimes, the most important step is knowing what to consider before making a property decision. Explore how our real estate consultancy can help you assess your options.",
    "Explore Real Estate Consultancy"
  ]
];

function loadTs(path, names) {
  const source = readFileSync(path, 'utf8');
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports = {};
  vm.runInNewContext(js, { exports, require() { throw new Error('Unexpected import'); } });
  return names.map(name => exports[name]);
}

test('GDE card copy matches DOC-002 verbatim and in order', () => {
  const [cards] = loadTs('src/content/gde.ts', ['GDE_CARDS']);
  assert.equal(JSON.stringify(cards), JSON.stringify(gdeExpected.map(({id,title,narrative,cta}) => ({copyId:id,title,narrative,cta}))));
});

test('Homepage service cards match approved COPY-HOME-001 v1.2', () => {
  const source = readFileSync('src/pages/HomePage.tsx','utf8');
  const start = source.indexOf('const services = ');
  const end = source.indexOf(' as const;', start);
  assert.ok(start >= 0 && end > start);
  const cards = vm.runInNewContext(source.slice(start + 'const services = '.length, end));
  assert.equal(JSON.stringify(cards), JSON.stringify(homeExpected));
});

test('Cross-page service CTAs open destination pages directly at the top', () => {
  const home = readFileSync('src/pages/HomePage.tsx', 'utf8');
  const services = readFileSync('src/pages/ServicesPage.tsx', 'utf8');
  const property = readFileSync('src/pages/PropertyPage.tsx', 'utf8');
  const app = readFileSync('src/App.tsx', 'utf8');
  assert.ok(home.includes('destinations={["/services/buyer-page","/services/seller-page","/services","/services","/services"]}'));
  assert.ok(home.includes('to="/about" className="btn-ghost">Learn About Our Transaction Assurance Framework'));
  assert.ok(!home.includes('/services#'));
  assert.ok(services.includes('"/gde/de-rawlings"'));
  assert.ok(!services.includes('/gde/de-rawlings#'));
  assert.ok(property.includes('href="/services"'));
  assert.ok(!property.includes('/services#'));
  assert.ok(app.includes('window.scrollTo({ top: 0, left: 0'));
});

test('Contact page retains approved section order and shared qualification route', () => {
  const source = readFileSync('src/pages/ContactPage.tsx','utf8');
  const headings = ['GET IN TOUCH',"WE'RE HERE TO HELP","LET'S GET STARTED","VISIT OUR OFFICE","WHAT TO EXPECT","FREQUENTLY ASKED QUESTIONS","YOUR NEXT STEP STARTS HERE"];
  let last = -1;
  for (const heading of headings) { const next = source.indexOf(heading); assert.ok(next > last, 'Missing or out-of-order Contact section: ' + heading); last = next; }
  assert.ok(source.includes('to={assessmentUrl('));
  assert.ok(source.includes('to="/services"'));
  assert.ok(source.includes('Prefer to Meet Us in Person?'));
  const sections = [...source.matchAll(/<section id="([^"]+)" aria-labelledby="([^"]+)"/g)];
  assert.deepEqual(sections.map(m=>m[1]),['contact-introduction','contact-channels','contact-enquiry','contact-office','contact-next-steps','contact-faqs','contact-final-cta']);
  assert.ok(sections.every(m=>m[2]===m[1]+'-heading' && source.includes('id="'+m[2]+'"')), 'Contact section headings must label their landmarks');

});
test('canonical public route and deferred Properties boundary remain intact', () => {
  const source = readFileSync('src/App.tsx','utf8');
  for (const route of ['/services/buyer-page','/services/seller-page','/contact/assessment','/gde','/gde/de-rawlings','/thank-you']) assert.ok(source.includes('path="'+route+'"'), 'Missing route: '+route);
  assert.ok(!source.includes('path="/properties"'));
  assert.ok(source.includes('pathname: "/thank-you"'));
});

test('About service cards navigate directly to the Services page top', () => {
  const source = readFileSync('src/pages/AboutPage.tsx','utf8');
  const [about] = loadTs('src/content/about.ts',['ABOUT']);
  assert.equal(about.services.length,6);
  assert.ok(source.includes('to="/services"'));
  assert.ok(!source.includes('serviceDestinations'));
  assert.ok(!source.includes('to={`/services#'));
  assert.ok(!source.includes('to="/services#'));
});


test('Homepage source FAQ answers retain approved wording', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  assert.ok(home.includes("Yes. You can explore available property listings on our website or contact our team to discuss what you're looking for."));
  assert.ok(home.includes("You can begin by exploring our available properties, learning about our services or telling us what you need through our enquiry form. Our team will review your request and get back to you."));
  assert.ok(!home.includes('property opportunities currently presented on our website'));
  assert.ok(!home.includes('property opportunities presented here, learning about our services'));
});

test('Buyer content sections retain stable accessible landmarks', () => {
  const source = readFileSync('src/pages/BuyerPage.tsx','utf8');
  assert.ok(source.includes('aria-labelledby={headingId}'));
  assert.ok(source.includes('<h2 id={headingId}'));
  assert.ok(source.includes('const headingId=\u0060\u0024{sectionId}-heading\u0060'));
  const titles = [...source.matchAll(/<Section title="([^"]+)"/g)].map(match=>match[1]);
  const ids = titles.map(title=>'buyer-section-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''));
  assert.equal(new Set(ids).size,ids.length);
  assert.ok(!ids.includes('buyer-assessment'));
  assert.ok(source.includes('id="distress-buying"'));
});

test('Buyer FAQ retains approved submission paragraphs as separate paragraphs', () => {
  const source = readFileSync('src/pages/BuyerPage.tsx','utf8');
  const approved = "Our team will review your responses and reach out to confirm the call.\\n\\nDuring the conversation, we'll clarify your requirements and discuss an appropriate way forward.";
  assert.ok(source.includes(approved));
  assert.ok(source.includes("a.split('\\n\\n').map(p=><p key={p}>{p}</p>)"));
  const buyer = source.indexOf('<Section title="BUYER ASSESSMENT">');
  const active = source.indexOf('<Section title="ACTIVE PROPERTY OPPORTUNITIES">');
  const faq = source.indexOf('<Section title="FREQUENTLY ASKED QUESTIONS">');
  assert.ok(buyer >= 0 && buyer < active && active < faq);
});

test('Cross-page FAQ and landmark reconciliation remains intact', () => {
  const home=readFileSync('src/pages/HomePage.tsx','utf8');
  const buyer=readFileSync('src/pages/BuyerPage.tsx','utf8');
  const seller=readFileSync('src/pages/SellerPage.tsx','utf8');
  const services=readFileSync('src/pages/ServicesPage.tsx','utf8');
  const gde=readFileSync('src/pages/GdePage.tsx','utf8');
  const thank=readFileSync('src/pages/ThankYouPage.tsx','utf8');
  for(const q of ['Who is Classy Homes suitable for?','Can I get help if I have more than one property need?','Does Classy Homes guarantee the outcome of a property decision?']) assert.ok(home.includes(q));
  for(const q of ['What costs should I consider beyond the purchase price?','Should I inspect a property and obtain independent advice before buying?']) assert.ok(buyer.includes(q));
  for(const q of ['What information should I prepare before discussing a sale?','What costs and obligations should I consider when selling?']) assert.ok(seller.includes(q));
  assert.ok(services.includes('Can I enquire about more than one service?'));
  assert.ok(services.includes('<h3 className="text-2xl sm:text-3xl font-semibold mt-3 mb-6">{item.q}</h3>'));
  assert.ok(gde.includes('aria-labelledby="gde-introduction-heading"'));
  assert.ok(gde.includes('aria-label="Property situations"'));
  for(const id of ['inspection-next-steps','inspection-preferences','inspection-assistance']) {
    assert.ok(thank.includes('id="'+id+'" aria-labelledby="'+id+'-heading"'));
    assert.ok(thank.includes('id="'+id+'-heading"'));
  }
});

test('Contact FAQs answer customer uncertainty without inventing operating commitments', () => {
  const source = readFileSync('src/pages/ContactPage.tsx','utf8');
  const start=source.indexOf('const contactFaqs = ');
  const end=source.indexOf('\n];',start);
  assert.ok(start>=0 && end>start);
  const faqs=vm.runInNewContext(source.slice(start+'const contactFaqs = '.length,end+2));
  assert.equal(faqs.length,7);
  assert.equal(new Set(Array.from(faqs,x=>x.question)).size,faqs.length);
  for(const item of faqs) { assert.ok(item.question.endsWith('?')); assert.ok(item.answer.length>40); }
  assert.ok(faqs.some(x=>x.answer.includes('Monday–Friday, 8:00 AM–5:30 PM.')));
  assert.ok(source.includes('<details key={question}'));
  assert.ok(source.includes('<summary'));
  assert.ok(source.includes('contact-faqs-heading'));
  assert.ok(source.includes('contactFaqs.map'));
  for(const phrase of ['24/7','guaranteed response','response within','mailto:','wa.me']) assert.ok(!faqs.some(x=>x.answer.includes(phrase)));
  assert.ok(source.indexOf('WHAT TO EXPECT') < source.indexOf('FREQUENTLY ASKED QUESTIONS'));
  assert.ok(source.indexOf('FREQUENTLY ASKED QUESTIONS') < source.indexOf('YOUR NEXT STEP STARTS HERE'));
});

test('Contact approved visible copy and publication boundaries remain intact', () => {
  const source = readFileSync('src/pages/ContactPage.tsx','utf8');
  const approved = [
    "Let's Help You Take the Right Next Step.",
    "Whether you're looking to buy, sell, develop, invest in property, or need guidance with a property decision, we're here to help you get started. Tell us what you need, and we'll guide you towards the appropriate next step.",
    "Choose How You'd Like to Reach Us.",
    "We understand that everyone has a preferred way of getting in touch. Choose the contact option that works best for you, or tell us a little about what you need so we can guide you towards the right next step.",
    "Not Sure Where to Start?",
    "Tell us what you're looking for, and we'll guide you through the relevant enquiry process.",
    "Every property decision is different. Whether you already know the service you're looking for or you're still figuring out your options, we'll help you take the next appropriate step. Start by telling us what you need.",
    "We'll guide you through the relevant questions based on the service you're interested in.",
    "You're welcome to visit the Classy Homes office during our normal office hours.",
    "A Clearer Way to Get Started.",
    "Getting in touch should be straightforward. Once you've shared what you need, the information you provide will help us understand your enquiry and identify the appropriate next step.",
    "Share the service or property matter you're enquiring about.",
    "We'll guide you through the information needed for your particular enquiry.",
    "Your enquiry provides the context needed to determine how to proceed.",
    "Whatever Your Property Needs, Let's Start With a Conversation.",
    "You don't have to have everything figured out before getting in touch. Tell us what you're looking for, and we'll help you identify the appropriate next step."
  ];
  for (const copy of approved) assert.ok(source.includes(copy), 'Missing approved Contact copy: '+copy);
  // COPY-CONTACT-001 requires verification before publishing operational channels,
  // office details/directions or operational promises. FAQ copy is separately source-grounded.
  for (const forbidden of ['tel:','wa.me','mailto:','Get Directions']) {
    assert.ok(!source.includes(forbidden), 'Unverified Contact content: '+forbidden);
  }
  const steps=['GET IN TOUCH',"WE'RE HERE TO HELP","LET'S GET STARTED","VISIT OUR OFFICE","WHAT TO EXPECT","YOUR NEXT STEP STARTS HERE"];
  assert.deepEqual(steps.map(x=>source.indexOf(x)), [...steps.map(x=>source.indexOf(x))].sort((a,b)=>a-b));
});


test('Source reconciliation restores Homepage assurance and founder copy', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  for (const copy of [
    "Confidence Should Come From a Process, Not Just a Promise.",
    "That's why Classy Homes has established the Transaction Assurance Framework",
    "The framework covers five important areas:",
    "Together, these principles help move property transactions beyond verbal assurances",
    "With this vision, Perry founded Classy Homes",
    "As the founder and head developer, he has helped shape the brand",
    "That same vision extends into the properties being developed.",
    "The De Rawlings Smart Home project is one expression of this ambition:"
  ]) assert.ok(home.includes(copy), 'Missing Homepage source copy: '+copy);
  assert.ok(home.indexOf('A Customer Experience That Goes Beyond the Transaction') < home.indexOf('Confidence Should Come From a Process, Not Just a Promise.'));
  assert.ok(home.indexOf('Confidence Should Come From a Process, Not Just a Promise.') < home.indexOf('Because the right property matters. But so does the experience'));
});

test('Contact source office details and seven FAQ topics are present without unverified directions', () => {
  const contact = readFileSync('src/pages/ContactPage.tsx','utf8');
  assert.ok(contact.includes('No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.'));
  assert.ok(contact.includes('Monday–Friday, 8:00 AM–5:30 PM.'));
  assert.equal((contact.match(/\{question:/g)||[]).length, 7);
  assert.ok(contact.includes('What are your normal office hours?'));
  assert.ok(!contact.includes('Get Directions'));
});

test('Buyer process and FAQ source paragraph boundaries remain separately rendered', () => {
  const buyer = readFileSync('src/pages/BuyerPage.tsx','utf8');
  const start = buyer.indexOf('const process=');
  const end = buyer.indexOf('const faq=',start);
  const process = vm.runInNewContext(buyer.slice(start+'const process='.length,end).trim().replace(/;$/, ''));
  assert.equal(process[2][1].split(/\n\n/).length,2);
  assert.equal(process[3][1].split(/\n\n/).length,3);
  assert.equal(process[4][1].split(/\n\n/).length,3);
  assert.equal(process[5][1].split(/\n\n/).length,2);
  assert.ok(buyer.includes(String.raw`{b.split('\n\n').map(p=><p key={p}>{p}</p>)}`));
});

test('About source transaction assurance CTA points to the existing explanation', () => {
  const about = readFileSync('src/pages/AboutPage.tsx','utf8');
  assert.ok(about.includes('href="#about_risk_management">Discover Our Transaction Assurance Framework</a>'));
  assert.ok(about.includes('id="about_risk_management"'));
});

test('Seller operating modules retain source qualification and pending copy stays unpublished', () => {

  const source = readFileSync('src/pages/SellerPage.tsx','utf8');
  assert.equal((source.match(/THE CLASSY HOMES SELLER EXPERIENCE/g)||[]).length, 1, 'Seller experience must not render twice');
  for (const copy of [
    'The intended Seller experience adapts the Classy Homes Royal Treatment around six principles:',
    'The relevant Seller-service modules may support property information and positioning, buyer communication, offer clarification and agreed transaction coordination, within confirmed capability.',
    'The proposed Seller risk-management approach should pay attention to matters such as:',
    'A more considered Seller transaction process should account for:',
    'Classy Homes’ proposed role is to support and coordinate the agreed process, not replace independent professional representation.'
  ]) assert.ok(source.includes(copy), 'Missing qualified Seller copy: '+copy);
  assert.ok(!source.includes('You retain the decision about whether to proceed. Classy Homes undertakes only the work agreed with you'));
  assert.ok(!source.includes('The Seller risk-management approach addresses matters such as:'));
});

test('Seller review uses the same active answers as submission and resets on context change', () => {
  const source = readFileSync('src/pages/SellerPage.tsx','utf8');
  assert.ok(source.includes('const answers=activeAnswers();'));
  assert.ok(source.includes('Object.entries(activeAnswers()).map(([k,v])=><div key={k}><dt>{answerLabels[k]||k}</dt><dd>{v}</dd></div>)'));
  assert.ok(source.includes("'deadline','deadlineDate','constraint','constraintDetails'"));
  assert.ok(source.includes("setContext(c);setStage(0);setReview(false);setError('');"));
});


test('Homepage retains approved section sequence and transaction assurance destination', () => {
  const source = readFileSync('src/pages/HomePage.tsx','utf8');
  const ids = ['home_hero','home_trust','home_journeys','home_services','home_properties','home_why','home_suitability','home_risk','home_process','home_reviews','home_experience','home_founder','home_location','home_faq','home_final'];
  let previous = -1;
  for (const id of ids) {
    const position = source.indexOf('id="'+id+'"');
    assert.ok(position > previous, 'Missing or out-of-order Homepage section: '+id);
    assert.equal(source.split('id="'+id+'"').length - 1, 1, 'Duplicate Homepage section: '+id);
    previous = position;
  }
  assert.ok(source.includes('to="/about" className="btn-ghost">Learn About Our Transaction Assurance Framework'));
  assert.ok(!source.includes('/about#about_transaction_assurance'));
  assert.ok(source.includes('Learn About Our Transaction Assurance Framework'));
  const about = readFileSync('src/pages/AboutPage.tsx','utf8');
  assert.ok(about.includes("'about_transaction_assurance'"));
});


test('Homepage experience and reviews retain approved CTAs', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  const experience = home.slice(home.indexOf('id="home_experience"'),home.indexOf('id="home_founder"'));
  assert.ok(experience.includes('origin=homepage&section=experience&cta=tell-us-what-you-need'));
  assert.ok(experience.includes('Tell Us What You Need'));
  const reviews = readFileSync('src/components/CustomerReviews.tsx','utf8');
  assert.ok(reviews.includes('Read More Customer Reviews'));
  assert.ok(!reviews.includes('Read All Google Reviews'));
});

test('Preserved cross-page suitability and risk decisions are implemented', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  const property = readFileSync('src/content/property.ts','utf8');
  const filter = property.slice(property.indexOf('export const BUYER_IDENTITY'),property.indexOf('export const OVERVIEW'));
  for (const term of ['Solution','Convenience','Experience']) {
    assert.ok(home.includes(term), 'Homepage missing '+term);
    assert.ok(filter.includes(term), 'Property suitability filter missing '+term);
  }
  assert.ok(home.indexOf('id="home_suitability"') < home.indexOf('id="home_risk"'));
  assert.ok(home.includes('Risk Management'));
  assert.ok(!filter.includes('For the family building its next chapter'));
  assert.ok(filter.includes('ownership, documentation, total costs'));
  const [identity] = loadTs('src/content/property.ts', ['BUYER_IDENTITY']);
  assert.deepEqual(Array.from(identity.cards, card => card.title), ['You may be a Classy Homes person if…','Our approach may not be right for you if…']);
  const page = readFileSync('src/pages/PropertyPage.tsx','utf8');
  assert.ok(page.includes('items={S.BUYER_IDENTITY.cards}'));
  const sections = ['HERO','BUYER_IDENTITY','OVERVIEW','FEATURES','LOCATION','CONFIGURATIONS','PRICING','INVESTMENT','WHY_CLASSY_HOMES','INSPECTION_SECTION','AVAILABILITY','REFERRAL','FINAL_CONVERSION'];
  const positions = sections.map(name => page.indexOf('S.'+name+'.eyebrow'));
  assert.ok(positions.every((position,index)=>position>=0&&(index===0||position>positions[index-1])), 'Property section order changed');

});

test('Homepage and Services implement discovery strategy and suitability checkpoints', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  const services = readFileSync('src/pages/ServicesPage.tsx','utf8');
  const process = home.slice(home.indexOf('id="home_process"'),home.indexOf('id="home_reviews"'));
  assert.ok(process.includes('Explore Existing Opportunities'));
  assert.ok(process.includes('Assess Suitability'));
  assert.ok(process.includes('additional costs'));
  const serviceProcess = services.slice(services.indexOf('id="services-process"'),services.indexOf('FREQUENTLY ASKED QUESTIONS'));
  for (const phrase of ['Understand the requirement','Explore existing opportunities','Assess suitability and uncertainty','Expand discovery where justified','Agree the scope before proceeding','Proceed with the agreed service','paid discovery','agreed scope and costs']) assert.ok(serviceProcess.includes(phrase),phrase);
});

test('Services v0.3 approved source preserves baseline and all eleven service-specific additions', () => {
  const services = readFileSync('src/pages/ServicesPage.tsx','utf8');
  const copy = readFileSync('docs/services/COPY-SERVICES-001_v0.3_APPROVED.md','utf8');
  assert.equal((services.match(/"approach":/g)||[]).length,11,'All eleven service blocks must have a distinct approach');
  assert.equal((services.match(/"risk":/g)||[]).length,11,'All eleven service blocks must have a distinct risk/check explanation');
  assert.equal((services.match(/"outcome":/g)||[]).length,11,'All eleven service blocks must have a distinct intended outcome');
  assert.equal((services.match(/"identity":/g)||[]).length,11,'All eleven services must have distinct Solution/Convenience/Experience filters');
  assert.ok(services.includes('Object.entries(item.identity)'));
  assert.ok(services.includes('<h1 className="text-2xl sm:text-3xl font-semibold mt-3 mb-6">{item.q}</h1>'));
  for (const phrase of ['WHY CLASSY HOMES','Risks and important checks','The outcome we\'re working towards']) assert.ok(services.includes(phrase),phrase);
  for (const phrase of ['Royal Treatment','RISK-AWARE DECISIONS','Transaction Assurance Framework','Expand discovery where justified','paid discovery']) assert.ok(services.includes(phrase),phrase);
  assert.ok(copy.includes('Version:** v0.3 — APPROVED'));
  assert.ok(copy.includes('COPY-SERVICES-001 v0.2 — complete approved baseline, wording preserved'));
  assert.ok(copy.includes('WCD-002'));
  assert.ok(copy.includes('Heading-semantics conflict'));
  assert.ok(copy.includes('Perry / management'));
  assert.ok(copy.includes('Evidence and proof register'));
  assert.ok(services.includes('A leasing arrangement is being considered for De Rawlings.'));
  assert.ok(!services.includes('De Rawlings is available for lease'));
});

test('Buyer and Seller public-page links and action controls have explicit visible treatments', () => {
  const buyer = readFileSync('src/pages/BuyerPage.tsx','utf8');
  const seller = readFileSync('src/pages/SellerPage.tsx','utf8');
  const styles = readFileSync('src/index.css','utf8');
  assert.ok(buyer.includes('className="text-link" href="#distress-buying"'));
  for (const phrase of ['className="text-link" href="/contact"','className="text-link" href="#distress"','className="btn-primary px-6 py-3" onClick={()=>start(\'ordinary\',\'closing\')','className="btn-ghost px-6 py-3"']) assert.ok(seller.includes(phrase),phrase);
  assert.ok(styles.includes('.text-link { color: #1d4f91 !important; text-decoration: underline !important;'));
  assert.ok(styles.includes('.btn-primary { background-color: #C41E24 !important; color: #fff !important;'));
});

test('About distinguishes customer experience, risk management and transaction experience', () => {
  const source = readFileSync('src/pages/AboutPage.tsx','utf8');
  assert.ok(source.includes('id="about_risk_management"'));
  for (const phrase of ['customer experience, risk management and transaction experience','does not eliminate every risk','independent professional representation']) assert.ok(source.includes(phrase),phrase);
});

test('buyer paid discovery is distinguished from the initial assessment', () => {
  const source = readFileSync('src/pages/BuyerPage.tsx', 'utf8');
  assert.match(source, /additional research, sourcing or investigation beyond the initial assessment/);
  assert.match(source, /applicable fees before you decide whether to proceed/);
});

test('property risk philosophy distinguishes the three experience dimensions', () => {
  const source = readFileSync('src/content/property.ts', 'utf8');
  assert.match(source, /customer experience, risk management and transaction experience/);
  assert.match(source, /does not mean that every risk can be eliminated/);
  assert.match(source, /independent advice available before commitment/);
});


test('De Rawlings owner-directed copy amendment is reflected in property content', () => {
  const property = readFileSync('src/content/property.ts','utf8');
  const page = readFileSync('src/pages/PropertyPage.tsx','utf8');
  const amendment = readFileSync('docs/classy-homes/CH-DE-RAWLINGS-COPY-UPDATE-001_v1.0_OWNER-DIRECTION.md','utf8');
  const inspection = readFileSync('src/content/inspection-form.ts','utf8');
  assert.ok(property.includes('The monthly maintenance contribution is ₦250,000 per unit.'));
  assert.ok(property.includes('Minor repairs costing below ₦50,000 are handled by Classy Homes from the unit contribution.'));
  assert.ok(property.includes('Ownership is transferred through a Deed of Assignment.'));
  assert.ok(property.includes('A 10% referral commission is available for a referral that facilitates a property purchase, leasing arrangement or shortlet arrangement'));
  assert.ok(page.includes('id="de-rawlings-leasing"'));
  assert.ok(page.includes('Contact us directly to make an offer'));
  assert.ok(page.includes('See how Classy Homes supports property leasers'));
  assert.ok(amendment.includes('CH-DE-RAWLINGS-COPY-UPDATE-001'));
  assert.ok(amendment.includes('De Rawlings is available for lease, subject to a suitable offer and agreed terms.'));
  assert.ok(inspection.includes(String.raw`Tell us a little about what you\'re looking for and your preferred inspection arrangements.`));
  assert.ok(inspection.includes(String.raw`Let us know which arrangement you\'d like to explore.`));
});


test('Services metadata retains the approved source sentence and is indexable', () => {
  const services = readFileSync('src/pages/ServicesPage.tsx','utf8');
  assert.ok(services.includes('Explore our services to find the property solution that fits your situation—and a better way to approach what comes next.'));
  assert.ok(!services.includes('noindex: true'));
});


test('SEO canonical and social metadata preserve route identity without leaking prior route assets', () => {
  const seo = readFileSync('src/lib/seo.ts','utf8');
  const about = readFileSync('src/pages/AboutPage.tsx','utf8');
  assert.ok(seo.includes('link.setAttribute(\'href\', url)'));
  assert.ok(seo.includes('setCanonical(url)'));
  assert.ok(!seo.includes('setCanonical(meta.canonicalOrigin ? url : meta.path)'));
  assert.ok(seo.includes("document.head.querySelector('meta[property=\"og:image\"]')?.remove()"));
  assert.ok(seo.includes("document.head.querySelector('meta[name=\"twitter:image\"]')?.remove()"));
  assert.ok(seo.includes("meta.path === '/' ? '/Classy%20homes%20logo.jpeg' : '/buyer%20page%20hero%20pic.jpeg'"));
  assert.ok(seo.includes("setMeta('name', 'twitter:card', 'summary_large_image')"));
  assert.ok(seo.includes('new URL(socialImage, meta.canonicalOrigin ?? PRODUCTION_ORIGIN).href'));
  assert.ok(about.includes('About Classy Homes | Our Story, Services & Property Experience'));
  assert.ok(about.includes('Discover Classy Homes, its real estate services, customer-first philosophy and approach to helping people find, develop, manage and invest in property.'));
  assert.ok(about.includes("const origin = 'https://classyhomes.classygroups.com'"));
  assert.ok(about.includes("path: '/about'"));
  assert.ok(!about.includes('noindex: true'));
});


test('all route canonicals default to the approved production origin rather than preview origin', () => {
  const seo = readFileSync('src/lib/seo.ts','utf8');
  assert.ok(seo.includes("PRODUCTION_ORIGIN = 'https://classyhomes.classygroups.com'"));
  assert.ok(seo.includes('meta.canonicalOrigin ?? PRODUCTION_ORIGIN'));
  assert.ok(!seo.includes('meta.canonicalOrigin ?? window.location.origin'));
});

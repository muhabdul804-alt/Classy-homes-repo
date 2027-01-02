import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

// Source fixtures: DOC-002 CH-COPY-1034–1041, owner-directed CPD-013 leasing extension, and COPY-HOME-001 v1.2.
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
  },
  {
    "id": "CPD-013",
    "title": "LOOKING TO LEASE A PROPERTY",
    "narrative": [
      "You may be relocating to Port Harcourt, working nearby, looking for a home close to your workplace, or arranging accommodation for professional staff or a corporate team.",
      "If buying is not the right step for you at the moment, leasing may be worth exploring. Consider whether the property suits your intended use and occupancy, whether the location and facilities work for your circumstances, and whether the total costs and proposed terms are appropriate.",
      "De Rawlings is available for lease, subject to a suitable offer and agreed terms. Organisations may enquire about leasing all available units together for staff or corporate accommodation.",
      "Explore the property and contact Classy Homes directly to discuss your intended use, preferred lease period and proposed offer."
    ],
    "cta": "Explore De Rawlings Leasing"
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

test('GDE DOC-002 cards and owner-directed leasing extension match their fixtures in order', () => {
  const [cards] = loadTs('src/content/gde.ts', ['GDE_CARDS']);
  assert.equal(JSON.stringify(cards), JSON.stringify(gdeExpected.map(({id,title,narrative,cta}) => ({copyId:id,title,narrative,cta}))));
});

test('Homepage goal cards guide visitors to the correct buying, selling and service destinations', () => {
  const source = readFileSync('src/pages/HomePage.tsx','utf8');
  const start = source.indexOf('const journeys = ');
  const end = source.indexOf('] as const;', start) + '] as const;'.length;
  assert.ok(start >= 0 && end > start);
  const journeys = vm.runInNewContext(source.slice(start + 'const journeys = '.length, end).replace(/ as const;$/, ''));
  assert.equal(journeys.length,5);
  assert.deepEqual(Array.from(journeys,x=>x[0]),["I'm Looking to Buy","I'm Looking to Sell","I'm Looking to Invest","I'm Looking to Develop","I Need Property Management"]);
  assert.ok(source.includes('destinations={["/services/buyer-page","/services/seller-page","/services","/services","/services"]}'));
  assert.ok(!source.includes('const services = ['));
});
test('Cross-page service CTAs open destination pages directly at the top', () => {
  const home = readFileSync('src/pages/HomePage.tsx', 'utf8');
  const services = readFileSync('src/pages/ServicesPage.tsx', 'utf8');
  const property = readFileSync('src/pages/PropertyPage.tsx', 'utf8');
  const app = readFileSync('src/App.tsx', 'utf8');
  assert.ok(home.includes('destinations={["/services/buyer-page","/services/seller-page","/services","/services","/services"]}'));
  assert.ok(home.includes('to="/about" className="btn-primary">Learn About Classy Homes'));
  assert.ok(!home.includes('/services#'));
  assert.ok(services.includes('"/gde/de-rawlings"'));
  assert.ok(!services.includes('/gde/de-rawlings#'));
  assert.ok(property.includes('href="/services#property-letting"'));
  assert.equal((property.match(/\/services#/g) || []).length, 1);
  assert.ok(app.includes('window.scrollTo({ top: 0, left: 0'));
});

test('Contact page presents direct contact channels and a single clear enquiry path', () => {
  const source = readFileSync('src/pages/ContactPage.tsx','utf8');
  const headings = ['CONTACT CLASSY HOMES','CHOOSE YOUR CONTACT METHOD','VISIT OUR OFFICE','WHAT HAPPENS NEXT','FREQUENTLY ASKED QUESTIONS'];
  let last = -1;
  for (const heading of headings) { const next = source.indexOf(heading); assert.ok(next > last, 'Missing or out-of-order Contact section: '+heading); last = next; }
  assert.ok(source.includes('to={assessmentUrl('));
  assert.ok(source.includes('to="/services"'));
  assert.ok(source.includes('href={generalWhatsApp}'));
  assert.ok(source.includes('href={`tel:${PERRY_PHONE}`}'));
  assert.ok(source.includes("to={assessmentUrl('contact-channel-form')}"));
  assert.ok(!source.includes('mailto:inspection@classygroups.com'));
  const sections = [...source.matchAll(/<section id="([^"]+)" aria-labelledby="([^"]+)"/g)];
  assert.deepEqual(sections.map(m=>m[1]),['contact-introduction','contact-channels','contact-office','contact-next-steps','contact-faqs']);
  assert.ok(sections.every(m=>m[2]===m[1]+'-heading' && source.includes('id="'+m[2]+'"')));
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
  assert.ok(home.includes("Yes. You can explore De Rawlings through our guided property experience or contact our team to discuss what you're looking for."));
  assert.ok(home.includes("You can begin by exploring De Rawlings, learning about our services or telling us what you need through our enquiry form. Our team will review your request and get back to you."));
  assert.ok(!home.includes("You can begin by exploring our available properties, learning about our services or telling us what you need through our enquiry form. Our team will review your request and get back to you."));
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
  const approved = "Our team will review your responses. You can then choose a suitable time for your Property Discovery Call using the booking link on the confirmation page. Submitting the assessment does not itself confirm an appointment.";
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
  assert.ok(services.includes('<h1 className="text-2xl sm:text-3xl font-semibold mt-3 mb-6">{item.q}</h1>'));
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
  assert.equal(faqs.length,5);
  assert.equal(new Set(Array.from(faqs,x=>x.question)).size,faqs.length);
  for(const item of faqs) { assert.ok(item.question.endsWith('?')); assert.ok(item.answer.length>40); }
  assert.ok(faqs.some(x=>x.answer.includes('contact us first to confirm availability')));
  assert.ok(source.includes('<details key={question}'));
  assert.ok(source.includes('<summary'));
  assert.ok(source.includes('contact-faqs-heading'));
  assert.ok(source.includes('contactFaqs.map'));
  assert.ok(source.indexOf('WHAT HAPPENS NEXT') < source.indexOf('FREQUENTLY ASKED QUESTIONS'));
});
test('Contact page copy matches its revised visitor journey and confirmed contact channels', () => {
  const source = readFileSync('src/pages/ContactPage.tsx','utf8');
  for (const copy of [
    'Tell Us What You Need.',
    'Whether you are buying, selling, investing, developing or managing property, start by telling us what you are trying to achieve.',
    'Reach Us in the Way That Works for You.',
    'Send a message about your property or service enquiry.',
    'Speak with Classy Homes directly.',
    'Share your requirements in a structured form so we can prepare for the conversation.',
    'Meet Us in Port Harcourt.',
    'A Straightforward Start.',
    'Discuss the Next Step'
  ]) assert.ok(source.includes(copy), 'Missing revised Contact copy: '+copy);
  for (const required of ['tel:','whatsappHref(',"to={assessmentUrl('contact-channel-form')}"]) assert.ok(source.includes(required), 'Missing confirmed contact route: '+required);
  assert.ok(!source.includes('mailto:inspection@classygroups.com'));
  const steps=['CONTACT CLASSY HOMES','CHOOSE YOUR CONTACT METHOD','VISIT OUR OFFICE','WHAT HAPPENS NEXT','FREQUENTLY ASKED QUESTIONS'];
  assert.deepEqual(steps.map(x=>source.indexOf(x)), [...steps.map(x=>source.indexOf(x))].sort((a,b)=>a-b));
});
test('Homepage assurance and founder copy are concise and qualified', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  for (const copy of [
    'Confidence Should Come From a Process, Not Just a Promise.',
    'the Classy Homes Transaction Assurance Framework provides a structured reference for examining important responsibilities and documentation',
    'Perry Agada founded Classy Homes as the real-estate arm of Classy Group',
    'That vision shapes the way Classy Homes approaches property decisions'
  ]) assert.ok(home.includes(copy), 'Missing Homepage copy: '+copy);
  assert.ok(!home.includes("That's why Classy Homes has established the Transaction Assurance Framework"));
  assert.ok(!home.includes('The De Rawlings Smart Home project is one expression of this ambition:'));
});
test('Contact office details and five focused FAQs are present', () => {
  const contact = readFileSync('src/pages/ContactPage.tsx','utf8');
  assert.ok(contact.includes('No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.'));
  assert.ok(contact.includes('Monday–Friday, 8:00 AM–5:30 PM.'));
  assert.equal((contact.match(/\{ question:/g)||[]).length,5);
  assert.ok(contact.includes('Can I visit the office?'));
  assert.ok(contact.includes('Please contact us first to confirm availability and whether an appointment is needed.'));
  assert.ok(!contact.includes('visit during normal office hours'));
  assert.ok(contact.includes("to={assessmentUrl('contact-channel-form')}"));
  assert.ok(!contact.includes('mailto:inspection@classygroups.com'));
  assert.ok(contact.includes('tel:'));
});
test('Buyer process preserves the eight-stage approved progression with distinct handoffs', () => {
  const buyer = readFileSync('src/pages/BuyerPage.tsx','utf8');
  const start = buyer.indexOf('const process=');
  const end = buyer.indexOf('const faq=',start);
  const process = vm.runInNewContext(buyer.slice(start+'const process='.length,end).trim().replace(/;$/, ''));
  assert.equal(process.length,8);
  assert.deepEqual(Array.from(process,x=>x[0]),['Tell us what you\'re looking for','We review your assessment','Your Property Discovery Call','We explore the available opportunities','A recommended way forward','Agree on the engagement','We put the agreed support into action','Completion and beyond']);
  assert.ok(buyer.includes("a.split('\\n\\n').map(p=><p key={p}>{p}</p>)"));
});
test('About page company-first and transaction-assurance CTAs match visitor intent', () => {
  const about = readFileSync('src/pages/AboutPage.tsx','utf8');
  const [copy] = loadTs('src/content/about.ts',['ABOUT']);
  assert.equal(copy.sections[0][0],'More than real estate. A better property experience.');
  assert.ok(!about.includes('data-cta-id="about_company_contact"'));
  assert.ok(about.includes('to="/contact?origin=about&section=transaction-assurance&cta=discuss-property-requirements"'));
  assert.ok(about.includes('to="/services">Explore Our Services</Link>'));
  assert.ok(about.includes('to="/contact?origin=about&section=final&cta=speak-with-our-team">Contact Our Team</Link>'));
  assert.ok(about.includes("const sectionIds = ['about_company_overview', 'about_group', 'about_royal_treatment', 'about_transaction_assurance', 'about_future_vision', 'about_final_cta']"));
  assert.ok(about.includes("{index === 5 && <>"));
  const aboutCopy = readFileSync('src/content/about.ts','utf8');
  assert.equal((aboutCopy.match(/Your home should feel like it belongs to you\./g)||[]).length,1,'Feeling of Royalty application should appear once within the Royal Treatment section');
  assert.ok(!about.includes('about_risk_management'));
});
test('Seller page follows the reconciled Buyer-style progression and preserves the approved Seller journey', () => {
  const source = readFileSync('src/pages/SellerPage.tsx','utf8');
  assert.equal((source.match(/WHY CLASSY HOMES\?/g)||[]).length,1);
  for (const copy of [
    'THE SELLING DECISION: WHAT TO CHECK BEFORE YOU COMMIT',
    'Finding a buyer is only the beginning. Before accepting an offer, understand what is being offered, who is involved and what the transaction will require.',
    'Representation and authority',
    'The intended approach is to bring relevant concerns into the decision, make unresolved matters visible',
    'Classy Homes’ proposed role is to support and coordinate the agreed process, not replace independent professional representation.',
    'What information should I prepare before discussing a sale?',
    'What costs and obligations should I consider when selling?'
  ]) assert.ok(source.includes(copy),'Missing reconciled Seller content: '+copy);
  assert.ok(!source.includes('The proposed Seller risk-management approach should pay attention to matters such as:'));
  assert.ok(!source.includes('A more considered Seller transaction process should account for:'));
  assert.ok(!source.includes('Recognised — Your property, circumstances and reasons for selling are understood.'));
  const sequence=[
    'THE SELLING DECISION: WHAT TO CHECK BEFORE YOU COMMIT',
    'WHY CLASSY HOMES?',
    'IS THIS THE RIGHT SELLING APPROACH FOR YOU?',
    'OUR SELLING PROCESS',
    'THE EXPERIENCE SHOULD SPEAK FOR ITSELF',
    'DISTRESS PROPERTY SELLING',
    'SELLER ASSESSMENT',
    'FREQUENTLY ASKED QUESTIONS',
    'MAKE YOUR NEXT PROPERTY-SELLING DECISION WITH A CLEARER PLAN.'
  ];
  let previous=-1;
  for(const heading of sequence){const position=source.indexOf(heading);assert.ok(position>previous,'Missing or out-of-order Seller section: '+heading);previous=position;}
  assert.ok(source.indexOf('DISTRESS PROPERTY SELLING')<source.indexOf('SELLER ASSESSMENT'),'Distress pathway must precede general Seller Assessment');
  assert.equal((source.match(/Start a Distress Property Seller Assessment/g)||[]).length,1,'Distress pathway should have one primary assessment CTA');
  assert.ok(source.includes('|| allReviews'),'Seller reviews CTA must have a shared fallback');
  assert.ok(source.includes('href="#distress"'),'Near-top distress anchor must remain available');
});

test('Seller review uses the same active answers as submission and resets on context change', () => {
  const source = readFileSync('src/pages/SellerPage.tsx','utf8');
  assert.ok(source.includes('const answers = activeAnswers();'));
  assert.ok(source.includes('Object.entries(activeAnswers()).map(([key, value])'));
  assert.ok(source.includes("['deadline', 'deadlineDate', 'constraint', 'constraintDetails']"));
  assert.ok(source.includes("setContext(option); setStage(0); setReview(false); setError('');"));
  assert.ok(source.includes("if (review) setReview(false); else setStage(stage - 1);"));
  assert.ok(source.includes('setAssessmentOpen(true)'));
  assert.ok(source.includes('setData({ ...data, [name]: event.target.value })'));
});

test('Buyer, Seller and Contact CRM tabs use canonical lead records with separate status tracking', () => {
  const admin = readFileSync('src/pages/admin/AdminControlCenter.tsx','utf8');
  const manager = readFileSync('src/pages/admin/ManagerWorkspace.tsx','utf8');
  const tab = readFileSync('src/pages/admin/QualificationCRMTab.tsx','utf8');
  const migration = readFileSync('supabase/migrations/20270102120000_crm_canonical_assessment_leads.sql','utf8');
  for (const source of ['buyer_assessment','seller_assessment','contact_assessment']) {
    assert.ok(admin.includes('sourceType="' + source + '"'));
    assert.ok(manager.includes('sourceType="' + source + '"'));
  }
  assert.ok(tab.includes("supabase.rpc('list_crm_qualification_leads'"));
  assert.ok(tab.includes('Lead information'));
  assert.ok(tab.includes('Business status &amp; transition tracking'));
  assert.ok(tab.includes('rows.map((row) =>'));
  assert.ok(tab.includes('business_status'));
  assert.ok(migration.includes('unique (source_type, source_record_id)'));
  assert.ok(migration.includes('enable row level security'));
  assert.ok(migration.includes('crm_lead_status_history'));
  assert.ok(migration.includes('sync_assessment_to_crm_lead'));
  assert.ok(migration.includes("public.has_cap('lead.view')"));
  assert.ok(!migration.includes('for delete'));
});

test('Homepage section sequence removes repeated blocks and keeps one clear route per section', () => {
  const source = readFileSync('src/pages/HomePage.tsx','utf8');
  const ids = ['home_hero','home_journeys','home_properties','home_why','home_suitability','home_process','home_reviews','home_founder','home_location','home_faq','home_final'];
  let previous = -1;
  for (const id of ids) {
    const position = source.indexOf('id="'+id+'"');
    assert.ok(position > previous, 'Missing or out-of-order Homepage section: '+id);
    assert.equal(source.split('id="'+id+'"').length - 1,1,'Duplicate Homepage section: '+id);
    previous = position;
  }
  for(const removed of ['home_trust','home_services','home_risk','home_experience']) assert.ok(!source.includes('id="'+removed+'"'),'Duplicate/redundant section remains: '+removed);
  assert.ok(source.includes('to="/about" className="btn-primary">Learn About Classy Homes'));
  const about = readFileSync('src/pages/AboutPage.tsx','utf8');
  assert.ok(about.includes("'about_transaction_assurance'"));
});
test('Homepage reviews remain a distinct proof section and duplicate experience section is removed', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  assert.ok(home.includes('id="home_reviews"'));
  assert.ok(home.includes('<HomeReviews/>'));
  assert.ok(!home.includes('id="home_experience"'));
  assert.ok(!home.includes('const experience = ['));
  const reviews = readFileSync('src/components/CustomerReviews.tsx','utf8');
  assert.ok(reviews.includes('Read More Customer Reviews'));
  assert.ok(!reviews.includes('Read All Google Reviews'));
});
test('Cross-page suitability filters remain visible after Homepage consolidation', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  const property = readFileSync('src/content/property.ts','utf8');
  const filter = property.slice(property.indexOf('export const BUYER_IDENTITY'),property.indexOf('export const OVERVIEW'));
  for (const term of ['understanding what you are trying to achieve','making relevant information and uncertainties clear','respecting your decisions']) {
    assert.ok(home.includes(term), 'Homepage missing customer-facing expression of '+term);
  }
  for (const term of ['Solution','Convenience','Experience']) assert.ok(filter.includes(term), 'Property suitability filter missing '+term);
  assert.ok(home.indexOf('id="home_why"') < home.indexOf('id="home_suitability"'));
  assert.ok(home.indexOf('id="home_suitability"') < home.indexOf('id="home_process"'));
  assert.ok(home.includes('Transaction Assurance Framework'));
  assert.ok(!home.includes('id="home_risk"'));
  assert.ok(filter.includes('ownership, documentation, total costs'));
  const [identity] = loadTs('src/content/property.ts', ['BUYER_IDENTITY']);
  assert.deepEqual(Array.from(identity.cards, card => card.title), ['You may be a Classy Homes person if…','Our approach may not be right for you if…']);
  const page = readFileSync('src/pages/PropertyPage.tsx','utf8');
  assert.ok(page.includes('items={S.BUYER_IDENTITY.cards}'));
});
test('Homepage and Services present complementary high-level and detailed processes', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  const services = readFileSync('src/pages/ServicesPage.tsx','utf8');
  const process = home.slice(home.indexOf('id="home_process"'),home.indexOf('id="home_reviews"'));
  for(const phrase of ['Tell Us What You Need','Review the Options','Agree the Next Step','applicable costs']) assert.ok(process.includes(phrase),phrase);
  const serviceProcess = services.slice(services.indexOf('id="services-process"'),services.indexOf('FREQUENTLY ASKED QUESTIONS'));
  for (const phrase of ['Understand the requirement','Explore existing opportunities','Assess suitability and uncertainty','Expand discovery where justified','Agree the scope before proceeding','Proceed with the agreed service','Additional discovery, advertising','agreed scope and costs']) assert.ok(serviceProcess.includes(phrase),phrase);
});
test('Property media is assigned to the correct feature, hero and responsive gallery placements', () => {
  const home = readFileSync('src/pages/HomePage.tsx','utf8');
  const gde = readFileSync('src/pages/GdePage.tsx','utf8');
  const property = readFileSync('src/pages/PropertyPage.tsx','utf8');
  assert.ok(home.includes('<source src="/Property%20tour%20video.mp4" type="video/mp4" />'));
  assert.ok(gde.includes('<source src="/Property%20tour%20video.mp4" type="video/mp4" />'));
  assert.ok(home.includes('autoPlay muted loop playsInline preload="metadata"'));
  assert.ok(home.includes('poster="/property%20tour%20video%20thumbnail%20.png"'));
  assert.ok(gde.includes('<video') && gde.includes('autoPlay muted loop playsInline preload="metadata"'));
  assert.ok(gde.includes('src="/property%20tour%20video%20thumbnail%20.png"'));
  assert.ok(home.includes('src="/homepage%20hero%20fall%20back%20pic.jpeg"'));
  assert.ok(gde.includes('src="/property%20tour%20video%20thumbnail%20.png"'));
  const gdeContent = readFileSync('src/content/gde.ts','utf8');
  assert.ok(gdeContent.includes('LOOKING TO LEASE A PROPERTY'));
  assert.ok(property.includes('src="/buyer%20page%20hero%20pic.jpeg"'));
  assert.ok(property.includes('"Solar installation": "/overview-gallery-111.png"'));
  assert.ok(!property.includes("src: '/overview-gallery-111.png', type: 'image', title: 'Property photograph · 11'"));
  assert.ok(property.includes('const pageSize = isMobile ? 2 : 4;'));
  assert.ok(property.includes('grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4'));
  assert.ok(property.includes('loading="lazy"'));
  assert.ok(property.includes('aspect-video w-full'));
  assert.ok(property.includes("item.type === 'embed' ?"));
  assert.ok(property.includes('allow="autoplay; encrypted-media; picture-in-picture; fullscreen"'));
  assert.ok(!property.includes('four items per carousel slide, two columns at every viewport'));
});

test('Confirmation pages describe verified next steps without promising unactivated email delivery', () => {
  const buyer = readFileSync('src/pages/BuyerThankYouPage.tsx','utf8');
  const contact = readFileSync('src/pages/ContactAssessmentThankYouPage.tsx','utf8');
  const notFound = readFileSync('src/pages/NotFoundPage.tsx','utf8');
  assert.ok(buyer.includes('Our team will review your responses and contact you using the details you provided to confirm the next step.'));
  assert.ok(!buyer.includes("We'll send you a confirmation email containing a link"));
  assert.ok(buyer.includes('this page does not itself confirm a booking'));
  assert.ok(contact.includes('contact us through WhatsApp or telephone using the options on our Contact page.'));
  assert.ok(contact.includes('to="/contact"'));
  assert.ok(notFound.includes('to="/" className="btn-primary mt-8">Return to Homepage'));
});

test('De Rawlings page follows the property-information journey and separates financial topics', () => {
  const page = readFileSync('src/pages/PropertyPage.tsx','utf8');
  const property = readFileSync('src/content/property.ts','utf8');
  const markers = [
    'id="property-tour"',
    'PROPERTY OVERVIEW',
    'PROPERTY OVERVIEW GALLERY',
    'PROPERTY EXPERIENCE & FEATURES',
    'LOCATION & NEIGHBOURHOOD',
    'PROPERTY CONFIGURATIONS & CUSTOMISATION',
    'CURRENT PROPERTY AVAILABILITY',
    'PURCHASE PACKAGES & PAYMENT',
    'ONGOING MAINTENANCE & PROPERTY CARE',
    'DE RAWLINGS LEASING',
    'INVESTMENT OPPORTUNITIES',
    'IS DE RAWLINGS RIGHT FOR YOU?',
    'WHY CLASSY HOMES & TRANSACTION ASSURANCE',
    'GUIDED PROPERTY INSPECTION',
    'REFERRAL PARTNER PROGRAMME',
    'FREQUENTLY ASKED QUESTIONS',
    'FINAL CONVERSION'
  ];
  let previous=-1;
  for(const marker of markers){const index=page.indexOf(marker);assert.ok(index>previous,'Missing or out-of-order property section: '+marker);previous=index;}
  assert.ok(page.includes('S.MAINTENANCE.heading'));
  assert.ok(!page.includes('S.PRICING.maintenance'));
  assert.ok(property.includes('De Rawlings is available for lease, subject to a suitable offer and agreed terms.'));
  assert.ok(!property.includes("q: 'How is electricity provided?'"));
  assert.ok(!property.includes("q: 'Can I inspect the property before buying?'"));
});

test('Services v0.4 editorial review preserves v0.3 baseline and all eleven service-specific additions', () => {
  const services = readFileSync('src/pages/ServicesPage.tsx','utf8');
  const copy = readFileSync('docs/services/COPY-SERVICES-001_v0.4_REVIEW_DRAFT.md','utf8');
  assert.equal((services.match(/"approach":/g)||[]).length,11,'All eleven service blocks must have a distinct approach');
  assert.equal((services.match(/"risk":/g)||[]).length,11,'All eleven service blocks must have a distinct risk/check explanation');
  assert.equal((services.match(/"outcome":/g)||[]).length,11,'All eleven service blocks must have a distinct intended outcome');
  assert.equal((services.match(/"identity":/g)||[]).length,11,'All eleven services must have distinct Solution/Convenience/Experience filters');
  assert.ok(services.includes('Object.entries(item.identity)'));
  assert.ok(services.includes('<h1 className="text-2xl sm:text-3xl font-semibold mt-3 mb-6">{item.q}</h1>'));
  for (const phrase of ['HOW WE WORK','OUR PROCESS','OUR APPROACH','We surface important questions','We carry out the agreed work']) assert.ok(services.includes(phrase),phrase);
  for (const phrase of ['Customer Experience','Risk-Aware Decisions','Transaction Experience','Expand discovery where justified','agreed scope and costs']) assert.ok(services.includes(phrase),phrase);
  assert.ok(services.includes('data-page-version="COPY-SERVICES-001-v0.4-REVIEW"'));
  assert.ok(copy.includes('Version:** v0.3 — APPROVED'));
  assert.ok(copy.includes('Complete approved v0.3 baseline (verbatim)'));
  assert.ok(copy.includes('v0.4 — EDITORIAL REVIEW EXTENSION'));
  assert.ok(copy.includes('WCD-002'));
  assert.ok(copy.includes('Heading-semantics conflict'));
  assert.ok(copy.includes('Perry / management'));
  assert.ok(copy.includes('Evidence and proof register'));
  assert.ok(services.includes('De Rawlings is available for lease, subject to a suitable offer and agreed terms.'));
  assert.ok(services.includes('De Rawlings is available for lease'));
});

test('Buyer and Seller public-page links and action controls have explicit visible treatments', () => {
  const buyer = readFileSync('src/pages/BuyerPage.tsx','utf8');
  const seller = readFileSync('src/pages/SellerPage.tsx','utf8');
  const styles = readFileSync('src/index.css','utf8');
  assert.ok(buyer.includes('className="text-link" href="#distress-buying"'));
  assert.ok(seller.includes('className="btn-ghost" to="/contact"'));
  assert.ok(seller.includes('href="#distress"'));
  assert.ok(seller.includes("onClick={() => start('ordinary', 'closing')}"));
  assert.ok(seller.includes('className="btn-ghost inline-flex"'));
  assert.ok(styles.includes('.text-link { color: #1d4f91 !important; text-decoration: underline !important;'));
  assert.ok(styles.includes('.btn-primary { background-color: #C41E24 !important; color: #fff !important;'));
});
test('About page explains the customer experience and Transaction Assurance Framework once', () => {
  const source = readFileSync('src/pages/AboutPage.tsx','utf8');
  assert.ok(source.includes("ABOUT.principles.map"));
  assert.ok(source.includes("ABOUT.stages.map"));
  assert.ok(source.includes("'about_transaction_assurance'"));
  assert.ok(source.includes('ABOUT.sections.map((section, index)'));
  assert.ok(!source.includes('id="about_risk_management"'));
  assert.ok(!source.includes('Risk Management Is Part of a Better Property Experience.'));
});
test('Buyer and Seller Discovery Call links are available after successful assessment', () => {
  const confirmation = readFileSync('src/pages/BuyerThankYouPage.tsx','utf8');
  assert.ok(confirmation.includes('https://calendly.com/classy_homes/property-buyer-discovery-call'));
  assert.ok(confirmation.includes('Book Your Property Discovery Call'));
  const seller = readFileSync('src/pages/SellerPage.tsx','utf8');
  assert.ok(seller.includes('https://calendly.com/classy_homes/property-seller-discovery-call'));
  assert.ok(seller.includes('Book Your Property Seller Discovery Call'));
  assert.ok(confirmation.includes("confirmed?<><h1"));
});
test('buyer paid discovery is distinguished from the initial assessment', () => {
  const source = readFileSync('src/pages/BuyerPage.tsx', 'utf8');
  assert.match(source, /Use the Property Discovery Call to clarify priorities/);
  assert.match(source, /applicable costs before you decide whether to proceed/);
});

test('property risk philosophy distinguishes the three experience dimensions', () => {
  const source = readFileSync('src/content/property.ts', 'utf8');
  assert.match(source, /customer experience, risk management and transaction experience/);
  assert.match(source, /Our approach brings together three things: customer experience, risk management and transaction experience/);
  assert.match(source, /independent legal representative/);
});


test('Property investment support and transaction detail are not repeated in adjacent sections', () => {
  const property = readFileSync('src/content/property.ts','utf8');
  const maintenance = property.slice(property.indexOf('export const MAINTENANCE'),property.indexOf('export const INVESTMENT'));
  const investment = property.slice(property.indexOf('export const INVESTMENT'),property.indexOf('export const WHY_CLASSY_HOMES'));
  const why = property.slice(property.indexOf('export const WHY_CLASSY_HOMES'),property.indexOf('export const INSPECTION_SECTION'));
  assert.ok(!maintenance.includes('Airbnb or shortlet use'));
  assert.ok(investment.includes('Airbnb or shortlet arrangements'));
  assert.ok(!why.includes('Risk management means looking beyond'));
  assert.ok(!why.includes('Transaction experience means understanding'));
  assert.ok(why.includes('Our approach brings together three things: customer experience, risk management and transaction experience.'));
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
  assert.ok(property.includes('De Rawlings is available for lease, subject to a suitable offer and agreed terms.'));
  assert.ok(inspection.includes(String.raw`Tell us a little about what you\'re looking for and your preferred inspection arrangements.`));
  assert.ok(inspection.includes(String.raw`Let us know which arrangement you\'d like to explore.`));
  assert.ok(inspection.includes('Looking to Lease a Property'));
  assert.ok(inspection.includes('leasingOptions'));
  assert.ok(inspection.includes('preferred lease period and proposed offer'));
  const modal = readFileSync('src/components/InspectionModal.tsx','utf8');
  const endpoint = readFileSync('supabase/functions/submit-lead/index.ts','utf8');
  assert.ok(modal.includes("form.lookingFor === 'Looking to Lease a Property'"));
  assert.ok(modal.includes("set('leaseRequirements', e.target.value)"));
  assert.ok(endpoint.includes('body.leaseRequirements'));
  assert.ok(endpoint.includes('lease_requirements: body.leaseRequirements?.trim() || null'));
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

test('Privacy Policy uses the expanded legal content without exposing the internal form sender', () => {
  const policy = readFileSync('src/pages/PrivacyPolicyPage.tsx','utf8');
  assert.ok(!policy.includes('noindex: true'));
  assert.ok(policy.includes('CH-PRIVACY-2027-01-v1.0'));
  assert.ok(policy.includes('Nigeria Data Protection Commission'));
  assert.ok(policy.includes('href="/contact"'));
  assert.ok(!policy.includes('inspection@classygroups.com'));
  assert.ok(!policy.includes('mailto:'));
});

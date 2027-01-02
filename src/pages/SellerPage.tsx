import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAccessibleDialog } from '@/hooks/useAccessibleDialog';
import { usePageMeta } from '@/lib/seo';
import { sellerAcquisition, sellerEvent } from '@/lib/seller-tracking';
import { trackContactHandoff } from '@/lib/tracking';
import BuyerVerification from '@/components/BuyerVerification';
import { allReviews } from '@/components/CustomerReviews';

const privacyVersion = import.meta.env.VITE_SELLER_PRIVACY_VERSION as string | undefined;
const privacyUrl = (import.meta.env.VITE_SELLER_PRIVACY_URL as string | undefined) || 'https://classyhomes.classygroups.com/privacy-policy';
const noticeText = import.meta.env.VITE_SELLER_PRIVACY_ACKNOWLEDGEMENT as string | undefined;
const siteKey = import.meta.env.VITE_SELLER_TURNSTILE_SITE_KEY as string | undefined;
const reviewUrl = (import.meta.env.VITE_CLASSY_GOOGLE_REVIEWS_URL as string | undefined) || allReviews;
const previewReadOnly = import.meta.env.VITE_DEPLOY_PREVIEW_READ_ONLY === 'true';
const ready = Boolean(!previewReadOnly && privacyVersion && privacyUrl && noticeText && siteKey);

const roles = ['Owner', 'Authorised representative', 'Joint owner/representative', 'Developer/business representative', 'Other'];
const stages = ['Planning a sale', 'Preparing property/information', 'Already marketed', 'Enquiries received', 'Buyer interested', 'Offer received', 'Agreement in progress', 'Other/not sure'];
const answerLabels: Record<string, string> = {
  role: 'Your relationship to the property', roleOther: 'Please explain', location: 'Property location (area/city)',
  propertyType: 'Property type', description: 'Property description', condition: 'Current condition',
  occupancy: 'Occupancy/availability', saleStage: 'Current sale stage', reason: 'Reason for sale',
  timing: 'Preferred timing', flexibility: 'Is the timing flexible?', price: 'Price expectation',
  support: 'What support are you looking for?', authority: 'Can you instruct the sale?',
  otherOwners: 'Other owners or authority questions', authorityDetails: 'Brief authority context',
  existingBuyer: 'Interested buyer or offer', offerTerms: 'Proposed terms', concerns: 'Known concerns',
  additional: 'Additional information', deadline: 'Specific deadline', deadlineDate: 'Approximate date or timeframe',
  constraint: 'Main constraint or decision', constraintDetails: 'Constraint explanation',
  name: 'Full name', email: 'Email', phone: 'Phone', channel: 'Preferred channel', marketing: 'Optional marketing consent',
};

const process = [
  ['Tell us about the property you want to sell.', 'Complete the Seller Assessment with information about the property, your reason for selling, your timing and any relevant concerns.'],
  ['We review your assessment.', 'We examine the information you provide to understand your situation, identify gaps and determine what needs further clarification.'],
  ['Clarify the selling direction.', 'The proposed next step is a human conversation or agreed contact to clarify the property, your objectives, authority and the support you are seeking.'],
  ['Consider the property and the available direction.', 'We consider the information available, the property’s market position and the relevant options before recommending an approach. We do not promise a buyer or a sale.'],
  ['A recommended way forward.', 'Based on what we establish, we explain the direction we believe is appropriate, the support that may be required and any limitations that deserve consideration.'],
  ['Agree on the engagement.', 'If the recommended approach is right for you and you decide to proceed, we establish the scope of work, responsibilities and applicable commercial terms.'],
  ['Put the agreed support into action.', 'The relevant Seller-service modules may support property information and positioning, buyer communication, offer clarification and agreed transaction coordination, within confirmed capability.'],
  ['Completion and beyond.', 'The agreed responsibilities continue through the relevant transaction and handover, with the aim of maintaining a considered customer experience beyond the sale itself.'],
];

const faqs = [
  ['What should I consider before selling a property?', 'Look beyond the proposed price. Consider your authority to sell, the accuracy of the property information, the buyer’s position, the offer terms and the responsibilities attached to completion.'],
  ['Can Classy Homes help me sell my property?', 'The first step is understanding the property, your objectives and the support you need. We can then discuss an appropriate direction within confirmed service capability.'],
  ['Do I need to have an asking price before contacting you?', 'You can explain what you know and what remains unclear. Any price guidance must be based on verified capability and appropriate professional input.'],
  ['What happens after I submit the Seller Assessment?', 'We use the information to understand your situation and identify what needs clarification.'],
  ['Does Classy Homes handle the entire selling process?', 'The scope depends on your needs and the engagement agreed. Responsibilities, commercial terms and any independent professional input must be clarified before work begins.'],
  ['What if I already have an interested buyer or an offer?', 'You can explain the current stage, what is known about the buyer and the terms that need attention. An existing offer does not automatically establish that it is suitable.'],
  ['Can Classy Homes guarantee that it will sell my property or achieve a particular price?', 'No. The outcome depends on the property, market, buyer, terms and other factors. The role is to support the agreed work without promising an outcome that cannot be guaranteed.'],
  ['Can Classy Homes help if I need to sell urgently?', 'You can use the distress Seller pathway to explain your timing and circumstances. No particular sale speed, price or buyer can be guaranteed.'],
  ['Does Classy Homes provide legal services or guarantee that the transaction is risk-free?', 'No property process can guarantee the absence of risk. Legal advice and representation should come from an appropriately qualified independent professional.'],
  ['What information should I prepare before discussing a sale?', 'Share what you know about the property, your authority to sell, its condition, current marketing or buyer interest, timing and any concerns. You can identify what is still unclear so those gaps can be discussed rather than assumed.'],
  ['What costs and obligations should I consider when selling?', 'Look beyond the proposed sale price. Depending on the property and agreed arrangements, consider professional advice, documentation, outstanding obligations, repairs, transaction responsibilities and any agreed service fees. Clarify who is responsible for each item before committing.'],
];

function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  const sectionId = id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/g, '');
  return (
    <section id={sectionId} aria-labelledby={sectionId + '-heading'} className="section-pad scroll-mt-8">
      <div className="container-content max-w-4xl space-y-5">
        <h2 id={sectionId + '-heading'} className="text-3xl font-semibold text-ink">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function SellerPage() {
  usePageMeta({
    title: 'A Better Way to Sell Property',
    description: 'Selling property? Make the decision with more clarity, less uncertainty and the right support.',
    path: '/services/seller-page',
  });

  const [context, setContext] = useState<'ordinary' | 'distress'>('ordinary');
  const [assessmentOpen, setAssessmentOpen] = useState(false);
  const [stage, setStage] = useState(0);
  const [data, setData] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const request = useRef<{ fingerprint: string; key: string } | null>(null);
  const [token, setToken] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [review, setReview] = useState(false);

  useEffect(() => {
    sellerAcquisition();
    sellerEvent('page');
  }, []);

  useAccessibleDialog(assessmentOpen, '[aria-label="Seller Assessment"]', () => setAssessmentOpen(false));

  const start = (selectedContext: 'ordinary' | 'distress', origin = 'assessment') => {
    sellerEvent('cta', { origin, context: selectedContext });
    sellerEvent('start', { context: selectedContext });
    setContext(selectedContext);
    setStage(0);
    setReview(false);
    setError('');
    setAssessmentOpen(true);
    sessionStorage.setItem('ch_seller_origin', origin);
  };

  const field = (name: string, label: string, required = false, type = 'text') => (
    <label className="block space-y-2" key={name}>
      <span className="field-label">{label}</span>
      <input
        className="field-input"
        type={type}
        required={required}
        value={data[name] || ''}
        onChange={(event) => setData({ ...data, [name]: event.target.value })}
      />
    </label>
  );

  const select = (name: string, label: string, options: string[], required = false) => (
    <label className="block space-y-2" key={name}>
      <span className="field-label">{label}</span>
      <select
        className="field-input"
        required={required}
        value={data[name] || ''}
        onChange={(event) => setData({ ...data, [name]: event.target.value })}
      >
        <option value="">Not sure / select</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );

  const next = () => {
    setError('');
    if (stage === 0 && (!data.role || !data.location || !data.description || !data.saleStage)) {
      setError('Please complete the required property and relationship fields.');
      return;
    }
    if (stage === 1 && context === 'distress' && (!data.deadline || !data.constraint || !data.flexibility || !data.support || (data.deadline === 'Yes' && !data.deadlineDate))) {
      setError('Please complete the required distress questions.');
      return;
    }
    sellerEvent('step', { step: String(stage + 1), context });
    setStage(stage + 1);
  };

  const activeAnswers = () => Object.fromEntries(
    Object.entries(data).filter(([key, value]) =>
      value.trim() &&
      (key !== 'roleOther' || data.role === 'Other') &&
      (key !== 'authorityDetails' || (data.otherOwners && data.otherOwners !== 'No')) &&
      (!['existingBuyer', 'offerTerms'].includes(key) || ['Buyer interested', 'Offer received', 'Agreement in progress'].includes(data.saleStage)) &&
      (key !== 'offerTerms' || (data.existingBuyer && data.existingBuyer !== 'No')) &&
      (!['deadline', 'deadlineDate', 'constraint', 'constraintDetails'].includes(key) || (context === 'distress' && (key !== 'deadlineDate' || data.deadline === 'Yes')))
    )
  );

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (previewReadOnly) {
      setError('Review preview — submissions are disabled.');
      return;
    }
    if (!review || !ready || !accepted || !token) return;
    setBusy(true);
    setError('');
    const answers = activeAnswers();
    try {
      const source = sellerAcquisition();
      const fingerprint = JSON.stringify({ context, answers, privacyVersion, source });
      if (!request.current || request.current.fingerprint !== fingerprint) {
        request.current = { fingerprint, key: crypto.randomUUID() };
      }
      const response = await fetch('/.netlify/functions/seller-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': request.current.key },
        body: JSON.stringify({
          context, answers, botToken: token, privacyVersion, privacyAccepted: accepted,
          origin: sessionStorage.getItem('ch_seller_origin') || 'direct', source,
        }),
      });
      const body = await response.json();
      if (!response.ok || typeof body.reference !== 'string' || !body.reference.trim()) {
        throw new Error(body.message || 'We could not confirm your submission. Please try again.');
      }
      setReference(body.reference);
      sellerEvent('success', { context });
    } catch (submitError) {
      sellerEvent('failure', { context });
      setError(submitError instanceof Error ? submitError.message : 'Submission unavailable.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="bg-ivory" data-page-id="seller" data-page-version="COPY-SELLER-001-v0.3-REFINED">
      <section className="section-pad relative isolate overflow-hidden text-white">
        <img src="/seller%20page%20hero%20pic%20-%20Copy.jpeg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/65" aria-hidden="true" />
        <div className="container-content relative z-10 max-w-4xl space-y-5 hero-copy">
          <p className="eyebrow text-white">A BETTER WAY TO SELL PROPERTY</p>
          <h1 className="text-4xl font-semibold sm:text-5xl">Selling property? Make the decision with more clarity, less uncertainty and the right support.</h1>
          <p>Whether you are planning to sell a home, an investment property or another property, or you need to sell within a particular timeframe, the decision deserves more than finding someone willing to buy.</p>
          <p>You need to understand how your property will be represented, what an offer really means and what decisions remain yours.</p>
          <p>Classy Homes is designed to help you approach the selling process with a clearer plan, relevant support and a more considered property-selling experience.</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button type="button" className="btn-primary" onClick={() => start('ordinary', 'hero')}>Start Your Seller Assessment</button>
            <Link className="btn-ghost" to="/contact">Speak With Us</Link>
          </div>
          <p>Need to sell a property within a particular timeframe? <a className="text-link text-white underline underline-offset-4" href="#distress">Explore our approach to distress property selling.</a></p>
        </div>
      </section>

      <Section title="THE SELLING DECISION: WHAT TO CHECK BEFORE YOU COMMIT" id="seller-property-decision">
        <p>Finding a buyer is only the beginning. Before accepting an offer, understand what is being offered, who is involved and what the transaction will require.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ['Representation and authority', 'Who is acting for you, what are they authorised to do and which decisions remain yours?'],
            ['Property information and positioning', 'Is the property represented accurately, including its condition, features and relevant limitations?'],
            ['Buyer suitability and offer terms', 'Do you understand the buyer’s position, payment arrangement, conditions and timing?'],
            ['Responsibilities and completion', 'What needs to happen next, who is responsible and what requires your approval?'],
          ].map(([heading, question]) => (
            <article key={heading} className="border border-line bg-white p-5">
              <h3 className="font-semibold text-ink">{heading}</h3>
              <p className="mt-2 text-ink-soft">{question}</p>
            </article>
          ))}
        </div>
        <p>These questions bring the main selling considerations into one place. A considered process can help make relevant concerns and responsibilities visible before commitment, but no process can eliminate every risk.</p>
      </Section>

      <Section title="WHY CLASSY HOMES?">
        <p>The sale matters. So does the experience of getting there.</p>
        <p>We believe a good property-selling experience should consider three connected things: how you are treated, how relevant risks are approached and how the transaction is handled.</p>
        <h3 className="text-xl font-semibold text-ink">A. Customer Experience</h3>
        <p>You should feel understood, receive clear information, retain control of your decisions and have the agreed work coordinated with consideration. The relationship should remain valuable beyond completion.</p>
        <h3 className="text-xl font-semibold text-ink">B. Risk Management</h3>
        <p>A property sale deserves more than assumptions and verbal assurances.</p>
        <p>The intended approach is to bring relevant concerns into the decision, make unresolved matters visible, clarify what is known and what still needs checking, and identify where independent professional input may be appropriate.</p>
        <p>The objective is to help you understand and address relevant concerns without promising that every risk can be eliminated.</p>
        <h3 className="text-xl font-semibold text-ink">C. Transaction Experience</h3>
        <p>Finding a suitable buyer is only one part of selling property. The transaction itself deserves attention.</p>
        <div className="space-y-3">
          {[
            ['Independent professional representation', 'The opportunity for you to obtain legal or other qualified advice appropriate to the transaction.'],
            ['Property and authority information', 'Relevant information about the property and authority to sell is identified, with issues requiring clarification or professional attention made visible.'],
            ['Documented offers, agreements and obligations', 'Important terms, conditions and responsibilities are recorded and reviewed by the appropriate parties.'],
            ['Payment and completion responsibilities', 'The parties’ responsibilities, relevant payment arrangements and completion steps are clearly established.'],
            ['Documented handover and outstanding matters', 'Relevant handover information and any outstanding responsibilities are recorded.'],
          ].map(([heading, detail]) => (
            <details key={heading} className="border border-line bg-white p-4">
              <summary className="cursor-pointer font-semibold text-ink">{heading}</summary>
              <p className="mt-2 text-ink-soft">{detail}</p>
            </details>
          ))}
        </div>
        <p>The exact checks, professional responsibilities and procedures depend on the property and transaction. Classy Homes’ proposed role is to support and coordinate the agreed process, not replace independent professional representation.</p>
      </Section>

      <Section title="IS THIS THE RIGHT SELLING APPROACH FOR YOU?">
        <p>This approach may suit you if you want a suitable outcome for your circumstances, support with agreed selling activities, and clear communication while retaining authority over your decisions.</p>
        <p>It may be less suitable if you prefer to manage every part independently or care only about the highest proposed price regardless of the buyer, terms or wider commitment.</p>
        <p>You retain the decision about whether to proceed. Classy Homes undertakes only the work agreed with you, within the confirmed scope and responsibilities.</p>
        <p>There is no single approach for every seller. We will work to understand your situation and be honest if a different direction appears more appropriate.</p>
      </Section>

      <Section title="OUR SELLING PROCESS">
        <p>From understanding what you want to sell to supporting the agreed transaction.</p>
        <p>We begin by understanding your situation before recommending a way forward.</p>
        <ol className="space-y-4">
          {process.map(([heading, detail], index) => (
            <li key={heading} className="border-l-2 border-line pl-4">
              <h3 className="font-semibold text-ink">Step {index + 1} — {heading}</h3>
              <p className="mt-1 text-ink-soft">{detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="THE EXPERIENCE SHOULD SPEAK FOR ITSELF">
        <p>Read feedback shared by people who have engaged with Classy Homes.</p>
        <a className="btn-ghost inline-flex" href={reviewUrl} target="_blank" rel="noopener noreferrer">Read Our Google Reviews</a>
        <p className="text-sm text-ink-mute">These are general customer experiences, not proof of a particular property sale or guaranteed outcome.</p>
      </Section>

      <Section title="DISTRESS PROPERTY SELLING" id="distress">
        <p>Are you selling a property under time pressure or because your circumstances have changed?</p>
        <p>A deadline or urgent need to sell may change the decisions you face, but urgency alone does not establish which offer or route is right for you.</p>
        <p>You need to understand what is driving the timing, how the property is positioned, what interested buyers are offering and what conditions or completion requirements may affect the sale.</p>
        <p>A more considered approach looks beyond speed.</p>
        <h3 className="text-xl font-semibold text-ink">What deserves attention?</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['The reason and timeframe', 'Understand the relevant circumstances, the deadline if one exists and what flexibility is available.'],
            ['Property condition and market position', 'Consider the property’s characteristics, condition and realistic market context rather than treating urgency as proof of value.'],
            ['Seller authority and responsibilities', 'Establish what authority exists and what decisions or instructions require confirmation.'],
            ['Buyer suitability and payment arrangements', 'Examine whether the interested buyer’s position and proposed terms are appropriate to the sale.'],
            ['Offers, conditions and obligations', 'Look beyond the proposed price to the conditions, costs, responsibilities and timing attached to the offer.'],
            ['Completion and transaction concerns', 'Identify matters requiring clarification, independent professional input or additional time before commitment.'],
          ].map(([heading, detail]) => (
            <article key={heading} className="border border-line bg-white p-4">
              <h3 className="font-semibold text-ink">{heading}</h3>
              <p className="mt-2 text-ink-soft">{detail}</p>
            </article>
          ))}
        </div>
        <h3 className="text-xl font-semibold text-ink">How we propose to approach an urgent sale</h3>
        <p>Understand the circumstances and timing; review the property information and market position; clarify authority and instructions; assess the buyer and proposed terms; then coordinate the agreed transaction steps if you decide to proceed.</p>
        <p>The aim is not to make every urgent offer look suitable. It is to help you distinguish a direction worth considering from one that may expose you to more than you intended.</p>
        <button type="button" className="btn-primary" onClick={() => start('distress', 'distress')}>Start a Distress Property Seller Assessment</button>
      </Section>

      <Section title="SELLER ASSESSMENT" id="seller-assessment-invitation">
        <p>Tell us about the property you are considering selling.</p>
        <p>Whether you are planning a sale, already have an interested buyer or offer, or need to sell within a particular timeframe, the Seller Assessment helps us understand your situation before discussing a direction.</p>
        <p>You do not need to have every detail figured out before getting started. Share what you know, what you are trying to achieve and any constraints that matter to you.</p>
        <p>We will use your information to understand what needs further clarification and consider an appropriate next step. Every seller’s situation is different. The first step is understanding yours.</p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={() => start('ordinary', 'assessment')}>Start Your Seller Assessment</button>
          <a className="btn-ghost" href="https://wa.me/2348036005330" target="_blank" rel="noreferrer" onClick={() => trackContactHandoff('whatsapp', 'seller_assessment')}>Contact Us on WhatsApp</a>
          <a className="btn-ghost" href="tel:+2348036005330" onClick={() => trackContactHandoff('phone', 'seller_assessment')}>Call Us</a>
        </div>
      </Section>

      <Section title="FREQUENTLY ASKED QUESTIONS">
        <div className="divide-y divide-line">
          {faqs.map(([question, answer]) => (
            <details key={question} className="py-4">
              <summary className="cursor-pointer font-semibold text-ink">{question}</summary>
              <p className="mt-3 text-ink-soft">{answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section title="MAKE YOUR NEXT PROPERTY-SELLING DECISION WITH A CLEARER PLAN.">
        <p>You deserve to understand what you are selling, what the decision involves and what support you need along the way.</p>
        <p>Tell us about the property you want to sell. Let’s start with your situation.</p>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary" onClick={() => start('ordinary', 'closing')}>Start Your Seller Assessment</button>
          <Link className="btn-ghost" to="/contact">Speak With Classy Homes</Link>
        </div>
      </Section>

      {assessmentOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-6"
          role="presentation"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setAssessmentOpen(false); }}
        >
          <section id="seller-assessment" role="dialog" aria-modal="true" aria-label="Seller Assessment" className="relative my-4 w-full max-w-4xl space-y-5 rounded-sm bg-ivory p-5 shadow-2xl sm:my-8 sm:p-8">
            <button type="button" className="btn-ghost sticky top-2 z-10 ml-auto block" onClick={() => setAssessmentOpen(false)}>Close assessment</button>
            <h2 className="text-2xl font-bold text-ink">Tell us about the property and your selling situation.</h2>
            {previewReadOnly && <p role="status" className="border border-line bg-white p-3">Review preview — seller submissions are disabled. You can review the assessment, but no enquiry will be sent.</p>}
            <p>Share what you know about the property, your authority, timing, current sale stage and the support you need. We will review your answers and identify what needs clarification before discussing an appropriate next step.</p>
            {reference ? (
              <div role="status" className="space-y-4">
                <p>We’ve received your Seller Assessment. Reference: {reference}</p>
                <p>You can choose a suitable time for a Seller Discovery Call using the booking link below.</p>
                <a className="btn-primary inline-block" href="https://calendly.com/classy_homes/property-seller-discovery-call" target="_blank" rel="noreferrer">Book Your Property Seller Discovery Call</a>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5 rounded border border-line bg-white p-5 sm:p-6">
                <fieldset className="space-y-3">
                  <legend className="font-semibold text-ink">Selling context</legend>
                  <div className="flex flex-wrap gap-4">
                    {(['ordinary', 'distress'] as const).map((option) => (
                      <label key={option} className="flex items-center gap-2">
                        <input type="radio" checked={context === option} onChange={() => { setContext(option); setStage(0); setReview(false); setError(''); }} />
                        {option === 'ordinary' ? 'General property selling' : 'Distress property selling'}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <p className="text-sm text-ink-mute">Step {stage + 1} of 3</p>
                {stage === 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {select('role', 'Your relationship to the property', roles, true)}
                    {data.role === 'Other' && field('roleOther', 'Please explain (optional)')}
                    {field('location', 'Property location (area/city)', true)}
                    {field('propertyType', 'Property type')}
                    <div className="sm:col-span-2">{field('description', 'Property description or what you know about the property', true)}</div>
                    {field('condition', 'Current condition')}
                    {field('occupancy', 'Occupancy/availability, if relevant')}
                    {select('saleStage', 'Current sale stage', stages, true)}
                  </div>
                )}
                {stage === 1 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {field('reason', 'Reason for sale (optional)')}
                    {field('timing', 'Preferred timing')}
                    {select('flexibility', 'Is the timing flexible?', ['Yes', 'No', 'Not sure'], context === 'distress')}
                    {field('price', 'Price expectation, if known')}
                    {select('support', 'What support are you looking for?', ['Understand selling direction', 'Representation/marketing', 'Property information/positioning', 'Buyer/offer discussion', 'Transaction coordination', 'Other/not sure'], context === 'distress')}
                    {select('authority', 'Can you instruct the sale?', ['Yes', 'No', 'Not sure'])}
                    {select('otherOwners', 'Are there other owners, representatives or authority questions that affect the sale?', ['Yes', 'No', 'Not sure'])}
                    {data.otherOwners && data.otherOwners !== 'No' && field('authorityDetails', 'Brief authority context')}
                    {['Buyer interested', 'Offer received', 'Agreement in progress'].includes(data.saleStage) && (
                      <>
                        {select('existingBuyer', 'Do you already have an interested buyer or offer?', ['No', 'Enquiry only', 'Buyer identified', 'Offer received', 'Agreement in progress'])}
                        {data.existingBuyer && data.existingBuyer !== 'No' && field('offerTerms', 'Proposed terms, payment, timing or conditions, if known')}
                      </>
                    )}
                    {field('concerns', 'Known concerns or unresolved information')}
                    <div className="sm:col-span-2">{field('additional', 'Is there anything else we should understand?')}</div>
                    {context === 'distress' && (
                      <>
                        {select('deadline', 'Is there a specific deadline?', ['Yes', 'No', 'Not sure'], true)}
                        {data.deadline === 'Yes' && field('deadlineDate', 'Approximate date or timeframe', true)}
                        {select('constraint', 'What is the main constraint or decision?', ['Timing', 'Property or market position', 'Authority or instruction', 'Buyer or offer', 'Transaction or completion', 'Other/not sure'], true)}
                        <div className="sm:col-span-2">{field('constraintDetails', 'Optional explanation')}</div>
                      </>
                    )}
                  </div>
                )}
                {stage === 2 && (
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      {field('name', 'Full name', true)}
                      {field('email', 'Email', false, 'email')}
                      {field('phone', 'Phone', false, 'tel')}
                      {select('channel', 'Preferred channel', ['Email', 'Phone'])}
                    </div>
                    <label className="flex items-start gap-2"><input type="checkbox" checked={data.marketing === 'Yes'} onChange={(event) => setData({ ...data, marketing: event.target.checked ? 'Yes' : '' })} /><span>Optional marketing consent</span></label>
                    <p className="text-sm text-ink-mute">Do not include identity, financial, medical or third-party sensitive information in free-text answers.</p>
                    {review && (
                      <div className="space-y-4 border-t border-line pt-4">
                        <h3 className="font-semibold text-ink">Review your answers</h3>
                        <dl className="grid gap-3 sm:grid-cols-2">
                          {Object.entries(activeAnswers()).map(([key, value]) => (
                            <div key={key} className="rounded-sm bg-ivory p-3">
                              <dt className="text-xs font-semibold text-ink-mute">{answerLabels[key] || key}</dt>
                              <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-ink">{value}</dd>
                            </div>
                          ))}
                        </dl>
                        {ready ? (
                          <>
                            <a className="text-link" href={privacyUrl} target="_blank" rel="noreferrer">Privacy notice</a>
                            <label className="flex items-start gap-2"><input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>{noticeText}</span></label>
                            <BuyerVerification siteKey={siteKey!} onToken={setToken} />
                          </>
                        ) : <p className="text-sm text-ink-mute">Submission is unavailable until privacy and verification controls are configured.</p>}
                      </div>
                    )}
                  </div>
                )}
                {error && <p role="alert" className="field-error">{error}</p>}
                <div className="flex flex-wrap gap-3 border-t border-line pt-4">
                  {stage > 0 && <button type="button" className="btn-ghost" onClick={() => { if (review) setReview(false); else setStage(stage - 1); }}>Back</button>}
                  {stage < 2 ? (
                    <button type="button" className="btn-primary" onClick={next}>Continue</button>
                  ) : !review ? (
                    <button type="button" className="btn-primary" onClick={() => {
                      if (!data.name || (!data.email && !data.phone) || (data.channel === 'Email' && !data.email) || (data.channel === 'Phone' && !data.phone)) {
                        setError('Please provide a usable contact method.');
                        return;
                      }
                      setError('');
                      setReview(true);
                    }}>Review assessment</button>
                  ) : (
                    <button type="submit" className="btn-primary" disabled={busy || !ready || !accepted || !token}>
                      {busy ? 'Submitting…' : 'Submit assessment'}
                    </button>
                  )}
                </div>
              </form>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

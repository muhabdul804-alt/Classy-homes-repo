import { Link, useSearchParams } from 'react-router-dom';
import { usePageMeta } from '@/lib/seo';
import { PERRY_PHONE, PERRY_PHONE_DISPLAY, whatsappHref } from '@/content/whatsapp';

const generalWhatsApp = whatsappHref("Hello Classy Homes, I would like to discuss a property or service enquiry.");
const contactFaqs = [
  { question: "What should I include in my enquiry?", answer: "Tell us what you are trying to achieve, the service or property involved, and any relevant location, budget or timing. You can identify anything you are still unsure about." },
  { question: "What happens after I submit an enquiry?", answer: "Our team reviews the information and may contact you to clarify your requirements or discuss an appropriate next step. Submitting an enquiry does not commit you to a transaction." },
  { question: "Can I enquire about more than one service?", answer: "Yes. Explain how the needs are connected and we will review them together when considering the next step." },
  { question: "Can I contact Classy Homes if I do not know which service I need?", answer: "Yes. Describe your situation in your own words. You do not need to select the exact service before starting." },
  { question: "Can I visit the office?", answer: "Yes. You can visit during normal office hours. If you need to discuss a specific property or service, contact us first to confirm availability and whether an appointment is needed." },
];

export default function ContactPage() {
  const [params] = useSearchParams();
  const upstream = params.get('origin');
  const origin = upstream === 'about' || upstream === 'home' || upstream === 'homepage' || upstream === 'services' ? upstream : 'contact';
  const section = origin === 'contact' ? 'contact' : params.get('section') || 'contact';
  const cta = origin === 'contact' ? '' : params.get('cta') || '';
  const assessmentUrl = (localCta: string) => `/contact/assessment?${new URLSearchParams({ origin, section, cta: cta || localCta })}`;

  usePageMeta({
    title: 'Contact Classy Homes | Office & Property Enquiries',
    description: 'Contact Classy Homes by enquiry form, WhatsApp, telephone or email. Find our Port Harcourt office details and discuss your property requirements.',
    path: '/contact',
    exactTitle: true,
  });

  return (
    <main className="min-h-screen bg-ivory" data-page-id="contact" data-page-version="v1.2">
      <section id="contact-introduction" aria-labelledby="contact-introduction-heading" className="section-pad border-b border-line">
        <div className="container-content hero-copy">
          <p className="eyebrow text-ink-soft">CONTACT CLASSY HOMES</p>
          <h1 id="contact-introduction-heading" className="text-4xl sm:text-5xl my-6">Tell Us What You Need.</h1>
          <p className="text-ink-soft max-w-3xl mb-8">Whether you are buying, selling, investing, developing or managing property, start by telling us what you are trying to achieve. We will review your enquiry and discuss an appropriate next step.</p>
          <div className="flex flex-wrap gap-4">
            <Link className="btn-primary bg-brand-red-dark hover:bg-brand-red-dark focus-visible:ring-brand-red-dark" to={assessmentUrl('hero-start-your-enquiry')}>Start Your Enquiry</Link>
            <Link className="btn-ghost" to="/services">Explore Our Services</Link>
          </div>
        </div>
      </section>

      <section id="contact-channels" aria-labelledby="contact-channels-heading" className="section-pad border-b border-line">
        <div className="container-content">
          <p className="eyebrow text-ink-soft">CHOOSE YOUR CONTACT METHOD</p>
          <h2 id="contact-channels-heading" className="text-3xl font-semibold my-4">Reach Us in the Way That Works for You.</h2>
          <div className="grid gap-4 md:grid-cols-3 mt-6">
            <article className="border border-line bg-white p-6">
              <h3 className="text-xl font-semibold">WhatsApp</h3>
              <p className="my-3 text-ink-soft">Send a message about your property or service enquiry.</p>
              {generalWhatsApp ? <a className="btn-primary inline-block" href={generalWhatsApp} target="_blank" rel="noreferrer">Message Us on WhatsApp</a> : <p>WhatsApp is currently unavailable.</p>}
            </article>
            <article className="border border-line bg-white p-6">
              <h3 className="text-xl font-semibold">Telephone</h3>
              <p className="my-3 text-ink-soft">Speak with Classy Homes directly.</p>
              <a className="btn-ghost inline-block" href={`tel:${PERRY_PHONE}`}>Call {PERRY_PHONE_DISPLAY}</a>
            </article>
            <article className="border border-line bg-white p-6">
              <h3 className="text-xl font-semibold">Email</h3>
              <p className="my-3 text-ink-soft">Send your enquiry in writing.</p>
              <a className="btn-ghost inline-block" href="mailto:inspection@classygroups.com">Email Classy Homes</a>
            </article>
          </div>
          <div className="mt-8 border border-line bg-white p-6">
            <h3 className="text-xl font-semibold">Prefer to use an enquiry form?</h3>
            <p className="my-3 text-ink-soft">Answer a few questions so we can understand your requirements before the conversation.</p>
            <Link className="btn-primary bg-brand-red-dark hover:bg-brand-red-dark focus-visible:ring-brand-red-dark" to={assessmentUrl('contact-channels-assessment')}>Start Your Enquiry</Link>
          </div>
        </div>
      </section>

      <section id="contact-office" aria-labelledby="contact-office-heading" className="section-pad border-b border-line">
        <div className="container-content">
          <p className="eyebrow text-ink-soft">VISIT OUR OFFICE</p>
          <h2 id="contact-office-heading" className="text-3xl font-semibold my-4">Meet Us in Port Harcourt.</h2>
          <address className="not-italic text-ink-soft">No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.</address>
          <p className="mt-3 text-ink-soft">Monday–Friday, 8:00 AM–5:30 PM. Please contact us before visiting to confirm availability and whether an appointment is needed.</p>
        </div>
      </section>

      <section id="contact-next-steps" aria-labelledby="contact-next-steps-heading" className="section-pad border-b border-line">
        <div className="container-content">
          <p className="eyebrow text-ink-soft">WHAT HAPPENS NEXT</p>
          <h2 id="contact-next-steps-heading" className="text-3xl font-semibold my-4">A Straightforward Start.</h2>
          <ol className="grid gap-5 md:grid-cols-3">
            <li className="border border-line bg-white p-5"><h3 className="font-semibold">1. Tell Us What You Need</h3><p className="mt-2 text-ink-soft">Share your goal, requirements and any important constraints.</p></li>
            <li className="border border-line bg-white p-5"><h3 className="font-semibold">2. We Review Your Enquiry</h3><p className="mt-2 text-ink-soft">We identify what is clear and what may need further discussion.</p></li>
            <li className="border border-line bg-white p-5"><h3 className="font-semibold">3. Discuss the Next Step</h3><p className="mt-2 text-ink-soft">We contact you to clarify the request and discuss a suitable direction.</p></li>
          </ol>
        </div>
      </section>

      <section id="contact-faqs" aria-labelledby="contact-faqs-heading" className="section-pad">
        <div className="container-content">
          <p className="eyebrow text-ink-soft">FREQUENTLY ASKED QUESTIONS</p>
          <h2 id="contact-faqs-heading" className="text-3xl font-semibold my-4">Questions About Getting in Touch?</h2>
          <div className="space-y-3 mt-6">
            {contactFaqs.map(({ question, answer }) => (
              <details key={question} className="border border-line bg-white p-4">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 text-ink-soft">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

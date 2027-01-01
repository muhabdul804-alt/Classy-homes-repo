import { usePageMeta } from '@/lib/seo';

const updated = '1 January 2027';
const version = 'CH-PRIVACY-2027-01-v1.0';

function PolicySection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} aria-labelledby={id + '-heading'}>
    <h2 id={id + '-heading'} className="mb-3 text-2xl text-ink">{title}</h2>
    <div className="space-y-3">{children}</div>
  </section>;
}

export default function PrivacyPolicyPage() {
  usePageMeta({ title: 'Privacy Policy', description: 'How Classy Homes collects, uses, stores, shares and protects personal information when you use our website or contact us.', path: '/privacy-policy', noindex: true });
  return <main className="min-h-screen bg-ivory"><section className="section-pad"><div className="container-content max-w-4xl">
    <p className="eyebrow">LEGAL INFORMATION</p><h1 className="mt-3 text-4xl font-semibold">Privacy Policy</h1>
    <p className="mt-4 text-sm text-ink-mute">Version {version} · Effective 1 January 2027 · Last updated {updated}</p>
    <div className="mt-10 space-y-8 leading-relaxed text-ink-soft">
      <PolicySection id="privacy-section-1" title="1. Who we are and what this policy covers">
        <p>This Privacy Policy explains how Classy Homes (“Classy Homes”, “we”, “us” or “our”) collects, uses, stores, shares and protects personal information when you visit our website, make an enquiry, complete an assessment, request a property inspection, use our services or communicate with our team.</p>
        <p>Classy Homes is the real-estate business of Classy Group and is responsible for the personal information described in this policy. Our business address is No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.</p>
        <p>This policy applies to information collected through our website and communications that begin from our website, including telephone and WhatsApp enquiries. A third-party service you choose to use may also process information under its own privacy policy.</p>
      </PolicySection>
      <PolicySection id="privacy-section-2" title="2. Information we collect">
        <p>Depending on how you interact with us, we may collect your name, telephone number, email address, preferred contact method, enquiry and assessment answers, property requirements, buying or selling objectives, budget or funding information you choose to provide, inspection preferences, communications and transaction information.</p>
        <p>We may also process technical and usage information such as IP address, browser and device details, pages visited, referring website, security logs and interactions with website features. Where you enable optional analytics, we may use campaign parameters, anonymous visitor identifiers, session identifiers and limited interaction events to understand website performance. Our analytics event module is designed not to send names, phone numbers, email addresses or form answers.</p>
        <p>Please provide only information relevant to your enquiry. Do not submit passwords, payment-card details, identity documents or sensitive personal information through a general website form unless we expressly request it through an appropriate secure process.</p>
      </PolicySection>
      <PolicySection id="privacy-section-3" title="3. Why we use personal information">
        <p>We use personal information to respond to enquiries; understand property or service requirements; review Buyer, Seller and Contact assessments; coordinate inspections and discussions; provide property information; administer agreed services or transactions; maintain business and transaction records; protect our website and systems; prevent abuse; improve service quality; and meet legal obligations.</p>
        <p>We use information for optional marketing only where you have separately agreed to receive it. You may withdraw that choice at any time.</p>
        <p>We do not use assessment answers to make a solely automated decision about whether you may buy, sell, lease or use a service. Our team reviews enquiries and determines the next step through human communication.</p>
      </PolicySection>
      <PolicySection id="privacy-section-4" title="4. Lawful bases for processing">
        <p>Depending on the activity, we process information because it is necessary to take steps you request before entering an agreement or to perform an agreement; because it supports our legitimate business and security interests where those interests do not override your rights; because we must comply with a legal obligation; or because you have given consent for an optional activity such as analytics or marketing.</p>
        <p>We ask for consent separately where it is required. Submitting an enquiry does not, by itself, mean that you have agreed to optional analytics or marketing. Where processing is based on consent, you may withdraw it at any time. Withdrawal does not affect processing that was lawful before the withdrawal.</p>
      </PolicySection>
      <PolicySection id="privacy-section-5" title="5. Cookies, browser storage and analytics">
        <p>Necessary browser storage supports core website functions and remembers your privacy choices. If you enable optional analytics, the website may store visitor, session, journey and attribution identifiers and send limited interaction events to our application database to help us understand website performance.</p>
        <p>Optional analytics and marketing preferences are controlled through the website’s cookie settings. You can reopen those settings using “Cookie settings” in the website footer and change or withdraw your choices. Rejecting optional tracking does not prevent you from browsing the website or submitting an enquiry.</p>
        <p>When enabled, applicable forms use Cloudflare Turnstile to help distinguish genuine visitors from automated abuse. The verification process may process technical information such as browser and device signals and IP address for security purposes.</p>
      </PolicySection>
      <PolicySection id="privacy-section-6" title="6. Who we share information with">
        <p>We may share relevant information with authorised Classy Homes personnel and representatives who need it to handle your enquiry, provide a service or support a transaction. We also use service providers for specific operational purposes, including Netlify for website hosting and server-side functions; Supabase for application database, authentication and backend services; Cloudflare for Turnstile verification; Google for embedded maps, map links and web fonts; and WhatsApp when you choose to open a WhatsApp conversation from our website.</p>
        <p>Website notification email delivery is not currently enabled. If a transactional email provider or another service provider is activated for this purpose, we will use it only for the stated communication purpose and update this notice where required before sending personal information through that provider.</p>
        <p>We do not sell personal information and do not authorise service providers to use enquiry or assessment information for their own unrelated marketing. We may disclose information where required by law, to protect rights or security, or in connection with a properly managed business or legal process.</p>
      </PolicySection>
      <PolicySection id="privacy-section-7" title="7. International processing">
        <p>Some service providers used to operate the website and its supporting infrastructure may store or process information in countries outside Nigeria. Where personal information is transferred or made accessible across borders, we take steps required by applicable data-protection law and use appropriate contractual, technical or organisational safeguards for the transfer.</p>
        <p>You may contact us if you would like further information about the service providers or safeguards relevant to your information.</p>
      </PolicySection>
      <PolicySection id="privacy-section-8" title="8. How long we keep information">
        <p>We keep personal information only for as long as reasonably necessary for the purpose for which it was collected, including responding to an enquiry, managing a customer or service relationship, progressing or documenting a property transaction, maintaining security and business records, resolving disputes and meeting legal obligations.</p>
        <p>When deciding how long to retain information, we consider the nature and sensitivity of the information, whether an enquiry or service relationship remains active, whether a transaction or dispute is ongoing, applicable limitation periods and legal or accounting record-keeping requirements. When information is no longer required, we take steps to securely delete it or remove identifying details, subject to any lawful need to retain it.</p>
      </PolicySection>
      <PolicySection id="privacy-section-9" title="9. How we protect information">
        <p>We use technical and organisational measures intended to protect personal information against unauthorised access, loss, misuse, alteration or disclosure. These measures include access controls, server-side handling of restricted credentials, security monitoring, anti-abuse verification and limiting the information collected to what is relevant to the service being provided.</p>
        <p>No website, database or electronic transmission can be guaranteed completely secure. Contact us promptly if you believe information you have provided to Classy Homes has been exposed or used improperly.</p>
      </PolicySection>
      <PolicySection id="privacy-section-10" title="10. Your privacy rights">
        <p>Subject to applicable law and relevant exceptions, you may ask whether we hold or process personal information about you and request access; request correction; request deletion or erasure; request restriction of processing; object to certain processing; receive certain information in a commonly used electronic format or request its transfer where legal conditions apply; withdraw consent; and object to direct marketing.</p>
        <p>To make a privacy request, email <a className="underline text-ink" href="mailto:inspection@classygroups.com">inspection@classygroups.com</a> or contact us through our <a className="underline text-ink" href="/contact">Contact page</a>. We may need to verify your identity or authority before acting on a request. We will respond within the period required by applicable law and explain if a legal exception affects the request.</p>
        <p>You may also lodge a complaint with the <a className="underline text-ink" href="https://ndpc.gov.ng/" target="_blank" rel="noreferrer">Nigeria Data Protection Commission</a>.</p>
      </PolicySection>
      <PolicySection id="privacy-section-11" title="11. Children">
        <p>Our website and real-estate services are intended for adults. We do not knowingly invite children to submit personal information through our general enquiries or assessments. If you believe a child has provided personal information to us, contact us so we can review the matter and take appropriate steps.</p>
      </PolicySection>
      <PolicySection id="privacy-section-12" title="12. Changes to this policy">
        <p>We may update this Privacy Policy when our services, website, technology or legal obligations change. The current version and effective date will be displayed at the top of this page. Where a change requires renewed consent, we will request it before continuing the relevant optional processing.</p>
      </PolicySection>
      <PolicySection id="privacy-section-13" title="13. Contact Classy Homes">
        <p>Classy Homes<br/>No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.</p>
        <p>Email: <a className="underline text-ink" href="mailto:inspection@classygroups.com">inspection@classygroups.com</a><br/>Telephone: <a className="underline text-ink" href="tel:+2348036005330">+234 803 600 5330</a></p>
        <p>Perry Agada is the initial responsible Classy Homes representative for receiving and coordinating privacy requests.</p>
      </PolicySection>
    </div>
  </div></section></main>;
}

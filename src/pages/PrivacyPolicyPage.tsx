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
  usePageMeta({
    title: 'Privacy Policy',
    description: 'How Classy Homes collects, uses, stores, shares and protects personal information when you use our website or contact us.',
    path: '/privacy-policy',
    noindex: true,
  });
  return <main className="min-h-screen bg-ivory">
    <section className="section-pad">
      <div className="container-content max-w-4xl">
        <p className="eyebrow">LEGAL INFORMATION</p>
        <h1 className="mt-3 text-4xl font-semibold">Privacy Policy</h1>
        <p className="mt-4 text-sm text-ink-mute">Version 1.0 · Effective 1 January 2027 · Last updated {updated}</p>
        <div className="mt-10 space-y-8 leading-relaxed text-ink-soft">
          <PolicySection id="privacy-section-1" title="1. Who we are and what this policy covers">
            <p>This Privacy Policy explains how Classy Homes (“Classy Homes”, “we”, “us” or “our”) collects, uses, stores, shares and protects personal information when you visit our website, make an enquiry, complete an assessment, request a property inspection, use our services or communicate with our team.</p>
            <p>Classy Homes is the real-estate business of Classy Group and is responsible for the personal information described in this policy. Our business address is No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.</p>
            <p>This policy applies to information collected through our website and through communications that begin from our website, including telephone and WhatsApp enquiries. A third-party service you choose to use, such as WhatsApp or Google Maps, may also process information under its own privacy policy.</p>
          </PolicySection>
          <PolicySection id="privacy-section-2" title="2. Information we collect">
            <p>Depending on how you interact with us, we may collect:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Contact details such as your name, telephone number, email address and preferred contact method.</li>
              <li>Enquiry and assessment information, including your property requirements, buying or selling objectives, budget or funding information you choose to provide, preferred locations, timing, property details and other answers submitted through our forms.</li>
              <li>Inspection information, including the property you are interested in, preferred inspection dates and times, attendee details and any additional instructions you provide.</li>
              <li>Communications and transaction information arising from discussions, service arrangements, property viewings or a transaction you ask us to assist with.</li>
              <li>Technical and usage information such as IP address, browser and device details, pages visited, referring website, approximate location derived from technical data, security logs and interactions with website features.</li>
              <li>Where you permit optional analytics, campaign and journey information such as source and medium parameters, session identifiers, anonymous visitor identifiers and website interaction events. Our analytics event module is designed not to send names, telephone numbers, email addresses or form answers.</li>
            </ul>
            <p>Please provide only information that is relevant to your enquiry. Do not submit passwords, payment-card details, identity documents or sensitive personal information through a general website form unless we expressly request it through an appropriate secure process.</p>
          </PolicySection>
          <PolicySection id="privacy-section-3" title="3. Why we use personal information">
            <p>We use personal information for purposes connected with our real-estate services, including to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Respond to enquiries and understand the property or service you are looking for.</li>
              <li>Review Buyer, Seller and Contact assessments and determine an appropriate human follow-up.</li>
              <li>Coordinate property inspections, viewings, discussions, proposals and agreed services.</li>
              <li>Provide property information, communicate relevant arrangements and administer a transaction or service you request.</li>
              <li>Maintain business, enquiry, transaction, security and accounting records.</li>
              <li>Protect our website and systems, prevent spam and abuse, troubleshoot errors and maintain service quality.</li>
              <li>Measure website performance and understand how visitors use our website where you have enabled optional analytics.</li>
              <li>Send optional marketing communications where you have separately agreed to receive them. You can withdraw that choice at any time.</li>
              <li>Meet legal, regulatory, dispute-resolution and record-keeping obligations.</li>
            </ul>
            <p>We do not use assessment answers to make a solely automated decision about whether you may buy, sell, lease or use a service. Our team reviews enquiries and determines the next step through human communication.</p>
          </PolicySection>
          <PolicySection id="privacy-section-4" title="4. Lawful bases for processing">
            <p>We process personal information on one or more lawful bases recognised by applicable data-protection law, depending on the activity:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Steps you request before an agreement or performance of an agreement:</strong> to respond to your enquiry, assess your requirements, arrange an inspection or provide a service you request.</li>
              <li><strong>Legitimate interests:</strong> to manage our business, maintain customer and transaction records, protect our website and systems, prevent abuse, respond to service issues and improve our services, where those interests do not override your rights.</li>
              <li><strong>Legal obligations:</strong> to comply with applicable laws, lawful requests, regulatory requirements and record-keeping duties.</li>
              <li><strong>Consent:</strong> for optional analytics, optional marketing and any other activity for which consent is required. We ask for consent separately and do not treat silence or the submission of an enquiry as consent to optional tracking or marketing.</li>
            </ul>
            <p>Where we rely on consent, you may withdraw it at any time. Withdrawal does not affect processing that was lawful before the withdrawal.</p>
          </PolicySection>
          <PolicySection id="privacy-section-5" title="5. Cookies, local storage and analytics">
            <p>Our website uses necessary browser storage to support core functions and remember your privacy choices. If you enable optional analytics, the website may store visitor, session, journey and attribution identifiers in your browser and send limited interaction events to our application database to help us understand website performance.</p>
            <p>Optional analytics and marketing preferences are controlled through the website's cookie settings. You can reopen those settings using “Cookie settings” in the website footer and change or withdraw your choices. Rejecting optional tracking does not prevent you from browsing the website or submitting an enquiry.</p>
            <p>We also use Cloudflare Turnstile on applicable forms to help distinguish genuine visitors from automated abuse. The verification process may process technical information such as browser and device signals and IP address for security purposes.</p>
          </PolicySection>
          <PolicySection id="privacy-section-6" title="6. Who we share information with">
            <p>We may share relevant information with authorised Classy Homes personnel and representatives who need it to handle your enquiry, provide a service or support a transaction. We may also use service providers that process information on our behalf, including:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Netlify</strong> for website hosting, deployment and server-side form functions.</li>
              <li><strong>Supabase</strong> for application database, authentication, secure backend functions and storage of enquiry or operational records.</li>
              <li><strong>Cloudflare</strong> for Turnstile anti-abuse verification on applicable forms.</li>
              <li><strong>Google</strong> for embedded maps, map links and web fonts where those features are loaded.</li>
              <li><strong>WhatsApp</strong> when you choose to open a WhatsApp conversation with Classy Homes from a website link.</li>
            </ul>
            <p>Website notification email delivery is not currently enabled. If a transactional email provider or another service provider is activated for this purpose, we will use it only for the stated communication purpose and update this notice where required before sending personal information through that provider.</p>
            <p>We do not sell personal information. We do not authorise our service providers to use enquiry or assessment information for their own unrelated marketing. We may also disclose information where required by law, to protect rights or security, or in connection with a properly managed business or legal process.</p>
          </PolicySection>
          <PolicySection id="privacy-section-7" title="7. International processing">
            <p>Some service providers used to operate the website and its supporting infrastructure may store or process information in countries outside Nigeria. Where personal information is transferred or made accessible across borders, we take steps required by applicable data-protection law and use appropriate contractual, technical or organisational safeguards for the transfer.</p>
            <p>You may contact us using the details in this policy if you would like further information about the service providers or safeguards relevant to your information.</p>
          </PolicySection>
          <PolicySection id="privacy-section-8" title="8. How long we keep information">
            <p>We keep personal information only for as long as it is reasonably necessary for the purpose for which it was collected, including responding to an enquiry, managing a customer or service relationship, progressing or documenting a property transaction, maintaining security and business records, resolving disputes and meeting legal obligations.</p>
            <p>When deciding how long to retain information, we consider the nature and sensitivity of the information, whether an enquiry or service relationship remains active, whether a transaction or dispute is ongoing, applicable limitation periods and legal or accounting record-keeping requirements. When information is no longer required, we take steps to securely delete it or remove identifying details, subject to any lawful need to retain it.</p>
          </PolicySection>
          <PolicySection id="privacy-section-9" title="9. How we protect information">
            <p>We use technical and organisational measures intended to protect personal information against unauthorised access, loss, misuse, alteration or disclosure. These measures include access controls, server-side handling of restricted credentials, security monitoring, anti-abuse verification and limiting the information collected to what is relevant to the service being provided.</p>
            <p>No website, database or electronic transmission can be guaranteed completely secure. Please contact us promptly if you believe information you have provided to Classy Homes has been exposed or used improperly.</p>
          </PolicySection>
          <PolicySection id="privacy-section-10" title="10. Your privacy rights">
            <p>Subject to applicable law and any relevant exceptions, you may have the right to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Ask whether we hold or process personal information about you and request access to it.</li>
              <li>Request correction of information that is inaccurate, incomplete or out of date.</li>
              <li>Request deletion or erasure of personal information where the law permits.</li>
              <li>Request restriction of processing or object to certain processing.</li>
              <li>Receive certain information in a commonly used electronic format or request its transfer where the legal conditions apply.</li>
              <li>Withdraw consent where processing is based on consent.</li>
              <li>Object to direct marketing and ask us to stop using your information for that purpose.</li>
              <li>Lodge a complaint with the Nigeria Data Protection Commission.</li>
            </ul>
            <p>To make a privacy request, email <a className="underline text-ink" href="mailto:inspection@classygroups.com">inspection@classygroups.com</a> or contact us through our <a className="underline text-ink" href="/contact">Contact page</a>. We may need to verify your identity or authority before acting on a request. We will respond within the period required by applicable law and explain if a legal exception affects the request.</p>
            <p>You may also contact the <a className="underline text-ink" href="https://ndpc.gov.ng/" target="_blank" rel="noreferrer">Nigeria Data Protection Commission</a> if you wish to raise a complaint about the processing of your personal information.</p>
          </PolicySection>
          <PolicySection id="privacy-section-11" title="11. Children">
            <p>Our website and real-estate services are intended for adults. We do not knowingly invite children to submit personal information through our general enquiries or assessments. If you believe a child has provided personal information to us, contact us so that we can review the matter and take appropriate steps.</p>
          </PolicySection>
          <PolicySection id="privacy-section-12" title="12. Changes to this policy">
            <p>We may update this Privacy Policy when our services, website, technology or legal obligations change. The current version and effective date will be displayed at the top of this page. Where a change requires renewed consent, we will request it before continuing the relevant optional processing.</p>
          </PolicySection>
          <PolicySection id="privacy-section-13" title="13. Contact Classy Homes">
            <p>Classy Homes<br/>No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.</p>
            <p>Email: <a className="underline text-ink" href="mailto:inspection@classygroups.com">inspection@classygroups.com</a><br/>Telephone: <a className="underline text-ink" href="tel:+2348036005330">+234 803 600 5330</a></p>
            <p>Privacy contact: Perry Agada is the initial responsible Classy Homes representative for receiving and coordinating privacy requests.</p>
          </PolicySection>
        </div>
      </div>
    </section>
  </main>;
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AboutReview } from '@/components/CustomerReviews';
import { ABOUT } from '@/content/about';
import { persistAttribution } from '@/lib/tracking';
import { usePageMeta } from '@/lib/seo';

const origin = 'https://classyhomes.classygroups.com';
const description = 'Discover Classy Homes, its real estate services, customer-first philosophy and approach to helping people find, develop, manage and invest in property.';
const title = 'About Classy Homes | Our Story, Services & Property Experience';
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${origin}/#organization`, name: 'Classy Homes', parentOrganization: { '@type': 'Organization', name: 'Classy Group' } },
    { '@type': 'WebPage', '@id': `${origin}/about#webpage`, url: `${origin}/about`, name: title, description, about: { '@id': `${origin}/#organization` } },
  ],
};
const sectionIds = ['about_hero', 'about_philosophy', 'about_services', 'about_group', 'about_royal_treatment', 'about_transaction_assurance', 'about_future_vision', 'about_final_cta'];
const serviceDestinations: Record<string, string> = {'Property Buying & Selling':'property-sales-acquisition','Property Development':'property-development-smart-homes','Developer Services':'property-development-smart-homes','Letting & Facility Management':'property-letting','Land Banking & Investment Consultancy':'property-investment-land-banking','Real Estate Consultancy':'real-estate-consultancy'};
const stageIds = ['independent_legal_representation', 'property_ownership_verification', 'documented_agreements_obligations', 'controlled_payment_transfer', 'documented_handover'];

function Copy({ lines }: { lines: readonly string[] }) {
  return <div className="space-y-4 text-ink-soft leading-relaxed">{lines.map((p, i) => <p key={i}>{p}</p>)}</div>;
}

export default function AboutPage() {
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => { persistAttribution(); }, []);
  usePageMeta({ title, description, path: '/about', noindex: true, structuredData: schema, exactTitle: true, canonicalOrigin: origin });

  return <main className="min-h-screen bg-ivory" data-page-id="about" data-page-version="COPY-001-v1.0">
    {ABOUT.sections.map((section, index) => {
      const before = index === 2 ? section.slice(1, 3) : index === 4 ? section.slice(1, 4) : section.slice(1);
      const after = index === 2 ? section.slice(3) : index === 4 ? section.slice(4) : [];
      return <section key={sectionIds[index]} id={sectionIds[index]} className={`section-pad border-b border-line ${index % 2 ? 'bg-white' : ''}`}>
        <div className={index === 0 ? "container-content hero-copy" : "container-content"}>
          {index === 0 ? <h1 className="text-4xl sm:text-5xl mb-8">{section[0]}</h1> : <h2 className="mb-8 text-3xl sm:text-4xl font-semibold max-w-3xl">{section[0]}</h2>}
          {index === 3 && <div className="mb-8 max-w-3xl"><img src="/CAPT-PERRY-AGADA-FOUNDER-CEO-OF-CLASSY.gif" alt="Perry Agada, founder of Classy Homes" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="w-full max-h-[30rem] object-cover object-center rounded-sm"/></div>}<div className="max-w-3xl"><Copy lines={before}/></div>
          {index === 0 && <Link className="btn-primary inline-block mt-8" data-cta-id={index === 0 ? "about_hero_explore_properties" : "about_final_primary"} to="/gde">Explore Properties</Link>}
          {index === 2 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-8">{ABOUT.services.map(([name, text]) => <Link key={name} data-service-id={name} to={`/services#${serviceDestinations[name]}`} className="block bg-white border border-line p-6 hover:border-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2"><h3 className="font-semibold text-xl mb-3">{name}</h3><p className="text-ink-soft">{text}</p></Link>)}</div>}
          {index === 4 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-8">{ABOUT.principles.map(([name, text]) => <article key={name} className="bg-white border border-line p-6"><h3 className="font-semibold text-xl mb-3">{name}</h3><p className="text-ink-soft">{text}</p></article>)}</div>}
          {after.length > 0 && <div className="max-w-3xl mt-8"><Copy lines={after}/></div>}
          {index === 4 && <aside className="mt-10 border border-line bg-ivory p-6"><h3 className="text-2xl font-semibold mb-4">A Customer's Experience</h3><Copy lines={ABOUT.testimonial}/><AboutReview/></aside>}
          {index === 5 && <>
            <div className="grid gap-4 lg:grid-cols-5 mt-8">
              {ABOUT.stages.map(([name, summary, ...details], i) => {
                const open = active === i;
                const panelId = `about-stage-${stageIds[i]}`;
                return <article key={name} className="border border-line bg-white p-4">
                  <h3 className="font-semibold mb-3">{String(i + 1).padStart(2, '0')}. {name}</h3>
                  <p className="text-ink-soft mb-4">{summary}</p>
                  <button type="button" data-stage-id={stageIds[i]} aria-label={`${open ? 'Collapse' : 'Expand'} ${name}`} aria-expanded={open} aria-controls={panelId} onClick={() => setActive(open ? null : i)} className="text-brand-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">{open ? '−' : '+'}</button>
                  <div id={panelId} hidden={!open} className="mt-4"><Copy lines={details}/></div>
                </article>;
              })}
            </div>
            <h3 className="text-xl font-semibold mt-8 mb-4">Why This Matters</h3><div className="max-w-3xl"><Copy lines={ABOUT.why}/></div><a className="btn-primary inline-block mt-8" href="#about_risk_management">Discover Our Transaction Assurance Framework</a>
          </>}
          {index === 5 && <div id="about_risk_management" className="mt-12 border-t border-line pt-8">
            <h3 className="text-2xl font-semibold mb-4">Risk Management Is Part of a Better Property Experience.</h3>
            <div className="max-w-3xl space-y-4 text-ink-soft">
              <p>Feeling valued should not mean being asked to overlook the risks that come with a property decision. It should mean having your concerns taken seriously and having important uncertainties explained.</p>
              <p>Our broader approach brings together customer experience, risk management and transaction experience. Each serves a different purpose: how you are treated, how relevant risks are identified and considered, and how the transaction is structured and documented.</p>
              <p>The Transaction Assurance Framework supports that approach through relevant checks, independent professional representation, documented agreements and controlled transaction arrangements. It does not eliminate every risk or replace the customer's own judgement.</p>
            </div>
          </div>}
          {index === 7 && <><div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" to="/gde">Explore Properties</Link><Link className="btn-ghost" to="/services/buyer-page">Buying a Property?</Link><Link className="btn-ghost" to="/services/seller-page">Looking to Sell?</Link><Link className="btn-ghost" to="/contact?origin=about&section=final&cta=speak-with-our-team">Speak With Our Team</Link></div><p className="mt-8 font-semibold">{ABOUT.closing}</p></>}
        </div>
      </section>;
    })}
  </main>;
}

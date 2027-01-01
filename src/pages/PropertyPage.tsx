import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as S from '@/content/property';
import { AMENITIES } from '@/content/amenities';
import { PERRY_PHONE, WHATSAPP_MESSAGES, whatsappHref, PERRY_PHONE_DISPLAY } from '@/content/whatsapp';
import { trackEvent, persistAttribution, trackContactHandoff } from '@/lib/tracking';
import { usePageMeta } from '@/lib/seo';
import InspectionModal from '@/components/InspectionModal';

// The De Rawlings property page — existing source sections plus the approved dedicated leasing section and overview gallery, with
// verbatim copy and the approved accordion arrangements:
// - Section 2: separate Classy Homes-fit and not-the-right-fit audiences in a two-card accordion.
// - Section 3: standalone progressive-text read-more expansion.
// - Section 4: image-led feature cards, single-open group.
// - Section 5: single-open group + map directly beneath.
// - Section 9: TWO independent single-open groups (Part A, Part B).
// - Section 12: referral; Section 13: nested FAQ accordion (topic -> question).

function usePageView() {
  const location = useLocation();
  const trackedLocation = useRef<string>();
  useEffect(() => {
    if (trackedLocation.current === location.key) return;
    trackedLocation.current = location.key;
    persistAttribution();
    trackEvent({ eventName: 'property_page_viewed' });
    const entry = (location.state as { gdeEntry?: { via?: string; situationId?: string } } | null)?.gdeEntry;
    if (entry?.via === 'cta' || entry?.via === 'skip') {
      trackEvent({ eventName: 'gde_property_page_entered', situationId: entry.situationId, navigationSource: '/gde' });
    }
  }, [location.key, location.state]);
}

function AccordionItem({
  headline,
  children,
  open,
  onToggle,
  image,
}: {
  headline: string;
  children: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  image?: string;
}) {
  return (
    <div className="bg-white border border-line rounded-sm overflow-hidden">
      {image && <img src={image} alt="" aria-hidden="true" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="h-44 w-full object-cover" />}
      <button type="button" aria-expanded={open} onClick={onToggle}
        className="w-full text-left px-5 py-4 font-semibold text-ink hover:bg-ivory/60 transition-colors">
        {headline}
        <span aria-hidden className="float-right text-ink-mute">{open ? '\u2212' : '+'}</span>
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  );
}

function AccordionGroup({
  items,
  groupKey,
  eventNameOpen,
  eventNameClose,
}: {
  items: readonly { visibleHeadline: string; expandable: readonly string[]; title: string }[];
  groupKey: string;
  eventNameOpen: string;
  eventNameClose?: string;
}) {
  const open = useSingleOpen();
  const groupRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = groupRef.current;
    if (!node || !items.length || !('IntersectionObserver' in window)) return;
    let activated = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !activated) {
        activated = true;
        open.open(0);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [items.length]);
  return (
    <div ref={groupRef} className="grid gap-3" data-group={groupKey}>
      {items.map((item, i) => (
        <AccordionItem
          key={item.title}
          headline={item.visibleHeadline}
          image={groupKey === "features" ? ({ "Solar installation": "/solar-installation%20pic.png", "Automated garage": "/automated-garage.jpeg", Kitchen: "/kitchen%20pic%202.png", "Walk-in closets": "/walk-in-closets%20pic.png", "Water treatment": "/water-treatment%20pic.png", "Interior finishes": "/interior-finishes%20pic.png", "Flexible living spaces": "/flexible-living-spaces%20pic.png", "Furnishing options": "/furnishing-options%20pic.png" } as Record<string, string>)[item.title] : undefined}
          open={open.value === i}
          onToggle={() => {
            if (open.value === i) {
              if (eventNameClose) trackEvent({ eventName: eventNameClose, situationId: `${groupKey}:${i}` });
              open.close();
            } else {
              trackEvent({ eventName: eventNameOpen, situationId: `${groupKey}:${i}` });
              open.open(i);
            }
          }}
        >
          {item.expandable.map((p, j) => (
            <p key={j} className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p}</p>
          ))}
        </AccordionItem>
      ))}
    </div>
  );
}

function useSingleOpen() {
  const [state, setState] = useState<number | null>(null);
  return {
    value: state,
    open: (i: number) => setState(i),
    close: () => setState(null),
  };
}


const OVERVIEW_GALLERY_MEDIA = [
  { src: 'https://drive.google.com/file/d/1pUqfmwr21jp-D9m5en6AlE1xnOln6i4d/preview', type: 'embed', title: 'Development journey · 01' },
  { src: 'https://drive.google.com/file/d/1dPyWFttPbU-ISAFZ5Ctu5YsNlRoF-nXx/preview', type: 'embed', title: 'Development journey · 02' },
  { src: 'https://drive.google.com/file/d/1P0GnOwoFDJHILTT4aDMBjvbfYqN9BgSy/preview', type: 'embed', title: 'Development journey · 03' },
  { src: 'https://drive.google.com/file/d/1o3TjrHuxXWBRytM8SrGiUSxzr9Kgk-MF/preview', type: 'embed', title: 'Development journey · 04' },
  { src: 'https://drive.google.com/file/d/1Iaf7YFVkr0INnx14bKGc3gnqzzqlv2Dj/preview', type: 'embed', title: 'Development journey · 05' },
  { src: 'https://drive.google.com/file/d/1-qDsilvyqRc7iD2OzAbLjcY5ET9pvI7I/preview', type: 'embed', title: 'Property photograph · 06' },
  { src: 'https://drive.google.com/file/d/19COft82yThxbw6EGsVBK_hQmG8Hqrud0/preview', type: 'embed', title: 'Property photograph · 07' },
  { src: 'https://drive.google.com/file/d/1sr1_7SXAWUWS8Etw9-UuIIaXqBxoNhQm/preview', type: 'embed', title: 'Property photograph · 08' },
  { src: 'https://drive.google.com/file/d/18mUB0ggYDNJmnrbdn1IjZRxDkHahd_El/preview', type: 'embed', title: 'Property photograph · 09' },
  { src: 'https://drive.google.com/file/d/15-od5TSRGYU5InTCWHht5rjlOPY--VWM/preview', type: 'embed', title: 'Property photograph · 10' },
  { src: '/overview-gallery%20%23111.png', type: 'image', title: 'Property photograph · 11' },
  { src: 'https://drive.google.com/file/d/1R_QJSNy9P8gPHb--UlNyt9wqAyqqXsxd/preview', type: 'embed', title: 'Property photograph · 12' },
  { src: 'https://drive.google.com/file/d/1gNh99nylh8GawvREJaEA9K_aX7ay1o_J/preview', type: 'embed', title: 'Property photograph · 13' },
  { src: 'https://drive.google.com/file/d/1Xufxg64gKJexIZh_YshfgflxOpshnBkD/preview', type: 'embed', title: 'Property photograph · 14' },
  { src: 'https://drive.google.com/file/d/1hZb6kI5DthpZSYeGVp8hz24Be9IKWbej/preview', type: 'embed', title: 'Property photograph · 15' },
  { src: 'https://drive.google.com/file/d/1Ga05XZggj69OKjMdyhtfXQ73WNMX6wR8/preview', type: 'embed', title: 'Property photograph · 16' },
  { src: 'https://drive.google.com/file/d/1UbSlmwcHeNh9k1vXxUOroMb-idmoW1Cx/preview', type: 'embed', title: 'Property photograph · 17' },
  { src: 'https://drive.google.com/file/d/1DeQyBThyU6rdrwhpWY_OmG6u2Fc6chSl/preview', type: 'embed', title: 'Property photograph · 18' }
] as const;

function OverviewGalleryCard({ item }: { item: typeof OVERVIEW_GALLERY_MEDIA[number] }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const enterFullscreen = async () => {
    const target = item.type === 'embed' ? frameRef.current : imageRef.current;
    try { await target?.requestFullscreen?.(); } catch { /* The media remains available inline if fullscreen is restricted. */ }
  };
  return (
    <figure className="min-w-0 overflow-hidden rounded-sm border border-line bg-white">
      <div className="relative bg-black">
        {item.type === 'embed' ? (
          <iframe
            ref={frameRef}
            src={item.src}
            title={item.title}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video w-full border-0"
          />
        ) : (
          <img ref={imageRef} src={item.src} alt={item.title} loading="lazy" className="aspect-video w-full object-cover" />
        )}
        <button type="button" onClick={enterFullscreen} className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-1 text-xs font-medium text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label={'View ' + item.title + ' fullscreen'}>⛶ Fullscreen</button>
      </div>
      <figcaption className="px-3 py-2 text-xs font-medium text-ink">{item.title}</figcaption>
    </figure>
  );
}

function OverviewGallery() {
  const [activePage, setActivePage] = useState(0);
  const [isPhone, setIsPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)');
    const update = () => setIsPhone(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const pageSize = isPhone ? 2 : 4;
  const pageCount = Math.ceil(OVERVIEW_GALLERY_MEDIA.length / pageSize);
  const visible = OVERVIEW_GALLERY_MEDIA.slice(activePage * pageSize, activePage * pageSize + pageSize);
  useEffect(() => { setActivePage(0); }, [pageSize]);
  const move = (delta: number) => setActivePage((current) => (current + delta + pageCount) % pageCount);
  return (
    <section id="overview-gallery" className="section-pad border-t border-line" aria-labelledby="overview-gallery-heading">
      <div className="container-content">
        <p className="eyebrow">PROPERTY MEDIA GALLERY</p>
        <h2 id="overview-gallery-heading" className="mt-3 text-2xl sm:text-3xl font-semibold text-ink">Watch the Property Development Journey.</h2>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-ink-soft">Follow the project from its early construction stages through to the finished development, then explore additional photographs of the property. Use the fullscreen control on any item to view it larger.</p>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4">{visible.map((item) => <OverviewGalleryCard key={item.src} item={item} />)}</div>
        <p className="mt-2 text-xs text-ink-mute">Most gallery previews are embedded from Google Drive; the 11th property photograph is served directly from this site. Embedded playback still depends on the file's sharing permissions and Google's player restrictions.</p>
        <div className="mt-5 flex items-center justify-between gap-4">
          <button type="button" className="btn-ghost" onClick={() => move(-1)} aria-label="Previous property media slide" disabled={pageCount < 2}>← Previous</button>
          <span className="text-xs text-ink-mute" aria-live="polite">Slide {activePage + 1} of {pageCount}</span>
          <button type="button" className="btn-ghost" onClick={() => move(1)} aria-label="Next property media slide" disabled={pageCount < 2}>Next →</button>
        </div>
      </div>
    </section>
  );
}

export default function PropertyPage() {
  usePageView();
  const [modalOpen, setModalOpen] = useState(false);
  const [tourUnavailable, setTourUnavailable] = useState(false);
  const tourStarted = useRef(false);
  const tourCompleted = useRef(false);
  const buyerIdentitySection = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = buyerIdentitySection.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        trackEvent({ eventName: 'buyer_identity_section_viewed' });
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const [overviewExpanded, setOverviewExpanded] = useState(false);

  usePageMeta({
    title: S.HERO.heading,
    description: S.HERO.body[0],
    path: '/gde/de-rawlings',
  });

  const openModal = () => {
    setModalOpen(true);
  };

  const whatsappHrefFor = (context: string): string | undefined => {
    const message = WHATSAPP_MESSAGES.find((m) => m.context === context)?.message ?? '';
    return whatsappHref(message) ?? undefined;
  };

  return (
    <main className="min-h-screen bg-ivory">
      {/* 1. HERO — GUIDED PROPERTY TOUR */}
      <header id="property-tour" className="relative isolate overflow-hidden bg-ink text-white scroll-mt-24">
        <img src="/buyer%20page%20hero%20pic.jpeg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/70" aria-hidden="true" />
        <div className="container-content section-pad hero-copy relative z-10">
          <p className="eyebrow text-white/85">{S.HERO.eyebrow}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl text-white max-w-3xl">{S.HERO.heading}</h1>
          {S.HERO.body.map((p, i) => (
            <p key={i} className="mt-4 text-lg text-white/95 leading-relaxed max-w-2xl font-medium">{p}</p>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={openModal}>{S.HERO.primaryCta}</button>
            {whatsappHrefFor('General Property Conversation') ? (
              <a className="btn-whatsapp" href={whatsappHrefFor('General Property Conversation')} onClick={() => trackContactHandoff('whatsapp', 'General Property Conversation', true)} target="_blank" rel="noreferrer">
                {S.HERO.secondaryCta}
              </a>
            ) : (
              <button type="button" className="btn-whatsapp" disabled>{S.HERO.secondaryCta}</button>
            )}
            <a className="btn-outline-blue" href={`tel:${PERRY_PHONE}`} onClick={() => trackContactHandoff('phone', undefined, true)}>{S.HERO.tertiaryCta}</a>
          </div>
          {!tourUnavailable && (
            <video
              className="mt-8 w-full max-w-4xl aspect-video rounded-lg object-contain bg-ink"
              controls
              playsInline
              preload="none"
              poster="/property%20tour%20video%20thumbnail%20.png"
              aria-label={S.HERO.heading}
              onError={() => setTourUnavailable(true)}
              onPlay={() => {
                if (!tourStarted.current) {
                  tourStarted.current = true;
                  trackEvent({ eventName: 'property_video_started' });
                }
              }}
              onEnded={() => {
                if (!tourCompleted.current) {
                  tourCompleted.current = true;
                  trackEvent({ eventName: 'property_video_completed' });
                }
              }}
            >
              <source src="/Property%20tour%20video.mp4" type="video/mp4" />
            </video>
          )}
          <p className="mt-2 max-w-4xl text-xs text-white/80">Use the video player's fullscreen control to expand the property tour.</p>
          <ul className="mt-8 max-w-2xl list-disc pl-5 text-white/90 space-y-1">
            {S.HERO.facts.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      </header>

      {/* 3. PROPERTY OVERVIEW NARRATIVE — progressive text expansion */}
      <section className="section-pad border-t border-line bg-white">
        <div className="container-content max-w-3xl">
          <p className="eyebrow">{S.OVERVIEW.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.OVERVIEW.heading}</h2>
          {S.OVERVIEW.visible.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed">{p}</p>
          ))}
          {overviewExpanded && S.OVERVIEW.expandable.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed">{p}</p>
          ))}
          {!overviewExpanded && (
            <button type="button" className="mt-6 text-brand-blue underline underline-offset-4" onClick={() => {
              trackEvent({ eventName: 'property_overview_expanded' });
              setOverviewExpanded(true);
            }}>
              {S.OVERVIEW.readMoreControl}
            </button>
          )}
        </div>
      </section>

      {/* PROPERTY OVERVIEW GALLERY — two full-width items per phone slide; four items in a two-column desktop slide. */}
      <OverviewGallery />

      {/* 4. PROPERTY EXPERIENCE & FEATURES */}
      <section className="section-pad border-t border-line">
        <div className="container-content">
          <p className="eyebrow">{S.FEATURES.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.FEATURES.heading}</h2>
          {S.FEATURES.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed max-w-2xl">{p}</p>
          ))}
          <p className="mt-6 text-[13px] text-ink-mute">{S.FEATURES.instruction}</p>
          <div className="mt-6 grid gap-3 max-w-4xl">
            <AccordionGroup
              items={S.FEATURES.cards}
              groupKey="features"
              eventNameOpen="property_feature_opened"
              eventNameClose="property_feature_closed"
            />
          </div>
        </div>
      </section>

      {/* 5. LOCATION & NEIGHBOURHOOD */}
      <section className="section-pad border-t border-line bg-white">
        <div className="container-content">
          <p className="eyebrow">{S.LOCATION.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.LOCATION.heading}</h2>
          {S.LOCATION.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed max-w-2xl">{p}</p>
          ))}
          <p className="mt-6 text-[13px] text-ink-mute">{S.LOCATION.instruction}</p>
          <div className="mt-6 grid gap-3 max-w-4xl">
            <AccordionGroup
              items={S.LOCATION.cards}
              groupKey="location"
              eventNameOpen="location_category_opened"
              eventNameClose={undefined}
            />
          </div>
          <div className="mt-8 max-w-4xl">
            <h3 className="text-2xl font-semibold text-ink">{S.LOCATION.mapHeading}</h3>
            <p className="mt-2 text-ink-soft">{S.LOCATION.mapSupportingText}</p>
            <div className="mt-4 overflow-hidden rounded-sm border border-line bg-white">
              <iframe
                title="Map showing the De Rawlings property location at R2VX+886, Port Harcourt"
                src="https://www.google.com/maps?q=R2VX%2B886%20Port%20Harcourt&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="border-t border-line px-4 py-3 text-sm">
                <a className="underline underline-offset-4" href="https://www.google.com/maps/search/?api=1&query=R2VX%2B886%20Port%20Harcourt" target="_blank" rel="noreferrer">Open property location in Google Maps</a>
              </div>
            </div>
          </div>
          <div className="mt-8 max-w-4xl grid gap-4 sm:grid-cols-2">
            {AMENITIES.map((category) => (
              <div key={category.category} className="border border-line rounded-sm overflow-hidden bg-white">
                <img src={category.image} alt="" aria-hidden="true" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} className="h-40 w-full object-cover" />
                <div className="p-4"><p className="font-semibold text-ink">{category.category}</p>
                <ul className="mt-2 list-disc pl-5 text-ink-soft text-[15px] space-y-0.5">
                  {category.items.map((item) => <li key={item}>{item}</li>)}
                </ul></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROPERTY CONFIGURATIONS & CUSTOMISATION */}
      <section className="section-pad border-t border-line">
        <div className="container-content max-w-3xl">
          <p className="eyebrow">{S.CONFIGURATIONS.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.CONFIGURATIONS.heading}</h2>
          {S.CONFIGURATIONS.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed">{p}</p>
          ))}
          {whatsappHrefFor('Discuss Available Configurations') ? (
            <a className="btn-primary mt-6" href={whatsappHrefFor('Discuss Available Configurations')} target="_blank" rel="noreferrer"
              onClick={() => { trackContactHandoff('whatsapp', 'Discuss Available Configurations', true); trackEvent({ eventName: 'configuration_enquiry_clicked' }); }}>
              {S.CONFIGURATIONS.cta}
            </a>
          ) : (
            <button type="button" className="btn-primary mt-6" disabled onClick={() => trackEvent({ eventName: 'configuration_enquiry_clicked' })}>
              {S.CONFIGURATIONS.cta}
            </button>
          )}
          <p className="mt-3 text-[13px] text-ink-mute">{S.CONFIGURATIONS.supportingNote}</p>
        </div>
      </section>

      {/* 7. CURRENT PROPERTY AVAILABILITY */}
      <section className="section-pad border-t border-line bg-white">
        <div className="container-content max-w-3xl">
          <p className="eyebrow">{S.AVAILABILITY.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.AVAILABILITY.heading}</h2>
          {S.AVAILABILITY.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed">{p}</p>
          ))}
          <button type="button" className="btn-primary mt-8" onClick={openModal}>{S.AVAILABILITY.primaryCta}</button>
          {whatsappHrefFor('Ask Classy Homes a Question') ? (
            <a className="btn-whatsapp mt-4" href={whatsappHrefFor('Ask Classy Homes a Question')} onClick={() => trackContactHandoff('whatsapp', 'Ask Classy Homes a Question', true)} target="_blank" rel="noreferrer">
              {S.AVAILABILITY.secondaryCta}
            </a>
          ) : (
            <button type="button" className="btn-whatsapp mt-4" disabled>{S.AVAILABILITY.secondaryCta}</button>
          )}
        </div>
      </section>

      {/* 8. PURCHASE PACKAGES & PAYMENT */}
      <section className="section-pad border-t border-line bg-white">
        <div className="container-content">
          <p className="eyebrow">{S.PRICING.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.PRICING.heading}</h2>
          {S.PRICING.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed max-w-2xl">{p}</p>
          ))}
          <div className="mt-8 grid gap-6 md:grid-cols-2 max-w-4xl">
            {S.PRICING.packages.map((pkg) => (
              <div key={pkg.name} className="border border-line rounded-sm p-6 bg-ivory">
                <h3 className="text-2xl font-semibold text-ink">{pkg.name}</h3>
                <p className="mt-2 text-3xl font-semibold text-brand-red tabular-nums">{pkg.price}</p>
                <p className="mt-3 text-ink-soft">{pkg.description}</p>
                {'inclusions' in pkg && pkg.inclusions && (
                  <ul className="mt-3 list-disc pl-5 text-ink-soft text-[15px] space-y-0.5">
                    {pkg.inclusions.map((inc) => <li key={inc}>{inc}</li>)}
                  </ul>
                )}
                {'afterInclusions' in pkg && pkg.afterInclusions && (
                  <p className="mt-3 text-[13px] text-ink-mute">{pkg.afterInclusions}</p>
                )}
                {whatsappHrefFor(pkg.cta === 'Enquire About the Fully Fitted Package' ? 'Enquire About Fully Fitted' : 'Enquire About Fully Furnished') ? (
                  <a className="btn-ghost mt-5" href={whatsappHrefFor(pkg.cta === 'Enquire About the Fully Fitted Package' ? 'Enquire About Fully Fitted' : 'Enquire About Fully Furnished')} target="_blank" rel="noreferrer"
                    onClick={() => { trackContactHandoff('whatsapp', pkg.cta === 'Enquire About the Fully Fitted Package' ? 'Enquire About Fully Fitted' : 'Enquire About Fully Furnished', true); trackEvent({ eventName: 'pricing_package_enquiry_clicked', situationId: pkg.name }); }}>
                    {pkg.cta}
                  </a>
                ) : (
                  <button type="button" className="btn-ghost mt-5" disabled
                    onClick={() => trackEvent({ eventName: 'pricing_package_enquiry_clicked', situationId: pkg.name })}>
                    {pkg.cta}
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10 max-w-3xl">
            <div>
              <h3 className="text-2xl font-semibold text-ink">{S.PRICING.payment.heading}</h3>
              {S.PRICING.payment.body.map((p, i) => <p key={i} className="mt-3 text-ink-soft">{p}</p>)}
              <p className="mt-5 border-l-4 border-brand-red bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">{S.PRICING.payment.notice}</p>
            </div>
          </div>
          {whatsappHrefFor('Ask Classy Homes a Question') ? (
            <a className="btn-outline-blue mt-8" href={whatsappHrefFor('Ask Classy Homes a Question')} target="_blank" rel="noreferrer"
              onClick={() => { trackContactHandoff('whatsapp', 'Ask Classy Homes a Question', true); trackEvent({ eventName: 'general_enquiry_clicked' }); }}>
              {S.PRICING.supportingCta}
            </a>
          ) : (
            <button type="button" className="btn-outline-blue mt-8" disabled onClick={() => trackEvent({ eventName: 'general_enquiry_clicked' })}>
              {S.PRICING.supportingCta}
            </button>
          )}
        </div>
      </section>


      {/* 9. ONGOING MAINTENANCE & PROPERTY CARE */}
      <section className="section-pad border-t border-line bg-white">
        <div className="container-content max-w-3xl">
          <p className="eyebrow">{S.MAINTENANCE.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.MAINTENANCE.heading}</h2>
          {S.MAINTENANCE.body.map((p, i) => <p key={i} className="mt-4 text-ink-soft leading-relaxed">{p}</p>)}
        </div>
      </section>

      {/* 10. DE RAWLINGS LEASING — separate tenant enquiry path. */}
      <section id="de-rawlings-leasing" className="section-pad border-t border-line bg-ivory scroll-mt-24">
        <div className="container-content max-w-4xl">
          <p className="eyebrow">DE RAWLINGS · LEASING ENQUIRIES</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">Looking for a place like this without buying?</h2>
          <div className="mt-5 max-w-3xl space-y-4 text-ink-soft leading-relaxed">
            <p>You may be relocating to Port Harcourt, working nearby, looking for a home close to your workplace, or arranging accommodation for professional staff or a corporate team. If buying is not the right step for you at the moment, leasing may be worth exploring.</p>
            <p>Finding a property is only part of the decision. You also need to know whether it suits your intended use and occupancy, whether the location and facilities work for your circumstances, and whether the total costs and proposed terms are appropriate. The proposed rent is important, but it should not be the only thing you consider.</p>
            <p>A leasing arrangement is being considered, subject to suitability and agreed terms. Its four-bedroom duplexes may suit individuals, households, working professionals and executives looking for a place to stay in Port Harcourt. Organisations can also contact Classy Homes to discuss whether a multi-unit arrangement may be appropriate for staff or corporate accommodation.</p>
            <p>Tell us how you intend to use the property, how many units or occupants you need accommodation for, your preferred lease period and the offer you have in mind. Classy Homes will review your situation and discuss the proposed terms with you directly.</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-4">
            {whatsappHrefFor('Discuss Leasing De Rawlings') ? (
              <a className="btn-whatsapp" href={whatsappHrefFor('Discuss Leasing De Rawlings')} target="_blank" rel="noreferrer"
                onClick={() => { trackContactHandoff('whatsapp', 'property_letting', 'de_rawlings_leasing'); trackEvent({ eventName: 'de_rawlings_leasing_offer_clicked', situationId: 'property_letting', journeyType: 'de_rawlings_leasing' }); }}>
                Discuss a possible leasing arrangement
              </a>
            ) : <button type="button" className="btn-whatsapp" disabled>Contact us directly to make an offer</button>}
            <a className="btn-outline-blue" href="/services" onClick={() => trackEvent({ eventName: 'de_rawlings_leasing_service_details_clicked', situationId: 'property_letting', journeyType: 'de_rawlings_leasing' })}>
              See how Classy Homes supports property leasers
            </a>
            <a className="btn-ghost" href="#property-tour" onClick={() => trackEvent({ eventName: 'de_rawlings_leasing_property_tour_clicked', situationId: 'property_letting', journeyType: 'de_rawlings_leasing' })}>
              View the property tour
            </a>
          </div>
        </div>
      </section>

      {/* 11. INVESTMENT OPPORTUNITIES */}

      <section className="section-pad border-t border-line">
        <div className="container-content">
          <p className="eyebrow">{S.INVESTMENT.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.INVESTMENT.heading}</h2>
          {S.INVESTMENT.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed max-w-2xl">{p}</p>
          ))}
          <p className="mt-6 text-[13px] text-ink-mute">{S.INVESTMENT.instruction}</p>
          <div className="mt-6 grid gap-3 max-w-4xl">
            <AccordionGroup
              items={S.INVESTMENT.cards}
              groupKey="investment"
              eventNameOpen="investment_pathway_enquiry_clicked"
              eventNameClose={undefined}
            />
          </div>
          <div className="mt-8 max-w-3xl">
            <h3 className="text-2xl font-semibold text-ink">{S.INVESTMENT.support.heading}</h3>
            {S.INVESTMENT.support.body.map((p, i) => <p key={i} className="mt-3 text-ink-soft">{p}</p>)}
            <p className="mt-6 text-ink">{S.INVESTMENT.closing}</p>
          </div>
        </div>
      </section>

      {/* 12. IS DE RAWLINGS RIGHT FOR YOU? */}
      <section ref={buyerIdentitySection} className="section-pad border-t border-line">
        <div className="container-content">
          <p className="eyebrow">{S.BUYER_IDENTITY.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink max-w-3xl">{S.BUYER_IDENTITY.heading}</h2>
          {S.BUYER_IDENTITY.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed max-w-2xl">{p}</p>
          ))}
          <p className="mt-6 text-[13px] text-ink-mute">{S.BUYER_IDENTITY.instruction}</p>
          <div className="mt-6 grid gap-3 max-w-4xl">
            <AccordionGroup
              items={S.BUYER_IDENTITY.cards}
              groupKey="buyer-identity"
              eventNameOpen="buyer_identity_card_opened"
              eventNameClose={undefined}
            />
          </div>
        </div>
      </section>

      {/* 13. WHY CLASSY HOMES & TRANSACTION ASSURANCE */}
      <section className="section-pad border-t border-line bg-white">
        <div className="container-content">
          <p className="eyebrow">{S.WHY_CLASSY_HOMES.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.WHY_CLASSY_HOMES.heading}</h2>
          {S.WHY_CLASSY_HOMES.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed max-w-2xl">{p}</p>
          ))}
          <div className="mt-10 grid gap-10 lg:grid-cols-2 max-w-5xl">
            <div>
              <h3 className="text-2xl font-semibold text-ink">{S.WHY_CLASSY_HOMES.partA.heading}</h3>
              <p className="mt-2 text-ink-soft">{S.WHY_CLASSY_HOMES.partA.visibleHeadline}</p>
              <div className="mt-4 grid gap-3">
                <AccordionGroup
                  items={S.WHY_CLASSY_HOMES.partA.cards}
                  groupKey="why-part-a"
                  eventNameOpen="general_enquiry_clicked"
                  eventNameClose={undefined}
                />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-ink">{S.WHY_CLASSY_HOMES.partB.heading}</h3>
              <p className="mt-2 text-ink-soft">{S.WHY_CLASSY_HOMES.partB.visibleHeadline}</p>
              {S.WHY_CLASSY_HOMES.partB.intro.map((p, i) => <p key={i} className="mt-2 text-ink-soft">{p}</p>)}
              <div className="mt-4 grid gap-3">
                <AccordionGroup
                  items={S.WHY_CLASSY_HOMES.partB.processes}
                  groupKey="why-part-b"
                  eventNameOpen="general_enquiry_clicked"
                  eventNameClose={undefined}
                />
              </div>
              <p className="mt-4 text-ink">{S.WHY_CLASSY_HOMES.partB.closing}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. GUIDED PROPERTY INSPECTION */}
      <section className="section-pad border-t border-line">
        <div className="container-content max-w-3xl">
          <p className="eyebrow">{S.INSPECTION_SECTION.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.INSPECTION_SECTION.heading}</h2>
          {S.INSPECTION_SECTION.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed">{p}</p>
          ))}
          <button type="button" className="btn-primary mt-8" onClick={openModal}>{S.INSPECTION_SECTION.primaryCta}</button>
          <p className="mt-3 text-[13px] text-ink-mute">{S.INSPECTION_SECTION.supportingText}</p>
          {whatsappHrefFor('Ask Classy Homes a Question') ? (
            <a className="btn-whatsapp mt-4" href={whatsappHrefFor('Ask Classy Homes a Question')} onClick={() => trackContactHandoff('whatsapp', 'Ask Classy Homes a Question', true)} target="_blank" rel="noreferrer">
              {S.INSPECTION_SECTION.secondaryCta}
            </a>
          ) : (
            <button type="button" className="btn-whatsapp mt-4" disabled>{S.INSPECTION_SECTION.secondaryCta}</button>
          )}
        </div>
      </section>

      {/* 15. REFERRAL PARTNER PROGRAMME */}
      <section className="section-pad border-t border-line">
        <div className="container-content max-w-3xl">
          <p className="eyebrow">{S.REFERRAL.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.REFERRAL.heading}</h2>
          {S.REFERRAL.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed">{p}</p>
          ))}
          {whatsappHrefFor('Enquire About Referral Programme') ? (
            <a className="btn-ghost mt-8" href={whatsappHrefFor('Enquire About Referral Programme')} target="_blank" rel="noreferrer"
              onClick={() => { trackContactHandoff('whatsapp', 'Enquire About Referral Programme', true); trackEvent({ eventName: 'referral_enquiry_clicked' }); }}>
              {S.REFERRAL.cta}
            </a>
          ) : (
            <button type="button" className="btn-ghost mt-8" disabled onClick={() => trackEvent({ eventName: 'referral_enquiry_clicked' })}>
              {S.REFERRAL.cta}
            </button>
          )}
          <p className="mt-3 text-[13px] text-ink-mute">{S.REFERRAL.supportingText}</p>
        </div>
      </section>

      {/* 16. FREQUENTLY ASKED QUESTIONS — nested accordion */}
      <section className="section-pad border-t border-line">
        <div className="container-content max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink">{S.FAQ_SECTION.heading}</h2>
          <p className="mt-3 text-ink-soft">{S.FAQ_SECTION.supportingText}</p>
          <div className="mt-8 grid gap-6">
            {S.FAQ_SECTION.topics.map((topic) => (
              <FaqTopic key={topic.topic} topic={topic.topic} faqs={topic.faqs} />
            ))}
          </div>
        </div>
      </section>

      {/* 17. FINAL CONVERSION */}
      <section className="section-pad border-t border-line bg-white">
        <div className="container-content max-w-3xl">
          <p className="eyebrow">{S.FINAL_CONVERSION.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{S.FINAL_CONVERSION.heading}</h2>
          {S.FINAL_CONVERSION.body.map((p, i) => (
            <p key={i} className="mt-4 text-ink-soft leading-relaxed">{p}</p>
          ))}
          <button type="button" className="btn-primary mt-8" onClick={openModal}>{S.FINAL_CONVERSION.primaryCta}</button>
          {whatsappHrefFor('General Property Conversation') ? (
            <a className="btn-whatsapp mt-4" href={whatsappHrefFor('General Property Conversation')} onClick={() => trackContactHandoff('whatsapp', 'General Property Conversation', true)} target="_blank" rel="noreferrer">
              {S.FINAL_CONVERSION.secondaryCta}
            </a>
          ) : (
            <button type="button" className="btn-whatsapp mt-4" disabled>{S.FINAL_CONVERSION.secondaryCta}</button>
          )}
          <a className="btn-outline-blue mt-4" href={`tel:${PERRY_PHONE}`} onClick={() => trackContactHandoff('phone', undefined, true)}>{S.FINAL_CONVERSION.tertiaryCta}</a>
          <p className="mt-6 text-[13px] text-ink-mute">
            {S.FINAL_CONVERSION.contactLabel} {PERRY_PHONE_DISPLAY}
          </p>
        </div>
      </section>

      <InspectionModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}

function FaqTopic({ topic, faqs }: { topic: string; faqs: readonly { q: string; a: string }[] }) {
  const open = useSingleOpen();
  return (
    <div>
      <h3 className="text-2xl font-semibold text-ink">{topic}</h3>
      <div className="mt-3 grid gap-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={faq.q} headline={faq.q} open={open.value === i}
            onToggle={() => (open.value === i ? open.close() : open.open(i))}>
            <p className="text-[15px] leading-relaxed text-ink-soft">{faq.a}</p>
          </AccordionItem>
        ))}
      </div>
    </div>
  );
}

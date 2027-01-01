import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GDE_INTRO, GDE_CARDS, GDE_SKIP } from '@/content/gde';
import { trackEvent, getConsent, newJourney, persistAttribution, readAttribution } from '@/lib/tracking';
import { usePageMeta } from '@/lib/seo';

// GDE: one page, one introduction block, eight situation cards in approved
// order, single-open behaviour, no auto-open, persistent skip action.
// Both paths navigate to /gde/de-rawlings (DOC-003 C-002 canonical routes).

export default function GdePage() {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const exploredRef = useRef<Set<string>>(new Set());

  usePageMeta({
    title: GDE_INTRO.headline,
    description: GDE_INTRO.subheadline,
    path: '/gde',
    noindex: true,
  });

  useEffect(() => {
    if (getConsent().analytics) newJourney();
    persistAttribution();
    trackEvent({ eventName: 'gde_viewed', navigationSource: readAttribution().referrer });
  }, []);

  const propertyDestination = '/gde/de-rawlings';

  const goProperty = (via: 'cta' | 'skip', situationId?: string) => {
    trackEvent({
      eventName: via === 'skip' ? 'gde_skipped' : 'gde_situation_cta_clicked',
      situationId,
    });
    navigate(propertyDestination, { state: { gdeEntry: { via, situationId } } });
  };

  const selectCard = (index: number) => {
    const card = GDE_CARDS[index];
    if (openIndex === index) {
      trackEvent({ eventName: 'gde_situation_closed', situationId: card.copyId });
      setOpenIndex(null);
      return;
    }
    if (openIndex !== null) {
      trackEvent({
        eventName: 'gde_situation_changed',
        situationId: card.copyId,
        previousSituationId: GDE_CARDS[openIndex].copyId,
      });
    }
    if (exploredRef.current.has(card.copyId)) {
      trackEvent({ eventName: 'gde_situation_reopened', situationId: card.copyId });
    } else {
      trackEvent({ eventName: 'gde_situation_selected', situationId: card.copyId });
      exploredRef.current.add(card.copyId);
    }
    setOpenIndex(index);
  };

  return (
    <main className="min-h-screen bg-ivory">
      <div className="relative isolate overflow-hidden bg-ink text-white">
        <img src="/media/de-rawlings/de-rawlings-tour-poster.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <video className="absolute inset-0 -z-10 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster="/media/de-rawlings/de-rawlings-tour-poster.webp" aria-hidden="true" onError={(event) => { event.currentTarget.style.display = "none"; }}>
          <source src="/media/de-rawlings/de-rawlings-tour.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-black/60" aria-hidden="true" />
        <div className="container-content section-pad max-w-3xl relative z-10"><section aria-labelledby="gde-introduction-heading">
        <p className="eyebrow">{GDE_INTRO.eyebrow}</p>
        <h1 id="gde-introduction-heading" className="mt-4 text-4xl sm:text-5xl font-semibold text-white">{GDE_INTRO.headline}</h1>
        <p className="mt-6 text-lg text-white/90 leading-relaxed">{GDE_INTRO.subheadline}</p>
        <p className="mt-3 text-white/90">{GDE_INTRO.supportingText}</p>

        </section></div>
      </div>
      <div className="container-content section-pad max-w-3xl"><section aria-label="Property situations" className="grid gap-4 sm:grid-cols-2">
          {GDE_CARDS.map((card, index) => {
            const open = openIndex === index;
            return (
              <div key={card.copyId} className="bg-white border border-line rounded-sm">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`gde-panel-${card.copyId}`}
                  id={`gde-trigger-${card.copyId}`}
                  onClick={() => selectCard(index)}
                  className="w-full text-left px-5 py-4 font-semibold text-ink hover:bg-ivory/60 transition-colors"
                >
                  {card.title}
                  <span aria-hidden className="float-right text-ink-mute">{open ? '\u2212' : '+'}</span>
                </button>
                <div id={`gde-panel-${card.copyId}`} role="region" aria-labelledby={`gde-trigger-${card.copyId}`} hidden={!open} className="px-5 pb-5">
                    {card.narrative.map((p, i) => (
                      <p key={i} className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                        {p}
                      </p>
                    ))}
                    <button type="button" className="btn-primary mt-5" onClick={() => goProperty('cta', card.copyId)}>
                      {card.cta}
                    </button>
                  </div>
              </div>
            );
          })}
        </section>

        <div className="mt-10">
          <button type="button" className="btn-outline-blue" onClick={() => goProperty('skip')}>
            {GDE_SKIP.label}
          </button>
        </div>
      </div>
    </main>
  );
}

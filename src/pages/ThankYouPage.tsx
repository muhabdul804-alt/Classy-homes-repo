import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { THANK_YOU } from '@/content/thank-you';
import { PERRY_PHONE, PERRY_PHONE_DISPLAY, WHATSAPP_MESSAGES, whatsappHref } from '@/content/whatsapp';
import { trackEvent } from '@/lib/tracking';
import { usePageMeta } from '@/lib/seo';

// Thank-you page — verbatim copy CH-COPY-1051/1052/1053. Request reference is
// read from the confirmation URL; a direct visit without one still renders the
// page but the submission is validated server-side by submit-lead.

export default function ThankYouPage() {
  const [params] = useSearchParams();
  usePageMeta({
    title: THANK_YOU.heading,
    description: THANK_YOU.intro[0] ?? '',
    path: '/thank-you',
    noindex: true,
  });
  const reference = params.get('ref') ?? '';
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [attendees, setAttendees] = useState('');

  useEffect(() => {
    trackEvent({ eventName: 'inspection_thankyou_viewed' });
  }, []);

  useEffect(() => {
    setDate(''); setTime(''); setAttendees('');
    try {
      const raw = sessionStorage.getItem('ch_last_submission');
      if (raw) {
        const parsed = JSON.parse(raw) as { reference?: string; preferred_date?: string; preferred_time?: string; attendee_count?: number | null };
        if (reference && parsed.reference === reference) {
          setDate(parsed.preferred_date ?? '');
          setTime(parsed.preferred_time ?? '');
          setAttendees(parsed.attendee_count ? String(parsed.attendee_count) : '');
        }
      }
    } catch {
      /* ignore */
    }
  }, [reference]);

  const followUp = WHATSAPP_MESSAGES.find((m) => m.context === 'Inspection Request Follow-up — Thank-you Page');
  const followUpHref = followUp
    ? whatsappHref(followUp.message.replace('{{request_reference}}', reference))
    : null;

  return (
    <main className="min-h-screen bg-ivory">
      <div className="container-content section-pad max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-semibold text-ink">{THANK_YOU.heading}</h1>
        {THANK_YOU.intro.map((p, i) => (
          <p key={i} className="mt-4 text-lg text-ink-soft leading-relaxed">{p}</p>
        ))}
        {reference && (
          <p className="mt-6 text-ink">
            <span className="font-semibold">{THANK_YOU.requestReferenceLabel}</span> <span className="tabular-nums">{reference}</span>
          </p>
        )}

        <section id="inspection-next-steps" aria-labelledby="inspection-next-steps-heading" className="mt-10">
          <h2 id="inspection-next-steps-heading" className="text-2xl font-semibold text-ink">{THANK_YOU.nextSteps.heading}</h2>
          {THANK_YOU.nextSteps.paragraphs.map((p, i) => (
            <p key={i} className="mt-3 text-ink-soft leading-relaxed">{p}</p>
          ))}
        </section>

        <section id="inspection-preferences" aria-labelledby="inspection-preferences-heading" className="mt-10 border border-line rounded-sm bg-white p-6">
          <h2 id="inspection-preferences-heading" className="text-2xl font-semibold text-ink">{THANK_YOU.preferences.heading}</h2>
          <dl className="mt-4 grid gap-2 text-[15px]">
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">{THANK_YOU.preferences.preferredDateLabel}</dt>
              <dd className="text-ink-soft tabular-nums">{date || '—'}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">{THANK_YOU.preferences.preferredTimeLabel}</dt>
              <dd className="text-ink-soft tabular-nums">{time || '—'}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">{THANK_YOU.preferences.attendeesLabel}</dt>
              <dd className="text-ink-soft tabular-nums">{attendees || '—'}</dd>
            </div>
          </dl>
          <p className="mt-4 text-[13px] text-ink-mute">{THANK_YOU.preferences.note}</p>
        </section>

        <section id="inspection-assistance" aria-labelledby="inspection-assistance-heading" className="mt-10">
          <h2 id="inspection-assistance-heading" className="text-2xl font-semibold text-ink">{THANK_YOU.assistance.heading}</h2>
          <p className="mt-3 text-ink-soft">{THANK_YOU.assistance.text}</p>
          <div className="mt-4 grid gap-3">
            {followUpHref ? (
              <a className="btn-whatsapp" href={followUpHref} target="_blank" rel="noreferrer">
                {THANK_YOU.assistance.whatsappPrefix} {THANK_YOU.assistance.whatsappLabel}
              </a>
            ) : (
              <button type="button" className="btn-whatsapp" disabled>
                {THANK_YOU.assistance.whatsappPrefix} {THANK_YOU.assistance.whatsappLabel}
              </button>
            )}
            <a className="btn-outline-blue" href={`tel:${PERRY_PHONE}`}>
              {THANK_YOU.assistance.perryCta} — {PERRY_PHONE_DISPLAY}
            </a>
            <p className="text-[13px] text-ink-mute">{THANK_YOU.assistance.perrySupport}</p>
          </div>
        </section>

        <section className="mt-10 border-t border-line pt-8">
          <Link to="/gde/de-rawlings" className="btn-ghost">{THANK_YOU.secondaryAction.label}</Link>
          <p className="mt-4 text-ink-soft">{THANK_YOU.secondaryAction.closing}</p>
        </section>
      </div>
    </main>
  );
}

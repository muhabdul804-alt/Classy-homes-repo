import { trackContactHandoff } from '@/lib/tracking';
import { Link } from 'react-router-dom';
import { whatsappHref } from '@/content/whatsapp';

export default function SiteFooter() {
  return <footer className="border-t border-line bg-white py-12" aria-label="Site footer">
    <div className="container-content grid gap-8 md:grid-cols-3">
      <div className="space-y-3">
        <Link to="/" aria-label="Classy Homes home" className="inline-flex w-fit items-center rounded-sm border border-black bg-white p-1.5 shadow-sm">
          <img src="/Classy%20homes%20logo.jpeg" alt="Classy Homes" className="h-14 w-auto max-w-[220px] object-contain" />
        </Link>
        <p className="max-w-sm text-sm leading-relaxed text-ink-soft">A better property experience, built around you.</p>
        <p className="text-sm text-ink-soft">A Classy Group Company.</p>
      </div>
      <div>
        <h2 className="mb-3 font-semibold">Explore</h2>
        <nav aria-label="Footer navigation" className="flex flex-col items-start gap-2 text-sm text-ink-soft">
          <Link to="/about" className="hover:text-ink">About</Link>
          <Link to="/services" className="hover:text-ink">Services</Link>
          <Link to="/gde" className="hover:text-ink">Properties</Link>
          <Link to="/contact" className="hover:text-ink">Contact</Link>
        </nav>
      </div>
      <div>
        <h2 className="mb-3 font-semibold">Contact</h2>
        <div className="space-y-2 text-sm text-ink-soft">
          <p>inspection@classygroups.com</p>
          <p><a onClick={() => trackContactHandoff('phone')} href="tel:+2348036005330" className="hover:text-ink">+234 803 600 5330</a></p>
          <p><a onClick={() => trackContactHandoff('whatsapp')} href={whatsappHref("Hello Classy Homes, I would like to make an enquiry.") ?? undefined} target="_blank" rel="noreferrer" className="hover:text-ink">WhatsApp Classy Homes</a></p>
          <p className="max-w-xs">No. 3 Omoku Close, Off Nembe Close, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.</p>
        </div>
      </div>
    </div>
    <div className="container-content mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 text-sm text-ink-soft">
      <span>© {new Date().getFullYear()} Classy Homes. All rights reserved.</span>
      <Link to="/privacy-policy" className="hover:text-ink">Privacy Policy</Link>
      <Link to="/terms-of-use" className="hover:text-ink">Terms of Use</Link>
      <button type="button" className="underline underline-offset-4 hover:text-ink" onClick={() => window.dispatchEvent(new Event('ch:open-consent'))}>Cookie settings</button>
    </div>
  </footer>;
}

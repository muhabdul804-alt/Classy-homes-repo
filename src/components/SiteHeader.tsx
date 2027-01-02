import { useState } from 'react';
import { Link } from 'react-router-dom';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Properties', to: '/gde' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-content flex min-h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="Classy Homes home" onClick={closeMenu} className="inline-flex shrink-0 items-center border border-black bg-white">
          <img src="/Classy%20homes%20logo.jpeg" alt="Classy Homes" className="block h-12 w-auto object-contain" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="text-sm font-semibold text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4">
              {link.label}
            </Link>
          ))}
          <Link to="/contact/assessment?origin=header&section=navigation&cta=tell-us-what-you-need" className="btn-primary !px-4 !py-2.5 text-sm">
            Tell Us What You Need
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line px-3 text-sm font-semibold text-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav id="mobile-primary-navigation" aria-label="Mobile primary navigation" hidden={!menuOpen} className="border-t border-line bg-white px-5 py-4 lg:hidden">
          <div className="container-content flex flex-col items-stretch gap-1">
            {links.map((link) => (
              <Link key={link.to} to={link.to} onClick={closeMenu} className="rounded-sm px-3 py-3 font-semibold text-ink hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2">
                {link.label}
              </Link>
            ))}
            <Link to="/contact/assessment?origin=header&section=navigation&cta=tell-us-what-you-need" onClick={closeMenu} className="btn-primary mt-2">
              Tell Us What You Need
            </Link>
          </div>
      </nav>
    </header>
  );
}

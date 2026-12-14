import { useState } from 'react';
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import { BRAND_LOGO_SRC, CONTACT_INFO } from '../utils/printCatalog';

interface NavbarProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#services', label: 'Nos Services' },
  { href: '#backlight', label: 'Backlight' },
  { href: '#supports', label: 'Supports & Produits' },
  { href: '#engagements', label: 'Nos Engagements' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar({ onRequestQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileQuoteClick = () => {
    setMobileMenuOpen(false);
    onRequestQuote();
  };

  return (
    <>
      {/* Top Utility Bar (non-sticky so mobile sticky header stays slim) */}
      <div className="bg-[var(--rc-carbon)] text-[#E5E7EB] border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[var(--rc-red)] shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.shortAddress}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[var(--rc-red)] shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.hoursShort}</span>
            </span>
          </div>

          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-red-300 transition-colors tabular-nums whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--rc-red)] shrink-0" aria-hidden="true" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 h-18 bg-[var(--rc-bg-white)]/95 backdrop-blur-md border-b border-[var(--rc-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-6">
          {/* Left Zone: Official RC Design Logo */}
          <a
            href="#accueil"
            className="inline-flex items-center gap-3 text-[var(--rc-carbon)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--rc-red)] rounded-md"
            aria-label="Rc Design — Retour à l'accueil"
          >
            {!logoError ? (
              <span className="w-10 h-10 overflow-hidden rounded-md border border-[var(--rc-border)] bg-white flex items-center justify-center shrink-0 p-0.5">
                <img
                  src={BRAND_LOGO_SRC}
                  alt="Logo officiel RC Design"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain scale-125"
                />
              </span>
            ) : (
              <span className="w-10 h-10 rounded-md bg-[var(--rc-carbon)] text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0">
                RC
              </span>
            )}
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-extrabold tracking-tight text-[var(--rc-carbon)]">
                Rc Design
              </span>
              <span className="text-[11px] font-medium text-[var(--rc-charcoal-muted)] hidden sm:block">
                Imprimerie commerciale
              </span>
            </span>
          </a>

          {/* Center Zone: Primary Navigation Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-6 text-[13px] font-semibold text-[var(--rc-charcoal)]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1.5 hover:text-[var(--rc-red)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--rc-red)] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Zone: Primary CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onRequestQuote}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[var(--rc-red)] hover:bg-[var(--rc-red-hover)] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rc-red)]"
            >
              Demander un devis
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[var(--rc-border-strong)] text-[var(--rc-carbon)] hover:bg-[var(--rc-bg-alt)] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Light Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-[var(--rc-border)] bg-[var(--rc-bg-white)] px-4 py-5 space-y-4 shadow-lg"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-3 py-2.5 rounded-md text-sm font-semibold text-[var(--rc-carbon)] hover:text-[var(--rc-red)] hover:bg-[var(--rc-bg-alt)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-3 border-t border-[var(--rc-border)] flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleMobileQuoteClick}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[var(--rc-red)] hover:bg-[var(--rc-red-hover)] rounded-md transition-colors cursor-pointer"
              >
                Demander un devis
              </button>
              <a
                href={CONTACT_INFO.phoneHref}
                className="w-full py-3 px-4 text-center text-sm font-semibold text-[var(--rc-carbon)] border border-[var(--rc-border-strong)] rounded-md hover:bg-[var(--rc-bg-alt)] transition-colors tabular-nums"
              >
                Appeler le {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

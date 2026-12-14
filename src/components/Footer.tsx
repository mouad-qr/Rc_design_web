import { useState } from 'react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_LOGO_SRC, CONTACT_INFO, SERVICE_PILLARS } from '../utils/printCatalog';
import { ScrollReveal } from './ScrollReveal';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-[var(--rc-carbon)] text-[#D1D5DB] border-t border-white/10">
      <ScrollReveal distance={18} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary with Official RC Logo */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-3 text-white">
              {!logoError ? (
                <span className="w-10 h-10 overflow-hidden rounded-md bg-white flex items-center justify-center shrink-0 p-0.5">
                  <img
                    src={BRAND_LOGO_SRC}
                    alt="Logo officiel RC Design"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-contain scale-125"
                  />
                </span>
              ) : (
                <span className="w-9 h-9 rounded bg-white text-[var(--rc-carbon)] font-display font-extrabold text-sm flex items-center justify-center shrink-0">
                  RC
                </span>
              )}
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                Rc Design
              </span>
            </div>
            <p className="text-sm text-[#D1D5DB] leading-relaxed max-w-sm tracking-[0.01em]">
              {CONTACT_INFO.tagline}. Votre partenaire d’impression offset, numérique, packaging et
              Backlight à Bouzareah, Alger.
            </p>
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-red-300">
              <Clock className="w-3.5 h-3.5 text-[var(--rc-red)]" aria-hidden="true" />
              <span>{CONTACT_INFO.hoursFull}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#accueil" className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Nos Services
                </a>
              </li>
              <li>
                <a href="#backlight" className="hover:text-white transition-colors">
                  Backlight Lumineux
                </a>
              </li>
              <li>
                <a href="#supports" className="hover:text-white transition-colors">
                  Supports & Produits
                </a>
              </li>
              <li>
                <a href="#engagements" className="hover:text-white transition-colors">
                  Nos Engagements
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Devis
                </a>
              </li>
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">Nos Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <a href="#services" className="hover:text-white transition-colors">
                    {pillar.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#backlight" className="hover:text-white transition-colors">
                  Backlight UV & Enseignes LED
                </a>
              </li>
              <li>
                <a href="#supports" className="hover:text-white transition-colors">
                  Contrôle Prépresse & PAO
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <h3 className="font-display text-sm font-bold text-white mb-4">Contact Direct</h3>
            <p className="flex items-start gap-2.5 text-[#D1D5DB]">
              <MapPin className="w-4 h-4 text-[var(--rc-red)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{CONTACT_INFO.fullAddress}</span>
            </p>
            <p>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 font-semibold text-white hover:text-red-300 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[var(--rc-red)] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </p>
            <p>
              <a
                href={CONTACT_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#D1D5DB] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[var(--rc-red)] shrink-0" aria-hidden="true" />
                <span>WhatsApp · {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>© {new Date().getFullYear()} Rc Design — Imprimerie Commerciale à Bouzareah, Alger.</p>
          <p>Conception graphique · Offset & Numérique · Packaging · Backlight</p>
        </div>
      </ScrollReveal>
    </footer>
  );
}

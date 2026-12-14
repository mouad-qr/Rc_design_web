import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Award,
  Cross,
  Gamepad2,
  Layers,
  Lightbulb,
  MessageCircle,
  Sliders,
  Sparkles,
  Store,
  Utensils,
} from 'lucide-react';
import { CONTACT_INFO } from '../utils/printCatalog';
import {
  NEUTRAL_TILT_STATE,
  computeTiltFromPointer,
  type TiltState,
} from '../utils/tilt3d';
import { ScrollReveal } from './ScrollReveal';

interface BacklightSectionProps {
  onRequestBacklightQuote: () => void;
}

const BACKLIGHT_HIGHLIGHTS = [
  {
    id: 'uv-quality',
    title: 'Impression UV de haute qualité',
    description:
      'Encres UV haute densité à séchage instantané pour des noirs profonds et des couleurs éclatantes sous rétroéclairage.',
    icon: Sparkles,
  },
  {
    id: 'pro-finish',
    title: 'Finition soignée et professionnelle',
    description:
      'Film Backlit translucide haute diffusion, découpe millimétrée et rendu homogène sans zones d’ombre.',
    icon: Award,
  },
  {
    id: 'custom-activity',
    title: 'Personnalisation selon votre activité',
    description:
      'Formats sur mesure, création graphique PAO dédiée et adaptation exacte aux dimensions de votre caisson lumineux.',
    icon: Sliders,
  },
  {
    id: 'all-sectors',
    title: 'Idéal pour les magasins, pharmacies, salles Gaming, restaurants et bien plus encore !',
    description:
      'Visibilité maximale de jour comme de nuit en vitrine, comptoir d’accueil, menu-board ou enseigne intérieure.',
    icon: Layers,
  },
] as const;

const TARGET_SECTORS = [
  { label: 'Magasins & Boutiques', icon: Store },
  { label: 'Pharmacies', icon: Cross },
  { label: 'Salles Gaming', icon: Gamepad2 },
  { label: 'Restaurants & Cafés', icon: Utensils },
] as const;

const BACKLIGHT_WHATSAPP_URL = `${CONTACT_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
  'Bonjour Rc Design, je souhaite demander un devis pour un Backlight personnalisé.'
)}`;

export function BacklightSection({ onRequestBacklightQuote }: BacklightSectionProps) {
  const [tilt, setTilt] = useState<TiltState>(NEUTRAL_TILT_STATE);
  const [ledActive, setLedActive] = useState<boolean>(true);
  const [imgError, setImgError] = useState<boolean>(false);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt(computeTiltFromPointer(event.clientX, event.clientY, rect, 11));
  };

  const handleMouseLeave = () => {
    setTilt(NEUTRAL_TILT_STATE);
  };

  return (
    <section
      id="backlight"
      className="scroll-mt-20 relative overflow-hidden bg-[var(--rc-carbon)] text-white py-14 lg:py-16 border-y border-white/10"
    >
      {/* Subtle Signal Red & Charcoal Backlit Ambient Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute -top-24 right-[8%] w-[480px] h-[480px] rounded-full blur-[120px] transition-opacity duration-500 ${
            ledActive ? 'opacity-100' : 'opacity-20'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(217,30,42,0.34) 0%, rgba(74,77,82,0.18) 52%, rgba(24,25,27,0) 76%)',
          }}
        />
        <div
          className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(217,30,42,0.14) 0%, rgba(24,25,27,0) 72%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Editorial Copy, 3D Relief Feature Cards, Sectors & CTAs */}
          <ScrollReveal className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="rc-accent-bar" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#D1D5DB] tracking-[0.01em]">
                  Signalétique rétroéclairée · Film Backlit & Impression UV
                </p>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold leading-[1.14] tracking-tight text-white text-balance">
                Vous cherchez un Backlight personnalisé pour votre commerce ? 💡
              </h2>

              <p className="font-display text-base sm:text-lg font-bold text-[#F87171] tracking-[0.01em]">
                Chez RC DESIGN, le Backlight est notre spécialité !
              </p>
            </div>

            {/* 4 Key Points in Elevated 3D-Style Deep Carbon Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {BACKLIGHT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.id}
                    className="group relative bg-[var(--rc-carbon-elevated)] border border-white/10 hover:border-[var(--rc-red)]/60 rounded-xl p-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_22px_45px_-14px_rgba(217,30,42,0.32)]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[var(--rc-carbon)] border border-white/15 group-hover:border-[var(--rc-red)]/60 flex items-center justify-center shrink-0 transition-colors">
                        <Icon
                          className="w-4 h-4 text-[var(--rc-red)] group-hover:text-red-400 transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display text-sm font-bold text-white leading-snug tracking-[0.01em]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#D1D5DB]/90 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Clear Sector Badges */}
            <div>
              <p className="text-xs font-semibold text-[#9CA3AF] mb-2.5">
                Secteurs équipés à Alger & partout en Algérie :
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {TARGET_SECTORS.map((sector) => {
                  const SectorIcon = sector.icon;
                  return (
                    <span
                      key={sector.label}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--rc-carbon-elevated)] border border-white/15 text-xs font-semibold text-[#E5E7EB] whitespace-nowrap"
                    >
                      <SectorIcon className="w-3.5 h-3.5 text-[var(--rc-red)] shrink-0" aria-hidden="true" />
                      <span>{sector.label}</span>
                    </span>
                  );
                })}
                <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-[#D1D5DB] whitespace-nowrap">
                  Et bien plus encore
                </span>
              </div>
            </div>

            {/* Primary & WhatsApp CTAs */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onRequestBacklightQuote}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[var(--rc-red)] hover:bg-[var(--rc-red-hover)] rounded-md shadow-[0_10px_28px_-6px_rgba(217,30,42,0.55)] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rc-red)]"
              >
                <span>Demander un devis Backlight</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={BACKLIGHT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[var(--rc-carbon-elevated)] hover:bg-[var(--rc-charcoal)] border border-white/20 hover:border-white/35 rounded-md transition-colors tabular-nums whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4 text-[#D1D5DB] shrink-0" aria-hidden="true" />
                <span>WhatsApp {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Right Column: Interactive 3D Backlit Lightbox Mockup */}
          <ScrollReveal delay={0.12} className="lg:col-span-5 flex flex-col items-center">
            <div
              className="relative flex flex-col items-center w-full"
              style={{ perspective: '1200px' }}
            >
              {/* Backlit Halo Behind Lightbox Frame */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-10 top-6 bottom-10 rounded-3xl blur-3xl transition-all duration-500 ${
                  ledActive
                    ? 'opacity-90 bg-gradient-to-b from-[#D91E2A]/50 via-[#C81924]/35 to-[#4A4D52]/30'
                    : 'opacity-10 bg-white/10'
                }`}
              />

              {/* 3D Interactive Lightbox Card */}
              <div
                data-testid="backlight-3d-mockup"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${
                    tilt.isActive ? '1.02, 1.02, 1.02' : '1, 1, 1'
                  })`,
                  transformStyle: 'preserve-3d',
                  transition: tilt.isActive
                    ? 'transform 80ms ease-out'
                    : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className={`relative z-10 w-full max-w-[240px] sm:max-w-[260px] rounded-2xl p-2.5 bg-gradient-to-b from-[#4A4D52] via-[#1E2022] to-[#18191B] border ${
                  ledActive
                    ? 'border-[#D91E2A]/60 shadow-[0_0_65px_-10px_rgba(217,30,42,0.65),0_30px_60px_-15px_rgba(0,0,0,0.92)]'
                    : 'border-white/15 shadow-[0_24px_45px_-15px_rgba(0,0,0,0.9)]'
                }`}
              >
                {/* Inner Acrylic Diffuser Bezel */}
                <div className="relative overflow-hidden rounded-xl bg-[#18191B] border border-white/15">
                  {!imgError ? (
                    <img
                      src="/assets/aistudio/image_75affd03.png"
                      alt="Visuel Backlight lumineux imprimé par RC DESIGN pour magasin MY STORE"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className={`w-full h-auto block transition-all duration-500 ${
                        ledActive
                          ? 'brightness-105 contrast-105 saturate-110'
                          : 'brightness-[0.55] contrast-95 saturate-75'
                      }`}
                    />
                  ) : (
                    <div className="aspect-[2/5] w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#1E2022] to-[#18191B]">
                      <Lightbulb className="w-10 h-10 text-[var(--rc-red)] mb-3" aria-hidden="true" />
                      <p className="font-display font-bold text-white">Backlight RC DESIGN</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">Impression UV sur film diffusant</p>
                    </div>
                  )}

                  {/* Dynamic Specular Light Sheen Following Pointer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                    style={{
                      opacity: tilt.isActive ? 1 : 0.25,
                      background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 35%, transparent 65%)`,
                    }}
                  />

                  {/* Subtle Edge Light Leak when LED ON */}
                  {ledActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/35"
                    />
                  )}
                </div>
              </div>

              {/* Interactive LED Switch + Helper Label */}
              <div className="relative z-10 mt-6 flex flex-col items-center gap-2.5 text-center">
                <button
                  type="button"
                  aria-pressed={ledActive}
                  onClick={() => setLedActive((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    ledActive
                      ? 'bg-[var(--rc-red)]/20 border-[var(--rc-red)]/60 text-red-200 hover:bg-[var(--rc-red)]/30'
                      : 'bg-[var(--rc-carbon-elevated)] border-white/20 text-[#D1D5DB] hover:bg-[var(--rc-charcoal)]'
                  }`}
                >
                  <Lightbulb
                    className={`w-3.5 h-3.5 ${ledActive ? 'text-red-300' : 'text-[#9CA3AF]'}`}
                    aria-hidden="true"
                  />
                  <span>Rétroéclairage LED : {ledActive ? 'Allumé' : 'Éteint'}</span>
                </button>
                <p className="text-xs text-[#9CA3AF]">
                  Exemple réel d’impression Backlight UV · Survolez pour l’effet 3D
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

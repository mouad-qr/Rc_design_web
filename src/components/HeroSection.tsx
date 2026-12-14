import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  MessageSquare,
} from 'lucide-react';
import {
  HERO_SLIDES,
  getNextSlideIndex,
  getPrevSlideIndex,
  type HeroSlide,
} from '../utils/heroCarousel';
import { CONTACT_INFO } from '../utils/printCatalog';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const AUTO_ADVANCE_MS = 6500;

function renderSlideCtaIcon(action: HeroSlide['ctaAction']) {
  if (action === 'scroll-services') {
    return <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
  if (action === 'scroll-contact') {
    return <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
  return <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length));
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => {
    setActiveIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => getPrevSlideIndex(prev, HERO_SLIDES.length));
  };

  const handleSlideCta = (slide: HeroSlide) => {
    if (slide.ctaAction === 'scroll-services') {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (slide.ctaAction === 'scroll-contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onRequestQuote();
  };

  const alignWrapperClass =
    activeSlide.align === 'center'
      ? 'items-center text-center mx-auto max-w-3xl'
      : activeSlide.align === 'right'
        ? 'items-center text-center sm:items-end sm:text-right sm:ml-auto max-w-2xl'
        : 'items-center text-center sm:items-start sm:text-left sm:mr-auto max-w-2xl';

  const scrimDirectionClass =
    activeSlide.align === 'right'
      ? 'bg-gradient-to-b from-[#111215]/70 via-[#111215]/70 to-[#111215]/82 sm:bg-gradient-to-l sm:from-[#111215]/88 sm:via-[#111215]/68 sm:to-[#111215]/38'
      : activeSlide.align === 'left'
        ? 'bg-gradient-to-b from-[#111215]/70 via-[#111215]/70 to-[#111215]/82 sm:bg-gradient-to-r sm:from-[#111215]/90 sm:via-[#111215]/68 sm:to-[#111215]/38'
        : 'bg-gradient-to-b from-[#111215]/65 via-[#111215]/65 to-[#111215]/82';

  const hasImageError = Boolean(failedImages[activeSlide.id]);

  return (
    <section
      id="accueil"
      aria-roledescription="carousel"
      aria-label="Présentation RC Design"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] overflow-hidden bg-[var(--rc-carbon)] text-white border-b border-[var(--rc-border)]"
    >
      {/* Background Photo Slides with Smooth Crossfade & Subtle Scale */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {!hasImageError ? (
            <img
              src={activeSlide.imageSrc}
              alt={activeSlide.imageAlt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [activeSlide.id]: true,
                }))
              }
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#18191B] via-[#1E2022] to-[#111215] p-8">
              <Layers className="w-12 h-12 text-[var(--rc-red)] mb-3" aria-hidden="true" />
              <p className="font-display font-bold text-lg text-white">{CONTACT_INFO.brandName}</p>
            </div>
          )}

          {/* Measured Dark Scrim for High-Contrast Typography */}
          <div aria-hidden="true" className={`absolute inset-0 ${scrimDirectionClass}`} />
        </motion.div>
      </AnimatePresence>

      {/* Slide Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-16 sm:px-20 lg:px-24 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full flex flex-col ${alignWrapperClass}`}
          >
            {/* Brand Crimson Tag matching reference slide badge */}
            <span className="inline-block px-3.5 py-1.5 mb-5 text-xs sm:text-[13px] font-bold tracking-wide text-white bg-[var(--rc-red)] rounded-[4px] shadow-sm">
              {activeSlide.badge}
            </span>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight text-white text-balance mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
              {activeSlide.headline}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#E5E7EB] leading-relaxed max-w-2xl mb-8 drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]">
              {activeSlide.description}
            </p>

            <button
              type="button"
              onClick={() => handleSlideCta(activeSlide)}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[var(--rc-red)] hover:bg-[var(--rc-red-hover)] rounded-[4px] shadow-[0_10px_28px_-6px_rgba(217,30,42,0.55)] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {renderSlideCtaIcon(activeSlide.ctaAction)}
              <span>{activeSlide.ctaLabel}</span>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Left / Right Circular Carousel Controls */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Diapositive précédente"
        className="absolute left-2.5 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/45 hover:bg-[var(--rc-red)] border border-white/40 hover:border-[var(--rc-red)] text-white flex items-center justify-center backdrop-blur-xs transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Diapositive suivante"
        className="absolute right-2.5 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/45 hover:bg-[var(--rc-red)] border border-white/40 hover:border-[var(--rc-red)] text-white flex items-center justify-center backdrop-blur-xs transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Bottom Slide Progress Bars & Atelier Strip */}
      <div className="absolute inset-x-0 bottom-5 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <p className="hidden sm:block text-xs font-medium text-[#D1D5DB] tabular-nums">
          {CONTACT_INFO.shortAddress} · {CONTACT_INFO.hoursShort}
        </p>

        <div
          role="tablist"
          aria-label="Choisir une diapositive"
          className="flex items-center gap-2 mx-auto sm:mx-0"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Diapositive ${index + 1} : ${slide.headline}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive ? 'w-10 bg-[var(--rc-red)]' : 'w-4 bg-white/45 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

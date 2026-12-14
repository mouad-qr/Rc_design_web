import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICE_PILLARS } from '../utils/printCatalog';
import { ScrollReveal } from './ScrollReveal';

interface ServicesSectionProps {
  onSelectSupport: (supportName: string) => void;
}

export function ServicesSection({ onSelectSupport }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-[var(--rc-bg-alt)] border-y border-[var(--rc-border)] py-16 lg:py-22"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="rc-accent-bar" aria-hidden="true" />
            <p className="text-sm font-semibold text-[var(--rc-charcoal)]">Savoir-faire intégré</p>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--rc-carbon)] text-balance">
            Nos Pôles d’Expertise
          </h2>
          <p className="text-base text-[var(--rc-charcoal)] leading-relaxed mt-3">
            Un seul interlocuteur à Bouzareah pour concevoir vos fichiers, calibrer vos couleurs et
            façonner tous vos supports imprimés sans sous-traitance superflue.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICE_PILLARS.map((pillar, index) => (
            <ScrollReveal key={pillar.id} delay={index * 0.08} className="h-full">
              <article
                className="group relative overflow-hidden h-full bg-[var(--rc-bg-white)] border border-[var(--rc-border)] rounded-xl p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[var(--rc-charcoal)]/40"
              >
              {/* Subtle angled geometric top accent line on hover */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[3px] flex opacity-85 group-hover:opacity-100 transition-opacity"
              >
                <span className="w-1/3 bg-[var(--rc-charcoal)]" />
                <span className="w-2/3 bg-[var(--rc-red)]" />
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[var(--rc-border)]">
                  <span className="font-display text-sm font-bold text-[var(--rc-red)] tabular-nums">
                    {pillar.number}.
                  </span>
                  <span className="text-xs font-medium text-[var(--rc-charcoal-muted)]">
                    Pôle dédié
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--rc-carbon)] mb-3">
                  {pillar.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[var(--rc-charcoal)] leading-relaxed mb-6">
                  {pillar.summary}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {pillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--rc-carbon)]"
                    >
                      <Check
                        className="w-4 h-4 text-[var(--rc-red)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectSupport(pillar.defaultSupport)}
                className="inline-flex items-center justify-between w-full pt-4 border-t border-[var(--rc-border)] text-sm font-semibold text-[var(--rc-carbon)] hover:text-[var(--rc-red)] transition-colors cursor-pointer group/btn"
              >
                <span>Demander un devis pour ce pôle</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--rc-charcoal-muted)] group-hover/btn:text-[var(--rc-red)] transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

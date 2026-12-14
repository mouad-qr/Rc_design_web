import { Clock, FileCheck2, Layers, MessageSquareText } from 'lucide-react';
import { REASSURANCE_ITEMS } from '../utils/printCatalog';
import { ScrollReveal } from './ScrollReveal';

const ICONS = {
  'dispo-24': Clock,
  'verif-fichiers': FileCheck2,
  finitions: Layers,
  'devis-rapide': MessageSquareText,
} as const;

export function ReassuranceSection() {
  return (
    <section
      id="engagements"
      className="scroll-mt-20 bg-[var(--rc-bg-alt)] border-y border-[var(--rc-border)] py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="rc-accent-bar" aria-hidden="true" />
            <p className="text-sm font-semibold text-[var(--rc-charcoal)]">Engagements atelier</p>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--rc-carbon)] text-balance">
            Pourquoi Choisir Rc Design
          </h2>
          <p className="text-base text-[var(--rc-charcoal)] leading-relaxed mt-3">
            La rigueur d’un atelier industriel alliée à la réactivité d’une équipe de proximité à
            Bouzareah.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASSURANCE_ITEMS.map((item, index) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Clock;
            return (
              <ScrollReveal key={item.id} delay={index * 0.07} className="h-full">
                <div
                  className="h-full bg-[var(--rc-bg-white)] border border-[var(--rc-border)] rounded-xl p-6 flex flex-col justify-between transition-colors hover:border-[var(--rc-charcoal)]/40"
                >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-[var(--rc-bg-alt)] border border-[var(--rc-border)] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[var(--rc-red)]" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[var(--rc-charcoal)] tabular-nums">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[var(--rc-carbon)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--rc-charcoal)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

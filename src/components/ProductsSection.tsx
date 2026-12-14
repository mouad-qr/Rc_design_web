import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  PRINT_PRODUCTS,
  filterProductsByCategory,
  type ProductCategory,
} from '../utils/printCatalog';
import { ProductVisual } from './ProductVisual';
import { ScrollReveal } from './ScrollReveal';

interface ProductsSectionProps {
  onSelectSupport: (supportName: string) => void;
}

export function ProductsSection({ onSelectSupport }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const filteredProducts = filterProductsByCategory(PRINT_PRODUCTS, activeCategory);

  return (
    <section id="supports" className="scroll-mt-20 bg-[var(--rc-bg-white)] py-16 lg:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="rc-accent-bar" aria-hidden="true" />
              <p className="text-sm font-semibold text-[var(--rc-charcoal)]">Catalogue sur mesure</p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--rc-carbon)] text-balance">
              Choisissez Votre Support
            </h2>
            <p className="text-base text-[var(--rc-charcoal)] leading-relaxed mt-3">
              Sélectionnez une catégorie pour explorer nos formats papier, grammages et finitions
              disponibles en impression offset et numérique.
            </p>
          </div>

          {/* Filter Tabs + Accessible Count */}
          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Filtrer les supports par catégorie"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--rc-bg-alt)] border border-[var(--rc-border)] rounded-lg"
            >
              {CATEGORY_OPTIONS.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rc-red)] ${
                      isActive
                        ? 'bg-[var(--rc-red)] text-white shadow-xs'
                        : 'text-[var(--rc-charcoal)] hover:text-[var(--rc-carbon)] hover:bg-[var(--rc-bg-white)]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <span
              aria-live="polite"
              className="text-xs font-medium text-[var(--rc-charcoal-muted)] tabular-nums whitespace-nowrap"
            >
              {filteredProducts.length} {filteredProducts.length > 1 ? 'supports' : 'support'}
            </span>
          </div>
        </ScrollReveal>

        {/* Product Grid */}
        <ScrollReveal delay={0.08}>
          <div
            data-testid="products-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              data-category={product.category}
              className="group bg-[var(--rc-bg-white)] border border-[var(--rc-border)] rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[var(--rc-charcoal)]/40"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--rc-bg-alt)] border-b border-[var(--rc-border)]">
                  <ProductVisual product={product} />
                </div>

                <div className="p-5">
                  {/* Unboxed typographic metadata */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--rc-red)] mb-2">
                    <span>{product.categoryLabel}</span>
                    <span className="text-[var(--rc-border-strong)]" aria-hidden="true">·</span>
                    <span className="text-[var(--rc-charcoal-muted)] font-medium tabular-nums">
                      {product.minRun}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[var(--rc-carbon)] mb-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-[var(--rc-charcoal)] leading-relaxed mb-4">
                    {product.description}
                  </p>

                  {/* Paper & Finish Specifications */}
                  <div className="pt-3 border-t border-[var(--rc-border)] text-xs text-[var(--rc-charcoal-muted)] space-y-1">
                    <p>
                      <span className="font-semibold text-[var(--rc-carbon)]">Papier :</span>{' '}
                      {product.paperSpec}
                    </p>
                    <p>
                      <span className="font-semibold text-[var(--rc-carbon)]">Finition :</span>{' '}
                      {product.finishSpec}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onSelectSupport(product.name)}
                  aria-label={`Demander un devis pour ${product.name}`}
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[var(--rc-carbon)] bg-[var(--rc-bg-alt)] hover:bg-[var(--rc-red)] hover:text-white border border-[var(--rc-border)] hover:border-[var(--rc-red)] rounded-md transition-colors duration-150 cursor-pointer"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_INFO,
  PRINT_PRODUCTS,
  getProductSupportOptions,
} from '../utils/printCatalog';
import {
  QUANTITY_PRESETS,
  buildWhatsAppQuoteUrl,
  validateQuoteForm,
  type QuoteFormValues,
} from '../utils/quoteForm';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  selectedSupport: string;
}

const SUPPORT_OPTIONS = getProductSupportOptions(PRINT_PRODUCTS);

export function ContactSection({ selectedSupport }: ContactSectionProps) {
  const [formValues, setFormValues] = useState<QuoteFormValues>({
    companyOrName: '',
    phone: '',
    supportType: selectedSupport || SUPPORT_OPTIONS[0],
    quantity: QUANTITY_PRESETS[2],
    details: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormValues, string>>>({});
  const [submittedQuote, setSubmittedQuote] = useState<QuoteFormValues | null>(null);

  useEffect(() => {
    if (selectedSupport) {
      setFormValues((prev) => ({ ...prev, supportType: selectedSupport }));
      setSubmittedQuote(null);
    }
  }, [selectedSupport]);

  const handleChange = (field: keyof QuoteFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateQuoteForm(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedQuote({ ...formValues });
  };

  const handleReset = () => {
    setSubmittedQuote(null);
    setFormValues({
      companyOrName: '',
      phone: '',
      supportType: SUPPORT_OPTIONS[0],
      quantity: QUANTITY_PRESETS[2],
      details: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-[var(--rc-bg-white)] py-16 lg:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="rc-accent-bar" aria-hidden="true" />
            <p className="text-sm font-semibold text-[var(--rc-charcoal)]">Atelier & chiffrage</p>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--rc-carbon)] text-balance">
            Contact & Demande de Devis
          </h2>
          <p className="text-base text-[var(--rc-charcoal)] leading-relaxed mt-3">
            Passez directement à l’atelier à Bouzareah ou transmettez vos spécifications pour obtenir
            un chiffrage rapide par téléphone ou WhatsApp.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Contact Cards + Bouzareah Map Frame */}
          <ScrollReveal delay={0.05} className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[var(--rc-bg-alt)] border border-[var(--rc-border)] rounded-xl p-6 space-y-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--rc-border)]">
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--rc-carbon)]">
                    Atelier {CONTACT_INFO.brandName}
                  </h3>
                  <p className="text-sm text-[var(--rc-charcoal)] mt-1">
                    {CONTACT_INFO.fullAddress}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--rc-red)] whitespace-nowrap shrink-0">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{CONTACT_INFO.hoursShort}</span>
                </span>
              </div>

              <div className="space-y-2 text-sm text-[var(--rc-charcoal)]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[var(--rc-red)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[var(--rc-carbon)]">Adresse :</strong>{' '}
                    {CONTACT_INFO.fullAddress}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[var(--rc-charcoal)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[var(--rc-carbon)]">Horaires :</strong>{' '}
                    {CONTACT_INFO.hoursFull}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[var(--rc-carbon)] hover:bg-[var(--rc-carbon-elevated)] rounded-md transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[var(--rc-red)] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={CONTACT_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[var(--rc-carbon)] bg-[var(--rc-bg-white)] border border-[var(--rc-border-strong)] hover:border-[var(--rc-charcoal)] hover:bg-[var(--rc-bg-alt)] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--rc-red)] shrink-0" aria-hidden="true" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>
            </div>

            {/* Embedded Bouzareah Location Map Frame */}
            <div className="flex-1 min-h-[260px] bg-[var(--rc-bg-alt)] border border-[var(--rc-border)] rounded-xl overflow-hidden flex flex-col justify-between relative">
              <div className="relative flex-1 min-h-[200px] overflow-hidden">
                <svg
                  viewBox="0 0 480 260"
                  className="w-full h-full object-cover"
                  role="img"
                  aria-label="Plan de localisation de Rc Design à Q2CH+WXV, Rue verre Bouzareah, Alger"
                >
                  <rect width="480" height="260" fill="#F5F6F8" />
                  {/* Urban blocks */}
                  <rect x="28" y="24" width="110" height="72" rx="4" fill="#E5E7EB" />
                  <rect x="164" y="22" width="140" height="64" rx="4" fill="#E5E7EB" />
                  <rect x="330" y="26" width="120" height="80" rx="4" fill="#E5E7EB" />
                  <rect x="32" y="128" width="120" height="96" rx="4" fill="#E5E7EB" />
                  <rect x="180" y="138" width="128" height="88" rx="4" fill="#E5E7EB" />
                  <rect x="336" y="134" width="114" height="90" rx="4" fill="#E5E7EB" />

                  {/* Bouzareah Road Grid */}
                  <path d="M0 112 L480 118" stroke="#FFFFFF" strokeWidth="14" />
                  <path d="M0 112 L480 118" stroke="#D1D5DB" strokeWidth="1" />
                  <path d="M150 0 L158 260" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M318 0 L312 260" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M154 200 L480 184" stroke="#FFFFFF" strokeWidth="8" />

                  {/* Street Labels */}
                  <text x="48" y="115" fill="#4A4D52" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
                    Rue verre Bouzareah
                  </text>
                  <text x="195" y="182" fill="#52565C" fontSize="10" fontFamily="Inter, sans-serif">
                    Bouzareah Centre
                  </text>
                  <text x="348" y="72" fill="#52565C" fontSize="10" fontFamily="Inter, sans-serif">
                    Axe El Biar
                  </text>

                  {/* Pin Marker in Signal Red */}
                  <circle cx="242" cy="114" r="24" fill="#D91E2A" fillOpacity="0.14" />
                  <path
                    d="M242 74 C228 74 218 84 218 97 C218 113 242 134 242 134 C242 134 266 113 266 97 C266 84 256 74 242 74 Z"
                    fill="#D91E2A"
                  />
                  <circle cx="242" cy="97" r="8" fill="#FFFFFF" />

                  {/* Floating Pin Label in Deep Carbon */}
                  <rect x="176" y="34" width="132" height="28" rx="6" fill="#18191B" />
                  <text
                    x="242"
                    y="52"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Rc Design · Q2CH+WXV
                  </text>
                </svg>
              </div>

              <div className="bg-[var(--rc-bg-white)] border-t border-[var(--rc-border)] px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="text-xs text-[var(--rc-charcoal)]">
                  <span className="font-semibold text-[var(--rc-carbon)]">Bouzareah, Alger</span> · Plus
                  Code Q2CH+WXV
                </div>
                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--rc-red)] hover:text-[var(--rc-red-hover)] whitespace-nowrap"
                >
                  <span>Ouvrir Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Quote Request Form (#devis) */}
          <ScrollReveal delay={0.12} className="lg:col-span-7">
            <div
              id="devis"
              className="scroll-mt-24 h-full bg-[var(--rc-bg-alt)] border border-[var(--rc-border)] rounded-xl p-6 sm:p-8"
            >
            {submittedQuote ? (
              <div
                role="status"
                data-testid="quote-confirmation"
                className="flex flex-col justify-start space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-[var(--rc-border)] flex items-center justify-center text-[var(--rc-red)]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--rc-carbon)]">
                    Demande de devis prête à être traitée
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--rc-charcoal)] leading-relaxed">
                    Merci <strong className="text-[var(--rc-carbon)]">{submittedQuote.companyOrName}</strong>.
                    Votre demande concernant{' '}
                    <strong className="text-[var(--rc-carbon)]">{submittedQuote.supportType}</strong> (
                    {submittedQuote.quantity}) a bien été enregistrée. Pour un traitement prioritaire
                    24h/24, envoyez ce récapitulatif directement sur notre ligne WhatsApp ou appelez
                    l’atelier.
                  </p>

                  <dl className="bg-[var(--rc-bg-white)] border border-[var(--rc-border)] rounded-lg p-5 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[var(--rc-charcoal-muted)]">Nom / Entreprise</dt>
                      <dd className="font-semibold text-[var(--rc-carbon)] text-right">
                        {submittedQuote.companyOrName}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[var(--rc-charcoal-muted)]">Téléphone</dt>
                      <dd className="font-semibold text-[var(--rc-carbon)] tabular-nums text-right">
                        {submittedQuote.phone}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[var(--rc-charcoal-muted)]">Type de support</dt>
                      <dd className="font-semibold text-[var(--rc-carbon)] text-right">
                        {submittedQuote.supportType}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[var(--rc-charcoal-muted)]">Quantité estimée</dt>
                      <dd className="font-semibold text-[var(--rc-carbon)] tabular-nums text-right">
                        {submittedQuote.quantity}
                      </dd>
                    </div>
                    {submittedQuote.details.trim() && (
                      <div className="pt-2 border-t border-[var(--rc-border)]">
                        <dt className="text-[var(--rc-charcoal-muted)] mb-1">Détails du projet</dt>
                        <dd className="text-[var(--rc-carbon)]">{submittedQuote.details}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppQuoteUrl(submittedQuote)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[var(--rc-red)] hover:bg-[var(--rc-red-hover)] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Envoyer sur WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[var(--rc-charcoal)] bg-[var(--rc-bg-white)] border border-[var(--rc-border-strong)] hover:bg-[var(--rc-bg-alt)] rounded-md transition-colors cursor-pointer"
                  >
                    Nouvelle demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[var(--rc-border)]">
                  <h3 className="font-display text-xl font-bold text-[var(--rc-carbon)]">
                    Demander un devis personnalisé
                  </h3>
                  <p className="text-sm text-[var(--rc-charcoal)] mt-1">
                    Chiffrage gratuit & sans engagement — précisez si votre commande est urgente.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block text-sm font-semibold text-[var(--rc-carbon)] mb-1.5"
                    >
                      Nom / Entreprise <span className="text-[var(--rc-red)]">*</span>
                    </label>
                    <input
                      id="quote-company"
                      name="companyOrName"
                      type="text"
                      required
                      value={formValues.companyOrName}
                      onChange={(e) => handleChange('companyOrName', e.target.value)}
                      placeholder="Ex : Sarl El Djazair / Karim B."
                      aria-invalid={Boolean(errors.companyOrName)}
                      aria-describedby={errors.companyOrName ? 'error-company' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[var(--rc-bg-white)] border rounded-md text-[var(--rc-carbon)] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[var(--rc-red)]/20 focus:border-[var(--rc-red)] ${
                        errors.companyOrName ? 'border-[var(--rc-red)]' : 'border-[var(--rc-border-strong)]'
                      }`}
                    />
                    {errors.companyOrName && (
                      <p id="error-company" role="alert" className="text-xs text-[var(--rc-red)] mt-1.5">
                        {errors.companyOrName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-semibold text-[var(--rc-carbon)] mb-1.5"
                    >
                      Téléphone <span className="text-[var(--rc-red)]">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formValues.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="Ex : 0555 71 16 32"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[var(--rc-bg-white)] border rounded-md text-[var(--rc-carbon)] placeholder:text-[#9CA3AF] tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--rc-red)]/20 focus:border-[var(--rc-red)] ${
                        errors.phone ? 'border-[var(--rc-red)]' : 'border-[var(--rc-border-strong)]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" role="alert" className="text-xs text-[var(--rc-red)] mt-1.5">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-support"
                      className="block text-sm font-semibold text-[var(--rc-carbon)] mb-1.5"
                    >
                      Type de support <span className="text-[var(--rc-red)]">*</span>
                    </label>
                    <select
                      id="quote-support"
                      name="supportType"
                      value={formValues.supportType}
                      onChange={(e) => handleChange('supportType', e.target.value)}
                      aria-invalid={Boolean(errors.supportType)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--rc-bg-white)] border border-[var(--rc-border-strong)] rounded-md text-[var(--rc-carbon)] focus:outline-none focus:ring-2 focus:ring-[var(--rc-red)]/20 focus:border-[var(--rc-red)]"
                    >
                      {SUPPORT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-quantity"
                      className="block text-sm font-semibold text-[var(--rc-carbon)] mb-1.5"
                    >
                      Quantité estimée <span className="text-[var(--rc-red)]">*</span>
                    </label>
                    <select
                      id="quote-quantity"
                      name="quantity"
                      value={formValues.quantity}
                      onChange={(e) => handleChange('quantity', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--rc-bg-white)] border border-[var(--rc-border-strong)] rounded-md text-[var(--rc-carbon)] tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--rc-red)]/20 focus:border-[var(--rc-red)]"
                    >
                      {QUANTITY_PRESETS.map((preset) => (
                        <option key={preset} value={preset}>
                          {preset}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-sm font-semibold text-[var(--rc-carbon)] mb-1.5"
                  >
                    Détails du projet
                  </label>
                  <textarea
                    id="quote-details"
                    name="details"
                    rows={4}
                    value={formValues.details}
                    onChange={(e) => handleChange('details', e.target.value)}
                    placeholder="Format souhaité, grammage papier, pelliculage (mat/brillant), délai urgent 24h/24, fichier prêt ou conception à prévoir..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--rc-bg-white)] border border-[var(--rc-border-strong)] rounded-md text-[var(--rc-carbon)] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[var(--rc-red)]/20 focus:border-[var(--rc-red)]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[var(--rc-red)] hover:bg-[var(--rc-red-hover)] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rc-red)]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Envoyer la demande</span>
                  </button>

                  <p className="text-xs text-[var(--rc-charcoal-muted)]">
                    Besoin immédiat ? Appelez le{' '}
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="font-semibold text-[var(--rc-carbon)] hover:text-[var(--rc-red)] tabular-nums underline underline-offset-2"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </form>
            )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

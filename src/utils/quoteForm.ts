import { CONTACT_INFO } from './printCatalog';

export interface QuoteFormValues {
  companyOrName: string;
  phone: string;
  supportType: string;
  quantity: string;
  details: string;
}

export interface QuoteValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof QuoteFormValues, string>>;
}

export const QUANTITY_PRESETS = [
  '100 exemplaires',
  '250 exemplaires',
  '500 exemplaires',
  '1 000 exemplaires',
  '2 500 exemplaires',
  '5 000+ exemplaires',
  'À définir selon devis',
] as const;

export function normalizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/[\s().-]/g, '');
}

export function isValidPhoneNumber(rawPhone: string): boolean {
  const normalized = normalizePhoneDigits(rawPhone.trim());
  // Accept Algerian local numbers (05/06/07/02/03/04 + 8 digits), +213..., or generic 9-14 digit international phones
  return /^(\+213|00213)?0?[2-7]\d{7,8}$/.test(normalized) || /^\+?\d{9,14}$/.test(normalized);
}

export function validateQuoteForm(values: QuoteFormValues): QuoteValidationResult {
  const errors: Partial<Record<keyof QuoteFormValues, string>> = {};

  if (!values.companyOrName.trim() || values.companyOrName.trim().length < 2) {
    errors.companyOrName = 'Veuillez renseigner votre nom ou le nom de votre entreprise.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Veuillez indiquer un numéro de téléphone ou WhatsApp.';
  } else if (!isValidPhoneNumber(values.phone)) {
    errors.phone = 'Format invalide. Exemple attendu : 0555 71 16 32 ou +213 555 71 16 32.';
  }

  if (!values.supportType.trim()) {
    errors.supportType = 'Veuillez sélectionner un type de support.';
  }

  if (!values.quantity.trim()) {
    errors.quantity = 'Veuillez indiquer une quantité estimée.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppQuoteUrl(values: QuoteFormValues): string {
  const lines = [
    `Bonjour Rc Design, je souhaite demander un devis :`,
    `- Nom / Entreprise : ${values.companyOrName.trim()}`,
    `- Téléphone : ${values.phone.trim()}`,
    `- Support : ${values.supportType.trim()}`,
    `- Quantité estimée : ${values.quantity.trim()}`,
  ];

  if (values.details.trim()) {
    lines.push(`- Détails : ${values.details.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `${CONTACT_INFO.whatsappBaseUrl}?text=${encoded}`;
}

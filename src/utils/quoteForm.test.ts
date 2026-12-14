import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidPhoneNumber,
  validateQuoteForm,
  buildWhatsAppQuoteUrl,
  type QuoteFormValues,
} from './quoteForm';

test('isValidPhoneNumber accepts Algerian mobile/landline and international formats', () => {
  assert.equal(isValidPhoneNumber('0555 71 16 32'), true);
  assert.equal(isValidPhoneNumber('0555711632'), true);
  assert.equal(isValidPhoneNumber('+213 555 71 16 32'), true);
  assert.equal(isValidPhoneNumber('021 90 12 34'), true);
  assert.equal(isValidPhoneNumber('123'), false);
  assert.equal(isValidPhoneNumber('abc'), false);
});

test('validateQuoteForm catches missing required fields and invalid phone', () => {
  const invalid: QuoteFormValues = {
    companyOrName: '',
    phone: '055',
    supportType: '',
    quantity: '',
    details: '',
  };

  const result = validateQuoteForm(invalid);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.companyOrName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.supportType);
  assert.ok(result.errors.quantity);
});

test('validateQuoteForm passes for complete valid submission', () => {
  const valid: QuoteFormValues = {
    companyOrName: 'Clinique El Biar',
    phone: '0555 71 16 32',
    supportType: 'Cartes de visite',
    quantity: '500 exemplaires',
    details: '350g mat avec vernis sélectif recto',
  };

  const result = validateQuoteForm(valid);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('buildWhatsAppQuoteUrl encodes quote fields into a valid wa.me link', () => {
  const url = buildWhatsAppQuoteUrl({
    companyOrName: 'Studio Atlas',
    phone: '0555 71 16 32',
    supportType: 'Sacs Shopping',
    quantity: '250 exemplaires',
    details: 'Format A4 portrait',
  });

  assert.ok(url.startsWith('https://wa.me/213555711632?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Studio Atlas'));
  assert.ok(decoded.includes('Sacs Shopping'));
  assert.ok(decoded.includes('250 exemplaires'));
  assert.ok(decoded.includes('Format A4 portrait'));
});

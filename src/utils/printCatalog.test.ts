import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRINT_PRODUCTS,
  CATEGORY_OPTIONS,
  filterProductsByCategory,
  getProductSupportOptions,
} from './printCatalog';

test('catalog contains all 8 requested commercial print products', () => {
  assert.equal(PRINT_PRODUCTS.length, 8);
  const names = PRINT_PRODUCTS.map((p) => p.name);
  assert.deepEqual(names, [
    'Cartes de visite',
    'Flyers & Prospectus',
    'Dépliants',
    'Catalogues & Brochures',
    'Calendriers & Agendas',
    'Sacs Shopping',
    'Boîtes & Packaging',
    'Affiches & Bâches',
  ]);
});

test('filterProductsByCategory returns all items when category is "all"', () => {
  const result = filterProductsByCategory(PRINT_PRODUCTS, 'all');
  assert.equal(result.length, 8);
});

test('filterProductsByCategory filters Papeterie, Communication, and Packaging accurately', () => {
  const papeterie = filterProductsByCategory(PRINT_PRODUCTS, 'papeterie');
  assert.deepEqual(
    papeterie.map((p) => p.id),
    ['cartes-de-visite', 'calendriers-agendas']
  );

  const communication = filterProductsByCategory(PRINT_PRODUCTS, 'communication');
  assert.deepEqual(
    communication.map((p) => p.id),
    ['flyers-prospectus', 'depliants', 'catalogues-brochures', 'affiches-baches']
  );

  const packaging = filterProductsByCategory(PRINT_PRODUCTS, 'packaging');
  assert.deepEqual(
    packaging.map((p) => p.id),
    ['sacs-shopping', 'boites-packaging']
  );
});

test('category options include all 4 filter tabs in exact order', () => {
  assert.deepEqual(
    CATEGORY_OPTIONS.map((c) => c.label),
    ['Tout', 'Papeterie', 'Communication', 'Packaging']
  );
});

test('getProductSupportOptions exposes all product names plus Backlight and fallback options', () => {
  const options = getProductSupportOptions(PRINT_PRODUCTS);
  assert.equal(options.length, 11);
  assert.ok(options.includes('Cartes de visite'));
  assert.ok(options.includes('Backlight personnalisé'));
  assert.ok(options.includes('Autre support sur mesure'));
});

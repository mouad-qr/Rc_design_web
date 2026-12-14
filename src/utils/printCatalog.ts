export type ProductCategory = 'all' | 'papeterie' | 'communication' | 'packaging';

export interface CategoryOption {
  id: ProductCategory;
  label: string;
}

export interface PrintProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  paperSpec: string;
  finishSpec: string;
  description: string;
  imageSrc?: string;
  imageAlt: string;
  mockupVariant?: 'depliant' | 'calendrier' | 'boite';
  minRun: string;
}

export interface ServicePillar {
  number: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  defaultSupport: string;
}

export interface ReassuranceItem {
  id: string;
  title: string;
  description: string;
  metric: string;
}

export const CONTACT_INFO = {
  brandName: 'Rc Design',
  tagline: 'Imprimerie commerciale — Conception graphique & Impression haute qualité',
  shortAddress: 'Rue verre, Bouzareah',
  fullAddress: 'Q2CH+WXV, Rue verre Bouzareah, Bouzareah, Alger',
  hoursShort: 'Ouvert 24h/24',
  hoursFull: 'Ouvert 24h/24 (Service continu & commandes urgentes)',
  phoneDisplay: '0555 71 16 32',
  phoneHref: 'tel:+213555711632',
  whatsappBaseUrl: 'https://wa.me/213555711632',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Q2CH%2BWXV+Bouzareah+Alger',
} as const;

export const BRAND_LOGO_SRC =
  '/assets/aistudio/855434271_1081766868188782_1715547301960327084_n_5bc889ec.jpg';

export const HERO_IMAGE_SRC = '/src/assets/images/hero_print_workshop_1797266907498.jpg';

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: 'all', label: 'Tout' },
  { id: 'papeterie', label: 'Papeterie' },
  { id: 'communication', label: 'Communication' },
  { id: 'packaging', label: 'Packaging' },
];

export const PRINT_PRODUCTS: PrintProduct[] = [
  {
    id: 'cartes-de-visite',
    name: 'Cartes de visite',
    category: 'papeterie',
    categoryLabel: 'Papeterie',
    paperSpec: 'Couché 350g – 400g',
    finishSpec: 'Pelliculage Mat / Vernis sélectif',
    description:
      'Formats standards ou carrés, coins arrondis et finitions tactiles pour marquer vos premiers échanges.',
    imageSrc: '/src/assets/images/prod_cartes_visite_1797266908173.jpg',
    imageAlt: 'Pile de cartes de visite haut de gamme à pelliculage mat et vernis sélectif',
    minRun: 'Dès 100 ex.',
  },
  {
    id: 'flyers-prospectus',
    name: 'Flyers & Prospectus',
    category: 'communication',
    categoryLabel: 'Communication',
    paperSpec: 'Couché 135g – 170g',
    finishSpec: 'Brillant ou Satiné',
    description:
      'Impression recto ou recto-verso en formats A6, A5 et A4 pour vos campagnes locales et lancements.',
    imageSrc: '/src/assets/images/prod_flyers_prospectus_1797266908195.jpg',
    imageAlt: 'Flyers commerciaux et prospectus imprimés en quadrichromie haute définition',
    minRun: 'Dès 250 ex.',
  },
  {
    id: 'depliants',
    name: 'Dépliants',
    category: 'communication',
    categoryLabel: 'Communication',
    paperSpec: 'Couché 170g – 250g',
    finishSpec: 'Pli roulé, accordéon ou 2 volets',
    description:
      'Rainage de précision sans craquelure au pli pour présenter vos offres commerciales et menus.',
    imageAlt: 'Maquette architecturale de dépliant trois volets plié en accordéon',
    mockupVariant: 'depliant',
    minRun: 'Dès 100 ex.',
  },
  {
    id: 'catalogues-brochures',
    name: 'Catalogues & Brochures',
    category: 'communication',
    categoryLabel: 'Communication',
    paperSpec: 'Intérieur 135g / Couv. 300g',
    finishSpec: 'Dos carré collé ou 2 points métal',
    description:
      'Mise en page PAO et façonnage soigné pour vos catalogues produits, rapports annuels et livrets.',
    imageSrc: '/src/assets/images/prod_catalogues_brochures_1797266907975.jpg',
    imageAlt: 'Catalogues commerciaux et brochures à reliure dos carré collé ouverts sur bureau',
    minRun: 'Dès 50 ex.',
  },
  {
    id: 'calendriers-agendas',
    name: 'Calendriers & Agendas',
    category: 'papeterie',
    categoryLabel: 'Papeterie',
    paperSpec: 'Offset 100g / Carton rigide',
    finishSpec: 'Reliure spirale Wire-O ou couverture similicuir',
    description:
      'Cadeaux d’affaires personnalisés à votre charte : sous-mains, calendriers chevalet et agendas datés.',
    imageAlt: 'Calendrier de bureau à spirale et agenda corporate personnalisé',
    mockupVariant: 'calendrier',
    minRun: 'Dès 50 ex.',
  },
  {
    id: 'sacs-shopping',
    name: 'Sacs Shopping',
    category: 'packaging',
    categoryLabel: 'Packaging',
    paperSpec: 'Kraft ou Bristol 210g – 250g',
    finishSpec: 'Cordelière coton / Pelliculage',
    description:
      'Sacs boutiques sur mesure avec soufflets renforcés et impression haute tenue pour commerce et événements.',
    imageSrc: '/src/assets/images/prod_sacs_packaging_1797266908489.jpg',
    imageAlt: 'Sacs shopping en papier épais avec poignées torsadées et boîtes personnalisées',
    minRun: 'Dès 100 ex.',
  },
  {
    id: 'boites-packaging',
    name: 'Boîtes & Packaging',
    category: 'packaging',
    categoryLabel: 'Packaging',
    paperSpec: 'Carton compact 350g / Micro-cannelure',
    finishSpec: 'Découpe sur mesure & gaufrage',
    description:
      'Étuis pliants, coffrets rigides et fourreaux développés selon le gabarit exact de vos produits.',
    imageAlt: 'Gabarit de découpe et boîte d’emballage personnalisée avec repères CMJN',
    mockupVariant: 'boite',
    minRun: 'Dès 100 ex.',
  },
  {
    id: 'affiches-baches',
    name: 'Affiches & Bâches',
    category: 'communication',
    categoryLabel: 'Communication',
    paperSpec: 'Dos bleu 120g / Bâche PVC 440g',
    finishSpec: 'Œillets métalliques & encres UV',
    description:
      'Tirage grand format haute résolution pour vitrines, salons professionnels, roll-ups et signalétique.',
    imageSrc: '/src/assets/images/prod_affiches_baches_1797266909172.jpg',
    imageAlt: 'Affiches grand format et bâches promotionnelles sur table de contrôle couleur',
    minRun: 'À l’unité',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    id: 'conception',
    title: 'Conception & Graphisme',
    summary:
      'De la recherche identitaire à la préparation technique, notre studio crée des supports lisibles, fidèles à votre image et prêts pour la presse.',
    deliverables: [
      'Création de logos & chartes graphiques',
      'Mise en page PAO (catalogues, menus, dossiers)',
      'Retouche colorimétrique CMJN & prépresse',
    ],
    defaultSupport: 'Cartes de visite',
  },
  {
    number: '02',
    id: 'impression',
    title: 'Impression Commerciale',
    summary:
      'Parc mixte numérique et offset haute définition pour livrer aussi bien 50 brochures urgentes dans la nuit que 50 000 prospectus.',
    deliverables: [
      'Impression numérique express 24h/24',
      'Tirages offset grand volume haute précision',
      'Papeterie d’entreprise & documents administratifs',
    ],
    defaultSupport: 'Catalogues & Brochures',
  },
  {
    number: '03',
    id: 'packaging',
    title: 'Packaging & PLV',
    summary:
      'Valorisez vos produits en rayon et sur vos stands grâce à des emballages découpés à la forme et des supports grand format durables.',
    deliverables: [
      'Boîtes personnalisées & étuis sur gabarit',
      'Sacs shopping, étiquettes & autocollants',
      'Affiches grand format, bâches & roll-ups',
    ],
    defaultSupport: 'Boîtes & Packaging',
  },
];

export const REASSURANCE_ITEMS: ReassuranceItem[] = [
  {
    id: 'dispo-24',
    title: 'Disponibilité 24h/24',
    description:
      'Atelier ouvert en continu jour et nuit pour absorber vos commandes urgentes à Bouzareah et dans tout Alger.',
    metric: '24h / 24',
  },
  {
    id: 'verif-fichiers',
    title: 'Vérification de fichiers',
    description:
      'Contrôle prépresse gratuit avant lancement : fonds perdus, résolution des images et profil colorimétrique.',
    metric: 'Contrôle offert',
  },
  {
    id: 'finitions',
    title: 'Finitions sur mesure',
    description:
      'Pelliculage mat, brillant ou soft-touch, vernis sélectif UV, rainage, découpe à la forme et papiers grammés.',
    metric: '135g – 400g+',
  },
  {
    id: 'devis-rapide',
    title: 'Devis rapide & sans engagement',
    description:
      'Chiffrage clair et transparent par téléphone ou WhatsApp pour lancer votre production sans délai.',
    metric: 'Réponse directe',
  },
];

export function filterProductsByCategory(
  products: readonly PrintProduct[],
  category: ProductCategory
): PrintProduct[] {
  if (category === 'all') {
    return [...products];
  }
  return products.filter((product) => product.category === category);
}

export function getProductSupportOptions(products: readonly PrintProduct[]): string[] {
  return [
    ...products.map((product) => product.name),
    'Backlight personnalisé',
    'Conception graphique / Logo',
    'Autre support sur mesure',
  ];
}

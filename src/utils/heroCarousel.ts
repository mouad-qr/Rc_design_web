export type HeroSlideAlign = 'left' | 'center' | 'right';

export interface HeroSlide {
  id: string;
  badge: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaAction: 'scroll-services' | 'scroll-contact' | 'request-quote';
  imageSrc: string;
  imageAlt: string;
  align: HeroSlideAlign;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'impression-personnalisee',
    badge: 'Réalisez vos projets de communication visuelle',
    headline: 'Impression Personnalisée',
    description:
      'Pour vos projets commerciaux et personnels, RC Design met à votre disposition des solutions d’impression haute précision et un service continu 24h/24 à Bouzareah.',
    ctaLabel: 'Nos Services',
    ctaAction: 'scroll-services',
    imageSrc: '/src/assets/images/hero_slide_calibration_1797278364286.jpg',
    imageAlt:
      'Technicien en imprimerie effectuant un contrôle colorimétrique CMJN au spectrophotomètre sur nuancier Pantone',
    align: 'center',
  },
  {
    id: 'conception-graphique',
    badge: 'Service de Design & PAO',
    headline: 'Conception Graphique sur Mesure',
    description:
      'Chez RC Design, nous savons que la première étape d’un support imprimé réussi est un design d’exception et une préparation prépresse rigoureuse.',
    ctaLabel: 'Contactez-nous',
    ctaAction: 'scroll-contact',
    imageSrc: '/src/assets/images/hero_slide_design_studio_1797278363065.jpg',
    imageAlt:
      'Poste de conception graphique PAO affichant des gabarits packaging et nuanciers imprimés dans notre studio à Bouzareah',
    align: 'right',
  },
  {
    id: 'imprimerie-industrielle',
    badge: 'Imprimerie Industrielle 24h/24',
    headline: 'Engagés à fournir des services d’impression de haute qualité',
    description:
      'RC Design, c’est une équipe de professionnels passionnés équipée de presses offset, numériques HD, packaging et Backlight UV à Bouzareah, Alger.',
    ctaLabel: 'Demander un devis',
    ctaAction: 'request-quote',
    imageSrc: '/src/assets/images/hero_slide_offset_press_1797278363383.jpg',
    imageAlt:
      'Grande presse offset industrielle multi-couleurs en production dans l’atelier d’impression commerciale RC Design',
    align: 'left',
  },
];

export function getNextSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 0) {
    return 0;
  }
  return (currentIndex + 1) % totalSlides;
}

export function getPrevSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 0) {
    return 0;
  }
  return (currentIndex - 1 + totalSlides) % totalSlides;
}

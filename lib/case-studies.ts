import type { Locale } from './enquiry';

export const CASE_STUDY_SLUGS = [
  'radia-store',
  'abc-store',
  'dzwire-news',
  'cryptobrainnews',
] as const;

export type CaseStudySlug = (typeof CASE_STUDY_SLUGS)[number];

export interface CaseStudySection {
  title: string;
  description: string;
  points: string[];
}

export interface CaseStudy {
  slug: CaseStudySlug;
  title: string;
  headline: string;
  intro: string;
  summary: string;
  classification: string;
  category: string;
  image: string;
  imageAlt: string;
  url: string;
  urlLabel: string;
  overviewLabel: string;
  sectionsLabel: string;
  sections: CaseStudySection[];
  backToWorkLabel: string;
  startProjectLabel: string;
  localeSwitchLabel: string;
  footerNote: string;
}

const CASE_STUDIES: Record<Locale, Record<CaseStudySlug, CaseStudy>> = {
  en: {
    'radia-store': {
      slug: 'radia-store',
      title: 'RADIA STORE',
      headline: 'Fashion retail, structured for online shopping.',
      intro:
        'A bespoke online fashion and apparel storefront built for a commercial client in Algeria.',
      summary:
        'The storefront brings categorized collections, product variants and cart state into a localized shopping experience designed for customers across the country’s wilayas.',
      classification: 'Client delivery',
      category: 'E-commerce storefront',
      image: '/projects/radia-store.png',
      imageAlt: 'Radia Store fashion e-commerce storefront preview',
      url: 'https://radia-store.vercel.app/',
      urlLabel: 'Visit live store',
      overviewLabel: 'Project overview',
      sectionsLabel: 'Engineering focus',
      sections: [
        {
          title: 'A clearer product discovery path',
          description:
            'The catalog is organized around categorized collections, helping shoppers browse the fashion and apparel range. Product variant selection keeps item choices within the shopping journey.',
          points: ['Categorized collections', 'Product variant selection'],
        },
        {
          title: 'A localized shopping flow',
          description:
            'Cart state management connects browsing and selection. Multilingual shopping flows are designed around customers across all wilayas in Algeria.',
          points: ['Cart state management', 'Multilingual shopping', 'Coverage across all wilayas'],
        },
      ],
      backToWorkLabel: 'Back to selected work',
      startProjectLabel: 'Discuss a similar project',
      localeSwitchLabel: 'Français',
      footerNote: 'A KERYTH LABS client project.',
    },
    'abc-store': {
      slug: 'abc-store',
      title: 'ABC STORE',
      headline: 'An electronics catalog built for clear browsing.',
      intro:
        'A client e-commerce platform for consumer electronics, computers and accessories.',
      summary:
        'The storefront combines category browsing, structured product cards, responsive catalog filtering and streamlined cart navigation in a focused retail experience.',
      classification: 'Client delivery',
      category: 'E-commerce storefront',
      image: '/projects/abc-store.png',
      imageAlt: 'ABC Store electronics e-commerce storefront preview',
      url: 'https://abc-store-seven.vercel.app/',
      urlLabel: 'Visit live store',
      overviewLabel: 'Project overview',
      sectionsLabel: 'Engineering focus',
      sections: [
        {
          title: 'A structured product catalog',
          description:
            'The experience is organized for consumer electronics, computers and accessories, with category browsing and product cards that keep product information easy to scan.',
          points: ['Category browsing', 'Structured product cards'],
        },
        {
          title: 'Responsive catalog navigation',
          description:
            'Catalog filtering adapts to smaller screens, while the cart navigation keeps the path from product discovery to selection straightforward.',
          points: ['Responsive catalog filtering', 'Streamlined cart navigation'],
        },
      ],
      backToWorkLabel: 'Back to selected work',
      startProjectLabel: 'Discuss a similar project',
      localeSwitchLabel: 'Français',
      footerNote: 'A KERYTH LABS client project.',
    },
    'dzwire-news': {
      slug: 'dzwire-news',
      title: 'DZWIRE NEWS',
      headline: 'An independent platform for news and editorial publishing.',
      intro:
        'An independent digital news and editorial publishing platform built by KERYTH LABS.',
      summary:
        'DzWire News brings multi-category reporting, live currency and weather strips, a clear reading hierarchy and multilingual content delivery into one publishing experience.',
      classification: 'Independent product',
      category: 'Digital news and publishing',
      image: '/projects/dzwire-news.png',
      imageAlt: 'DzWire News digital publishing platform preview',
      url: 'https://dzwire-news.vercel.app/',
      urlLabel: 'Visit live product',
      overviewLabel: 'Product overview',
      sectionsLabel: 'Platform focus',
      sections: [
        {
          title: 'Multi-category editorial publishing',
          description:
            'The platform is structured for reporting across multiple news categories, with an editorial hierarchy designed to keep stories easy to scan and read.',
          points: ['Multi-category reporting', 'Structured editorial publishing'],
        },
        {
          title: 'Context alongside the headlines',
          description:
            'Live currency and weather strips provide additional context around the editorial feed, while multilingual delivery supports a broader readership.',
          points: ['Live currency and weather strips', 'Reading hierarchy', 'Multilingual content delivery'],
        },
      ],
      backToWorkLabel: 'Back to selected work',
      startProjectLabel: 'Build a publishing platform',
      localeSwitchLabel: 'Français',
      footerNote: 'An independent KERYTH LABS product.',
    },
    cryptobrainnews: {
      slug: 'cryptobrainnews',
      title: 'CRYPTOBRAINNEWS',
      headline: 'A prototype for crypto-media intelligence layouts.',
      intro:
        'An independent digital media prototype exploring high-density editorial typography, market pulse feeds and structured intelligence layouts for digital asset reporting and analysis.',
      summary:
        'CryptoBrainNews explores how dense digital-asset coverage can be organized into a readable media interface, bringing editorial hierarchy and market-oriented feeds into one prototype.',
      classification: 'Independent prototype',
      category: 'Crypto news and digital media',
      image: '/projects/cryptobrainnews.png',
      imageAlt: 'CryptoBrainNews digital media prototype preview',
      url: 'https://cryptobrainnews.vercel.app/',
      urlLabel: 'View prototype',
      overviewLabel: 'Prototype overview',
      sectionsLabel: 'Design and product focus',
      sections: [
        {
          title: 'High-density editorial structure',
          description:
            'The interface explores typographic hierarchy and structured content layouts for information-heavy digital-asset reporting.',
          points: ['High-density editorial typography', 'Structured intelligence layouts'],
        },
        {
          title: 'Market context and feeds',
          description:
            'Market pulse feeds are explored as a supporting layer for following digital-asset topics and analysis.',
          points: ['Market pulse feeds', 'Digital-asset reporting and analysis'],
        },
      ],
      backToWorkLabel: 'Back to selected work',
      startProjectLabel: 'Discuss a media product',
      localeSwitchLabel: 'Français',
      footerNote: 'An independent KERYTH LABS prototype, not a client delivery.',
    },
  },
  fr: {
    'radia-store': {
      slug: 'radia-store',
      title: 'RADIA STORE',
      headline: 'Une boutique de mode pensée pour le commerce en ligne.',
      intro:
        'Boutique de mode en ligne réalisée sur mesure pour un client commercial en Algérie.',
      summary:
        'La boutique réunit collections catégorisées, variantes de produits et gestion du panier dans un parcours d’achat multilingue adapté aux clients des wilayas du pays.',
      classification: 'Projet client',
      category: 'Boutique e-commerce',
      image: '/projects/radia-store.png',
      imageAlt: 'Aperçu de la boutique e-commerce Radia Store',
      url: 'https://radia-store.vercel.app/',
      urlLabel: 'Visiter la boutique',
      overviewLabel: 'Vue d’ensemble',
      sectionsLabel: 'Périmètre technique',
      sections: [
        {
          title: 'Un catalogue plus facile à parcourir',
          description:
            'Le catalogue s’organise autour de collections catégorisées pour faciliter la découverte des articles de mode. Le choix des variantes s’intègre directement au parcours d’achat.',
          points: ['Collections catégorisées', 'Sélection des variantes'],
        },
        {
          title: 'Un parcours d’achat localisé',
          description:
            'La gestion de l’état du panier relie la navigation et la sélection. Les parcours multilingues tiennent compte des clients des différentes wilayas d’Algérie.',
          points: ['Gestion de l’état du panier', 'Parcours multilingue', 'Couverture des wilayas'],
        },
      ],
      backToWorkLabel: 'Retour aux réalisations',
      startProjectLabel: 'Parler d’un projet similaire',
      localeSwitchLabel: 'English',
      footerNote: 'Un projet client réalisé par KERYTH LABS.',
    },
    'abc-store': {
      slug: 'abc-store',
      title: 'ABC STORE',
      headline: 'Un catalogue électronique structuré pour une navigation claire.',
      intro:
        'Plateforme e-commerce client dédiée à l’informatique, aux smartphones et aux accessoires.',
      summary:
        'La boutique associe navigation par catégories, fiches produits structurées, filtrage responsive du catalogue et accès simplifié au panier.',
      classification: 'Projet client',
      category: 'Boutique e-commerce',
      image: '/projects/abc-store.png',
      imageAlt: 'Aperçu de la boutique e-commerce électronique ABC Store',
      url: 'https://abc-store-seven.vercel.app/',
      urlLabel: 'Visiter la boutique',
      overviewLabel: 'Vue d’ensemble',
      sectionsLabel: 'Périmètre technique',
      sections: [
        {
          title: 'Un catalogue produit structuré',
          description:
            'L’expérience s’adresse aux produits électroniques, à l’informatique et aux accessoires, avec une navigation par catégories et des fiches qui facilitent la lecture des informations.',
          points: ['Navigation par catégories', 'Fiches produits structurées'],
        },
        {
          title: 'Une navigation responsive',
          description:
            'Le filtrage du catalogue s’adapte aux petits écrans, tandis que la navigation vers le panier simplifie le passage de la découverte à la sélection.',
          points: ['Filtrage responsive du catalogue', 'Navigation simplifiée vers le panier'],
        },
      ],
      backToWorkLabel: 'Retour aux réalisations',
      startProjectLabel: 'Parler d’un projet similaire',
      localeSwitchLabel: 'English',
      footerNote: 'Un projet client réalisé par KERYTH LABS.',
    },
    'dzwire-news': {
      slug: 'dzwire-news',
      title: 'DZWIRE NEWS',
      headline: 'Une plateforme indépendante de presse et de publication éditoriale.',
      intro:
        'Plateforme indépendante de presse numérique et de publication éditoriale conçue par KERYTH LABS.',
      summary:
        'DzWire News réunit actualités multi-rubriques, bandeaux de devises et météo en direct, hiérarchie de lecture et diffusion de contenus multilingues.',
      classification: 'Produit indépendant',
      category: 'Presse numérique et publication',
      image: '/projects/dzwire-news.png',
      imageAlt: 'Aperçu de la plateforme éditoriale DzWire News',
      url: 'https://dzwire-news.vercel.app/',
      urlLabel: 'Voir le produit',
      overviewLabel: 'Vue d’ensemble du produit',
      sectionsLabel: 'Périmètre de la plateforme',
      sections: [
        {
          title: 'Publication éditoriale multi-rubriques',
          description:
            'La plateforme est structurée pour couvrir plusieurs catégories d’actualités, avec une hiérarchie éditoriale qui facilite le repérage et la lecture des articles.',
          points: ['Actualités multi-rubriques', 'Publication éditoriale structurée'],
        },
        {
          title: 'Du contexte avec les actualités',
          description:
            'Les bandeaux de devises et de météo en direct apportent des informations complémentaires au fil éditorial, tandis que la diffusion multilingue élargit les possibilités de lecture.',
          points: ['Bandeaux de devises et météo en direct', 'Hiérarchie de lecture', 'Diffusion multilingue'],
        },
      ],
      backToWorkLabel: 'Retour aux réalisations',
      startProjectLabel: 'Créer une plateforme éditoriale',
      localeSwitchLabel: 'English',
      footerNote: 'Un produit indépendant de KERYTH LABS.',
    },
    cryptobrainnews: {
      slug: 'cryptobrainnews',
      title: 'CRYPTOBRAINNEWS',
      headline: 'Un prototype média autour de l’actualité des actifs numériques.',
      intro:
        'Prototype indépendant de média numérique explorant une typographie éditoriale dense, des flux de marché et des mises en page structurées pour l’analyse des actifs numériques.',
      summary:
        'CryptoBrainNews explore l’organisation d’une couverture dense des actifs numériques dans une interface média lisible, en associant hiérarchie éditoriale et flux orientés marché.',
      classification: 'Prototype indépendant',
      category: 'Actualité crypto et média numérique',
      image: '/projects/cryptobrainnews.png',
      imageAlt: 'Aperçu du prototype de média CryptoBrainNews',
      url: 'https://cryptobrainnews.vercel.app/',
      urlLabel: 'Voir le prototype',
      overviewLabel: 'Vue d’ensemble du prototype',
      sectionsLabel: 'Axes de conception',
      sections: [
        {
          title: 'Une structure éditoriale dense',
          description:
            'L’interface explore une hiérarchie typographique et des mises en page structurées pour des contenus riches en informations sur les actifs numériques.',
          points: ['Typographie éditoriale dense', 'Mises en page d’information structurées'],
        },
        {
          title: 'Flux et contexte de marché',
          description:
            'Les flux de marché sont étudiés comme une couche complémentaire pour suivre les sujets et analyses liés aux actifs numériques.',
          points: ['Flux de marché', 'Actualité et analyse des actifs numériques'],
        },
      ],
      backToWorkLabel: 'Retour aux réalisations',
      startProjectLabel: 'Parler d’un produit média',
      localeSwitchLabel: 'English',
      footerNote: 'Un prototype indépendant de KERYTH LABS, et non une livraison client.',
    },
  },
};

export function getCaseStudy(locale: Locale, slug: string): CaseStudy | null {
  if (!CASE_STUDY_SLUGS.includes(slug as CaseStudySlug)) return null;
  return CASE_STUDIES[locale][slug as CaseStudySlug];
}

export function getCaseStudyStaticParams() {
  return (['en', 'fr'] as const).flatMap((locale) =>
    CASE_STUDY_SLUGS.map((slug) => ({ locale, slug }))
  );
}

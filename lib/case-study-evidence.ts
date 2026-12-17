import type { Locale } from './enquiry';
import type { CaseStudySlug } from './case-studies';

export interface CaseStudyEvidence {
  contextHeading: string;
  context: string;
  architecture: string;
  workflows: string[];
  stack: string[];
}

export const CASE_STUDY_EVIDENCE: Record<CaseStudySlug, Record<Locale, CaseStudyEvidence>> = {
  'radia-store': {
    en: {
      contextHeading: 'A storefront built around Algerian retail operations',
      context:
        'A localized shopping experience for a fashion retailer in Algeria, with product discovery, variant selection, cart and checkout flows designed around local delivery choices.',
      architecture:
        'The Next.js storefront uses request-aware Supabase clients. Authenticated server reads inherit the visitor session and row-level security; public catalog reads use a separate cookie-free client.',
      workflows: [
        'Product catalog and server-rendered filters across products and categories.',
        'Checkout loads active wilayas and presents their names in Arabic and French.',
        'The Chargily webhook verifies the SHA-256 HMAC signature with a timing-safe comparison before accepting payment events.',
        'The customer account area exposes order history, payment status and reorder actions.',
      ],
      stack: ['Next.js', 'TypeScript', 'Supabase', 'Chargily Pay'],
    },
    fr: {
      contextHeading: 'Une boutique pensée pour le commerce local algérien',
      context:
        'Une expérience d’achat localisée pour un détaillant de mode en Algérie : découverte des produits, variantes, panier et commande adaptés aux choix de livraison locaux.',
      architecture:
        'La boutique Next.js utilise des clients Supabase adaptés au contexte de la requête. Les lectures serveur authentifiées héritent de la session et des règles RLS ; le catalogue public utilise un client distinct sans cookies.',
      workflows: [
        'Catalogue de produits et filtres serveur par produits et catégories.',
        'Le checkout charge les wilayas actives et affiche leurs noms en arabe et en français.',
        'Le webhook Chargily vérifie la signature HMAC-SHA-256 avec une comparaison à temps constant avant d’accepter les événements de paiement.',
        'L’espace client présente l’historique des commandes, leur statut de paiement et la possibilité de recommander.',
      ],
      stack: ['Next.js', 'TypeScript', 'Supabase', 'Chargily Pay'],
    },
  },
  'abc-store': {
    en: {
      contextHeading: 'Commerce with customer, seller and admin workflows',
      context:
        'An e-commerce platform for electronics, with separate storefront, seller and administrator surfaces rather than a single shopping interface.',
      architecture:
        'Supabase supports authenticated application workflows. Payment confirmation and transactional order notifications are handled by server-side API routes with request validation.',
      workflows: [
        'The Chargily webhook verifies signed events before moving eligible pending orders to paid or confirmed.',
        'The order email endpoint authenticates callers, rate-limits requests and checks order ownership or administrator access.',
        'The seller dashboard surfaces store profile, verification status and activation state.',
        'The administrator payout screen supports reviewing payouts and recording paid status.',
      ],
      stack: ['Next.js', 'TypeScript', 'Supabase', 'Chargily Pay', 'Resend'],
    },
    fr: {
      contextHeading: 'Des parcours dédiés aux clients, vendeurs et administrateurs',
      context:
        'Une plateforme e-commerce dédiée au matériel électronique, avec des espaces distincts pour la boutique, les vendeurs et l’administration.',
      architecture:
        'Supabase prend en charge les parcours authentifiés. La confirmation des paiements et les notifications de commande passent par des routes API serveur qui valident les requêtes.',
      workflows: [
        'Le webhook Chargily vérifie les événements signés avant de confirmer les commandes en attente éligibles.',
        'La route d’e-mail authentifie l’appelant, applique une limite de fréquence et vérifie le propriétaire de la commande ou les droits administrateur.',
        'Le tableau de bord vendeur affiche la boutique, son état de vérification et son activation.',
        'L’interface de paiement administrateur permet de contrôler les versements et d’enregistrer leur règlement.',
      ],
      stack: ['Next.js', 'TypeScript', 'Supabase', 'Chargily Pay', 'Resend'],
    },
  },
  'dzwire-news': {
    en: {
      contextHeading: 'A multilingual editorial product connected to place and events',
      context:
        'An Algerian news experience across French, Arabic and English, combining editorial stories with geographic discovery and event listings.',
      architecture:
        'Sanity supplies editorial content and event listings, while PostgreSQL supports authentication, sessions and event data. Locale-aware routes serve the three language experiences.',
      workflows: [
        'Localized news and category pages lead into article pages with related coverage.',
        'Interactive map and globe views connect local coverage with regions and geographic metadata.',
        'Event listings are fetched from Sanity with localized titles, locations and descriptions.',
        'Article pages include structured data, reading progress and premium-content gating.',
      ],
      stack: ['Next.js', 'TypeScript', 'Sanity', 'PostgreSQL', 'Tailwind CSS'],
    },
    fr: {
      contextHeading: 'Un média multilingue relié aux lieux et aux événements',
      context:
        'Une expérience d’actualité algérienne en français, arabe et anglais, qui associe contenus éditoriaux, découverte géographique et agenda.',
      architecture:
        'Sanity fournit les contenus éditoriaux et les événements, tandis que PostgreSQL prend en charge l’authentification, les sessions et les données d’événements. Les routes localisées servent les trois langues.',
      workflows: [
        'Les pages d’actualité et de catégories mènent vers des articles et des sujets associés.',
        'La carte interactive et le globe relient la couverture locale aux régions et aux métadonnées géographiques.',
        'Les événements sont récupérés depuis Sanity avec titres, lieux et descriptions localisés.',
        'Les articles intègrent des données structurées, une progression de lecture et un accès premium conditionnel.',
      ],
      stack: ['Next.js', 'TypeScript', 'Sanity', 'PostgreSQL', 'Tailwind CSS'],
    },
  },
  cryptobrainnews: {
    en: {
      contextHeading: 'An AI-assisted crypto briefing prototype',
      context:
        'An independent crypto media prototype that turns selected RSS feeds into compact briefings, alongside dedicated market-data and discovery route groups.',
      architecture:
        'A server route reads stories from Cointelegraph, Bitcoin Magazine and The Defiant, then uses the Groq AI SDK to produce short, structured bullet summaries and a sentiment label.',
      workflows: [
        'RSS ingestion gathers editorial input from three crypto publications.',
        'AI summarization returns three concise briefing bullets and a sentiment label.',
        'A fallback response remains available when an AI API key is not configured.',
        'The codebase also contains route groups for coins, DeFi data, airdrops and agent discovery.',
      ],
      stack: ['Next.js', 'TypeScript', 'Groq AI SDK'],
    },
    fr: {
      contextHeading: 'Un prototype de veille crypto assistée par IA',
      context:
        'Un prototype média indépendant consacré aux cryptomonnaies, qui transforme des flux RSS sélectionnés en synthèses concises, avec des sections dédiées aux données de marché et à la découverte.',
      architecture:
        'Une route serveur lit les articles de Cointelegraph, Bitcoin Magazine et The Defiant, puis utilise le SDK Groq AI pour produire de courtes synthèses structurées et une indication de sentiment.',
      workflows: [
        'L’ingestion RSS récupère des contenus éditoriaux de trois publications crypto.',
        'La synthèse IA produit trois points concis et une indication de sentiment.',
        'Une réponse de secours reste disponible lorsqu’aucune clé API IA n’est configurée.',
        'Le code comprend aussi des groupes de routes pour les actifs, les données DeFi, les airdrops et la découverte d’agents.',
      ],
      stack: ['Next.js', 'TypeScript', 'Groq AI SDK'],
    },
  },
};

export function getCaseStudyEvidence(slug: string, locale: Locale): CaseStudyEvidence {
  const evidence = CASE_STUDY_EVIDENCE[slug as CaseStudySlug]?.[locale];
  if (!evidence) {
    throw new Error(`Missing verified case-study evidence for "${slug}" (${locale}).`);
  }
  return evidence;
}

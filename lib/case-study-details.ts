import type { Locale } from '@/lib/enquiry';
import type { CaseStudySlug } from '@/lib/case-studies';

export interface CaseStudyWorkflow {
  title: string;
  description: string;
  points: string[];
}

export interface CaseStudyDetail {
  overview: string;
  workflows: CaseStudyWorkflow[];
  technicalFoundation: string[];
}

const CASE_STUDY_DETAILS: Record<Locale, Record<CaseStudySlug, CaseStudyDetail>> = {
  en: {
    'radia-store': {
      overview:
        'The application connects product discovery with localized checkout and authenticated order workflows. Its implementation covers storefront browsing as well as the operational paths behind payment and customer orders.',
      workflows: [
        {
          title: 'Catalog and localized checkout',
          description:
            'The shop route loads products and categories on the server and applies query-driven catalog filters. Checkout loads active Algerian wilayas and presents their French and Arabic names.',
          points: [
            'Server-loaded product and category data',
            'Query-driven catalog filtering',
            'Localized wilaya labels in checkout',
          ],
        },
        {
          title: 'Payments and customer orders',
          description:
            'Supabase server clients are bound to request cookies. Customer order history is authentication-gated, while the Chargily webhook validates its HMAC-SHA256 signature before processing payment events.',
          points: [
            'Authenticated order history and reorder flow',
            'Signature-verified Chargily payment events',
            'Admin-guarded privileged server actions',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Chargily Pay'],
    },
    'abc-store': {
      overview:
        'The codebase spans the customer storefront and the operational tools around commerce: seller account status, order notifications, payment confirmation and administrative payouts.',
      workflows: [
        {
          title: 'Commerce and seller operations',
          description:
            'The product catalog supports customer browsing, while the seller area reads authenticated profile data such as store name, verification status and account activity.',
          points: [
            'Structured electronics product catalog',
            'Authenticated seller dashboard',
            'Seller-linked payout administration',
          ],
        },
        {
          title: 'Protected payment and notification flows',
          description:
            'Chargily webhook signatures are checked before pending orders are marked paid. Order email notifications require an authenticated caller, apply rate limits and verify that the order belongs to the user or an administrator.',
          points: [
            'HMAC-SHA256 payment webhook verification',
            'Order ownership checks before email delivery',
            'Order and shipping notification workflows',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Chargily Pay', 'Resend'],
    },
    'dzwire-news': {
      overview:
        'DzWire is a trilingual Algerian news and publishing product. Its implementation combines a structured editorial content source with location-aware discovery, event data and article-level reading features.',
      workflows: [
        {
          title: 'Editorial publishing and events',
          description:
            'Sanity supplies editorial content and events with French, Arabic and English titles, locations and descriptions. PostgreSQL-backed session and event data support the application’s protected operational routes.',
          points: [
            'French, Arabic and English content paths',
            'Sanity-powered editorial and event content',
            'PostgreSQL-backed sessions and event records',
          ],
        },
        {
          title: 'Location-aware discovery and reading',
          description:
            'The map experience combines local articles with geographic metadata. Article pages include structured SEO data, related stories, reading progress and a premium-content access path.',
          points: [
            'Interactive map and geographic metadata',
            'Article structured data and related stories',
            'Premium article access and reading progress',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'TypeScript', 'Sanity', 'PostgreSQL', 'Framer Motion'],
    },
    cryptobrainnews: {
      overview:
        'CryptoBrainNews is an independent prototype exploring AI-assisted crypto news synthesis. A server-side route turns selected RSS coverage into concise market briefings rather than presenting a generic chatbot interface.',
      workflows: [
        {
          title: 'AI-assisted editorial briefings',
          description:
            'The news route reads RSS feeds from Cointelegraph, Bitcoin Magazine and The Defiant. When the Groq integration is configured, the AI SDK generates three short briefing bullets and a sentiment signal; a non-AI fallback remains available.',
          points: [
            'RSS ingestion from selected crypto publications',
            'Groq-powered short summaries and sentiment',
            'Fallback response when the AI key is unavailable',
          ],
        },
        {
          title: 'A broader crypto product surface',
          description:
            'The application also exposes distinct route families for coins, DeFi data, airdrops and an agent registry. These are presented as prototype product areas, not as independently verified live data services.',
          points: [
            'Market and coin information routes',
            'DeFi and airdrop sections',
            'Agent registry route family',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'TypeScript', 'Groq AI SDK', 'RSS'],
    },
  },
  fr: {
    'radia-store': {
      overview:
        'L’application relie la découverte des produits à un parcours de commande localisé et à des espaces clients authentifiés. Son code couvre la boutique, le paiement et le suivi des commandes.',
      workflows: [
        {
          title: 'Catalogue et commande localisée',
          description:
            'La page boutique charge les produits et catégories côté serveur et applique des filtres issus de l’URL. Le paiement charge les wilayas actives et affiche leurs noms en français et en arabe.',
          points: [
            'Chargement serveur des produits et catégories',
            'Filtres de catalogue pilotés par l’URL',
            'Libellés localisés des wilayas au paiement',
          ],
        },
        {
          title: 'Paiement et commandes clients',
          description:
            'Les clients Supabase côté serveur sont liés aux cookies de la requête. L’historique des commandes exige une authentification et le webhook Chargily vérifie sa signature HMAC-SHA256 avant de traiter les événements de paiement.',
          points: [
            'Historique des commandes et nouvelle commande',
            'Vérification des signatures des paiements Chargily',
            'Actions serveur privilégiées réservées aux administrateurs',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Chargily Pay'],
    },
    'abc-store': {
      overview:
        'Le code couvre la boutique destinée aux clients et les outils opérationnels du commerce : statut des vendeurs, notifications de commande, confirmation des paiements et gestion des versements.',
      workflows: [
        {
          title: 'Commerce et gestion des vendeurs',
          description:
            'Le catalogue permet de parcourir les produits. L’espace vendeur récupère des informations de profil authentifiées, comme le nom de la boutique, le statut de vérification et l’activité du compte.',
          points: [
            'Catalogue structuré de produits électroniques',
            'Tableau de bord vendeur authentifié',
            'Gestion des versements liés aux vendeurs',
          ],
        },
        {
          title: 'Paiements et notifications protégés',
          description:
            'La signature des webhooks Chargily est vérifiée avant le passage des commandes en attente au statut payé. Les e-mails de commande exigent un utilisateur authentifié, appliquent une limitation de débit et vérifient la propriété de la commande ou les droits administrateur.',
          points: [
            'Vérification HMAC-SHA256 des webhooks de paiement',
            'Contrôle de propriété avant l’envoi d’e-mails',
            'Notifications de commande et d’expédition',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Chargily Pay', 'Resend'],
    },
    'dzwire-news': {
      overview:
        'DzWire est un produit éditorial trilingue consacré à l’actualité algérienne. Son architecture associe une source de contenu structurée, la découverte géographique, les événements et des fonctions de lecture au niveau des articles.',
      workflows: [
        {
          title: 'Publication éditoriale et événements',
          description:
            'Sanity fournit les contenus éditoriaux et les événements avec titres, lieux et descriptions en français, arabe et anglais. Les sessions et données événementielles reposent sur PostgreSQL.',
          points: [
            'Parcours de contenu en français, arabe et anglais',
            'Contenus éditoriaux et événements via Sanity',
            'Sessions et événements enregistrés dans PostgreSQL',
          ],
        },
        {
          title: 'Découverte géographique et lecture',
          description:
            'La carte combine les articles locaux et les métadonnées géographiques. Les pages d’articles intègrent des données SEO structurées, des contenus associés, une progression de lecture et un accès aux articles premium.',
          points: [
            'Carte interactive et données géographiques',
            'Données structurées et articles associés',
            'Accès premium et progression de lecture',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'TypeScript', 'Sanity', 'PostgreSQL', 'Framer Motion'],
    },
    cryptobrainnews: {
      overview:
        'CryptoBrainNews est un prototype indépendant consacré à la synthèse assistée par IA de l’actualité crypto. Une route serveur transforme des flux RSS sélectionnés en synthèses courtes, sans interface de chatbot générique.',
      workflows: [
        {
          title: 'Synthèses éditoriales assistées par IA',
          description:
            'La route d’actualités lit les flux RSS de Cointelegraph, Bitcoin Magazine et The Defiant. Lorsque Groq est configuré, le SDK génère trois points de synthèse courts et un signal de sentiment ; une réponse de secours reste disponible.',
          points: [
            'Collecte RSS de publications crypto sélectionnées',
            'Synthèses courtes et sentiment via Groq',
            'Réponse de secours sans clé IA',
          ],
        },
        {
          title: 'Une expérience crypto plus large',
          description:
            'L’application expose également des groupes de routes consacrés aux actifs, aux données DeFi, aux airdrops et à un registre d’agents. Ils sont présentés comme des espaces fonctionnels du prototype, et non comme des services de données en direct vérifiés séparément.',
          points: [
            'Routes de marché et d’informations sur les actifs',
            'Rubriques DeFi et airdrops',
            'Groupe de routes dédié au registre d’agents',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'TypeScript', 'Groq AI SDK', 'RSS'],
    },
  },
  ar: {
    'radia-store': {
      overview:
        'يربط التطبيق بين اكتشاف المنتجات وإتمام الطلبات محلياً ومسارات الطلبات التي تتطلب تسجيل الدخول. ويغطي التنفيذ تصفح المتجر والعمليات المرتبطة بالدفع وطلبات العملاء.',
      workflows: [
        {
          title: 'الكتالوج وإتمام الطلبات محلياً',
          description:
            'يحمّل مسار المتجر المنتجات والفئات من الخادم ويطبّق عوامل تصفية تستند إلى معايير الرابط. كما يحمّل مسار إتمام الطلب الولايات الجزائرية النشطة ويعرض أسماءها بالفرنسية والعربية.',
          points: [
            'تحميل بيانات المنتجات والفئات من الخادم',
            'تصفية الكتالوج وفق معايير الرابط',
            'عرض أسماء الولايات محلياً عند إتمام الطلب',
          ],
        },
        {
          title: 'المدفوعات وطلبات العملاء',
          description:
            'ترتبط عملاء Supabase على الخادم بملفات تعريف الارتباط الخاصة بالطلب. ويتطلب سجل الطلبات مصادقة المستخدم، كما يتحقق webhook الخاص بـ Chargily من توقيع HMAC-SHA256 قبل معالجة أحداث الدفع.',
          points: [
            'سجل طلبات موثّق ومسار لإعادة الطلب',
            'التحقق من توقيع أحداث الدفع عبر Chargily',
            'حصر إجراءات الخادم الحساسة بالمشرفين',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Chargily Pay'],
    },
    'abc-store': {
      overview:
        'تغطي قاعدة الشيفرة واجهة المتجر المخصّصة للعملاء والأدوات التشغيلية المحيطة بالتجارة، بما فيها حالة حسابات البائعين وإشعارات الطلبات وتأكيد الدفع وإدارة التحويلات.',
      workflows: [
        {
          title: 'التجارة وعمليات البائعين',
          description:
            'يتيح كتالوج المنتجات للعملاء تصفح السلع، بينما تسترجع مساحة البائع بيانات الملف الشخصي الموثّقة، مثل اسم المتجر وحالة التحقق ونشاط الحساب.',
          points: [
            'كتالوج منظّم للمنتجات الإلكترونية',
            'لوحة تحكم موثّقة للبائع',
            'إدارة التحويلات المرتبطة بالبائعين',
          ],
        },
        {
          title: 'مسارات دفع وإشعارات محمية',
          description:
            'يُتحقق من توقيعات webhooks الخاصة بـ Chargily قبل تحويل الطلبات المعلّقة إلى مدفوعة. كما تتطلب إشعارات البريد الإلكتروني مستخدماً موثّقاً، وتطبّق حدوداً للمعدل، وتتحقق من أن الطلب يخص المستخدم أو أحد المشرفين.',
          points: [
            'التحقق من webhooks الدفع بتوقيع HMAC-SHA256',
            'التحقق من ملكية الطلب قبل إرسال البريد',
            'مسارات إشعارات الطلبات والشحن',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Chargily Pay', 'Resend'],
    },
    'dzwire-news': {
      overview:
        'DzWire منتج إخباري وتحريري متعدد اللغات يركّز على الجزائر. تجمع بنيته بين مصدر محتوى تحريري منظّم، واكتشاف يعتمد على الموقع، وبيانات الفعاليات، وخصائص قراءة على مستوى المقالة.',
      workflows: [
        {
          title: 'النشر التحريري والفعاليات',
          description:
            'يوفر Sanity المحتوى التحريري والفعاليات بعناوين ومواقع وأوصاف بالفرنسية والعربية والإنجليزية. وتدعم بيانات الجلسات والفعاليات المعتمدة على PostgreSQL المسارات التشغيلية المحمية في التطبيق.',
          points: [
            'مسارات محتوى بالفرنسية والعربية والإنجليزية',
            'محتوى تحريري وفعاليات عبر Sanity',
            'سجلات للجلسات والفعاليات في PostgreSQL',
          ],
        },
        {
          title: 'الاكتشاف الجغرافي وتجربة القراءة',
          description:
            'تجمع تجربة الخريطة المقالات المحلية مع البيانات الجغرافية. وتتضمن صفحات المقالات بيانات SEO منظّمة وقصصاً ذات صلة ومؤشر تقدم القراءة ومساراً للوصول إلى المحتوى المميز.',
          points: [
            'خريطة تفاعلية وبيانات جغرافية',
            'بيانات منظّمة للمقالات وقصص ذات صلة',
            'وصول إلى المقالات المميزة وتتبع تقدم القراءة',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'TypeScript', 'Sanity', 'PostgreSQL', 'Framer Motion'],
    },
    cryptobrainnews: {
      overview:
        'CryptoBrainNews نموذج أولي مستقل يستكشف تلخيص أخبار العملات الرقمية بمساعدة الذكاء الاصطناعي. يحوّل مسار على الخادم تغطيات RSS مختارة إلى موجزات سوق موجزة بدلاً من تقديم واجهة روبوت محادثة عامة.',
      workflows: [
        {
          title: 'موجزات تحريرية بمساعدة الذكاء الاصطناعي',
          description:
            'يقرأ مسار الأخبار خلاصات RSS من Cointelegraph وBitcoin Magazine وThe Defiant. وعند تهيئة تكامل Groq، ينشئ AI SDK ثلاث نقاط موجزة للموجز وإشارة للمزاج العام؛ كما يبقى مسار بديل متاحاً عند غياب التكامل.',
          points: [
            'استيراد RSS من منشورات مختارة للعملات الرقمية',
            'ملخصات قصيرة ومؤشر مزاج عبر Groq',
            'استجابة بديلة عند غياب مفتاح الذكاء الاصطناعي',
          ],
        },
        {
          title: 'نطاق أوسع لمنتج العملات الرقمية',
          description:
            'يوفر التطبيق أيضاً مجموعات مسارات مستقلة للعملات وبيانات DeFi وعمليات الإسقاط المجاني وسجل للوكلاء. وتُعرض هذه الأقسام باعتبارها مناطق وظيفية في نموذج أولي، لا خدمات بيانات مباشرة تم التحقق منها بشكل مستقل.',
          points: [
            'مسارات لمعلومات السوق والعملات',
            'أقسام DeFi وعمليات الإسقاط المجاني',
            'مجموعة مسارات لسجل الوكلاء',
          ],
        },
      ],
      technicalFoundation: ['Next.js', 'TypeScript', 'Groq AI SDK', 'RSS'],
    },
  },
};

export function getCaseStudyDetail(locale: Locale, slug: CaseStudySlug): CaseStudyDetail {
  return CASE_STUDY_DETAILS[locale][slug];
}

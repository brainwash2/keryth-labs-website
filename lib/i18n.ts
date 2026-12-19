import type { EngagementModelKey, Locale, ProjectTypeKey } from './enquiry';
import { ARABIC_DICTIONARY } from './i18n-ar';

export interface ProjectItem {
  num: string;
  classification: string;
  isClient: boolean;
  kind: string;
  title: string;
  description: string;
  capabilities: string[];
  url: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  badgeText: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  projectType: ProjectTypeKey;
}

export interface EngagementPlan {
  key: EngagementModelKey;
  category: string;
  name: string;
  badge?: string;
  featured?: boolean;
  priceAlgeria: string;
  priceInternational: string;
  summary: string;
  features: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface SiteDictionary {
  lang: Locale;
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    mainLabel: string;
    work: string;
    about: string;
    services: string;
    engagement: string;
    process: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    featuredKicker: string;
    featuredTitle: string;
    featuredSub: string;
    featuredUrl: string;
    headlineLine1: string;
    headlineEmphasis: string;
    headlineLine3: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    availability: string;
  };
  marquee: {
    items: string[];
  };
  work: {
    label: string;
    headingStart: string;
    headingEmphasis: string;
    note: string;
    summaryLeftNum: string;
    summaryLeftLabel: string;
    summaryLeftSub: string;
    summaryRightNum: string;
    summaryRightLabel: string;
    summaryRightSub: string;
    projects: ProjectItem[];
    bottomPrompt: string;
    bottomCta: string;
    caseStudyCta: string;
  };
  about: {
    label: string;
    headingStart: string;
    headingEmphasis: string;
    leadStart: string;
    leadMuted: string;
    paragraphs: string[];
    facts: { term: string; value: string }[];
  };
  services: {
    label: string;
    headingStart: string;
    headingEmphasis: string;
    items: ServiceItem[];
  };
  engagement: {
    label: string;
    headingStart: string;
    headingEmphasis: string;
    note: string;
    marketLabel: string;
    algeriaLabel: string;
    internationalLabel: string;
    plans: EngagementPlan[];
    optionsTitle: string;
    options: { term: string; valueAlgeria: string; valueInternational: string }[];
    termsNote: string;
    paymentTermsAlgeria: string;
    paymentTermsInternational: string;
    thirdPartyNote: string;
    principlesTitle: string;
    principles: { title: string; description: string }[];
  };
  process: {
    label: string;
    headingStart: string;
    headingEmphasis: string;
    steps: ProcessStep[];
  };
  faq: {
    label: string;
    headingStart: string;
    headingEmphasis: string;
    items: FaqItem[];
  };
  contact: {
    label: string;
    headingStart: string;
    headingEmphasis: string;
    intro: string;
    directContactLabel: string;
    emailLinkLabel: string;
    whatsappLinkLabel: string;
    details: { label: string; value: string }[];
    locationNote: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      projectTypeLabel: string;
      projectTypes: { value: ProjectTypeKey; label: string }[];
      engagementLabel: string;
      engagementOptions: { value: EngagementModelKey; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      consentText: string;
      consentLinkText: string;
      submitLabel: string;
      resetLabel: string;
      validation: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        messageRequired: string;
        messageTooShort: string;
        consentRequired: string;
      };
      preparedTitle: string;
      preparedNotice: string;
      sendEmailButton: string;
      retryButton: string;
      emailDraftButton: string;
      sendWhatsAppButton: string;
      sendingButton: string;
      sendSuccessNotice: string;
      sendErrorNotice: string;
      sendSetupNotice: string;
      sendRateLimitNotice: string;
      sendPayloadTooLargeNotice: string;
      sendValidationNotice: string;
      copyButton: string;
      copiedButton: string;
      downloadButton: string;
      editButton: string;
      briefLabels: {
        header: string;
        name: string;
        email: string;
        company: string;
        notSpecified: string;
        projectType: string;
        engagementModel: string;
        brief: string;
      };
    };
  };
  footer: {
    wordmark: string;
    directLabel: string;
    legalLabel: string;
    legalNotice: string;
    privacyPolicy: string;
    copyright: string;
    backToTop: string;
  };
  legalPages: {
    backHome: string;
    legalTitle: string;
    legalUpdated: string;
    legalSections: LegalSection[];
    privacyTitle: string;
    privacyUpdated: string;
    privacySections: LegalSection[];
  };
}

export const DICTIONARY: Record<Locale, SiteDictionary> = {
  en: {
    lang: 'en',
    meta: {
      title: 'KERYTH LABS — Independent Software Engineering Studio',
      description:
        'Independent software engineering studio founded by Aissa Mohammed in Algeria. Custom software, e-commerce platforms, AI engineering, automation, and digital products.',
    },
    skipToContent: 'Skip to content',
    nav: {
      mainLabel: 'Main navigation',
      work: 'Work',
      about: 'About',
      services: 'Services',
      engagement: 'Engagement',
      process: 'Process',
      contact: 'Contact',
      cta: 'Start a project',
      menu: 'Menu',
      close: 'Close',
      languageLabel: 'Language',
    },
    hero: {
      eyebrow: 'KERYTH LABS — Independent Software Engineering Studio · Algeria',
      featuredKicker: 'Selected client build',
      featuredTitle: 'Radia Store',
      featuredSub: 'E-commerce · live site',
      featuredUrl: 'https://radia-store.vercel.app/',
      headlineLine1: 'Complex ideas.',
      headlineEmphasis: 'Engineered',
      headlineLine3: 'into reality.',
      subtitle:
        'We design and build custom software, digital products and intelligent workflows that help businesses operate better and move forward.',
      primaryCta: 'Explore our work',
      secondaryCta: 'Start a project',
      scrollCue: 'Scroll',
      availability: 'Based in Algeria · Collaborating with local & international clients',
    },
    marquee: {
      items: [
        'Custom software',
        'E-commerce',
        'AI engineering',
        'Intelligent automation',
        'Digital products',
      ],
    },
    work: {
      label: 'Work',
      headingStart: 'Selected',
      headingEmphasis: 'work',
      note: 'Client storefronts and independent digital products designed and engineered from architecture to deployment.',
      summaryLeftNum: '02',
      summaryLeftLabel: 'Client storefronts',
      summaryLeftSub: 'Radia Store and ABC Store — bespoke retail architectures built for real commerce.',
      summaryRightNum: '02',
      summaryRightLabel: 'Independent products',
      summaryRightSub: 'DzWire News and CryptoBrainNews — studio-built publishing and media platforms.',
      projects: [
        {
          num: '01',
          classification: 'Client project',
          isClient: true,
          kind: 'E-commerce storefront',
          title: 'RADIA STORE',
          description:
            'A custom online fashion and apparel storefront built for a commercial client in Algeria. Features categorized collections, product variant selection, cart state management, and localized multi-language shopping flows across all wilayas.',
          capabilities: ['Client project', 'E-commerce architecture', 'Multilingual storefront'],
          url: 'https://radia-store.vercel.app/',
          ctaLabel: 'Visit live site',
          image: '/projects/radia-store.png',
          imageAlt: 'Radia Store e-commerce storefront live preview',
          badgeText: 'Client',
        },
        {
          num: '02',
          classification: 'Client project',
          isClient: true,
          kind: 'E-commerce storefront',
          title: 'ABC STORE',
          description:
            'A client e-commerce platform structured for consumer electronics, computers, and accessories. Built with clean category browsing, structured product cards, responsive catalog filtering, and streamlined cart navigation.',
          capabilities: ['Client project', 'Product catalog', 'Responsive commerce'],
          url: 'https://abc-store-seven.vercel.app/',
          ctaLabel: 'Visit live site',
          image: '/projects/abc-store.png',
          imageAlt: 'ABC Store electronics e-commerce storefront live preview',
          badgeText: 'Client',
        },
        {
          num: '03',
          classification: 'Independent product',
          isClient: false,
          kind: 'Digital news & publishing platform',
          title: 'DZWIRE NEWS',
          description:
            'An independent digital news and editorial publishing platform built by KERYTH LABS. Engineered for structured multi-category reporting, live currency and weather strips, fast reading hierarchy, and multilingual content delivery.',
          capabilities: ['Independent product', 'Editorial publishing', 'Multilingual platform'],
          url: 'https://dzwire-news.vercel.app/',
          ctaLabel: 'Visit live product',
          image: '/projects/dzwire-news.png',
          imageAlt: 'DzWire News digital publishing platform live preview',
          badgeText: 'Independent',
        },
        {
          num: '04',
          classification: 'Independent project / prototype',
          isClient: false,
          kind: 'Crypto-news & digital media platform',
          title: 'CRYPTOBRAINNEWS',
          description:
            'An independent digital media prototype exploring high-density editorial typography, market pulse feeds, and structured intelligence layouts for digital asset reporting and analysis.',
          capabilities: ['Independent prototype', 'Digital media UI', 'Editorial feeds'],
          url: 'https://cryptobrainnews.vercel.app/',
          ctaLabel: 'View prototype',
          image: '/projects/cryptobrainnews.png',
          imageAlt: 'CryptoBrainNews digital media platform live preview',
          badgeText: 'Prototype',
        },
      ],
      bottomPrompt: 'Ready to turn an operational challenge into dependable software?',
      bottomCta: 'Start a project',
      caseStudyCta: 'Read case study',
    },
    about: {
      label: 'About',
      headingStart: 'Behind',
      headingEmphasis: 'KERYTH LABS',
      leadStart: 'KERYTH LABS is an independent software engineering studio founded by Aissa Mohammed in Algeria. ',
      leadMuted: 'We turn complex ideas and operational challenges into useful, dependable software.',
      paragraphs: [
        'We are not a chatbot-only agency or a template shop. Every system we build starts from the actual operational problem—how data moves, how teams work, and what customers need to accomplish without friction.',
        'From custom web applications and commercial e-commerce storefronts to AI integrations, intelligent agents, and internal business automation, our focus is practical problem-solving backed by disciplined technical craftsmanship.',
        'Attention to detail shows in the places users feel immediately: clear information architecture, resilient interfaces, maintainable codebases, and fast performance across real-world connections.',
        'Whether partnering with ambitious businesses in Algeria or collaborating remotely with international teams, you work directly with the engineering studio responsible for building your product.',
      ],
      facts: [
        { term: 'Founder', value: 'Aissa Mohammed' },
        { term: 'Location', value: 'Algeria · Remote worldwide' },
        { term: 'Focus', value: 'Software, E-commerce, AI & Automation' },
        { term: 'Languages', value: 'English, French & Arabic' },
      ],
    },
    services: {
      label: 'Services',
      headingStart: 'What we',
      headingEmphasis: 'engineer',
      items: [
        {
          title: 'Custom software engineering',
          description:
            'Bespoke web applications, client portals, and modular software architectures designed around your exact business rules.',
          projectType: 'custom-software',
        },
        {
          title: 'E-commerce development',
          description:
            'High-craft online storefronts, structured product catalogs, order workflows, and localized shopping experiences.',
          projectType: 'ecommerce',
        },
        {
          title: 'AI integrations & agents',
          description:
            'Purpose-built LLM integrations, document and knowledge retrieval, structured tool-use, and domain-specific intelligent agents.',
          projectType: 'ai-engineering',
        },
        {
          title: 'Workflow automation & internal systems',
          description:
            'Connected operational dashboards, internal tools, API orchestrations, and automated pipelines that eliminate manual bottlenecks.',
          projectType: 'automation',
        },
        {
          title: 'Digital product development',
          description:
            'End-to-end SaaS applications and independent digital platforms built from initial product specification to production launch.',
          projectType: 'digital-product',
        },
      ],
    },
    engagement: {
      label: 'Pricing',
      headingStart: 'Straightforward packages,',
      headingEmphasis: 'built around your goals.',
      note: 'Choose a starting point for your website. Every package is scoped clearly, with the deliverables and timeline agreed before work begins.',
      marketLabel: 'View pricing for',
      algeriaLabel: 'Algeria · DZD',
      internationalLabel: 'International · USD',
      plans: [
        {
          key: 'focused',
          category: 'Landing page',
          name: 'Essential',
          priceAlgeria: 'From 45,000 DZD',
          priceInternational: 'From $450',
          summary: 'Delivered in 7 days',
          features: [
            'Custom one-page design',
            'Built for phone, tablet and computer',
            'Smooth animations',
            'WhatsApp button and contact form',
            'Launch included',
            '2 rounds of changes',
          ],
          ctaLabel: 'Choose Essential',
        },
        {
          key: 'product',
          category: 'Business website',
          name: 'Signature',
          badge: 'Recommended',
          featured: true,
          priceAlgeria: 'From 95,000 DZD',
          priceInternational: 'From $950',
          summary: 'Delivered in 2 to 3 weeks',
          features: [
            'Up to 6 pages',
            'Premium custom design',
            'Advanced animations',
            'Basic Google search setup',
            'Contact form and WhatsApp',
            'Visitor statistics',
            '3 rounds of changes',
          ],
          ctaLabel: 'Choose Signature',
        },
        {
          key: 'ongoing',
          category: '3D experience',
          name: 'Immersive',
          priceAlgeria: 'From 180,000 DZD',
          priceInternational: 'From $1,800',
          summary: 'Delivered in 3 to 5 weeks',
          features: [
            'Custom 3D scene or particles',
            'Scroll-driven animation',
            'Reacts to cursor and touch',
            'Optimised for phones',
            'Everything in Signature',
          ],
          ctaLabel: 'Choose Immersive',
        },
      ],
      optionsTitle: 'Options & add-ons',
      options: [
        { term: 'Domain name + hosting, first year', valueAlgeria: '12,000 DZD', valueInternational: '$100' },
        { term: 'Extra page', valueAlgeria: '8,000 DZD', valueInternational: '$60' },
        { term: 'Additional language', valueAlgeria: '15,000 DZD', valueInternational: '$120' },
        { term: 'Maintenance & updates', valueAlgeria: '5,000 DZD / month', valueInternational: '$40 / month' },
        { term: 'Online store', valueAlgeria: 'On quote, from 150,000 DZD', valueInternational: 'On quote, from $1,200' },
      ],
      termsNote:
        'Package prices are starting prices. Launch setup is included; domain registration and hosting purchases are separate client-funded add-ons. Final scope, deliverables, and optional services are confirmed in a written proposal before work begins.',
      paymentTermsAlgeria: 'Payment terms: 50% when the project starts and 50% on delivery.',
      paymentTermsInternational: 'Payment terms: 50% to start the project and 50% before launch. International transfer fees are paid by the client.',
      thirdPartyNote:
        'Important: Domain registration, hosting, paid subscriptions, and other third-party costs are optional add-ons and are paid by the client in advance before purchase. If you already own a domain or hosting account, we can use it. KERYTH LABS does not advance these expenses. Maintenance is optional and billed monthly under the agreed terms.',
      principlesTitle: 'How every engagement operates',
      principles: [
        {
          title: 'Direct engineering',
          description: 'You work directly with Aissa Mohammed and the studio engineering the system—no account-manager telephone game.',
        },
        {
          title: 'Honest scoping',
          description: 'We recommend the simplest dependable architecture that solves your problem rather than over-engineering.',
        },
        {
          title: 'Full ownership',
          description: 'Clean repositories, readable TypeScript, and documentation so your team owns what we build.',
        },
      ],
    },
    process: {
      label: 'Process',
      headingStart: 'From problem to',
      headingEmphasis: 'production',
      steps: [
        {
          num: '01',
          title: 'Discovery',
          description:
            'We map your operational goals, user workflows, constraints, and technical requirements before writing a line of code.',
        },
        {
          num: '02',
          title: 'Architecture and planning',
          description:
            'We define the system architecture, data structures, AI or integration boundaries, and a clear milestone plan.',
        },
        {
          num: '03',
          title: 'Design and development',
          description:
            'We build the interface and application logic iteratively, sharing live staging previews so you can test progress early.',
        },
        {
          num: '04',
          title: 'Launch and continuous improvement',
          description:
            'We verify performance, deploy cleanly to production, and stay available to refine workflows and expand capabilities.',
        },
      ],
    },
    faq: {
      label: 'Questions',
      headingStart: 'Frequently asked',
      headingEmphasis: 'questions',
      items: [
        {
          question: 'What kinds of projects does KERYTH LABS take on?',
          answer:
            'We build custom web applications, e-commerce platforms, internal business tools, workflow automations, digital products, and practical AI integrations. We focus on software that solves real operational or commercial problems.',
        },
        {
          question: 'Are you an AI chatbot agency?',
          answer:
            'No. While we engineer AI integrations and intelligent agents when they genuinely improve a workflow, our foundation is full-stack software engineering. Most effective AI systems rely on solid data pipelines, APIs, and dependable application architecture.',
        },
        {
          question: 'How do you scope and price a project?',
          answer:
            'Our website packages show starting prices to help you plan. Custom software, e-commerce platforms, and automation systems are scoped individually because their complexity and integrations vary. After discovery, we provide a written proposal outlining scope, technical approach, milestones, and commercial terms.',
        },
        {
          question: 'What technologies do you typically work with?',
          answer:
            'We primarily build modern web software with TypeScript, React, Next.js, Node.js, relational or document databases, REST/GraphQL APIs, and modern AI SDKs. Technology choices are always guided by maintainability and fit for your team.',
        },
        {
          question: 'How long does a typical project take?',
          answer:
            'Timelines depend directly on scope and readiness of content or integrations. A focused storefront or targeted internal tool moves faster than a multi-module SaaS platform. Realistic milestone estimates are always included in your proposal.',
        },
        {
          question: 'Do you work with clients outside Algeria?',
          answer:
            'Yes. KERYTH LABS is based in Algeria and collaborates remotely with local businesses and international teams in English, French, and Arabic.',
        },
        {
          question: 'How do we collaborate during development?',
          answer:
            'We work in clear milestones with shared staging deployments so you can review live progress on desktop and mobile, test workflows early, and provide direct feedback before launch.',
        },
      ],
    },
    contact: {
      label: 'Contact',
      headingStart: "Let's talk about",
      headingEmphasis: 'your project.',
      intro:
        'Share what you are looking to build or automate. Complete the enquiry brief below to structure your requirements clearly.',
      directContactLabel: 'Direct contact',
      emailLinkLabel: 'Email KERYTH LABS',
      whatsappLinkLabel: 'Message on WhatsApp',
      details: [
        { label: 'Studio', value: 'KERYTH LABS' },
        { label: 'Founder', value: 'Aissa Mohammed' },
        { label: 'Location', value: 'Algeria · Local and international clients' },
        { label: 'Languages', value: 'English · French · Arabic' },
      ],
      locationNote:
        'Your details stay in this browser while you prepare the brief. When you choose Send enquiry, the details are submitted to KERYTH LABS by email through Resend. Copying or downloading the brief does not send them.',
      form: {
        nameLabel: 'Your name',
        namePlaceholder: 'Full name',
        emailLabel: 'Your email',
        emailPlaceholder: 'you@company.com',
        companyLabel: 'Company or project name (optional)',
        companyPlaceholder: 'Organization or venture',
        projectTypeLabel: 'What are we building?',
        projectTypes: [
          { value: 'custom-software', label: 'Custom software' },
          { value: 'ecommerce', label: 'E-commerce storefront' },
          { value: 'ai-engineering', label: 'AI integration / intelligent agent' },
          { value: 'automation', label: 'Workflow automation / internal tool' },
          { value: 'digital-product', label: 'Digital product / SaaS' },
          { value: 'other', label: 'Other / advisory' },
        ],
        engagementLabel: 'Engagement model',
        engagementOptions: [
          { value: 'focused', label: 'Essential — Landing page' },
          { value: 'product', label: 'Signature — Business website' },
          { value: 'ongoing', label: 'Immersive — 3D experience' },
          { value: 'undecided', label: 'Not sure yet — let’s discuss' },
        ],
        messageLabel: 'Project brief & goals',
        messagePlaceholder:
          'Describe the problem you want to solve, key workflows, or target timeline...',
        consentText:
          'I agree that selecting Send enquiry sends these details to KERYTH LABS by email through Resend, as explained in the',
        consentLinkText: 'privacy notice',
        submitLabel: 'Prepare project brief',
        resetLabel: 'Clear form',
        validation: {
          nameRequired: 'Please enter your name.',
          emailRequired: 'Please enter a reply email address.',
          emailInvalid: 'Please enter a valid email address.',
          messageRequired: 'Please share a short summary of your project.',
          messageTooShort: 'Please write at least 15 characters so we have enough context.',
          consentRequired: 'Please tick the confirmation box before preparing your brief.',
        },
        preparedTitle: 'Your project brief is ready',
        preparedNotice:
          'Review your brief, then send it directly to KERYTH LABS. You can also open an email draft or continue via WhatsApp.',
        sendEmailButton: 'Send enquiry',
        retryButton: 'Try again',
        emailDraftButton: 'Open email draft',
        sendWhatsAppButton: 'Send via WhatsApp',
        sendingButton: 'Sending…',
        sendSuccessNotice: 'Your enquiry was submitted successfully. We will reply to the email address you provided.',
        sendErrorNotice: 'Your enquiry could not be submitted right now. Your brief is still available below—copy it, download it, or use another contact channel.',
        sendSetupNotice: 'Online email delivery is not configured yet. Your brief is still available; use the email draft or WhatsApp for now.',
        sendRateLimitNotice: 'Too many attempts have been made. Please wait a few minutes before sending another enquiry. Your brief is still available.',
        sendPayloadTooLargeNotice: 'This enquiry exceeds the server size limit. Edit the brief and shorten your message before sending it again.',
        sendValidationNotice: 'The server could not validate this enquiry. Return to the form and review the required fields before trying again.',
        copyButton: 'Copy enquiry brief',
        copiedButton: 'Copied to clipboard',
        downloadButton: 'Download .txt',
        editButton: 'Edit enquiry',
        briefLabels: {
          header: 'KERYTH LABS — PROJECT ENQUIRY BRIEF',
          name: 'Name',
          email: 'Reply email',
          company: 'Organization',
          notSpecified: 'Not specified',
          projectType: 'Project type',
          engagementModel: 'Engagement model',
          brief: 'Project brief',
        },
      },
    },
    footer: {
      wordmark: 'KERYTH LABS',
      directLabel: 'Direct contact',
      legalLabel: 'Legal',
      legalNotice: 'Legal notice',
      privacyPolicy: 'Privacy notice',
      copyright: '© 2026 KERYTH LABS · Founded by Aissa Mohammed · Algeria',
      backToTop: 'Back to top',
    },
    legalPages: {
      backHome: 'Back to KERYTH LABS',
      legalTitle: 'Legal Notice',
      legalUpdated: 'Updated 2026',
      legalSections: [
        {
          heading: 'Studio Identity',
          paragraphs: [
            'This website is published by KERYTH LABS, an independent software engineering studio founded and operated by Aissa Mohammed, based in Algeria.',
          ],
        },
        {
          heading: 'Intellectual Property',
          paragraphs: [
            'All original copy, visual design, layout architecture, code, and the KERYTH LABS wordmark and monogram presented on this site belong to KERYTH LABS unless explicitly noted otherwise.',
            'External client projects and independent products linked from the Selected Work section remain the property of their respective owners or KERYTH LABS as applicable.',
          ],
        },
        {
          heading: 'External Links',
          paragraphs: [
            'This site includes links to live client storefronts and independent digital products hosted externally. KERYTH LABS is not responsible for third-party infrastructure uptime or external privacy practices.',
          ],
        },
      ],
      privacyTitle: 'Privacy Notice',
      privacyUpdated: 'Updated 2026',
      privacySections: [
        {
          heading: 'Enquiry Submission and Email Delivery',
          paragraphs: [
            'The project enquiry form is prepared locally in your browser. When you choose Send enquiry, the submitted details are transmitted to KERYTH LABS through Resend, its transactional email provider. Copying or downloading the brief does not transmit it.',
            'Enquiry information is used to respond to your project request and is not sold or sent to advertising brokers.',
          ],
        },
        {
          heading: 'Essential Browser Storage',
          paragraphs: [
            'This website does not use invasive advertising trackers. Basic browser navigation preferences operate without collecting personal profiles.',
          ],
        },
        {
          heading: 'Questions',
          paragraphs: [
            'If you have questions regarding project confidentiality or data handling for an active software engagement, those terms are specified directly inside your written project proposal.',
          ],
        },
      ],
    },
  },
  fr: {
    lang: 'fr',
    meta: {
      title: 'KERYTH LABS — Studio indépendant d’ingénierie logicielle',
      description:
        'Studio indépendant d’ingénierie logicielle fondé par Aissa Mohammed en Algérie. Logiciels sur mesure, e-commerce, intégrations IA, automatisation et produits numériques.',
    },
    skipToContent: 'Aller au contenu',
    nav: {
      mainLabel: 'Navigation principale',
      work: 'Réalisations',
      about: 'À propos',
      services: 'Services',
      engagement: 'Collaboration',
      process: 'Méthode',
      contact: 'Contact',
      cta: 'Démarrer un projet',
      menu: 'Menu',
      close: 'Fermer',
      languageLabel: 'Langue',
    },
    hero: {
      eyebrow: 'KERYTH LABS — Studio indépendant d’ingénierie logicielle · Algérie',
      featuredKicker: 'Réalisation client récente',
      featuredTitle: 'Radia Store',
      featuredSub: 'Boutique en ligne',
      featuredUrl: 'https://radia-store.vercel.app/',
      headlineLine1: 'Des idées complexes.',
      headlineEmphasis: 'Transformées',
      headlineLine3: 'en réalité.',
      subtitle:
        'Nous concevons et développons des logiciels sur mesure, des produits numériques et des workflows intelligents qui aident les entreprises à mieux fonctionner et à avancer.',
      primaryCta: 'Découvrir nos travaux',
      secondaryCta: 'Démarrer un projet',
      scrollCue: 'Défiler',
      availability: 'Basé en Algérie · Clients locaux et internationaux',
    },
    marquee: {
      items: [
        'Logiciels sur mesure',
        'E-commerce',
        'Ingénierie IA',
        'Automatisation intelligente',
        'Produits numériques',
      ],
    },
    work: {
      label: 'Réalisations',
      headingStart: 'Projets',
      headingEmphasis: 'choisis',
      note: 'Boutiques clients et produits numériques indépendants conçus et développés de l’architecture jusqu’à la mise en production.',
      summaryLeftNum: '02',
      summaryLeftLabel: 'Boutiques clients',
      summaryLeftSub: 'Radia Store et ABC Store — architectures e-commerce conçues pour le commerce réel.',
      summaryRightNum: '02',
      summaryRightLabel: 'Produits indépendants',
      summaryRightSub: 'DzWire News et CryptoBrainNews — plateformes éditoriales et médias développées en studio.',
      projects: [
        {
          num: '01',
          classification: 'Projet client',
          isClient: true,
          kind: 'Boutique e-commerce',
          title: 'RADIA STORE',
          description:
            'Boutique de mode en ligne réalisée sur mesure pour un client commercial en Algérie. Structurée avec navigation par catégories, gestion des variantes, panier fluide et expérience multilingue adaptée à la livraison nationale.',
          capabilities: ['Projet client', 'Architecture e-commerce', 'Expérience multilingue'],
          url: 'https://radia-store.vercel.app/',
          ctaLabel: 'Visiter le site',
          image: '/projects/radia-store.png',
          imageAlt: 'Aperçu en direct de la boutique Radia Store',
          badgeText: 'Client',
        },
        {
          num: '02',
          classification: 'Projet client',
          isClient: true,
          kind: 'Boutique e-commerce',
          title: 'ABC STORE',
          description:
            'Plateforme e-commerce client dédiée à l’informatique, aux smartphones et aux accessoires. Conçue pour une navigation claire par gammes de produits, des fiches structurées et une consultation rapide sur mobile comme sur ordinateur.',
          capabilities: ['Projet client', 'Catalogue structuré', 'Commerce responsive'],
          url: 'https://abc-store-seven.vercel.app/',
          ctaLabel: 'Visiter le site',
          image: '/projects/abc-store.png',
          imageAlt: 'Aperçu en direct de la boutique ABC Store',
          badgeText: 'Client',
        },
        {
          num: '03',
          classification: 'Produit indépendant',
          isClient: false,
          kind: 'Plateforme d’actualités et de publication numérique',
          title: 'DZWIRE NEWS',
          description:
            'Plateforme indépendante de presse numérique et de publication éditoriale conçue par KERYTH LABS. Architecture multi-rubriques, bandeaux d’informations contextuelles, hiérarchie de lecture soignée et diffusion multilingue.',
          capabilities: ['Produit indépendant', 'Publication éditoriale', 'Plateforme multilingue'],
          url: 'https://dzwire-news.vercel.app/',
          ctaLabel: 'Voir le produit',
          image: '/projects/dzwire-news.png',
          imageAlt: 'Aperçu en direct de la plateforme DzWire News',
          badgeText: 'Indépendant',
        },
        {
          num: '04',
          classification: 'Projet indépendant / prototype',
          isClient: false,
          kind: 'Média numérique et actualité crypto',
          title: 'CRYPTOBRAINNEWS',
          description:
            'Prototype indépendant de média numérique explorant une mise en page éditoriale dense, des flux d’actualités structurés et une hiérarchie d’information adaptée à l’analyse des actifs numériques.',
          capabilities: ['Prototype indépendant', 'Interface média', 'Flux éditoriaux'],
          url: 'https://cryptobrainnews.vercel.app/',
          ctaLabel: 'Voir le prototype',
          image: '/projects/cryptobrainnews.png',
          imageAlt: 'Aperçu en direct de CryptoBrainNews',
          badgeText: 'Prototype',
        },
      ],
      bottomPrompt: 'Un défi opérationnel ou une idée de produit à concrétiser ?',
      bottomCta: 'Démarrer un projet',
      caseStudyCta: 'Lire l’étude de cas',
    },
    about: {
      label: 'À propos',
      headingStart: 'Derrière',
      headingEmphasis: 'KERYTH LABS',
      leadStart: 'KERYTH LABS est un studio indépendant d’ingénierie logicielle fondé par Aissa Mohammed en Algérie. ',
      leadMuted: 'Nous transformons des idées complexes et des défis opérationnels en logiciels utiles et fiables.',
      paragraphs: [
        'Nous ne sommes pas une agence limitée aux chatbots ni un studio de modèles génériques. Chaque système part d’un besoin concret : comment circulent vos données, comment travaillent vos équipes et ce que vos utilisateurs doivent accomplir sans friction.',
        'Des applications web sur mesure et boutiques e-commerce aux intégrations d’intelligence artificielle, agents intelligents et outils d’automatisation interne, notre démarche privilégie la résolution pragmatique et la rigueur technique.',
        'L’attention portée aux détails se ressent à chaque niveau : architecture de l’information lisible, interfaces réactives, code maintenable et performances constantes dans des conditions réelles.',
        'Que vous soyez une entreprise en Algérie ou une équipe internationale à distance, vous échangez directement avec le studio qui conçoit et développe votre solution.',
      ],
      facts: [
        { term: 'Fondateur', value: 'Aissa Mohammed' },
        { term: 'Implantation', value: 'Algérie · Collaboration à distance' },
        { term: 'Domaines', value: 'Logiciels, E-commerce, IA & Automatisation' },
        { term: 'Langues', value: 'Français, anglais & arabe' },
      ],
    },
    services: {
      label: 'Services',
      headingStart: 'Ce que nous',
      headingEmphasis: 'concevons',
      items: [
        {
          title: 'Ingénierie logicielle sur mesure',
          description:
            'Applications web dédiées, portails métiers et architectures logicielles pensées autour de vos règles opérationnelles.',
          projectType: 'custom-software',
        },
        {
          title: 'Développement e-commerce',
          description:
            'Boutiques en ligne soignées, catalogues structurés, parcours de commande fluides et expériences localisées.',
          projectType: 'ecommerce',
        },
        {
          title: 'Intégrations IA et agents intelligents',
          description:
            'Intégration raisonnée de modèles de langage, recherche documentaire, appels d’outils structurés et agents spécialisés.',
          projectType: 'ai-engineering',
        },
        {
          title: 'Automatisation et systèmes internes',
          description:
            'Tableaux de bord opérationnels, outils internes, orchestrations d’API et workflows automatisés pour supprimer les tâches répétitives.',
          projectType: 'automation',
        },
        {
          title: 'Développement de produits numériques',
          description:
            'Applications SaaS et plateformes numériques complètes, de la spécification initiale jusqu’au déploiement en production.',
          projectType: 'digital-product',
        },
      ],
    },
    engagement: {
      label: 'Tarifs',
      headingStart: 'Des forfaits clairs,',
      headingEmphasis: 'adaptés à vos objectifs.',
      note: 'Choisissez une formule de départ pour votre site. Le périmètre, les livrables et les délais sont définis ensemble avant le début du projet.',
      marketLabel: 'Afficher les tarifs pour',
      algeriaLabel: 'Algérie · DZD',
      internationalLabel: 'International · USD',
      plans: [
        {
          key: 'focused',
          category: 'Page d’atterrissage',
          name: 'Essential',
          priceAlgeria: 'À partir de 45 000 DZD',
          priceInternational: 'À partir de 450 $',
          summary: 'Livraison sous 7 jours',
          features: [
            'Design personnalisé d’une page',
            'Adapté aux mobiles, tablettes et ordinateurs',
            'Animations fluides',
            'Bouton WhatsApp et formulaire de contact',
            'Mise en ligne incluse',
            '2 séries de modifications',
          ],
          ctaLabel: 'Choisir Essential',
        },
        {
          key: 'product',
          category: 'Site vitrine',
          name: 'Signature',
          badge: 'Recommandé',
          featured: true,
          priceAlgeria: 'À partir de 95 000 DZD',
          priceInternational: 'À partir de 950 $',
          summary: 'Livraison sous 2 à 3 semaines',
          features: [
            'Jusqu’à 6 pages',
            'Design premium sur mesure',
            'Animations avancées',
            'Configuration de base pour le référencement Google',
            'Formulaire de contact et WhatsApp',
            'Statistiques de fréquentation',
            '3 séries de modifications',
          ],
          ctaLabel: 'Choisir Signature',
        },
        {
          key: 'ongoing',
          category: 'Expérience 3D',
          name: 'Immersive',
          priceAlgeria: 'À partir de 180 000 DZD',
          priceInternational: 'À partir de 1 800 $',
          summary: 'Livraison sous 3 à 5 semaines',
          features: [
            'Scène 3D personnalisée ou particules',
            'Animations déclenchées par le défilement',
            'Réagit au curseur et au toucher',
            'Optimisé pour les téléphones',
            'Tout ce qui est inclus dans Signature',
          ],
          ctaLabel: 'Choisir Immersive',
        },
      ],
      optionsTitle: 'Options & prestations complémentaires',
      options: [
        { term: 'Nom de domaine + hébergement, première année', valueAlgeria: '12 000 DZD', valueInternational: '100 $' },
        { term: 'Page supplémentaire', valueAlgeria: '8 000 DZD', valueInternational: '60 $' },
        { term: 'Langue supplémentaire', valueAlgeria: '15 000 DZD', valueInternational: '120 $' },
        { term: 'Maintenance et mises à jour', valueAlgeria: '5 000 DZD / mois', valueInternational: '40 $ / mois' },
        { term: 'Boutique en ligne', valueAlgeria: 'Sur devis, à partir de 150 000 DZD', valueInternational: 'Sur devis, à partir de 1 200 $' },
      ],
      termsNote:
        'Les tarifs affichés sont des prix de départ. La mise en ligne du site est incluse ; l’achat du nom de domaine et de l’hébergement reste une option financée par le client. Le périmètre, les livrables et les prestations complémentaires sont confirmés dans une proposition écrite avant le début du projet.',
      paymentTermsAlgeria: 'Modalités de paiement : 50 % au démarrage du projet et 50 % à la livraison.',
      paymentTermsInternational: 'Modalités de paiement : 50 % au démarrage du projet et 50 % avant la mise en ligne. Les frais de transfert international sont à la charge du client.',
      thirdPartyNote:
        'Important : le nom de domaine, l’hébergement, les abonnements payants et les autres frais de services tiers sont des options réglées à l’avance par le client avant tout achat. Si vous possédez déjà un domaine ou un compte d’hébergement, nous pouvons les utiliser. KERYTH LABS n’avance pas ces frais. La maintenance est facultative et facturée au mois, selon les modalités convenues.',
      principlesTitle: 'Nos principes de collaboration',
      principles: [
        {
          title: 'Interlocuteur direct',
          description: 'Vous échangez directement avec Aissa Mohammed et l’ingénierie en charge du projet, sans intermédiaire.',
        },
        {
          title: 'Cadrage honnête',
          description: 'Nous recommandons l’architecture la plus simple et robuste pour votre besoin réel, sans complexité superflue.',
        },
        {
          title: 'Maîtrise totale',
          description: 'Dépôts propres, TypeScript lisible et documentation claire pour que votre organisation reste pleinement propriétaire.',
        },
      ],
    },
    process: {
      label: 'Méthode',
      headingStart: 'De l’idée à la',
      headingEmphasis: 'production',
      steps: [
        {
          num: '01',
          title: 'Découverte',
          description:
            'Nous analysons vos objectifs opérationnels, vos processus existants, vos contraintes et vos priorités avant d’écrire la moindre ligne de code.',
        },
        {
          num: '02',
          title: 'Architecture et planification',
          description:
            'Nous définissons l’architecture logicielle, les modèles de données, les intégrations nécessaires et un plan de jalons réaliste.',
        },
        {
          num: '03',
          title: 'Design et développement',
          description:
            'Nous concevons et développons le système par itérations, avec des liens de prévisualisation pour valider l’avancement tôt.',
        },
        {
          num: '04',
          title: 'Lancement et amélioration continue',
          description:
            'Nous vérifions la qualité en conditions réelles, déployons proprement et accompagnons les évolutions futures.',
        },
      ],
    },
    faq: {
      label: 'Questions',
      headingStart: 'Questions',
      headingEmphasis: 'fréquentes',
      items: [
        {
          question: 'Quels types de projets KERYTH LABS réalise-t-il ?',
          answer:
            'Nous concevons des applications web sur mesure, des plateformes e-commerce, des outils internes, des automatisations métier, des produits numériques et des intégrations d’intelligence artificielle utiles à l’exploitation réelle.',
        },
        {
          question: 'Êtes-vous une agence spécialisée uniquement dans les chatbots ?',
          answer:
            'Non. Nous intégrons l’IA et les agents intelligents lorsqu’ils apportent une réelle valeur opérationnelle, mais notre cœur de métier reste l’ingénierie logicielle complète : architecture, données, interfaces et fiabilité.',
        },
        {
          question: 'Comment sont établies vos propositions et conditions ?',
          answer:
            'Nos formules de sites web affichent des prix de départ. Les logiciels sur mesure, boutiques e-commerce et automatisations sont cadrés individuellement, car leur complexité et leurs intégrations varient. Après un premier échange, nous fournissons une proposition écrite détaillant le périmètre, l’approche technique, les jalons et les conditions commerciales.',
        },
        {
          question: 'Quelles technologies utilisez-vous principalement ?',
          answer:
            'Nous travaillons principalement avec TypeScript, React, Next.js, Node.js, des bases de données relationnelles ou documentaires, des API modernes et les SDK IA adaptés. Chaque choix technique privilégie la pérennité et la maintenabilité.',
        },
        {
          question: 'Quels délais prévoir pour un projet ?',
          answer:
            'Les délais dépendent directement de l’étendue fonctionnelle, des intégrations tierces et de la disponibilité des contenus. Une estimation réaliste par jalons figure systématiquement dans la proposition.',
        },
        {
          question: 'Travaillez-vous avec des clients hors d’Algérie ?',
          answer:
            'Oui. Basé en Algérie, le studio collabore à distance avec des entreprises locales et des équipes internationales, en français, en anglais et en arabe.',
        },
        {
          question: 'Comment se déroule le suivi pendant le développement ?',
          answer:
            'Le projet avance par jalons clairs avec un environnement de prévisualisation accessible sur ordinateur et mobile afin de tester les fonctionnalités au fil de l’eau.',
        },
      ],
    },
    contact: {
      label: 'Contact',
      headingStart: 'Parlons de',
      headingEmphasis: 'votre projet.',
      intro:
        'Décrivez ce que vous souhaitez concevoir ou automatiser. Remplissez le formulaire ci-contre pour structurer votre demande.',
      directContactLabel: 'Contact direct',
      emailLinkLabel: 'Écrire à KERYTH LABS',
      whatsappLinkLabel: 'Écrire sur WhatsApp',
      details: [
        { label: 'Studio', value: 'KERYTH LABS' },
        { label: 'Fondateur', value: 'Aissa Mohammed' },
        { label: 'Localisation', value: 'Algérie · clientèle locale et internationale' },
        { label: 'Langues', value: 'Français · Anglais · Arabe' },
      ],
      locationNote:
        'Vos informations restent dans ce navigateur pendant la préparation de votre demande. Lorsque vous choisissez « Envoyer la demande », elles sont transmises à KERYTH LABS par e-mail via Resend. Copier ou télécharger le récapitulatif ne transmet aucune donnée.',
      form: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'Nom complet',
        emailLabel: 'Votre e-mail',
        emailPlaceholder: 'vous@entreprise.com',
        companyLabel: 'Entreprise ou nom du projet (optionnel)',
        companyPlaceholder: 'Organisation ou initiative',
        projectTypeLabel: 'Nature du projet',
        projectTypes: [
          { value: 'custom-software', label: 'Logiciel sur mesure' },
          { value: 'ecommerce', label: 'Boutique e-commerce' },
          { value: 'ai-engineering', label: 'Intégration IA / agent intelligent' },
          { value: 'automation', label: 'Automatisation / outil interne' },
          { value: 'digital-product', label: 'Produit numérique / SaaS' },
          { value: 'other', label: 'Autre / conseil technique' },
        ],
        engagementLabel: 'Format de collaboration',
        engagementOptions: [
          { value: 'focused', label: 'Essential — Page unique' },
          { value: 'product', label: 'Signature — Site vitrine' },
          { value: 'ongoing', label: 'Immersive — Expérience 3D' },
          { value: 'undecided', label: 'À définir ensemble' },
        ],
        messageLabel: 'Votre besoin en quelques lignes',
        messagePlaceholder:
          'Décrivez le problème à résoudre, les flux clés ou vos objectifs...',
        consentText:
          'J’accepte que le choix de « Envoyer la demande » transmette ces informations à KERYTH LABS par e-mail via Resend, conformément à la',
        consentLinkText: 'notice de confidentialité',
        submitLabel: 'Préparer la demande',
        resetLabel: 'Réinitialiser',
        validation: {
          nameRequired: 'Veuillez renseigner votre nom.',
          emailRequired: 'Veuillez renseigner votre adresse e-mail.',
          emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
          messageRequired: 'Veuillez décrire brièvement votre projet.',
          messageTooShort: 'Veuillez saisir au moins 15 caractères pour contextualiser votre besoin.',
          consentRequired: 'Veuillez cocher la confirmation avant de préparer votre demande.',
        },
        preparedTitle: 'Votre demande est prête',
        preparedNotice:
          'Vérifiez votre demande, puis envoyez-la directement à KERYTH LABS. Vous pouvez aussi ouvrir un e-mail prérempli ou continuer sur WhatsApp.',
        sendEmailButton: 'Envoyer la demande',
        retryButton: 'Réessayer',
        emailDraftButton: 'Ouvrir un e-mail prérempli',
        sendWhatsAppButton: 'Envoyer sur WhatsApp',
        sendingButton: 'Envoi en cours…',
        sendSuccessNotice: 'Votre demande a bien été transmise. Nous vous répondrons à l’adresse e-mail indiquée.',
        sendErrorNotice: 'Votre demande n’a pas pu être transmise pour le moment. Votre récapitulatif reste disponible pour être copié, téléchargé ou envoyé par un autre moyen.',
        sendSetupNotice: 'L’envoi d’e-mails n’est pas encore configuré. Vous pouvez utiliser l’e-mail prérempli ou WhatsApp pour le moment.',
        sendRateLimitNotice: 'Trop de tentatives ont été effectuées. Veuillez patienter quelques minutes avant de réessayer. Votre demande reste disponible.',
        sendPayloadTooLargeNotice: 'Cette demande dépasse la limite de taille du serveur. Modifiez-la et raccourcissez votre message avant de réessayer.',
        sendValidationNotice: 'Le serveur n’a pas pu valider cette demande. Revenez au formulaire et vérifiez les champs obligatoires avant de réessayer.',
        copyButton: 'Copier la demande',
        copiedButton: 'Copié dans le presse-papiers',
        downloadButton: 'Télécharger (.txt)',
        editButton: 'Modifier la demande',
        briefLabels: {
          header: 'KERYTH LABS — DEMANDE DE PROJET',
          name: 'Nom',
          email: 'E-mail de réponse',
          company: 'Organisation',
          notSpecified: 'Non précisé',
          projectType: 'Nature du projet',
          engagementModel: 'Format souhaité',
          brief: 'Description du besoin',
        },
      },
    },
    footer: {
      wordmark: 'KERYTH LABS',
      directLabel: 'Contact direct',
      legalLabel: 'Mentions',
      legalNotice: 'Mentions légales',
      privacyPolicy: 'Confidentialité',
      copyright: '© 2026 KERYTH LABS · Fondé par Aissa Mohammed · Algérie',
      backToTop: 'Haut de page',
    },
    legalPages: {
      backHome: 'Retour à KERYTH LABS',
      legalTitle: 'Mentions légales',
      legalUpdated: 'Mise à jour 2026',
      legalSections: [
        {
          heading: 'Éditeur du site',
          paragraphs: [
            'Ce site est publié par KERYTH LABS, studio indépendant d’ingénierie logicielle fondé et dirigé par Aissa Mohammed, basé en Algérie.',
          ],
        },
        {
          heading: 'Propriété intellectuelle',
          paragraphs: [
            'L’ensemble des textes originaux, la direction artistique, l’architecture d’interface, le code source ainsi que le logotype et le monogramme KERYTH LABS appartiennent au studio, sauf mention contraire.',
            'Les boutiques clients et produits indépendants présentés dans la section Réalisations demeurent la propriété de leurs détenteurs respectifs ou de KERYTH LABS selon le cas.',
          ],
        },
        {
          heading: 'Liens externes',
          paragraphs: [
            'Ce site contient des liens vers des réalisations hébergées sur des domaines externes. KERYTH LABS n’est pas responsable de la disponibilité ou des pratiques tierces de ces plateformes.',
          ],
        },
      ],
      privacyTitle: 'Notice de confidentialité',
      privacyUpdated: 'Mise à jour 2026',
      privacySections: [
        {
          heading: 'Envoi de votre demande et e-mail',
          paragraphs: [
            'Le formulaire de demande est préparé localement dans votre navigateur. Lorsque vous choisissez Envoyer la demande, les informations sont transmises à KERYTH LABS via Resend, son prestataire d’e-mail transactionnel. Copier ou télécharger le récapitulatif ne transmet aucune donnée.',
            'Les informations de demande servent à répondre à votre projet. Elles ne sont ni vendues ni transmises à des courtiers publicitaires.',
          ],
        },
        {
          heading: 'Stockage navigateur minimal',
          paragraphs: [
            'Ce site n’utilise pas de traceurs publicitaires intrusifs. La navigation s’effectue sans profilage personnel.',
          ],
        },
        {
          heading: 'Engagements de confidentialité',
          paragraphs: [
            'Les modalités précises de confidentialité liées à un projet logiciel actif sont définies directement dans la proposition écrite correspondante.',
          ],
        },
      ],
    },
  },
  ar: ARABIC_DICTIONARY,
};

export function getDictionary(locale: string): SiteDictionary {
  if (locale === 'fr') return DICTIONARY.fr;
  if (locale === 'ar') return DICTIONARY.ar;
  return DICTIONARY.en;
}
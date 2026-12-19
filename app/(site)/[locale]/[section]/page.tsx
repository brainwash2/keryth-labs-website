import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { AboutSection } from '@/components/AboutSection';
import { ContactPageClient } from '@/components/ContactPageClient';
import { PricingPageClient } from '@/components/PricingPageClient';
import { ServicesPageClient } from '@/components/ServicesPageClient';
import { StudioPageShell } from '@/components/StudioPageShell';
import { WorkIndexPage } from '@/components/WorkIndexPage';
import { ProcessSection } from '@/components/ProcessSection';
import { getDictionary } from '@/lib/i18n';
import type { EngagementModelKey, ProjectTypeKey } from '@/lib/enquiry';

const STUDIO_SECTIONS = ['work', 'services', 'pricing', 'about', 'contact'] as const;
type StudioSection = (typeof STUDIO_SECTIONS)[number];

const CUSTOM_ENGINEERING_TYPES: ProjectTypeKey[] = [
  'custom-software',
  'ai-engineering',
  'automation',
  'digital-product',
];

interface StudioRouteProps {
  params: Promise<{ locale: string; section: string }>;
  searchParams: Promise<{
    projectType?: string | string[];
    engagement?: string | string[];
  }>;
}

export function generateStaticParams() {
  return STUDIO_SECTIONS.map((section) => ({ section }));
}

export async function generateMetadata({ params }: StudioRouteProps): Promise<Metadata> {
  const { locale, section } = await params;
  if ((locale !== 'en' && locale !== 'fr' && locale !== 'ar') || !STUDIO_SECTIONS.includes(section as StudioSection)) return {};
  const dict = getDictionary(locale);
  const titles: Record<StudioSection, string> = {
    work: locale === 'fr' ? 'Réalisations' : locale === 'ar' ? 'الأعمال المختارة' : 'Selected work',
    services: locale === 'fr' ? 'Services logiciels' : locale === 'ar' ? 'الخدمات الهندسية' : 'Engineering services',
    pricing: locale === 'fr' ? 'Tarifs et accompagnement' : locale === 'ar' ? 'الأسعار والباقات' : 'Pricing and engagement',
    about: locale === 'fr' ? 'À propos' : locale === 'ar' ? 'من نحن' : 'About the studio',
    contact: locale === 'fr' ? 'Démarrer un projet' : locale === 'ar' ? 'ابدأ مشروعاً' : 'Start a project',
  };
  const descriptions: Record<StudioSection, string> = {
    work: dict.work.note,
    services: dict.meta.description,
    pricing: dict.engagement.note,
    about: dict.meta.description,
    contact: dict.contact.intro,
  };
  return {
    metadataBase: SITE_URL,
    title: `${titles[section as StudioSection]} — KERYTH LABS`,
    description: descriptions[section as StudioSection],
    alternates: {
      canonical: `/${locale}/${section}`,
      languages: {
        en: `/en/${section}`,
        fr: `/fr/${section}`,
        ar: `/ar/${section}`,
      },
    },
  };
}

export default async function StudioSectionRoute({ params, searchParams }: StudioRouteProps) {
  const [{ locale, section }, query] = await Promise.all([params, searchParams]);
  if ((locale !== 'en' && locale !== 'fr' && locale !== 'ar') || !STUDIO_SECTIONS.includes(section as StudioSection)) notFound();

  const dict = getDictionary(locale);
  const rawProjectType = Array.isArray(query.projectType) ? query.projectType[0] : query.projectType;
  const rawEngagement = Array.isArray(query.engagement) ? query.engagement[0] : query.engagement;
  const projectType = dict.contact.form.projectTypes.find((item) => item.value === rawProjectType)?.value ?? 'custom-software';
  const requestedEngagement = dict.contact.form.engagementOptions.find(
    (item) => item.value === rawEngagement
  )?.value;
  const engagementModel =
    requestedEngagement ??
    (CUSTOM_ENGINEERING_TYPES.includes(projectType) ? 'undecided' : 'focused');

  let content: ReactNode;
  switch (section as StudioSection) {
    case 'work':
      content = <WorkIndexPage dict={dict} />;
      break;
    case 'services':
      content = <div className="pt-4"><ServicesPageClient dict={dict} /></div>;
      break;
    case 'pricing':
      content = <div className="pt-4"><PricingPageClient dict={dict} /></div>;
      break;
    case 'about':
      content = (
        <div className="pt-4">
          <AboutSection dict={dict} headingLevel="h1" />
          <ProcessSection dict={dict} />
          <div className="wrap flex justify-end border-t border-[var(--line)] py-8">
            <Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 text-[13px] text-[var(--accent-soft)] hover:text-[var(--ink)]">
              <span>{locale === 'fr' ? 'Parlons de votre projet' : locale === 'ar' ? 'لنتحدث عن مشروعك' : 'Discuss your project'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      );
      break;
    case 'contact':
      content = (
        <div className="pt-4">
          <ContactPageClient
            key={`${projectType}-${engagementModel}`}
            dict={dict}
            initialProjectType={projectType as ProjectTypeKey}
            initialEngagementModel={engagementModel as EngagementModelKey}
          />
        </div>
      );
      break;
    default:
      notFound();
  }

  return <StudioPageShell dict={dict}>{content}</StudioPageShell>;
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyPage } from '@/components/CaseStudyPage';
import {
  getCaseStudy,
  getCaseStudyStaticParams,
} from '@/lib/case-studies';
import type { Locale } from '@/lib/enquiry';

interface CaseStudyRouteProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getCaseStudyStaticParams();
}

export async function generateMetadata({ params }: CaseStudyRouteProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (rawLocale !== 'en' && rawLocale !== 'fr') return {};

  const locale = rawLocale as Locale;
  const study = getCaseStudy(locale, slug);
  if (!study) return {};

  const title = `${study.title} — KERYTH LABS`;
  return {
    title,
    description: study.intro,
    alternates: {
      languages: {
        en: `/en/work/${slug}`,
        fr: `/fr/work/${slug}`,
      },
    },
    openGraph: {
      title,
      description: study.intro,
      type: 'article',
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
    },
  };
}

export default async function LocalizedCaseStudyRoute({ params }: CaseStudyRouteProps) {
  const { locale: rawLocale, slug } = await params;
  if (rawLocale !== 'en' && rawLocale !== 'fr') notFound();

  const locale = rawLocale as Locale;
  const study = getCaseStudy(locale, slug);
  if (!study) notFound();

  return <CaseStudyPage study={study} locale={locale} />;
}

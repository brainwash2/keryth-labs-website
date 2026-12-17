import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyPage } from '@/components/CaseStudyPage';
import { CASE_STUDIES, getCaseStudyBySlug } from '@/lib/case-studies';
import { getDictionary } from '@/lib/i18n';

interface CaseStudyRouteProps {
  params: Promise<{ locale: string; slug: string }>;
}

const VALID_LOCALES = ['en', 'fr'] as const;

export function generateStaticParams() {
  return VALID_LOCALES.flatMap((locale) =>
    CASE_STUDIES.map(({ slug }) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: CaseStudyRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== 'en' && locale !== 'fr') return {};

  const dict = getDictionary(locale);
  const entry = getCaseStudyBySlug(dict, slug);
  if (!entry) return {};

  return {
    title: `${entry.project.title} — KERYTH LABS`,
    description: entry.project.description,
    alternates: {
      languages: {
        en: `/en/work/${slug}`,
        fr: `/fr/work/${slug}`,
      },
    },
    openGraph: {
      title: `${entry.project.title} — KERYTH LABS`,
      description: entry.project.description,
      type: 'article',
      images: [{ url: entry.project.image, alt: entry.project.imageAlt }],
    },
  };
}

export default async function CaseStudyRoute({ params }: CaseStudyRouteProps) {
  const { locale, slug } = await params;
  if (locale !== 'en' && locale !== 'fr') notFound();

  const dict = getDictionary(locale);
  const entry = getCaseStudyBySlug(dict, slug);
  if (!entry) notFound();

  return <CaseStudyPage dict={dict} project={entry.project} slug={slug} />;
}

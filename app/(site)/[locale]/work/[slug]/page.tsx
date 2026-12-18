import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyPage } from '@/components/CaseStudyPage';
import { CASE_STUDIES, getCaseStudyBySlug } from '@/lib/case-studies';
import { getDictionary } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';

interface CaseStudyRouteProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') return {};

  const dict = getDictionary(locale);
  const entry = getCaseStudyBySlug(dict, slug);
  if (!entry) return {};

  return {
    metadataBase: SITE_URL,
    title: `${entry.project.title} — KERYTH LABS`,
    description: entry.project.description,
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: {
        en: `/en/work/${slug}`,
        fr: `/fr/work/${slug}`,
        ar: `/ar/work/${slug}`,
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
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') notFound();

  const dict = getDictionary(locale);
  const entry = getCaseStudyBySlug(dict, slug);
  if (!entry) notFound();

  return <CaseStudyPage dict={dict} project={entry.project} slug={entry.slug} />;
}

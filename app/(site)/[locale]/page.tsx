import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortfolioPage } from '@/components/PortfolioPage';
import { getDictionary } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/metadata';

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') {
    return {};
  }
  const dict = getDictionary(locale);
  return buildLocalizedMetadata({
    locale,
    routePath: '',
    title: dict.meta.title,
    description: dict.meta.description,
  });
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') {
    notFound();
  }

  const dict = getDictionary(locale);
  return <PortfolioPage dict={dict} />;
}

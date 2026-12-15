import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortfolioPage } from '@/components/PortfolioPage';
import { getDictionary } from '@/lib/i18n';

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

const VALID_LOCALES = ['en', 'fr'] as const;

export function generateStaticParams() {
  return VALID_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr') {
    return {};
  }
  const dict = getDictionary(locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: {
        en: '/en',
        fr: '/fr',
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: 'website',
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
    },
  };
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr') {
    notFound();
  }

  const dict = getDictionary(locale);
  return <PortfolioPage dict={dict} />;
}

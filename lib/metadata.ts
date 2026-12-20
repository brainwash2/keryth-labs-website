import type { Metadata } from 'next';
import type { Locale } from '@/lib/enquiry';
import { SITE_URL } from '@/lib/site';

const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  ar: 'ar_DZ',
};

interface LocalizedMetadataInput {
  locale: Locale;
  /** Path relative to the locale root; use an empty string for the homepage. */
  routePath: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt: string;
  };
}

export function buildLocalizedMetadata({
  locale,
  routePath,
  title,
  description,
  ogType = 'website',
  image = {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'KERYTH LABS — Independent software engineering studio',
  },
}: LocalizedMetadataInput): Metadata {
  return {
    metadataBase: SITE_URL,
    title,
    description,
    alternates: {
      canonical: `/${locale}${routePath}`,
      languages: {
        en: `/en${routePath}`,
        fr: `/fr${routePath}`,
        ar: `/ar${routePath}`,
        'x-default': `/en${routePath}`,
      },
    },
    openGraph: {
      title,
      description,
      type: ogType,
      locale: OG_LOCALE[locale],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}

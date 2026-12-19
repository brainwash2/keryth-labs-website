import type { MetadataRoute } from 'next';
import { CASE_STUDIES } from '@/lib/case-studies';
import { SITE_URL } from '@/lib/site';

const LOCALES = ['en', 'fr', 'ar'] as const;

const STATIC_ROUTES = [
  { path: '', priority: 1, changeFrequency: 'weekly' as const },
  { path: '/work', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/services', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/pricing', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/legal', priority: 0.2, changeFrequency: 'yearly' as const },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' as const },
] as const;

function localizedAlternates(path: string) {
  return {
    languages: {
      en: new URL(`/en${path}`, SITE_URL).toString(),
      fr: new URL(`/fr${path}`, SITE_URL).toString(),
      ar: new URL(`/ar${path}`, SITE_URL).toString(),
      'x-default': new URL(`/en${path}`, SITE_URL).toString(),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = LOCALES.flatMap((locale) =>
    STATIC_ROUTES.map((route) => ({
      url: new URL(`/${locale}${route.path}`, SITE_URL).toString(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: localizedAlternates(route.path),
    }))
  );

  const caseStudyPages = LOCALES.flatMap((locale) =>
    CASE_STUDIES.map(({ slug }) => ({
      url: new URL(`/${locale}/work/${slug}`, SITE_URL).toString(),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
      alternates: localizedAlternates(`/work/${slug}`),
    }))
  );

  return [...staticPages, ...caseStudyPages];
}

import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { getDictionary } from '@/lib/i18n';

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: SITE_URL,
    title: `${dict.legalPages.privacyTitle} — KERYTH LABS`,
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: { en: '/en/privacy', fr: '/fr/privacy', ar: '/ar/privacy' },
    },
  };
}

export default async function PrivacyNoticePage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') {
    notFound();
  }

  const dict = getDictionary(locale);
  const altLocale = locale === 'en' ? 'fr' : locale === 'fr' ? 'ar' : 'en';
  const altLabel = locale === 'en' ? 'Français' : locale === 'fr' ? 'العربية' : 'English';

  return (
    <div className="min-h-screen relative z-[2] wrap py-10 md:py-16">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--line)]">
        <Link href={`/${locale}`} aria-label="KERYTH LABS">
          <BrandMark />
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href={`/${altLocale}/privacy`}
            className="text-[13px] text-[var(--accent-soft)] hover:text-[var(--ink)] transition-colors"
          >
            {altLabel}
          </Link>
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-[14px] text-[var(--ink)] hover:text-[var(--accent-soft)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{dict.legalPages.backHome}</span>
          </Link>
        </div>
      </header>

      <main className="max-w-[78ch] pt-14 pb-20">
        <span className="studio-label">{dict.legalPages.privacyUpdated}</span>
        <h1 className="h-sec mt-4 mb-12">{dict.legalPages.privacyTitle}</h1>

        <div className="flex flex-col gap-8">
          {dict.legalPages.privacySections.map((sec) => (
            <section
              key={sec.heading}
              className="glass-surface rounded-[var(--r-g)] p-6 md:p-8 border border-transparent"
            >
              <h2 className="font-display font-normal text-[26px] text-[var(--ink)] mt-0 mb-3">
                {sec.heading}
              </h2>
              <div className="flex flex-col gap-3 text-[15px] leading-[1.7] text-[var(--silver)]">
                {sec.paragraphs.map((p) => (
                  <p key={p} className="m-0">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

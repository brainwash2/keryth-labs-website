import type { Metadata } from 'next';
import { buildLocalizedMetadata } from '@/lib/metadata';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { getDictionary } from '@/lib/i18n';
import { BidiText } from '@/components/BidiText';

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') return {};
  const dict = getDictionary(locale);
  return buildLocalizedMetadata({
    locale,
    routePath: '/privacy',
    title: `${dict.legalPages.privacyTitle} — KERYTH LABS`,
    description: dict.meta.description,
  });
}

export default async function PrivacyNoticePage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') {
    notFound();
  }

  const dict = getDictionary(locale);
  return (
    <div className="min-h-screen relative z-[2] wrap py-10 md:py-16">
      <a href="#main" className="skip-link">
        {dict.skipToContent}
      </a>
      <header className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--line)]">
        <Link href={`/${locale}`} aria-label="KERYTH LABS">
          <BrandMark />
        </Link>

        <div className="flex flex-wrap items-center gap-4">
          <nav
            dir="ltr"
            aria-label={dict.nav.languageLabel}
            className="glass-surface inline-flex items-center gap-1 rounded-full border border-transparent p-1"
          >
            {(['en', 'fr', 'ar'] as const).map((language) => (
              <Link
                key={language}
                href={`/${language}/privacy`}
                hrefLang={language}
                lang={language}
                aria-current={locale === language ? 'page' : undefined}
                className={`rounded-full px-2.5 py-1.5 font-mono-code text-[10px] leading-none transition-colors ${
                  locale === language
                    ? 'bg-[var(--accent)] text-[var(--black)]'
                    : 'text-[var(--silver)] hover:text-[var(--ink)]'
                }`}
              >
                {language.toUpperCase()}
              </Link>
            ))}
          </nav>
          <nav aria-label={dict.nav.mainLabel}>
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2 text-[14px] text-[var(--ink)] transition-colors hover:text-[var(--accent-soft)]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span><BidiText locale={dict.lang} value={dict.legalPages.backHome} /></span>
            </Link>
          </nav>
        </div>
      </header>

      <main id="main" lang={dict.lang} dir={dict.lang === 'ar' ? 'rtl' : 'ltr'} className="max-w-[78ch] pt-14 pb-20">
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
                    <BidiText locale={dict.lang} value={p} />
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

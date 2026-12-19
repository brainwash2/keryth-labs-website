import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ContactPageClient } from '@/components/ContactPageClient';
import { StudioPageShell } from '@/components/StudioPageShell';
import { getDictionary } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';

interface ContactRouteProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ContactRouteProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') return {};

  const dict = getDictionary(locale);
  const title = locale === 'fr' ? 'Démarrer un projet' : locale === 'ar' ? 'ابدأ مشروعاً' : 'Start a project';

  return {
    metadataBase: SITE_URL,
    title: `${title} — KERYTH LABS`,
    description: dict.contact.intro,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        en: '/en/contact',
        fr: '/fr/contact',
        ar: '/ar/contact',
      },
    },
  };
}

function ContactPageFallback({ locale }: { locale: string }) {
  const label = locale === 'fr' ? 'Chargement du formulaire de contact' : locale === 'ar' ? 'جارٍ تحميل نموذج التواصل' : 'Loading contact form';

  return (
    <div className="wrap pt-4" role="status" aria-label={label} aria-busy="true">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="min-h-[62vh] animate-pulse">
        <div className="h-3 w-32 rounded bg-[var(--line)]" />
        <div className="mt-8 h-12 max-w-2xl rounded bg-[var(--line)]" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="h-14 rounded border border-[var(--line)]" />
          <div className="h-14 rounded border border-[var(--line)]" />
          <div className="h-14 rounded border border-[var(--line)]" />
          <div className="h-14 rounded border border-[var(--line)]" />
          <div className="h-40 rounded border border-[var(--line)] sm:col-span-2" />
        </div>
      </div>
    </div>
  );
}

export default async function ContactRoute({ params }: ContactRouteProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') notFound();

  const dict = getDictionary(locale);

  return (
    <StudioPageShell dict={dict}>
      <div className="pt-4">
        <Suspense fallback={<ContactPageFallback locale={locale} />}>
          <ContactPageClient dict={dict} />
        </Suspense>
      </div>
    </StudioPageShell>
  );
}

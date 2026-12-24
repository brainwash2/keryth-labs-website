import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Mail, MessageCircle } from 'lucide-react';
import { ContactPageClient } from '@/components/ContactPageClient';
import { StudioPageShell } from '@/components/StudioPageShell';
import { BUSINESS_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/lib/contact';
import { getDictionary } from '@/lib/i18n';
import { buildLocalizedMetadata } from '@/lib/metadata';

interface ContactRouteProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ContactRouteProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') return {};

  const dict = getDictionary(locale);
  const title = locale === 'fr' ? 'Démarrer un projet' : locale === 'ar' ? 'ابدأ مشروعاً' : 'Start a project';

  return buildLocalizedMetadata({
    locale,
    routePath: '/contact',
    title: `${title} — KERYTH LABS`,
    description: dict.contact.intro,
  });
}

function ContactFormFallback({ locale }: { locale: string }) {
  const label = locale === 'fr' ? 'Chargement du formulaire de contact' : locale === 'ar' ? 'جارٍ تحميل نموذج التواصل' : 'Loading contact form';

  return (
    <div
      className="glass-surface rounded-[var(--r-g)] border border-transparent p-[clamp(24px,3.2vw,44px)]"
      role="status"
      aria-label={label}
      aria-busy="true"
    >
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="animate-pulse">
        <div className="h-3 w-32 rounded bg-[var(--line)]" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="h-14 rounded border border-[var(--line)]" />
          <div className="h-14 rounded border border-[var(--line)]" />
          <div className="h-14 rounded border border-[var(--line)] sm:col-span-2" />
          <div className="h-40 rounded border border-[var(--line)] sm:col-span-2" />
          <div className="h-12 w-44 rounded-full bg-[var(--line)]" />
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
        <section id="contact" data-shape="0" className="sec wrap">
          <div className="sec-head">
            <span className="sec-head-label studio-label">{dict.contact.label}</span>
            <h1 className="h-sec">
              <span>{dict.contact.headingStart} </span>
              <em>{dict.contact.headingEmphasis}</em>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-7 min-w-0">
              <p className="m-0 text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-[var(--ink)] max-w-[44ch]">
                {dict.contact.intro}
              </p>

              <dl className="m-0 border-t border-[var(--line)]">
                {dict.contact.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex flex-wrap items-baseline justify-between gap-3 py-4 border-b border-[var(--line)]"
                  >
                    <dt className="studio-label text-[var(--gray)]">{detail.label}</dt>
                    <dd className="m-0 text-[15px] text-[var(--ink)]">{detail.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-5">
                <span className="studio-label text-[var(--gray)]">{dict.contact.directContactLabel}</span>
                {BUSINESS_EMAIL && (
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="group inline-flex flex-wrap items-center gap-3 text-[var(--ink)] transition-colors hover:text-white"
                  >
                    <Mail className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
                    <span className="text-[14px]">{dict.contact.emailLinkLabel}</span>
                    <span className="ms-auto break-all text-[13px] text-[var(--silver)] group-hover:text-[var(--ink)]">
                      <bdi dir="ltr">{BUSINESS_EMAIL}</bdi>
                    </span>
                  </a>
                )}
                {WHATSAPP_NUMBER && (
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex flex-wrap items-center gap-3 text-[var(--ink)] transition-colors hover:text-white"
                  >
                    <MessageCircle className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
                    <span className="text-[14px]">{dict.contact.whatsappLinkLabel}</span>
                    <span className="ms-auto text-[13px] text-[var(--silver)] group-hover:text-[var(--ink)]">
                      <bdi dir="ltr" className="tabular-nums">{WHATSAPP_DISPLAY}</bdi>
                    </span>
                  </a>
                )}
              </div>

              <div className="glass-surface rounded-[18px] p-5 border border-transparent">
                <p className="m-0 text-[13.5px] leading-[1.6] text-[var(--silver)]">
                  {dict.contact.locationNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <Suspense fallback={<ContactFormFallback locale={locale} />}>
                <ContactPageClient dict={dict} />
              </Suspense>
            </div>
          </div>
        </section>
      </div>
    </StudioPageShell>
  );
}

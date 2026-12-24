import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { CASE_STUDIES, type CaseStudySlug } from '@/lib/case-studies';
import { getCaseStudyDetail } from '@/lib/case-study-details';
import type { SiteDictionary } from '@/lib/i18n';
import { BidiText } from '@/components/BidiText';

type WorkProject = SiteDictionary['work']['projects'][number];

interface CaseStudyPageProps {
  dict: SiteDictionary;
  project: WorkProject;
  slug: CaseStudySlug;
}

export function CaseStudyPage({ dict, project, slug }: CaseStudyPageProps) {
  const localeLabels = {
    ar: {
      back: 'الأعمال المختارة',
      project: 'مشروع',
      overview: 'نظرة عامة',
      engineering: 'البنية التقنية ومسارات العمل',
      foundation: 'الأساس التقني',
      projectType: 'نوع المشروع',
      ownership: 'صفة المشروع',
      client: 'مشروع عميل',
      independent: 'منتج مستقل',
      openProject: project.ctaLabel,
      next: 'المشروع التالي',
      contactTitle: 'هل لديك تحدٍ مشابه تريد تحويله إلى حل؟',
      contactCta: 'ناقش مشروعك معنا',
      home: 'KERYTH LABS',
      legal: 'الإشعار القانوني',
      privacy: 'إشعار الخصوصية',
    },
    fr: {
      back: 'Réalisations',
      project: 'Projet',
      overview: 'Vue d’ensemble',
      engineering: 'Architecture et flux',
      foundation: 'Base technique',
      projectType: 'Type de projet',
      ownership: 'Statut',
      client: 'Projet client',
      independent: 'Produit indépendant',
      openProject: project.ctaLabel,
      next: 'Projet suivant',
      contactTitle: 'Un projet similaire à concrétiser ?',
      contactCta: 'Parlons de votre projet',
      home: 'KERYTH LABS',
      legal: 'Mentions légales',
      privacy: 'Confidentialité',
    },
    en: {
      back: 'Selected work',
      project: 'Project',
      overview: 'Overview',
      engineering: 'Architecture and workflows',
      foundation: 'Technical foundation',
      projectType: 'Project type',
      ownership: 'Engagement',
      client: 'Client project',
      independent: 'Independent product',
      openProject: project.ctaLabel,
      next: 'Next project',
      contactTitle: 'A similar challenge to solve?',
      contactCta: 'Discuss your project',
      home: 'KERYTH LABS',
      legal: 'Legal notice',
      privacy: 'Privacy notice',
    },
  }[dict.lang];
  const preserveScreenshot = project.num === '02' || project.num === '03';
  const labels = localeLabels;

  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === slug);
  const nextDefinition = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];
  const nextProject = dict.work.projects.find((item) => item.num === nextDefinition.projectNum);
  const detail = getCaseStudyDetail(dict.lang, slug);

  return (
    <div className="min-h-screen">
      <a href="#main" className="skip-link">
        {dict.skipToContent}
      </a>
      <header className="wrap border-b border-[var(--line)]">
        <div className="flex min-h-[76px] flex-wrap items-center justify-between gap-4 py-4">
          <Link href={`/${dict.lang}`} aria-label="KERYTH LABS home" className="shrink-0">
            <BrandMark />
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            <nav aria-label={dict.nav.mainLabel}>
              <Link href={`/${dict.lang}#work`} className="text-[12px] text-[var(--silver)] transition-colors hover:text-[var(--ink)] sm:text-[13px]">
                {labels.back}
              </Link>
            </nav>
            <nav
              dir="ltr"
              aria-label={dict.nav.languageLabel}
              className="glass-surface inline-flex items-center gap-1 rounded-full border border-transparent p-1"
            >
              {(['en', 'fr', 'ar'] as const).map((locale) => (
                <Link
                  key={locale}
                  href={`/${locale}/work/${slug}`}
                  hrefLang={locale}
                  lang={locale}
                  aria-current={dict.lang === locale ? 'page' : undefined}
                  className={`rounded-full px-2.5 py-1.5 font-mono-code text-[10px] leading-none transition-colors ${
                    dict.lang === locale
                      ? 'bg-[var(--accent)] text-[var(--black)]'
                      : 'text-[var(--silver)] hover:text-[var(--ink)]'
                  }`}
                >
                  {locale.toUpperCase()}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main id="main" lang={dict.lang} dir={dict.lang === 'ar' ? 'rtl' : 'ltr'} className="wrap pb-20">
        <div className="pt-7">
          <Link
            href={`/${dict.lang}#work`}
            className="inline-flex items-center gap-2 text-[13px] text-[var(--silver)] transition-colors hover:text-[var(--accent-soft)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{labels.back}</span>
          </Link>
        </div>

        <section className="grid grid-cols-1 items-end gap-7 pb-9 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-12 lg:pt-16">
          <div className="min-w-0 lg:col-span-8">
            <span className="studio-label"><BidiText locale={dict.lang} value={project.classification} /> · {labels.project} {project.num}</span>
            <h1 className="mt-4 mb-0 max-w-full break-words font-display text-[clamp(42px,8vw,112px)] font-normal leading-[0.94] tracking-[-0.035em] text-[var(--ink)]">
              <BidiText locale={dict.lang} value={project.title} />
            </h1>
            <p className="mt-4 mb-0 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--gray)]">
              <BidiText locale={dict.lang} value={project.kind} />
            </p>
          </div>

          <p className="m-0 text-[16px] leading-[1.7] text-[var(--silver)] lg:col-span-4">
            <BidiText locale={dict.lang} value={project.description} />
          </p>
        </section>

        <div data-testid="case-study-media-frame" className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--r-g)] border border-[var(--line-2)] bg-[var(--coal)]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            preload
            sizes="(max-width: 768px) 100vw, 92vw"
            data-testid="case-study-media-image"
            className={preserveScreenshot ? 'object-contain object-center' : 'object-cover object-top'}
          />
        </div>

        <section className="grid grid-cols-1 gap-10 border-b border-[var(--line)] py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-5">
            <span className="studio-label">{labels.overview}</span>
            <h2 className="mt-3 mb-4 max-w-[14ch] font-display text-[clamp(30px,4vw,52px)] font-normal leading-[1.05] text-[var(--ink)]">
              <BidiText locale={dict.lang} value={project.title} />
            </h2>
            <p className="m-0 max-w-[54ch] text-[15px] leading-[1.75] text-[var(--silver)]">
              <BidiText locale={dict.lang} value={detail.overview} />
            </p>
          </div>

          <div className="lg:col-span-7">
            <dl className="grid grid-cols-1 gap-4 border-y border-[var(--line)] py-5 sm:grid-cols-2">
              <div>
                <dt className="studio-label">{labels.projectType}</dt>
                <dd className="mt-2 mb-0 text-[14px] text-[var(--ink)]"><BidiText locale={dict.lang} value={project.kind} /></dd>
              </div>
              <div>
                <dt className="studio-label">{labels.ownership}</dt>
                <dd className="mt-2 mb-0 text-[14px] text-[var(--ink)]">
                  {project.isClient ? labels.client : labels.independent}
                </dd>
              </div>
            </dl>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="k-btn k-btn-solid mt-7"
            >
              <span>{labels.openProject}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          data-testid="case-study-engineering"
          className="grid grid-cols-1 gap-10 border-b border-[var(--line)] py-12 lg:grid-cols-12 lg:py-16"
          aria-labelledby="engineering-detail-title"
        >
          <div className="lg:col-span-3">
            <h2 id="engineering-detail-title" className="m-0 max-w-[12ch] font-display text-[clamp(30px,3.6vw,46px)] font-normal leading-[1.08] text-[var(--ink)]">
              {labels.engineering}
            </h2>
          </div>

          <div className="lg:col-span-9">
            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {detail.workflows.map((workflow, index) => (
                <article key={workflow.title} className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-8">
                  <div>
                    <span className="font-mono-code text-[10px] tracking-[0.14em] text-[var(--accent-soft)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2 mb-2 font-display text-[clamp(23px,2.3vw,30px)] font-normal leading-[1.12] text-[var(--ink)]">
                      <BidiText locale={dict.lang} value={workflow.title} />
                    </h3>
                    <p className="m-0 text-[14px] leading-[1.7] text-[var(--silver)]">
                      <BidiText locale={dict.lang} value={workflow.description} />
                    </p>
                  </div>
                  <ul className="m-0 flex list-none flex-col gap-2 self-center p-0">
                    {workflow.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[var(--ink)]">
                        <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span><BidiText locale={dict.lang} value={point} /></span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <span className="studio-label">{labels.foundation}</span>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {detail.technicalFoundation.map((technology) => (
                  <li key={technology} data-testid="case-study-stack-item" className="rounded-full border border-[var(--line-2)] bg-white/[0.025] px-3 py-1.5 font-mono-code text-[11px] text-[var(--silver)]">
                    <BidiText locale={dict.lang} value={technology} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 items-center gap-6 border-b border-[var(--line)] py-10 sm:grid-cols-2">
          <div>
            <span className="studio-label">{labels.next}</span>
            <h2 className="mt-2 mb-0 font-display text-[clamp(28px,3.5vw,44px)] font-normal text-[var(--ink)]">
              {nextProject ? <BidiText locale={dict.lang} value={nextProject.title} /> : null}
            </h2>
          </div>
          <div className="sm:justify-self-end">
            <Link href={`/${dict.lang}/work/${nextDefinition.slug}`} className="k-btn k-btn-ghost glass-surface">
              <span>{nextProject ? <BidiText locale={dict.lang} value={nextProject.title} /> : null}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="glass-surface mt-10 flex flex-col items-start justify-between gap-6 rounded-[var(--r-g)] border border-transparent p-7 sm:flex-row sm:items-center sm:p-10">
          <h2 className="m-0 max-w-[18ch] font-display text-[clamp(28px,3.4vw,46px)] font-normal leading-[1.08] text-[var(--ink)]">
            {labels.contactTitle}
          </h2>
          <Link href={`/${dict.lang}#contact`} className="k-btn k-btn-solid shrink-0">
            <span>{labels.contactCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </main>

      <footer className="wrap border-t border-[var(--line)] py-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <Link href={`/${dict.lang}`} className="self-start">
            <BrandMark compact />
          </Link>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[var(--silver)]">
            <Link href={`/${dict.lang}/legal`} className="hover:text-[var(--ink)]">{labels.legal}</Link>
            <Link href={`/${dict.lang}/privacy`} className="hover:text-[var(--ink)]">{labels.privacy}</Link>
            <Link href={`/${dict.lang}#work`} className="hover:text-[var(--ink)]">{labels.back}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

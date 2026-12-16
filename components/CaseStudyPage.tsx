import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/lib/enquiry';
import type { CaseStudy } from '@/lib/case-studies';
import { BrandMark } from './BrandMark';

interface CaseStudyPageProps {
  study: CaseStudy;
  locale: Locale;
}

export function CaseStudyPage({ study, locale }: CaseStudyPageProps) {
  const otherLocale = locale === 'en' ? 'fr' : 'en';

  return (
    <div className="case-study-page">
      <header className="case-study-header wrap">
        <Link href={`/${locale}`} aria-label="KERYTH LABS home" className="shrink-0">
          <BrandMark />
        </Link>

        <nav aria-label={locale === 'fr' ? 'Navigation du projet' : 'Project navigation'}>
          <Link href={`/${locale}#work`} aria-label={study.backToWorkLabel} className="case-study-nav-link">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{study.backToWorkLabel}</span>
          </Link>
          <Link href={`/${otherLocale}/work/${study.slug}`} hrefLang={otherLocale} className="case-study-locale-link">
            {study.localeSwitchLabel}
          </Link>
        </nav>
      </header>

      <main id="main">
        <section className="case-study-hero wrap">
          <div className="case-study-eyebrow">
            <span>{study.classification}</span>
            <span aria-hidden="true">/</span>
            <span>{study.category}</span>
          </div>

          <h1 className="case-study-title">{study.headline}</h1>
          <p className="case-study-intro">{study.intro}</p>

          <div className="case-study-actions">
            <a href={study.url} target="_blank" rel="noopener noreferrer" className="k-btn k-btn-solid">
              <span>{study.urlLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link href={`/${locale}#contact`} className="case-study-text-link">
              <span>{study.startProjectLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="case-study-media wrap" aria-label={study.title}>
          <Image
            src={study.image}
            alt={study.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 92vw"
            className="object-cover object-top"
          />
          <span className="case-study-media-index" aria-hidden="true">
            KERYTH LABS · {study.title}
          </span>
        </section>

        <section className="case-study-content wrap">
          <div className="case-study-overview">
            <span className="studio-label">{study.overviewLabel}</span>
            <p>{study.summary}</p>
          </div>

          <div className="case-study-sections">
            <div className="case-study-sections-heading">
              <span className="studio-label">{study.sectionsLabel}</span>
              <span className="case-study-section-rule" aria-hidden="true" />
            </div>

            {study.sections.map((section, index) => (
              <article className="case-study-section" key={section.title}>
                <span className="case-study-section-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="case-study-section-copy">
                  <h2>{section.title}</h2>
                  <p>{section.description}</p>
                  <ul>
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="case-study-end wrap">
          <div>
            <span className="studio-label">{study.classification}</span>
            <h2>{study.title}</h2>
            <p>{study.footerNote}</p>
          </div>
          <div className="case-study-end-actions">
            <Link href={`/${locale}#work`} className="case-study-text-link">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{study.backToWorkLabel}</span>
            </Link>
            <Link href={`/${locale}#contact`} className="k-btn k-btn-solid">
              <span>{study.startProjectLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="case-study-footer wrap">
        <span>© 2026 KERYTH LABS · Algeria</span>
        <div>
          <Link href={`/${locale}/legal`}>{locale === 'fr' ? 'Mentions légales' : 'Legal notice'}</Link>
          <Link href={`/${locale}/privacy`}>{locale === 'fr' ? 'Confidentialité' : 'Privacy notice'}</Link>
        </div>
      </footer>
    </div>
  );
}

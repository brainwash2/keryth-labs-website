import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n';
import { BidiText } from '@/components/BidiText';
import { getCaseStudyByProjectNum } from '@/lib/case-studies';

interface WorkIndexPageProps {
  dict: SiteDictionary;
}

export function WorkIndexPage({ dict }: WorkIndexPageProps) {
  return (
    <section id="work" className="sec wrap">
      <div className="sec-head">
        <span className="sec-head-label studio-label">{dict.work.label}</span>
        <h1 className="h-sec">
          <span>{dict.work.headingStart} </span>
          <em>{dict.work.headingEmphasis}</em>
        </h1>
        <p className="sec-head-note text-[15.5px] leading-[1.6]"><BidiText locale={dict.lang} value={dict.work.note} /></p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--line)] mb-8">
        <span className="studio-label text-[var(--silver)]">
          {dict.lang === 'fr' ? '04 PROJETS SÉLECTIONNÉS' : dict.lang === 'ar' ? '04 مشاريع مختارة' : '04 SELECTED PROJECTS'}
        </span>
        <Link
          href={`/${dict.lang}/contact`}
          className="inline-flex items-center gap-2 text-[13px] text-[var(--accent-soft)] hover:text-[var(--ink)] transition-colors"
        >
          <span>{dict.lang === 'fr' ? 'Démarrer un projet' : dict.lang === 'ar' ? 'ابدأ مشروعاً' : 'Start a project'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-col gap-[clamp(58px,8vw,112px)]">
        {dict.work.projects.map((project, index) => {
          const caseStudy = getCaseStudyByProjectNum(project.num);
          const reversed = index % 2 === 1;
          const preserveScreenshot = project.num === '02' || project.num === '03';
          return (
            <article
              key={project.num}
              id={`project-${project.num}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
            >
              {caseStudy && (
                <Link
                  href={`/${dict.lang}/work/${caseStudy.slug}`}
                  aria-label={`${dict.work.caseStudyCta}: ${project.title}`}
                  data-testid="case-study-link"
                  className={`group relative block aspect-[16/10] overflow-hidden rounded-[var(--r-g)] border border-[var(--line-2)] bg-[var(--coal)] min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-soft)] lg:col-span-7 ${
                    reversed ? 'lg:col-start-6 lg:order-2' : 'lg:col-start-1'
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 64vw"
                    data-testid="project-media-image"
                    className={preserveScreenshot ? 'object-contain object-center' : 'object-cover object-top'}
                  />
                  <span className="absolute bottom-4 start-4 rounded-full border border-white/20 bg-[rgba(23,25,29,0.82)] px-3 py-2 font-mono-code text-[10px] tracking-[0.12em] text-[var(--limestone)] backdrop-blur">
                    {project.num} / 04
                  </span>
                  <span className="absolute bottom-4 end-4 rounded-full border border-white/20 bg-[rgba(23,25,29,0.88)] px-4 py-2.5 font-mono-code text-[11px] tracking-[0.08em] text-[var(--limestone)] backdrop-blur">
                    {dict.work.caseStudyCta}
                  </span>
                </Link>
              )}

              <div className={`flex min-w-0 flex-col gap-4 lg:col-span-5 ${
                reversed ? 'lg:col-start-1 lg:order-1' : 'lg:col-start-8'
              }`}>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
                  <span className="font-mono-code text-[11px] tracking-[0.14em] text-[var(--silver)] tabular-nums">{project.num}</span>
                  <span className="font-mono-code text-[10px] tracking-[0.12em] text-[var(--gray)] uppercase text-end"><BidiText locale={dict.lang} value={project.classification} /></span>
                </div>
                <div>
                  <h2
                    className={`m-0 break-words font-display text-[clamp(34px,4vw,58px)] font-normal leading-[1.02] tracking-[-0.025em] text-[var(--ink)] ${
                      project.title === 'CRYPTOBRAINNEWS'
                        ? 'max-[400px]:text-[clamp(22px,7vw,28px)] max-[400px]:tracking-[-0.04em]'
                        : ''
                    }`}
                  >
                    <BidiText locale={dict.lang} value={project.title} />
                  </h2>
                  <p className="mt-2 mb-0 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--gray)]"><BidiText locale={dict.lang} value={project.kind} /></p>
                </div>
                <p className="m-0 max-w-[58ch] text-[15px] leading-[1.7] text-[var(--silver)]"><BidiText locale={dict.lang} value={project.description} /></p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[12px] leading-[1.4] text-[var(--silver)]">
                  {project.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-full border border-[var(--line)] bg-white/[0.025] px-2.5 py-1"
                    >
                      <BidiText locale={dict.lang} value={capability} />
                    </li>
                  ))}
                </ul>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="k-btn k-btn-solid">
                    <span><BidiText locale={dict.lang} value={project.ctaLabel} /></span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

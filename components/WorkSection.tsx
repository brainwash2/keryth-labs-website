'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getCaseStudyByProjectNum } from '@/lib/case-studies';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n';
import { BidiText } from '@/components/BidiText';

interface WorkSectionProps {
  dict: SiteDictionary;
  onStartProject: () => void;
}

export function WorkSection({ dict, onStartProject }: WorkSectionProps) {
  const firstClientProject = dict.work.projects.find((project) => project.isClient);
  const firstIndependentProject = dict.work.projects.find((project) => !project.isClient);

  return (
    <section id="work" data-shape="1" className="sec wrap">
      <div className="sec-head">
        <span className="sec-head-label studio-label">{dict.work.label}</span>
        <h2 className="h-sec">
          <span>{dict.work.headingStart} </span>
          <em>{dict.work.headingEmphasis}</em>
        </h2>
        <p className="sec-head-note text-[15.5px] leading-[1.6]"><BidiText locale={dict.lang} value={dict.work.note} /></p>
      </div>

      {/* Compact project-category jump links: useful navigation, not decorative metrics. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-[clamp(36px,5vw,68px)]">
        <a
          href={`#project-${firstClientProject?.num ?? '01'}`}
          className="glass-surface group rounded-[var(--r-g)] p-[clamp(18px,2.2vw,30px)] border border-transparent flex items-center justify-between gap-6 min-w-0 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)]"
        >
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-display text-[clamp(40px,4.5vw,64px)] leading-[0.95] tracking-[-0.03em] tabular-nums text-[var(--ink)]">
              {dict.work.summaryLeftNum}
            </span>
            <span className="text-[15px] font-medium text-[var(--ink)] mt-1">
              {dict.work.summaryLeftLabel}
            </span>
            <small className="text-[13px] leading-[1.55] text-[var(--silver)]">
              <BidiText locale={dict.lang} value={dict.work.summaryLeftSub} />
            </small>
          </div>
          <span className="w-10 h-10 rounded-full border border-[var(--line-2)] flex items-center justify-center shrink-0 text-[var(--accent-soft)] transition-transform duration-300 group-hover:translate-y-1 group-hover:text-[var(--ink)]" aria-hidden="true">
            <ArrowDown className="w-4 h-4" />
          </span>
        </a>

        <a
          href={`#project-${firstIndependentProject?.num ?? '03'}`}
          className="glass-surface group rounded-[var(--r-g)] p-[clamp(18px,2.2vw,30px)] border border-transparent flex items-center justify-between gap-6 min-w-0 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)]"
        >
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-display text-[clamp(40px,4.5vw,64px)] leading-[0.95] tracking-[-0.03em] tabular-nums text-[var(--ink)]">
              {dict.work.summaryRightNum}
            </span>
            <span className="text-[15px] font-medium text-[var(--ink)] mt-1">
              {dict.work.summaryRightLabel}
            </span>
            <small className="text-[13px] leading-[1.55] text-[var(--silver)]">
              <BidiText locale={dict.lang} value={dict.work.summaryRightSub} />
            </small>
          </div>
          <span className="w-10 h-10 rounded-full border border-[var(--line-2)] flex items-center justify-center shrink-0 text-[var(--accent-soft)] transition-transform duration-300 group-hover:translate-y-1 group-hover:text-[var(--ink)]" aria-hidden="true">
            <ArrowDown className="w-4 h-4" />
          </span>
        </a>
      </div>

      {/* Alternating 12-column project cards */}
      <div className="flex flex-col gap-[clamp(64px,9vw,136px)]">
        {dict.work.projects.map((project, index) => {
          const isEven = index % 2 === 1;
          const caseStudy = getCaseStudyByProjectNum(project.num);
          const preserveScreenshot = project.num === '02' || project.num === '03';
          return (
            <motion.article
              key={project.title}
              id={`project-${project.num}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
            >
              <div
                className={`proj-media group ${
                  isEven ? 'lg:col-span-8 lg:col-start-5 lg:order-2' : 'lg:col-span-8 lg:col-start-1'
                }`}
              >
                {caseStudy && (
                  <Link
                    href={`/${dict.lang}/work/${caseStudy.slug}`}
                    data-testid="case-study-link"
                    aria-label={`${dict.work.caseStudyCta}: ${project.title}`}
                    className="absolute inset-0 z-[2] flex items-end justify-end p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-soft)]"
                  >
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-[rgba(23,25,29,0.88)] px-4 py-2.5 font-mono-code text-[11px] tracking-[0.08em] text-[var(--limestone)] backdrop-blur transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--black)]">
                      {dict.work.caseStudyCta}
                    </span>
                  </Link>
                )}
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  referrerPolicy="no-referrer"
                  data-testid="project-media-image"
                  className={preserveScreenshot ? 'object-contain object-center' : 'object-cover object-top scale-[1.02]'}
                />
              </div>

              <div
                className={`flex flex-col gap-3.5 min-w-0 ${
                  isEven ? 'lg:col-span-4 lg:col-start-1 lg:order-1' : 'lg:col-span-4 lg:col-start-9'
                }`}
              >
                <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
                  <span className="font-mono-code text-[11px] tracking-[0.14em] text-[var(--silver)] tabular-nums">
                    {project.num}
                  </span>
                  <span
                    className={`font-mono-code text-[11px] tracking-[0.12em] uppercase ${
                      'text-[var(--silver)]'
                    }`}
                  >
                    <BidiText locale={dict.lang} value={project.classification} />
                  </span>
                </div>

                <div>
                  <h3
                    className={`font-display font-normal text-[clamp(32px,3.2vw,50px)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)] m-0 ${
                      project.title === 'CRYPTOBRAINNEWS'
                        ? 'max-[400px]:text-[clamp(22px,7vw,28px)] max-[400px]:tracking-[-0.04em]'
                        : ''
                    }`}
                  >
                    <BidiText locale={dict.lang} value={project.title} />
                  </h3>
                  <p className="m-0 mt-1.5 font-mono-code text-[11.5px] tracking-[0.06em] uppercase text-[var(--gray)]">
                    <BidiText locale={dict.lang} value={project.kind} />
                  </p>
                </div>

                <p className="m-0 text-[15px] leading-[1.65] text-[var(--silver)]">
                  <BidiText locale={dict.lang} value={project.description} />
                </p>

                <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[12px] text-[var(--silver)]">
                  {project.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-full border border-[var(--line)] bg-white/[0.025] px-2.5 py-1 leading-[1.4]"
                    >
                      <BidiText locale={dict.lang} value={capability} />
                    </li>
                  ))}
                </ul>

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="k-btn k-btn-solid"
                  >
                    <span><BidiText locale={dict.lang} value={project.ctaLabel} /></span>
                    <ArrowUpRight
                      className="w-4 h-4 text-current"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}

        {/* Bottom CTA glass callout */}
        <div className="glass-surface rounded-[var(--r-g)] p-[clamp(28px,4.5vw,60px)] border border-transparent flex flex-wrap items-end justify-between gap-7">
          <p className="m-0 font-display text-[clamp(28px,3.2vw,48px)] leading-[1.08] tracking-[-0.02em] text-[var(--ink)] max-w-[20ch]">
            <BidiText locale={dict.lang} value={dict.work.bottomPrompt} />
          </p>
          <button
            type="button"
            onClick={onStartProject}
            className="k-btn k-btn-solid"
          >
            <span><BidiText locale={dict.lang} value={dict.work.bottomCta} /></span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

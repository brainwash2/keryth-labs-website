'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n';

interface HeroSectionProps {
  dict: SiteDictionary;
}

export function HeroSection({ dict }: HeroSectionProps) {
  const featuredBuildCard = (placementClass: string, testId?: string) => (
    <a
      href={dict.hero.featuredUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
      className={`glass-surface group relative inline-flex items-center gap-3.5 py-[7px] ps-[7px] pe-5 rounded-full border border-transparent text-[var(--ink)] transition-transform duration-300 hover:scale-[1.015] active:scale-[0.98] max-w-full ${placementClass}`}
    >
      <span className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden shrink-0 ring-1 ring-white/20 shadow-lg bg-[var(--coal)]">
        <Image
          src="/projects/radia-store.png"
          alt={dict.hero.featuredTitle}
          fill
          sizes="56px"
          referrerPolicy="no-referrer"
          className="object-cover object-top"
        />
      </span>
      <span className="flex flex-col gap-0.5 leading-tight min-w-0">
        <span className="font-mono-code text-[10px] tracking-[0.14em] uppercase text-[var(--accent-soft)]">
          {dict.hero.featuredKicker}
        </span>
        <strong className="font-medium text-[15px] text-[var(--ink)] truncate">
          {dict.hero.featuredTitle}
        </strong>
        <span data-testid="featured-build-subtitle" className="text-[12px] leading-[1.3] text-[var(--silver)] whitespace-normal">
          {dict.hero.featuredSub}
        </span>
      </span>
      <ArrowUpRight
        className="w-4 h-4 ms-auto sm:ms-1 shrink-0 text-[var(--accent-soft)] transition-transform duration-300 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );

  return (
    <section id="top" data-shape="0" className="hero-section wrap">
      <div className="hidden md:flex flex-wrap items-center justify-between gap-x-7 gap-y-4 mb-[clamp(18px,3vw,34px)]">
        <p className="studio-label max-w-[52ch] m-0">{dict.hero.eyebrow}</p>
        <div className="hidden lg:block">{featuredBuildCard('w-auto')}</div>
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
        className="h-hero max-w-[10.5ch] xl:max-w-[12ch]"
      >
        <span className="block">{dict.hero.headlineLine1}</span>
        <em className="block">{dict.hero.headlineEmphasis}</em>
        <span className="block">{dict.hero.headlineLine3}</span>
      </motion.h1>

      <div
        data-testid="hero-support"
        className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-[clamp(28px,4vw,56px)] items-end"
      >
        <div className="md:col-span-5 flex flex-col items-start gap-5">
          <motion.p
            data-testid="hero-support-copy"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.19, 1, 0.22, 1] }}
            className="m-0 text-[var(--silver)] text-[clamp(15px,1.15vw,17px)] leading-[1.62] max-w-[46ch]"
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div
            data-testid="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="flex flex-wrap gap-3"
          >
            <a href="#work" className="k-btn k-btn-solid w-full sm:w-auto">
              <span>{dict.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="k-btn k-btn-ghost glass-surface w-full sm:w-auto">
              <span>{dict.hero.secondaryCta}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {featuredBuildCard('lg:hidden mt-7 w-full', 'featured-build-mobile')}

      <div className="flex flex-wrap justify-between items-center gap-4 mt-[clamp(36px,6vw,72px)] pt-[18px] border-t border-[var(--line)]">
        <div className="hidden sm:flex items-center gap-3">
          <span className="scroll-drip" aria-hidden="true" />
          <span className="studio-label text-[var(--silver)]">{dict.hero.scrollCue}</span>
        </div>

        <p className="studio-label text-[var(--silver)] m-0 text-start sm:text-end ms-auto">
          {dict.hero.availability}
        </p>
      </div>
    </section>
  );
}

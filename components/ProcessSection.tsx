'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import type { SiteDictionary } from '@/lib/i18n';

interface ProcessSectionProps {
  dict: SiteDictionary;
}

export function ProcessSection({ dict }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      bar.style.transform = 'scaleX(1)';
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      const currentBar = barRef.current;
      if (!el || !currentBar) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.85;
      const total = rect.height + vh * 0.25;
      const raw = (start - rect.top) / Math.max(total, 1);
      const clamped = Math.max(0.12, Math.min(1, raw));
      currentBar.style.transform = `scaleX(${clamped.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} id="process" data-shape="2" className="sec wrap">
      <div className="sec-head">
        <span className="sec-head-label studio-label">{dict.process.label}</span>
        <h2 className="h-sec">
          <span>{dict.process.headingStart} </span>
          <em>{dict.process.headingEmphasis}</em>
        </h2>
      </div>

      {/* Scroll-linked progress rail with four visible step markers */}
      <div data-testid="process-progress" aria-hidden="true" className="relative h-5 w-full">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--line)]" />
        <div
          ref={barRef}
          className="absolute inset-y-0 start-0 h-full w-full origin-left"
          style={{ transform: 'scaleX(0.25)' }}
        >
          <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[var(--accent)] via-[var(--accent-pale)] to-[var(--accent-soft)]" />
        </div>
        <div className="absolute inset-0 grid grid-cols-4">
          {dict.process.steps.map((step) => (
            <span key={step.num} data-testid="process-progress-slot" className="flex items-center justify-center">
              <span
                data-testid="process-marker"
                className="size-2.5 rounded-full border-2 border-[var(--accent-soft)] bg-[var(--black)] ring-4 ring-[var(--black)]"
              />
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[var(--line)]">
        {dict.process.steps.map((step, idx) => (
          <motion.article
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
            className={`py-[clamp(28px,3.6vw,48px)] md:px-6 flex flex-col gap-4 border-b md:border-b-0 border-[var(--line)] last:border-b-0 ${
              idx < dict.process.steps.length - 1 ? 'lg:border-e lg:border-[var(--line)]' : ''
            } ${idx % 2 === 0 ? 'md:border-e md:border-[var(--line)] lg:border-e' : 'md:border-e-0'} ${
              idx < 2 ? 'md:border-b lg:border-b-0 md:border-[var(--line)]' : ''
            }`}
          >
            <span className="font-display font-normal text-[clamp(48px,5vw,76px)] leading-[0.9] tracking-[-0.03em] tabular-nums bg-gradient-to-b from-white via-white to-[var(--accent-soft)] bg-clip-text text-transparent">
              {step.num}
            </span>

            <h3 className="font-display font-normal text-[clamp(24px,2.1vw,32px)] leading-[1.12] text-[var(--ink)] m-0">
              {step.title}
            </h3>

            <p className="m-0 text-[14.5px] leading-[1.65] text-[var(--silver)]">
              {step.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

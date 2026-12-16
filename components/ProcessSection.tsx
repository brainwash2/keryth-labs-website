'use client';

import { motion } from 'motion/react';
import type { SiteDictionary } from '@/lib/i18n';

interface ProcessSectionProps {
  dict: SiteDictionary;
}

export function ProcessSection({ dict }: ProcessSectionProps) {
  return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="process" data-shape="2" className="sec wrap">
      <div className="sec-head">
        <span className="sec-head-label studio-label">{dict.process.label}</span>
        <h2 className="h-sec">
          <span>{dict.process.headingStart} </span>
          <em>{dict.process.headingEmphasis}</em>
        </h2>
      </div>

      {/* A neutral hairline connects the four steps without implying a completion percentage. */}
      <div className="h-px w-full bg-[var(--line-2)]" aria-hidden="true" />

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
            <span className="font-display font-normal text-[clamp(48px,5vw,76px)] leading-[0.9] tracking-[-0.03em] tabular-nums bg-gradient-to-b from-white via-white to-[#8db4ff] bg-clip-text text-transparent">
              {step.num}
            </span>

            <h3 className="font-display font-normal text-[clamp(24px,2.1vw,32px)] leading-[1.12] text-[#f3f2ee] m-0">
              {step.title}
            </h3>

            <p className="m-0 text-[14.5px] leading-[1.65] text-[#bdbcb6]">
              {step.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

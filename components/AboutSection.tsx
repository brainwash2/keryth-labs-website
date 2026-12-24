'use client';

import { motion } from 'motion/react';
import type { SiteDictionary } from '@/lib/i18n';
import { BidiText } from '@/components/BidiText';

interface AboutSectionProps {
  dict: SiteDictionary;
  headingLevel?: 'h1' | 'h2';
}

export function AboutSection({ dict, headingLevel = 'h2' }: AboutSectionProps) {
  const Heading = headingLevel === 'h1' ? 'h1' : 'h2';

  return (
    <section id="about" data-shape="2" className="sec wrap">
      <div className="sec-head">
        <span className="sec-head-label studio-label">{dict.about.label}</span>
        <Heading className="h-sec">
          <span>{dict.about.headingStart} </span>
          <em>{dict.about.headingEmphasis}</em>
        </Heading>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 gap-y-10 lg:gap-y-16">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
          className="lg:col-start-4 lg:col-span-9 m-0 font-display font-normal text-[clamp(26px,2.9vw,46px)] leading-[1.2] tracking-[-0.015em] max-w-[32ch] text-[var(--ink)]"
        >
          <BidiText locale={dict.lang} value={dict.about.leadStart} />
          <span className="text-[var(--gray)]"><BidiText locale={dict.lang} value={dict.about.leadMuted} /></span>
        </motion.p>

        <div className="lg:col-start-4 lg:col-span-5 flex flex-col gap-4.5 min-w-0">
          {dict.about.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="m-0 text-[15.5px] leading-[1.68] text-[var(--silver)] max-w-[58ch]"
            >
              <BidiText locale={dict.lang} value={paragraph} />
            </p>
          ))}
          <div data-testid="engineering-toolkit" className="mt-3 border-t border-[var(--line)] pt-4">
            <span className="font-mono-code text-[10px] tracking-[0.14em] uppercase text-[var(--accent-soft)]">
              {dict.lang === 'fr' ? 'Environnement technique' : dict.lang === 'ar' ? 'الأدوات والتقنيات الهندسية' : 'Engineering toolkit'}
            </span>
            <p className="m-0 mt-2 text-[13px] leading-[1.7] text-[var(--silver)]">
              <BidiText
                locale={dict.lang}
                value={`TypeScript · React · Next.js · Node.js · PostgreSQL · Supabase · ${dict.lang === 'fr' ? 'intégrations IA' : dict.lang === 'ar' ? 'تكاملات الذكاء الاصطناعي' : 'AI integrations'}`}
              />
            </p>
          </div>
        </div>

        <dl className="lg:col-start-10 lg:col-span-3 m-0 self-start min-w-0">
          {dict.about.facts.map((fact, idx) => (
            <div
              key={fact.term}
              className={`flex flex-col gap-1 py-3.5 border-b border-[var(--line)] ${
                idx === 0 ? 'border-t' : ''
              }`}
            >
              <dt className="font-mono-code text-[11px] tracking-[0.14em] uppercase text-[var(--gray)]">
                <BidiText locale={dict.lang} value={fact.term} />
              </dt>
              <dd className="m-0 text-[15px] text-[var(--ink)]"><BidiText locale={dict.lang} value={fact.value} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

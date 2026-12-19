'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n';

interface FaqSectionProps {
  dict: SiteDictionary;
}

export function FaqSection({ dict }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" data-shape="0" className="sec wrap">
      <div className="sec-head">
        <span className="sec-head-label studio-label">{dict.faq.label}</span>
        <h2 className="h-sec">
          <span>{dict.faq.headingStart} </span>
          <em>{dict.faq.headingEmphasis}</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-start-4 lg:col-span-9 border-t border-[var(--line)]">
          {dict.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question} className="border-b border-[var(--line)]">
                <h3 className="m-0 font-normal">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-[clamp(20px,2.4vw,30px)] flex items-center justify-between gap-6 text-start bg-transparent border-0 cursor-pointer group"
                  >
                    <span className="flex flex-1 items-baseline gap-5 min-w-0">
                      <span className="font-mono-code text-[11px] tracking-[0.14em] text-[var(--accent-soft)] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display text-[clamp(22px,2.2vw,32px)] leading-[1.2] transition-colors duration-300 ${
                          isOpen
                            ? 'text-[var(--ink)]'
                            : 'text-[var(--ink)]/90 group-hover:text-[var(--accent-soft)]'
                        }`}
                      >
                        {dict.lang === 'ar' && item.question.includes('KERYTH LABS')
                          ? item.question.split(/(KERYTH LABS)/).map((part, partIndex) =>
                              part === 'KERYTH LABS' ? (
                                <bdi key={partIndex} dir="ltr">KERYTH LABS</bdi>
                              ) : (
                                <span key={partIndex}>{part}</span>
                              )
                            )
                          : item.question}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'border-[var(--accent)] bg-[var(--accent)]/20 text-[var(--ink)] rotate-45'
                          : 'border-[var(--line-2)] text-[var(--silver)] group-hover:border-[var(--accent-soft)] group-hover:text-[var(--ink)]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 pb-[clamp(22px,2.6vw,32px)] ps-10 max-w-[68ch] text-[15.5px] leading-[1.7] text-[var(--silver)]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import type { EngagementModelKey } from '@/lib/enquiry';
import type { SiteDictionary } from '@/lib/i18n';

interface EngagementSectionProps {
  dict: SiteDictionary;
  onSelectEngagement: (model: EngagementModelKey) => void;
  onSelectEcommerce: () => void;
}

export function EngagementSection({ dict, onSelectEngagement, onSelectEcommerce }: EngagementSectionProps) {
  const [market, setMarket] = useState<'algeria' | 'international'>('algeria');

  return (
    <section id="engagement" data-shape="1" className="sec wrap">
      <div className="sec-head">
        <span className="sec-head-label studio-label">{dict.engagement.label}</span>
        <h2 className="h-sec">
          <span>{dict.engagement.headingStart} </span>
          <em>{dict.engagement.headingEmphasis}</em>
        </h2>
        <p className="sec-head-note text-[15.5px] leading-[1.6]">{dict.engagement.note}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <span className="studio-label text-[#bdbcb6]">{dict.engagement.marketLabel}</span>
        <div
          role="group"
          aria-label={dict.engagement.marketLabel}
          className="glass-surface inline-flex items-center gap-1 rounded-full p-1 border border-transparent"
        >
          <button
            type="button"
            aria-pressed={market === 'algeria'}
            onClick={() => setMarket('algeria')}
            className={`rounded-full px-4 py-2 text-xs transition-colors ${market === 'algeria' ? 'bg-[#2f7bff] text-white' : 'text-[#bdbcb6] hover:text-white'}`}
          >
            {dict.engagement.algeriaLabel}
          </button>
          <button
            type="button"
            aria-pressed={market === 'international'}
            onClick={() => setMarket('international')}
            className={`rounded-full px-4 py-2 text-xs transition-colors ${market === 'international' ? 'bg-[#2f7bff] text-white' : 'text-[#bdbcb6] hover:text-white'}`}
          >
            {dict.engagement.internationalLabel}
          </button>
        </div>
      </div>

      {/* 3-Column Engagement Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
        {dict.engagement.plans.map((plan, idx) => (
          <motion.article
            key={plan.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
            className={`glass-surface rounded-[var(--r-g)] p-[clamp(26px,2.6vw,40px)] border border-transparent flex flex-col gap-5 min-w-0 transition-transform duration-500 hover:-translate-y-1.5 ${
              plan.featured ? 'plan-feat' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5 min-w-0">
                <span className="studio-label">{plan.category}</span>
                <h3 className="font-display font-normal text-[clamp(24px,2vw,32px)] leading-[1.12] text-[#f3f2ee] m-0">
                  {plan.name}
                </h3>
              </div>
              {plan.badge && (
                <span className="shrink-0 bg-[#2f7bff] text-white text-[11.5px] font-medium px-3 py-1 rounded-full shadow-md">
                  {plan.badge}
                </span>
              )}
            </div>

            <div className="py-4 border-y border-[var(--line)] flex flex-col gap-1">
              <strong
                className={`font-display font-normal text-[clamp(22px,1.85vw,28px)] leading-[1.12] tracking-[-0.015em] ${
                  plan.featured
                    ? 'bg-gradient-to-b from-white via-white to-[#8db4ff] bg-clip-text text-transparent'
                    : 'text-[#f3f2ee]'
                }`}
              >
                {market === 'algeria' ? plan.priceAlgeria : plan.priceInternational}
              </strong>
            </div>

            <p className="m-0 text-[13.5px] text-[#bdbcb6] flex items-center gap-2.5 leading-[1.5]">
              <span className="w-4 h-px bg-[#bdbcb6] shrink-0" aria-hidden="true" />
              <span>{plan.summary}</span>
            </p>

            <ul className="list-none m-0 p-0 flex flex-col gap-2.5 flex-1">
              {plan.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 text-[14.5px] text-[#f3f2ee] leading-[1.48]"
                >
                  <Check
                    className="w-4 h-4 text-[#2f7bff] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onSelectEngagement(plan.key)}
              className={`k-btn w-full mt-2 ${
                plan.featured ? 'k-btn-solid' : 'k-btn-ghost glass-surface'
              }`}
            >
              <span>{plan.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.article>
        ))}
      </div>

      <div
        data-testid="ecommerce-offer"
        className="mt-5 rounded-[var(--r-g)] border border-[var(--line-2)] bg-[rgba(255,255,255,0.035)] p-[clamp(22px,3vw,36px)] flex flex-col md:flex-row md:items-center justify-between gap-7"
      >
        <div className="min-w-0 max-w-[62ch]">
          <span className="studio-label">
            {dict.lang === 'fr' ? 'BOUTIQUE EN LIGNE · SUR MESURE' : 'E-COMMERCE · CUSTOM SCOPE'}
          </span>
          <h3 className="font-display font-normal text-[clamp(28px,3vw,42px)] leading-[1.08] tracking-[-0.02em] text-[#f3f2ee] mt-3 mb-2">
            {dict.lang === 'fr' ? 'Vous lancez une boutique en ligne ?' : 'Need an online store?'}
          </h3>
          <p className="m-0 text-[14.5px] leading-[1.65] text-[#c9c7c0]">
            {dict.lang === 'fr'
              ? 'Une boutique sur mesure, cadrée selon votre catalogue, votre parcours de commande et vos besoins opérationnels.'
              : 'A custom storefront scoped around your catalogue, checkout requirements and day-to-day operating workflow.'}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row md:items-end md:text-end gap-4 md:gap-3 shrink-0">
          <strong className="font-display font-normal text-[clamp(24px,2.2vw,32px)] leading-tight text-[#f3f2ee] whitespace-nowrap">
            {market === 'algeria'
              ? (dict.lang === 'fr' ? 'Sur devis, dès 150 000 DZD' : 'Quoted from 150,000 DZD')
              : (dict.lang === 'fr' ? 'Sur devis, dès 1 200 $' : 'Quoted from $1,200')}
          </strong>
          <button type="button" onClick={onSelectEcommerce} className="k-btn k-btn-solid">
            <span>{dict.lang === 'fr' ? 'Parlons de votre boutique' : 'Discuss your store'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scope & Capabilities + Collaboration Principles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-[clamp(48px,6vw,88px)]">
        <h3 className="lg:col-span-3 font-display font-normal text-[clamp(26px,2.4vw,36px)] leading-[1.15] text-[#f3f2ee] m-0">
          {dict.engagement.optionsTitle}
        </h3>

        <div className="lg:col-span-9 flex flex-col gap-6">
          <dl className="m-0">
            {dict.engagement.options.map((opt, idx) => (
              <div
                key={opt.term}
                className={`flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-5 py-4 border-b border-[var(--line)] ${
                  idx === 0 ? 'border-t' : ''
                }`}
              >
                <dt className="text-[#f3f2ee] text-[15px]">{opt.term}</dt>
                <dd className="m-0 text-[#8db4ff] text-[14px] sm:text-end whitespace-nowrap">
                  {market === 'algeria' ? opt.valueAlgeria : opt.valueInternational}
                </dd>
              </div>
            ))}
          </dl>

          <div data-testid="commercial-terms" className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <p className="md:col-span-2 m-0 text-[13.5px] text-[#c9c7c0] leading-[1.65]">
              {dict.engagement.termsNote}
            </p>
            <div className="rounded-[16px] border border-[var(--line-2)] bg-white/[0.035] p-5">
              <span className="font-mono-code text-[10.5px] tracking-[0.14em] uppercase text-[#bdbcb6]">
                {dict.lang === 'fr' ? 'MODALITÉS DE PAIEMENT' : 'PAYMENT TERMS'}
              </span>
              <p className="m-0 mt-2 text-[14px] leading-[1.65] text-[#f3f2ee]">
                {market === 'algeria'
                  ? dict.engagement.paymentTermsAlgeria
                  : dict.engagement.paymentTermsInternational}
              </p>
            </div>
            <div className="rounded-[16px] border border-[var(--line-2)] bg-white/[0.035] p-5">
              <span className="font-mono-code text-[10.5px] tracking-[0.14em] uppercase text-[#bdbcb6]">
                {dict.lang === 'fr' ? 'FRAIS DE TIERS' : 'THIRD-PARTY COSTS'}
              </span>
              <p className="m-0 mt-2 text-[14px] leading-[1.65] text-[#e4e2dc]">
                {dict.engagement.thirdPartyNote}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-mono-code font-normal text-[11px] tracking-[0.14em] uppercase text-[#8f8e88] mb-3.5 m-0">
              {dict.engagement.principlesTitle}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {dict.engagement.principles.map((p) => (
                <div
                  key={p.title}
                  className="glass-surface rounded-[16px] p-5 border border-transparent flex flex-col gap-2 min-w-0"
                >
                  <b className="font-display font-normal text-[24px] leading-[1.08] text-[#f3f2ee]">
                    {p.title}
                  </b>
                  <span className="text-[13.5px] text-[#bdbcb6] leading-[1.52]">
                    {p.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 : 'Quoted from $1,200')}
          </strong>
          <button type="button" onClick={onSelectEcommerce} className="k-btn k-btn-solid">
            <span>{dict.lang === 'fr' ? 'Parlons de votre boutique' : 'Discuss your store'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scope & Capabilities + Collaboration Principles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-[clamp(48px,6vw,88px)]">
        <h3 className="lg:col-span-3 font-display font-normal text-[clamp(26px,2.4vw,36px)] leading-[1.15] text-[#f3f2ee] m-0">
          {dict.engagement.optionsTitle}
        </h3>

        <div className="lg:col-span-9 flex flex-col gap-6">
          <dl className="m-0">
            {dict.engagement.options.map((opt, idx) => (
              <div
                key={opt.term}
                className={`flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-5 py-4 border-b border-[var(--line)] ${
                  idx === 0 ? 'border-t' : ''
                }`}
              >
                <dt className="text-[#f3f2ee] text-[15px]">{opt.term}</dt>
                <dd className="m-0 text-[#8db4ff] text-[14px] sm:text-end whitespace-nowrap">
                  {market === 'algeria' ? opt.valueAlgeria : opt.valueInternational}
                </dd>
              </div>
            ))}
          </dl>

          <div data-testid="commercial-terms" className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <p className="md:col-span-2 m-0 text-[13.5px] text-[#c9c7c0] leading-[1.65]">
              {dict.engagement.termsNote}
            </p>
            <div className="rounded-[16px] border border-[var(--line-2)] bg-white/[0.035] p-5">
              <span className="font-mono-code text-[10.5px] tracking-[0.14em] uppercase text-[#bdbcb6]">
                {dict.lang === 'fr' ? 'MODALITÉS DE PAIEMENT' : 'PAYMENT TERMS'}
              </span>
              <p className="m-0 mt-2 text-[14px] leading-[1.65] text-[#f3f2ee]">
                {market === 'algeria'
                  ? dict.engagement.paymentTermsAlgeria
                  : dict.engagement.paymentTermsInternational}
              </p>
            </div>
            <div className="rounded-[16px] border border-[var(--line-2)] bg-white/[0.035] p-5">
              <span className="font-mono-code text-[10.5px] tracking-[0.14em] uppercase text-[#bdbcb6]">
                {dict.lang === 'fr' ? 'FRAIS DE TIERS' : 'THIRD-PARTY COSTS'}
              </span>
              <p className="m-0 mt-2 text-[14px] leading-[1.65] text-[#e4e2dc]">
                {dict.engagement.thirdPartyNote}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-mono-code font-normal text-[11px] tracking-[0.14em] uppercase text-[#8f8e88] mb-3.5 m-0">
              {dict.engagement.principlesTitle}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {dict.engagement.principles.map((p) => (
                <div
                  key={p.title}
                  className="glass-surface rounded-[16px] p-5 border border-transparent flex flex-col gap-2 min-w-0"
                >
                  <b className="font-display font-normal text-[24px] leading-[1.08] text-[#f3f2ee]">
                    {p.title}
                  </b>
                  <span className="text-[13.5px] text-[#bdbcb6] leading-[1.52]">
                    {p.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

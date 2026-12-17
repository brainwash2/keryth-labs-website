'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { BUSINESS_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/lib/contact';
import { BrandMark } from './BrandMark';
import type { SiteDictionary } from '@/lib/i18n';

interface FooterProps {
  dict: SiteDictionary;
}

export function Footer({ dict }: FooterProps) {
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;

    let rafId = 0;
    let lastWidth = -1;
    let cancelled = false;

    const fitWordmark = (force = false) => {
      const parent = el.parentElement;
      if (!parent) return;
      const available = parent.clientWidth;
      if (!force && available === lastWidth) return;
      lastWidth = available;

      el.style.fontSize = '220px';
      const measured = el.scrollWidth;
      if (measured > 0 && available > 0) {
        const nextSize = Math.floor((220 * available) / measured);
        el.style.fontSize = `${Math.max(36, Math.min(310, nextSize))}px`;
      }
    };

    const scheduleFit = (force = false) => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (!cancelled) fitWordmark(force);
      });
    };

    fitWordmark(true);
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) scheduleFit(true);
      });
    }

    const observer = new ResizeObserver(() => scheduleFit(false));
    if (el.parentElement) observer.observe(el.parentElement);

    const onResize = () => scheduleFit(false);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [dict.footer.wordmark]);

  return (
    <footer className="wrap pt-[clamp(48px,7vw,96px)] pb-[clamp(28px,4vw,48px)] border-t border-[var(--line)]">
      <div className="w-full overflow-hidden">
        <div ref={wordRef} className="f-word" aria-hidden="true">
          {dict.footer.wordmark}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-8 border-t border-[var(--line)] items-start">
        <div className="md:col-span-4 flex flex-col gap-3">
          <a href="#top" aria-label="KERYTH LABS" className="self-start">
            <BrandMark />
          </a>
          <span className="studio-label text-[var(--gray)]">{dict.footer.directLabel}</span>
          {BUSINESS_EMAIL && (
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="text-[14px] text-[var(--silver)] hover:text-[var(--ink)] transition-colors break-all"
            >
              {BUSINESS_EMAIL}
            </a>
          )}
          {WHATSAPP_NUMBER && (
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[14px] text-[var(--silver)] hover:text-[var(--ink)] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          )}
          <p className="m-0 text-[13.5px] text-[var(--gray)] max-w-[34ch]">
            {dict.hero.availability}
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2.5">
          <span className="studio-label text-[var(--gray)]">{dict.nav.mainLabel}</span>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[14px] text-[var(--silver)]">
            <a href="#work" className="hover:text-[var(--ink)] transition-colors">
              {dict.nav.work}
            </a>
            <a href="#about" className="hover:text-[var(--ink)] transition-colors">
              {dict.nav.about}
            </a>
            <a href="#services" className="hover:text-[var(--ink)] transition-colors">
              {dict.nav.services}
            </a>
            <a href="#engagement" className="hover:text-[var(--ink)] transition-colors">
              {dict.nav.engagement}
            </a>
            <a href="#process" className="hover:text-[var(--ink)] transition-colors">
              {dict.nav.process}
            </a>
            <a href="#contact" className="hover:text-[var(--ink)] transition-colors">
              {dict.nav.contact}
            </a>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2.5 md:items-end">
          <span className="studio-label text-[var(--gray)]">{dict.footer.legalLabel}</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-[var(--silver)]">
            <Link href={`/${dict.lang}/legal`} className="hover:text-[var(--ink)] transition-colors">
              {dict.footer.legalNotice}
            </Link>
            <Link href={`/${dict.lang}/privacy`} className="hover:text-[var(--ink)] transition-colors">
              {dict.footer.privacyPolicy}
            </Link>
            <Link
              href={dict.lang === 'en' ? '/fr' : '/en'}
              className="text-[var(--accent-soft)] hover:text-[var(--ink)] transition-colors"
            >
              {dict.lang === 'en' ? 'Français' : 'English'}
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--line)] text-[13px] text-[var(--gray)]">
        <span>{dict.footer.copyright}</span>

        <a
          href="#top"
          className="inline-flex items-center gap-2 text-[var(--silver)] hover:text-[var(--ink)] transition-colors"
        >
          <span>{dict.footer.backToTop}</span>
          <ArrowUp className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

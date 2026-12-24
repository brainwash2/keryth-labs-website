'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { BUSINESS_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/lib/contact';
import { BrandMark } from './BrandMark';
import type { SiteDictionary } from '@/lib/i18n';

interface FooterProps { dict: SiteDictionary; }

export function Footer({ dict }: FooterProps) {
  const wordRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const preserveLocaleLocation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const { search, hash } = window.location;
    if (!search && !hash) return;
    event.preventDefault();
    router.push(`${href}${search}${hash}`);
  };
  const enHref = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, '/en');
  const frHref = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, '/fr');
  const arHref = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, '/ar');
  const copyrightMatch = dict.footer.copyright.match(/^(©\s*\d{4}\s+KERYTH LABS)(.*)$/u);

  useEffect(() => {
    const element = wordRef.current;
    if (!element) return;
    let rafId = 0;
    let lastWidth = -1;
    let cancelled = false;
    const fitWordmark = (force = false) => {
      const parent = element.parentElement;
      if (!parent) return;
      const available = parent.clientWidth;
      if (!force && available === lastWidth) return;
      lastWidth = available;
      element.style.fontSize = '220px';
      const measured = element.scrollWidth;
      if (measured > 0 && available > 0) {
        element.style.fontSize = `${Math.max(36, Math.min(310, Math.floor((220 * available) / measured)))}px`;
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
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => { if (!cancelled) scheduleFit(true); });
    }
    const observer = new ResizeObserver(() => scheduleFit(false));
    if (element.parentElement) observer.observe(element.parentElement);
    const onResize = () => scheduleFit(false);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [dict.footer.wordmark]);

  const links = [
    { href: `/${dict.lang}/work`, label: dict.nav.work },
    { href: `/${dict.lang}/about`, label: dict.nav.about },
    { href: `/${dict.lang}/services`, label: dict.nav.services },
    { href: `/${dict.lang}/pricing`, label: dict.nav.engagement },
    { href: `/${dict.lang}#process`, label: dict.nav.process },
    { href: `/${dict.lang}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="wrap pt-[clamp(48px,7vw,96px)] pb-[clamp(28px,4vw,48px)] border-t border-[var(--line)]">
      <div className="w-full overflow-hidden"><div ref={wordRef} className="f-word" aria-hidden="true">{dict.footer.wordmark}</div></div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-8 border-t border-[var(--line)] items-start">
        <div className="md:col-span-4 flex flex-col gap-3">
          <Link href={`/${dict.lang}`} aria-label="KERYTH LABS" className="self-start"><BrandMark /></Link>
          <span className="studio-label text-[var(--gray)]">{dict.footer.directLabel}</span>
          {BUSINESS_EMAIL && (
            <a href={`mailto:${BUSINESS_EMAIL}`} className="text-[14px] text-[var(--silver)] hover:text-[var(--ink)] transition-colors break-all">
              <bdi dir="ltr">{BUSINESS_EMAIL}</bdi>
            </a>
          )}
          {WHATSAPP_NUMBER && (
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[14px] text-[var(--silver)] hover:text-[var(--ink)] transition-colors">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /><bdi dir="ltr" className="tabular-nums">{WHATSAPP_DISPLAY}</bdi>
            </a>
          )}
          <p className="m-0 text-[13.5px] text-[var(--gray)] max-w-[34ch]">{dict.hero.availability}</p>
        </div>
        <div className="md:col-span-4 flex flex-col gap-2.5">
          <span className="studio-label text-[var(--gray)]">{dict.nav.mainLabel}</span>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[14px] text-[var(--silver)]">
            {links.map((item) => <Link key={item.href} href={item.href} className="hover:text-[var(--ink)] transition-colors">{item.label}</Link>)}
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col gap-2.5 md:items-end">
          <span className="studio-label text-[var(--gray)]">{dict.footer.legalLabel}</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-[var(--silver)]">
            <Link href={`/${dict.lang}/legal`} className="hover:text-[var(--ink)] transition-colors">{dict.footer.legalNotice}</Link>
            <Link href={`/${dict.lang}/privacy`} className="hover:text-[var(--ink)] transition-colors">{dict.footer.privacyPolicy}</Link>
            <nav
              dir="ltr"
              aria-label={dict.nav.languageLabel}
              className="glass-surface inline-flex items-center gap-1 rounded-full border border-transparent p-1"
            >
              <Link
                href={enHref}
                hrefLang="en"
                lang="en"
                aria-current={dict.lang === 'en' ? 'page' : undefined}
                onClick={(event) => preserveLocaleLocation(event, enHref)}
                className={`rounded-full px-2.5 py-1.5 font-mono-code text-[10px] leading-none transition-colors ${dict.lang === 'en' ? 'bg-[var(--accent)] text-[var(--black)]' : 'text-[var(--silver)] hover:text-[var(--ink)]'}`}
              >
                EN
              </Link>
              <Link
                href={frHref}
                hrefLang="fr"
                lang="fr"
                aria-current={dict.lang === 'fr' ? 'page' : undefined}
                onClick={(event) => preserveLocaleLocation(event, frHref)}
                className={`rounded-full px-2.5 py-1.5 font-mono-code text-[10px] leading-none transition-colors ${dict.lang === 'fr' ? 'bg-[var(--accent)] text-[var(--black)]' : 'text-[var(--silver)] hover:text-[var(--ink)]'}`}
              >
                FR
              </Link>
              <Link
                href={arHref}
                hrefLang="ar"
                lang="ar"
                aria-current={dict.lang === 'ar' ? 'page' : undefined}
                onClick={(event) => preserveLocaleLocation(event, arHref)}
                className={`rounded-full px-2.5 py-1.5 font-mono-code text-[10px] leading-none transition-colors ${dict.lang === 'ar' ? 'bg-[var(--accent)] text-[var(--black)]' : 'text-[var(--silver)] hover:text-[var(--ink)]'}`}
              >
                AR
              </Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--line)] text-[13px] text-[var(--gray)]">
        <span>
          {copyrightMatch ? (
            <>
              <bdi dir="ltr">{copyrightMatch[1]}</bdi>
              {copyrightMatch[2]}
            </>
          ) : dict.footer.copyright}
        </span>
        <a href="#top" className="inline-flex items-center gap-2 text-[var(--silver)] hover:text-[var(--ink)] transition-colors">
          <span>{dict.footer.backToTop}</span><ArrowUp className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

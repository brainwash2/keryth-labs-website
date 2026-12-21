'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { SiteDictionary } from '@/lib/i18n';

interface NavbarProps { dict: SiteDictionary; }

export function Navbar({ dict }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const hadOpenMenu = useRef(false);
  const closedByNavigation = useRef(false);
  const restoreFocusAfterClose = useRef(true);
  const enHref = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, '/en');
  const frHref = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, '/fr');
  const arHref = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, '/ar');
  const navItems = [
    { href: `/${dict.lang}/work`, label: dict.nav.work, num: '01' },
    { href: `/${dict.lang}/about`, label: dict.nav.about, num: '02' },
    { href: `/${dict.lang}/services`, label: dict.nav.services, num: '03' },
    { href: `/${dict.lang}/pricing`, label: dict.nav.engagement, num: '04' },
    { href: `/${dict.lang}#process`, label: dict.nav.process, num: '05' },
    { href: `/${dict.lang}/contact`, label: dict.nav.contact, num: '06' },
  ];

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      if (!menuOpen && y > 160 && y > lastY + 8) setHidden(true);
      else if (y < lastY - 6 || y < 120) setHidden(false);
      lastY = y;
    };

    // Defer the initial state sync out of the effect body. Scroll events
    // continue to update state directly from the event handler.
    const initialFrame = window.requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [menuOpen]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const background = Array.from(document.querySelectorAll<HTMLElement>('main, footer'));
    const previousInert = background.map((element) => element.inert);

    document.documentElement.classList.toggle('menu-open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    background.forEach((element) => {
      element.inert = menuOpen;
    });

    return () => {
      document.documentElement.classList.remove('menu-open');
      document.body.style.overflow = previousOverflow;
      background.forEach((element, index) => {
        element.inert = previousInert[index];
      });
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      hadOpenMenu.current = true;
      drawerRef.current?.querySelector<HTMLElement>('[data-drawer-close]')?.focus();
    } else if (hadOpenMenu.current) {
      if (!closedByNavigation.current && restoreFocusAfterClose.current) {
        menuButtonRef.current?.focus({ preventScroll: true });
      }
      hadOpenMenu.current = false;
      closedByNavigation.current = false;
      restoreFocusAfterClose.current = true;
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const activeIndex = focusable.indexOf(document.activeElement as HTMLElement);
      const lastIndex = focusable.length - 1;
      if (event.shiftKey && activeIndex <= 0) {
        event.preventDefault();
        focusable[lastIndex].focus();
      } else if (!event.shiftKey && (activeIndex === -1 || activeIndex === lastIndex)) {
        event.preventDefault();
        focusable[0].focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = (navigating = false, restoreFocus = true) => {
    closedByNavigation.current = navigating;
    restoreFocusAfterClose.current = restoreFocus;
    setMenuOpen(false);
  };

  const handleLocaleSwitch = (
    event: MouseEvent<HTMLAnchorElement>,
    targetPath: string
  ) => {
    // Preserve service/pricing selections and in-page anchors when changing locale.
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    event.preventDefault();
    closeMenu(true);
    router.push(`${targetPath}${window.location.search}${window.location.hash}`);
  };

  return (
    <>
      <header
        id="nav"
        inert={menuOpen}
        aria-hidden={menuOpen}
        className={`site-nav wrap ${scrolled ? 'scrolled' : ''} ${
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <Link href={`/${dict.lang}`} className="shrink-0" aria-label="KERYTH LABS">
          <BrandMark />
        </Link>

        <nav aria-label={dict.nav.mainLabel} className="nav-links desktop-nav-only flex items-center gap-7 ms-auto">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav dir="ltr" aria-label={dict.nav.languageLabel} className="desktop-nav-only glass-surface flex items-center gap-1 rounded-full p-[3px] border border-transparent">
          <Link
            href={enHref}
            onClick={(event) => handleLocaleSwitch(event, enHref)}
            hrefLang="en"
            lang="en"
            aria-current={dict.lang === 'en' ? 'page' : undefined}
            className={`relative z-[2] text-xs px-2.5 py-1.5 rounded-full leading-none transition-colors whitespace-nowrap shrink-0 ${dict.lang === 'en' ? 'text-[var(--black)] bg-[var(--accent)] shadow-[inset_0_1px_0_rgba(255,244,235,0.35)]' : 'text-[var(--silver)] hover:text-[var(--ink)]'}`}
          >EN</Link>
          <Link
            href={frHref}
            onClick={(event) => handleLocaleSwitch(event, frHref)}
            hrefLang="fr"
            lang="fr"
            aria-current={dict.lang === 'fr' ? 'page' : undefined}
            className={`relative z-[2] text-xs px-2.5 py-1.5 rounded-full leading-none transition-colors whitespace-nowrap shrink-0 ${dict.lang === 'fr' ? 'text-[var(--black)] bg-[var(--accent)] shadow-[inset_0_1px_0_rgba(255,244,235,0.35)]' : 'text-[var(--silver)] hover:text-[var(--ink)]'}`}
          >FR</Link>
          <Link
            href={arHref}
            onClick={(event) => handleLocaleSwitch(event, arHref)}
            hrefLang="ar"
            lang="ar"
            aria-current={dict.lang === 'ar' ? 'page' : undefined}
            className={`relative z-[2] text-xs px-2.5 py-1.5 rounded-full leading-none transition-colors whitespace-nowrap shrink-0 ${dict.lang === 'ar' ? 'text-[var(--black)] bg-[var(--accent)] shadow-[inset_0_1px_0_rgba(255,244,235,0.35)]' : 'text-[var(--silver)] hover:text-[var(--ink)]'}`}
          >AR</Link>
        </nav>

        <Link href={`/${dict.lang}/contact`} className="nav-cta-btn desktop-nav-only">
          <span>{dict.nav.cta}</span><ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-drawer"
          aria-label={dict.nav.menu}
          className={`mobile-menu-trigger hidden ms-auto min-h-11 items-center gap-2.5 px-3 rounded-lg text-[13px] font-medium text-[var(--ink)] bg-transparent hover:bg-white/[0.045] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${menuOpen ? 'invisible pointer-events-none' : ''}`}
        >
          <span>{dict.nav.menu}</span>
          <Menu className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>

      <div
        ref={drawerRef}
        id="mobile-menu-drawer"
        role="dialog"
        aria-label={dict.nav.mainLabel}
        aria-modal={menuOpen}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`mobile-menu-drawer ${menuOpen ? 'open' : ''}`}
      >
        <div className="flex justify-end">
          <button
            type="button"
            data-drawer-close
            onClick={(event) => closeMenu(false, event.detail === 0)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-[13px] font-medium text-[var(--ink)] transition-colors hover:bg-white/[0.06]"
          >
            <span>{dict.nav.close}</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={dict.nav.mainLabel} className="flex flex-col mt-2">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => closeMenu(true)}
              aria-current={pathname === item.href ? 'page' : undefined}
              style={{ transitionDelay: menuOpen ? `${index * 45}ms` : '0ms' }}
              className={`font-display text-[clamp(34px,9.5vw,56px)] leading-[1.16] py-2 border-b border-[var(--line)] flex items-baseline justify-between transition-transform duration-700 ${menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            >
              <span>{item.label}</span>
              <small className="font-mono-code text-[11px] text-[var(--gray)] tabular-nums">{item.num}</small>
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-4">
          <nav dir="ltr" aria-label={dict.nav.languageLabel} className="glass-surface inline-flex items-center gap-1 rounded-full p-1 border border-transparent self-start">
            <Link href={enHref} hrefLang="en" lang="en" onClick={(event) => handleLocaleSwitch(event, enHref)} aria-current={dict.lang === 'en' ? 'page' : undefined} className={`relative z-[2] text-xs px-3.5 py-2 rounded-full leading-none transition-colors ${dict.lang === 'en' ? 'text-[var(--black)] bg-[var(--accent)]' : 'text-[var(--silver)]'}`}>English</Link>
            <Link href={frHref} hrefLang="fr" lang="fr" onClick={(event) => handleLocaleSwitch(event, frHref)} aria-current={dict.lang === 'fr' ? 'page' : undefined} className={`relative z-[2] text-xs px-3.5 py-2 rounded-full leading-none transition-colors ${dict.lang === 'fr' ? 'text-[var(--black)] bg-[var(--accent)]' : 'text-[var(--silver)]'}`}>Français</Link>
            <Link href={arHref} hrefLang="ar" lang="ar" onClick={(event) => handleLocaleSwitch(event, arHref)} aria-current={dict.lang === 'ar' ? 'page' : undefined} className={`relative z-[2] text-xs px-3.5 py-2 rounded-full leading-none transition-colors ${dict.lang === 'ar' ? 'text-[var(--black)] bg-[var(--accent)]' : 'text-[var(--silver)]'}`}>العربية</Link>
          </nav>
          <Link href={`/${dict.lang}/contact`} onClick={() => closeMenu(true)} className="k-btn k-btn-solid w-full">
            <span>{dict.nav.cta}</span><ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}

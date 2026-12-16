'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { SiteDictionary } from '@/lib/i18n';

interface NavbarProps {
  dict: SiteDictionary;
}

export function Navbar({ dict }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      if (!menuOpen && y > 160 && y > lastY + 8) {
        setHidden(true);
      } else if (y < lastY - 6 || y < 120) {
        setHidden(false);
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.documentElement.classList.remove('menu-open');
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { href: '#work', label: dict.nav.work, num: '01' },
    { href: '#about', label: dict.nav.about, num: '02' },
    { href: '#services', label: dict.nav.services, num: '03' },
    { href: '#engagement', label: dict.nav.engagement, num: '04' },
    { href: '#process', label: dict.nav.process, num: '05' },
    { href: '#contact', label: dict.nav.contact, num: '06' },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        id="nav"
        className={`site-nav wrap ${scrolled ? 'scrolled' : ''} ${
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <a href="#top" className="shrink-0" aria-label="KERYTH LABS">
          <BrandMark />
        </a>

        <nav
          aria-label={dict.nav.mainLabel}
          className="nav-links desktop-nav-only flex items-center gap-7 ms-auto"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <nav
          aria-label={dict.nav.languageLabel}
          className="desktop-nav-only glass-surface flex items-center gap-1 rounded-full p-[3px] border border-transparent"
        >
          <Link
            href="/en"
            hrefLang="en"
            aria-current={dict.lang === 'en' ? 'page' : undefined}
            className={`relative z-[2] text-xs px-2.5 py-1.5 rounded-full leading-none transition-colors whitespace-nowrap shrink-0 ${
              dict.lang === 'en'
                ? 'text-[var(--ink)] bg-gradient-to-b from-[#649bff]/60 to-[#2f7bff]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]'
                : 'text-[var(--silver)] hover:text-[var(--ink)]'
            }`}
          >
            EN
          </Link>
          <Link
            href="/fr"
            hrefLang="fr"
            aria-current={dict.lang === 'fr' ? 'page' : undefined}
            className={`relative z-[2] text-xs px-2.5 py-1.5 rounded-full leading-none transition-colors whitespace-nowrap shrink-0 ${
              dict.lang === 'fr'
                ? 'text-[var(--ink)] bg-gradient-to-b from-[#649bff]/60 to-[#2f7bff]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]'
                : 'text-[var(--silver)] hover:text-[var(--ink)]'
            }`}
          >
            FR
          </Link>
        </nav>

        <a href="#contact" className="nav-cta-btn desktop-nav-only">
          <span>{dict.nav.cta}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-drawer"
          aria-label={menuOpen ? dict.nav.close : dict.nav.menu}
          className="mobile-menu-trigger hidden ms-auto items-center gap-2.5 px-4 py-2.5 rounded-full text-[13px] font-medium text-[var(--ink)] glass-surface border border-transparent cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{menuOpen ? dict.nav.close : dict.nav.menu}</span>
          {menuOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Menu className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </header>

      <div
        id="mobile-menu-drawer"
        aria-hidden={!menuOpen}
        className={`mobile-menu-drawer ${menuOpen ? 'open' : ''}`}
      >
        <nav aria-label={dict.nav.mainLabel} className="flex flex-col mt-2">
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              style={{ transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms' }}
              className={`font-display text-[clamp(34px,9.5vw,56px)] leading-[1.16] py-2 border-b border-[var(--line)] flex items-baseline justify-between transition-transform duration-700 ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <span>{item.label}</span>
              <small className="font-mono-code text-[11px] text-[var(--gray)] tabular-nums">
                {item.num}
              </small>
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <nav
              aria-label={dict.nav.languageLabel}
              className="glass-surface inline-flex items-center gap-1 rounded-full p-1 border border-transparent"
            >
              <Link
                href="/en"
                hrefLang="en"
                onClick={handleLinkClick}
                aria-current={dict.lang === 'en' ? 'page' : undefined}
                className={`relative z-[2] text-xs px-3.5 py-2 rounded-full leading-none transition-colors ${
                  dict.lang === 'en'
                    ? 'text-[var(--ink)] bg-gradient-to-b from-[#649bff]/60 to-[#2f7bff]/35'
                    : 'text-[var(--silver)]'
                }`}
              >
                English
              </Link>
              <Link
                href="/fr"
                hrefLang="fr"
                onClick={handleLinkClick}
                aria-current={dict.lang === 'fr' ? 'page' : undefined}
                className={`relative z-[2] text-xs px-3.5 py-2 rounded-full leading-none transition-colors ${
                  dict.lang === 'fr'
                    ? 'text-[var(--ink)] bg-gradient-to-b from-[#649bff]/60 to-[#2f7bff]/35'
                    : 'text-[var(--silver)]'
                }`}
              >
                Français
              </Link>
            </nav>
          </div>

          <a
            href="#contact"
            onClick={handleLinkClick}
            className="k-btn k-btn-solid w-full"
          >
            <span>{dict.nav.cta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}

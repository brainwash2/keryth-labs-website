'use client';

import { useEffect, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WebGLCanvas } from '@/components/WebGLCanvas';
import type { SiteDictionary } from '@/lib/i18n';

interface StudioPageShellProps {
  dict: SiteDictionary;
  children: ReactNode;
}

export function StudioPageShell({ dict, children }: StudioPageShellProps) {
  useEffect(() => {
    document.documentElement.lang = dict.lang;
    document.documentElement.dir = dict.lang === 'ar' ? 'rtl' : 'ltr';
  }, [dict.lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative isolate min-h-screen">
        <WebGLCanvas />
        <div className="grain-layer" aria-hidden="true" />
        <a href="#main" className="skip-link">
          {dict.skipToContent}
        </a>
        <Navbar dict={dict} />
        <main
          id="main"
          lang={dict.lang}
          dir={dict.lang === 'ar' ? 'rtl' : 'ltr'}
          className="relative z-[2]"
        >
          {children}
        </main>
        <Footer dict={dict} />
      </div>
    </MotionConfig>
  );
}

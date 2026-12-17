'use client';

import { useEffect, type ReactNode } from 'react';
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
  }, [dict.lang]);

  return (
    <div id="top" lang={dict.lang} className="relative isolate min-h-screen">
      <WebGLCanvas />
      <div className="grain-layer" aria-hidden="true" />
      <a href="#main" className="skip-link">{dict.skipToContent}</a>
      <Navbar dict={dict} />
      <main id="main" lang={dict.lang} className="relative z-[2]">{children}</main>
      <Footer dict={dict} />
    </div>
  );
}

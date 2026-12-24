'use client';

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { getDefaultEngagementModel, type EngagementModelKey, type ProjectTypeKey } from '@/lib/enquiry';
import type { SiteDictionary } from '@/lib/i18n';
import { WebGLCanvas } from './WebGLCanvas';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { ServicesMarquee } from './ServicesMarquee';
import { WorkSection } from './WorkSection';
import { AboutSection } from './AboutSection';
import { ServicesSection } from './ServicesSection';
import { EngagementSection } from './EngagementSection';
import { ProcessSection } from './ProcessSection';
import { FaqSection } from './FaqSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

interface PortfolioPageProps {
  dict: SiteDictionary;
}

export function PortfolioPage({ dict }: PortfolioPageProps) {
  const [selectedProjectType, setSelectedProjectType] =
    useState<ProjectTypeKey>('custom-software');
  const [selectedEngagementModel, setSelectedEngagementModel] =
    useState<EngagementModelKey>(getDefaultEngagementModel('custom-software'));
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = dict.lang;
    document.documentElement.dir = dict.lang === 'ar' ? 'rtl' : 'ltr';
  }, [dict.lang]);

  useEffect(() => {
    const supportsHover = window.matchMedia('(hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!supportsHover || reduced) return;

    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.3;
    let rafId = 0;

    const updateGlassHighlights = () => {
      rafId = 0;
      const targets = document.querySelectorAll<HTMLElement>('.glass-surface, .site-nav');
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) continue;
        const xPct = (((pointerX - rect.left) / Math.max(rect.width, 1)) * 100).toFixed(1);
        const yPct = (((pointerY - rect.top) / Math.max(rect.height, 1)) * 100).toFixed(1);
        el.style.setProperty('--mx', `${xPct}%`);
        el.style.setProperty('--my', `${yPct}%`);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateGlassHighlights);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      scheduleUpdate();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', scheduleUpdate);
    };
  }, []);

  const scrollToContact = useCallback(() => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (projectType: ProjectTypeKey) => {
      setSelectedProjectType(projectType);
      setSelectedEngagementModel(getDefaultEngagementModel(projectType));
      setPreparedBrief(null);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleSelectEngagement = useCallback(
    (model: EngagementModelKey) => {
      setSelectedEngagementModel(model);
      setPreparedBrief(null);
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <MotionConfig reducedMotion="user">
      <>
        <WebGLCanvas />
        <div className="grain-layer" aria-hidden="true" />

        <a href="#main" className="skip-link">
          {dict.skipToContent}
        </a>

        <Navbar dict={dict} />

        <main id="main" lang={dict.lang} dir={dict.lang === 'ar' ? 'rtl' : 'ltr'}>
          <HeroSection dict={dict} />
          <ServicesMarquee dict={dict} />
          <WorkSection dict={dict} onStartProject={scrollToContact} />
          <AboutSection dict={dict} />
          <ServicesSection dict={dict} onSelectService={handleSelectService} />
          <EngagementSection
            dict={dict}
            onSelectEngagement={handleSelectEngagement}
            onSelectEcommerce={() => handleSelectService('ecommerce')}
          />
          <ProcessSection dict={dict} />
          <FaqSection dict={dict} />
          <ContactSection
            dict={dict}
            projectType={selectedProjectType}
            engagementModel={selectedEngagementModel}
            preparedBrief={preparedBrief}
            onProjectTypeChange={setSelectedProjectType}
            onEngagementModelChange={setSelectedEngagementModel}
            onPreparedBriefChange={setPreparedBrief}
          />
        </main>

        <Footer dict={dict} />
      </>
    </MotionConfig>
  );
}

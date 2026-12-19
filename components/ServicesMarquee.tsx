'use client';

import { useEffect, useRef } from 'react';
import type { SiteDictionary } from '@/lib/i18n';

interface ServicesMarqueeProps {
  dict: SiteDictionary;
}

export function ServicesMarquee({ dict }: ServicesMarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstGroup = track?.querySelector<HTMLElement>('.mq-group:not([aria-hidden="true"])');
    if (!track || !firstGroup) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionPreference.matches;
    let isInView = false;
    let rafId = 0;
    let halfWidth = firstGroup.getBoundingClientRect().width;
    let x = 0;
    let prevY = window.scrollY;
    let velocity = 0;

    const measure = () => {
      halfWidth = firstGroup.getBoundingClientRect().width;
    };

    const stop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const tick = () => {
      rafId = 0;
      if (reducedMotion || !isInView || document.hidden) return;

      const scrollY = window.scrollY;
      velocity += (scrollY - prevY - velocity) * 0.1;
      prevY = scrollY;
      x += 0.65 + Math.min(Math.abs(velocity), 55) * 0.22;

      if (halfWidth > 0) {
        track.style.transform = `translate3d(${-(x % halfWidth)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion || !isInView || document.hidden || rafId) return;
      rafId = requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) stop();
      else start();
    };

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(measure)
      : null;
    resizeObserver?.observe(firstGroup);
    window.addEventListener('resize', measure, { passive: true });

    const intersectionObserver = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver((entries) => {
          const entry = entries[0];
          isInView = Boolean(entry?.isIntersecting);
          if (isInView) start();
          else stop();
        }, { rootMargin: '120px' })
      : null;

    if (intersectionObserver) {
      intersectionObserver.observe(track);
    } else {
      isInView = true;
      start();
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
    motionPreference.addEventListener('change', onMotionPreferenceChange);

    return () => {
      stop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionPreference.removeEventListener('change', onMotionPreferenceChange);
    };
  }, []);

  const items = dict.marquee.items;

  const renderItems = (isDuplicate: boolean) =>
    items.map((label, index) => {
      const visualIndex = index + (isDuplicate ? items.length : 0);
      return (
        <span
          key={`${label}-${visualIndex}`}
          className={`mq-item ${visualIndex % 2 === 0 ? 'mq-item-outline' : 'mq-item-solid'}`}
        >
          <b dir="auto">{label}</b>
          <i className="mq-sep" aria-hidden="true">
            ✦
          </i>
        </span>
      );
    });

  return (
    <div className="marquee-band" dir="ltr" role="region" aria-label={dict.services.label}>
      <div ref={trackRef} className="mq-track" dir="ltr">
        <div className="mq-group">{renderItems(false)}</div>
        <div className="mq-group" aria-hidden="true">{renderItems(true)}</div>
      </div>
    </div>
  );
}

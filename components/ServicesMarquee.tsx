'use client';

import { useEffect, useRef } from 'react';
import type { SiteDictionary } from '@/lib/i18n';

interface ServicesMarqueeProps {
  dict: SiteDictionary;
}

export function ServicesMarquee({ dict }: ServicesMarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const primaryGroupRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const primaryGroup = primaryGroupRef.current;
    if (!track || !primaryGroup) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;

    let rafId = 0;
    let halfWidth = 0;
    let x = 0;
    let prevY = window.scrollY;
    let velocity = 0;
    let isVisible = false;

    const measure = () => {
      halfWidth = primaryGroup.getBoundingClientRect().width;
    };

    const tick = () => {
      rafId = 0;
      if (!isVisible) return;

      const y = window.scrollY;
      velocity += (y - prevY - velocity) * 0.1;
      prevY = y;
      x += 0.65 + Math.min(Math.abs(velocity), 55) * 0.22;

      if (halfWidth > 0) {
        track.style.transform = `translate3d(${-(x % halfWidth)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (isVisible && !rafId) rafId = window.requestAnimationFrame(tick);
    };

    const resizeObserver =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    resizeObserver?.observe(primaryGroup);
    window.addEventListener('resize', measure, { passive: true });
    measure();

    const intersectionObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                schedule();
              } else if (rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
              }
            },
            { rootMargin: '120px 0px' }
          );

    if (intersectionObserver) {
      intersectionObserver.observe(track);
    } else {
      isVisible = true;
      schedule();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const renderItems = (group: 'primary' | 'duplicate') => (
    <div
      ref={group === 'primary' ? primaryGroupRef : undefined}
      className="flex shrink-0"
      aria-hidden={group === 'duplicate' ? true : undefined}
    >
      {dict.marquee.items.map((label, index) => (
        <span
          key={`${group}-${label}-${index}`}
          className={`mq-item ${index % 2 === 0 ? 'mq-item-outline' : 'mq-item-solid'}`}
        >
          <b dir="auto">{label}</b>
          <i className="mq-sep" aria-hidden="true">
            ✦
          </i>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-band" dir="ltr" role="region" aria-label={dict.services.label}>
      <div ref={trackRef} className="mq-track" dir="ltr">
        {renderItems('primary')}
        {renderItems('duplicate')}
      </div>
    </div>
  );
}

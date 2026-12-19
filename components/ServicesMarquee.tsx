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
    if (!track) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let rafId = 0;
    let x = 0;
    let prevY = window.scrollY;
    let vel = 0;

    const tick = () => {
      const y = window.scrollY;
      vel += (y - prevY - vel) * 0.1;
      prevY = y;
      x += 0.65 + Math.min(Math.abs(vel), 55) * 0.22;
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        const offset = x % halfWidth;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const repeatedItems = [...dict.marquee.items, ...dict.marquee.items];

  return (
    <div className="marquee-band" dir="ltr" aria-label={dict.services.label}>
      <div ref={trackRef} className="mq-track" dir="ltr">
        {repeatedItems.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className={`mq-item ${idx % 2 === 0 ? 'mq-item-outline' : 'mq-item-solid'}`}
          >
            <b dir="auto">{label}</b>
            <i className="mq-sep" aria-hidden="true">
              ✦
            </i>
          </span>
        ))}
      </div>
    </div>
  );
}

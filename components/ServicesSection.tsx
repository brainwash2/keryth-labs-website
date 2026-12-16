'use client';

import { ArrowRight } from 'lucide-react';
import type { ProjectTypeKey } from '@/lib/enquiry';
import type { SiteDictionary } from '@/lib/i18n';

interface ServicesSectionProps {
  dict: SiteDictionary;
  onSelectService: (projectType: ProjectTypeKey) => void;
}

export function ServicesSection({ dict, onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" data-shape="2" className="sec wrap">
      <div className="sec-head services-head">
        <span className="sec-head-label studio-label">{dict.services.label}</span>
        <h2 className="h-sec">
          <span>{dict.services.headingStart} </span>
          <em>{dict.services.headingEmphasis}</em>
        </h2>
      </div>

      <div className="border-t border-[var(--line)]">
        {dict.services.items.map((service) => (
          <button
            key={service.title}
            type="button"
            onClick={() => onSelectService(service.projectType)}
            className="svc-row group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-2)] focus-visible:ring-inset"
          >
            <span className="md:col-span-6 max-[860px]:pe-12 font-display font-normal text-[clamp(26px,3.3vw,52px)] leading-[1.06] tracking-[-0.02em]">
              {service.title}
            </span>
            <p className="svc-desc md:col-span-5 m-0 text-[15px] leading-[1.6] text-[#bdbcb6]">
              {service.description}
            </p>
            <span
              className="absolute end-0 top-[clamp(22px,2.6vw,36px)] flex justify-end text-[#8db4ff] group-hover:text-[#050811] group-focus-visible:text-[#050811] transition-transform duration-300 group-hover:translate-x-1 min-[861px]:static min-[861px]:col-span-1"
              aria-hidden="true"
            >
              <ArrowRight className="w-5 h-5" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

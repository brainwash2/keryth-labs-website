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
      <div className="sec-head">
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
            className="svc-row group"
          >
            <span className="md:col-span-6 font-display font-normal text-[clamp(26px,3.3vw,52px)] leading-[1.06] tracking-[-0.02em]">
              {service.title}
            </span>
            <p className="svc-desc md:col-span-5 m-0 text-[15px] leading-[1.6] text-[#bdbcb6]">
              {service.description}
            </p>
            <span
              className="hidden md:flex md:col-span-1 justify-end text-[#f3f2ee] group-hover:text-[#050811] transition-transform duration-300 group-hover:translate-x-1"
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

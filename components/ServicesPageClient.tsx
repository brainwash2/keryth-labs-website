'use client';

import { useEffect, useState } from 'react';
import { useEffect, useState } from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ServicesSection } from '@/components/ServicesSection';
import type { ProjectTypeKey } from '@/lib/enquiry';
import type { SiteDictionary } from '@/lib/i18n';

export function ServicesPageClient({ dict }: { dict: SiteDictionary }) {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);
  const selectService = (projectType: ProjectTypeKey) => {
    router.push(`/${dict.lang}/contact?projectType=${encodeURIComponent(projectType)}`);
  };

  return (
    <div data-testid="services-page-ready" data-ready={isHydrated ? 'true' : 'false'}>
      <ServicesSection dict={dict} headingLevel="h1" onSelectService={selectService} />
      <div className="wrap flex flex-wrap items-center justify-between gap-5 border-t border-[var(--line)] py-8">
        <p className="m-0 max-w-[48ch] text-[14px] leading-[1.65] text-[var(--silver)]">
          {dict.lang === 'fr'
            ? 'Chaque périmètre est défini autour de vos contraintes opérationnelles, de vos utilisateurs et de votre feuille de route.'
            : dict.lang === 'ar'
              ? 'يُحدّد نطاق كل تعاون وفق متطلباتك التشغيلية ومستخدميك وخارطة طريق منتجك.'
              : 'Each engagement is scoped around your operating constraints, users and product roadmap.'}
        </p>
        <Link href={`/${dict.lang}/pricing`} className="inline-flex items-center gap-2 text-[13px] text-[var(--accent-soft)] hover:text-[var(--ink)]">
          <span>{dict.lang === 'fr' ? 'Voir les modèles de collaboration' : dict.lang === 'ar' ? 'استكشف باقات التعاون' : 'Explore engagement models'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

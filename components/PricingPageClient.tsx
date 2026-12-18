'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { EngagementModelKey } from '@/lib/enquiry';
import { EngagementSection } from '@/components/EngagementSection';
import type { SiteDictionary } from '@/lib/i18n';

export function PricingPageClient({ dict }: { dict: SiteDictionary }) {
  const router = useRouter();
  const selectEngagement = (model: EngagementModelKey) => {
    router.push(`/${dict.lang}/contact?engagement=${encodeURIComponent(model)}`);
  };
  const selectEcommerce = () => router.push(`/${dict.lang}/contact?projectType=ecommerce`);

  return (
    <>
      <EngagementSection
        dict={dict}
        headingLevel="h1"
        onSelectEngagement={selectEngagement}
        onSelectEcommerce={selectEcommerce}
      />
      <div className="wrap flex justify-end border-t border-[var(--line)] py-8">
        <Link href={`/${dict.lang}/contact`} className="inline-flex items-center gap-2 text-[13px] text-[var(--accent-soft)] hover:text-[var(--ink)]">
          <span>{dict.lang === 'fr' ? 'Parlons de votre projet' : dict.lang === 'ar' ? 'لنتحدث عن مشروعك' : 'Discuss your project'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

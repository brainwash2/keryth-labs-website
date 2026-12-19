'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ContactSection } from '@/components/ContactSection';
import type { EngagementModelKey, ProjectTypeKey } from '@/lib/enquiry';
import type { SiteDictionary } from '@/lib/i18n';

interface ContactPageClientProps {
  dict: SiteDictionary;
}

interface ContactPageFormProps {
  dict: SiteDictionary;
  initialProjectType: ProjectTypeKey;
  initialEngagementModel: EngagementModelKey;
}

export function ContactPageClient({ dict }: ContactPageClientProps) {
  const searchParams = useSearchParams();
  const requestedProjectType = searchParams.get('projectType');
  const requestedEngagement = searchParams.get('engagement');

  const initialProjectType =
    dict.contact.form.projectTypes.find((item) => item.value === requestedProjectType)?.value ?? 'custom-software';
  const requestedEngagementModel = dict.contact.form.engagementOptions.find(
    (item) => item.value === requestedEngagement
  )?.value;
  const customEngineeringTypes: ProjectTypeKey[] = [
    'custom-software',
    'ai-engineering',
    'automation',
    'digital-product',
  ];
  const initialEngagementModel =
    requestedEngagementModel ??
    (customEngineeringTypes.includes(initialProjectType) ? 'undecided' : 'focused');

  return (
    <ContactPageForm
      key={`${initialProjectType}-${initialEngagementModel}`}
      dict={dict}
      initialProjectType={initialProjectType}
      initialEngagementModel={initialEngagementModel}
    />
  );
}

function ContactPageForm({ dict, initialProjectType, initialEngagementModel }: ContactPageFormProps) {
  const [projectType, setProjectType] = useState<ProjectTypeKey>(initialProjectType);
  const [engagementModel, setEngagementModel] = useState<EngagementModelKey>(initialEngagementModel);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);

  return (
    <ContactSection
      dict={dict}
      headingLevel="h1"
      projectType={projectType}
      engagementModel={engagementModel}
      preparedBrief={preparedBrief}
      onProjectTypeChange={setProjectType}
      onEngagementModelChange={setEngagementModel}
      onPreparedBriefChange={setPreparedBrief}
    />
  );
}

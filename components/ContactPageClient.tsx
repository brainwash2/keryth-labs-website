'use client';

import { useState } from 'react';
import { ContactSection } from '@/components/ContactSection';
import type { EngagementModelKey, ProjectTypeKey } from '@/lib/enquiry';
import type { SiteDictionary } from '@/lib/i18n';

interface ContactPageClientProps {
  dict: SiteDictionary;
  initialProjectType: ProjectTypeKey;
  initialEngagementModel: EngagementModelKey;
}

export function ContactPageClient({
  dict,
  initialProjectType,
  initialEngagementModel,
}: ContactPageClientProps) {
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

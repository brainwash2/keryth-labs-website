export type Locale = 'en' | 'fr' | 'ar';

export type ProjectTypeKey =
  | 'custom-software'
  | 'ecommerce'
  | 'ai-engineering'
  | 'automation'
  | 'digital-product'
  | 'other';

export type EngagementModelKey =
  | 'focused'
  | 'product'
  | 'ongoing'
  | 'undecided';

const CUSTOM_ENGINEERING_TYPES: readonly ProjectTypeKey[] = [
  'custom-software',
  'ai-engineering',
  'automation',
  'digital-product',
];

export function getDefaultEngagementModel(projectType: ProjectTypeKey): EngagementModelKey {
  return CUSTOM_ENGINEERING_TYPES.includes(projectType) ? 'undecided' : 'focused';
}

export interface EnquiryInput {
  name: string;
  email: string;
  company: string;
  projectType: ProjectTypeKey;
  engagementModel: EngagementModelKey;
  message: string;
  consent: boolean;
}

export interface EnquiryErrors {
  name?: string;
  email?: string;
  message?: string;
  consent?: string;
}

export interface EnquiryValidationMessages {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  messageTooShort: string;
  consentRequired: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(
  input: EnquiryInput,
  messages: EnquiryValidationMessages
): { valid: boolean; errors: EnquiryErrors } {
  const errors: EnquiryErrors = {};

  if (!input.name.trim()) {
    errors.name = messages.nameRequired;
  }

  const trimmedEmail = input.email.trim();
  if (!trimmedEmail) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = messages.emailInvalid;
  }

  const trimmedMessage = input.message.trim();
  if (!trimmedMessage) {
    errors.message = messages.messageRequired;
  } else if (trimmedMessage.length < 15) {
    errors.message = messages.messageTooShort;
  }

  if (!input.consent) {
    errors.consent = messages.consentRequired;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface BriefLabels {
  header: string;
  name: string;
  email: string;
  company: string;
  notSpecified: string;
  projectType: string;
  engagementModel: string;
  brief: string;
}

export function formatEnquiryBrief(
  input: EnquiryInput,
  labels: BriefLabels,
  projectTypeLabel: string,
  engagementModelLabel: string
): string {
  const lines = [
    labels.header,
    '—'.repeat(32),
    `${labels.name}: ${input.name.trim()}`,
    `${labels.email}: ${input.email.trim()}`,
    `${labels.company}: ${input.company.trim() || labels.notSpecified}`,
    `${labels.projectType}: ${projectTypeLabel}`,
    `${labels.engagementModel}: ${engagementModelLabel}`,
    '',
    `${labels.brief}:`,
    input.message.trim(),
  ];
  return lines.join('\n');
}

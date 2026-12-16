export const BUSINESS_EMAIL = 'sirmohamed6@gmail.com';

export function buildEnquiryMailto(brief: string): string {
  const subject = 'Project enquiry — KERYTH LABS';
  return `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
}

export const BUSINESS_EMAIL = (process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? '').trim();
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
export const WHATSAPP_DISPLAY = WHATSAPP_NUMBER ? `+${WHATSAPP_NUMBER}` : '';

export function buildEnquiryMailto(brief: string): string {
  if (!BUSINESS_EMAIL) return '';
  const subject = 'Project enquiry — KERYTH LABS';
  return `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
}

export function buildEnquiryWhatsApp(brief: string): string {
  if (!WHATSAPP_NUMBER) return '';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(brief)}`;
}

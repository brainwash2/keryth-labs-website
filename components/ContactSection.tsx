'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown, Copy, Download, Mail, MessageCircle, RotateCcw, Send } from 'lucide-react';
import {
  formatEnquiryBrief,
  validateEnquiry,
  type EngagementModelKey,
  type EnquiryErrors,
  type ProjectTypeKey,
} from '@/lib/enquiry';
import type { SiteDictionary } from '@/lib/i18n';
import { BUSINESS_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, buildEnquiryMailto, buildEnquiryWhatsApp } from '@/lib/contact';

interface ContactSectionProps {
  dict: SiteDictionary;
  projectType: ProjectTypeKey;
  engagementModel: EngagementModelKey;
  preparedBrief: string | null;
  onProjectTypeChange: (value: ProjectTypeKey) => void;
  onEngagementModelChange: (value: EngagementModelKey) => void;
  onPreparedBriefChange: (brief: string | null) => void;
  headingLevel?: 'h1' | 'h2';
  formOnly?: boolean;
}

export function ContactSection({
  dict,
  projectType,
  engagementModel,
  preparedBrief,
  onProjectTypeChange,
  onEngagementModelChange,
  onPreparedBriefChange,
  headingLevel = 'h2',
  formOnly = false,
}: ContactSectionProps) {
  const Heading = headingLevel === 'h1' ? 'h1' : 'h2';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendState, setSendState] = useState<
    'idle' | 'success' | 'error' | 'setup' | 'rate-limited' | 'too-large' | 'invalid'
  >('idle');
  const [website, setWebsite] = useState('');
  const preparedBriefRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preparedBrief) return;
    preparedBriefRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [preparedBrief]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateEnquiry(
      {
        name,
        email,
        company,
        projectType,
        engagementModel,
        message,
        consent,
      },
      dict.contact.form.validation
    );

    if (!result.valid) {
      setErrors(result.errors);
      onPreparedBriefChange(null);

      const firstInvalidField = [
        ['name', 'enquiry-name'],
        ['email', 'enquiry-email'],
        ['message', 'enquiry-message'],
        ['consent', 'enquiry-consent'],
      ].find(([field]) => Boolean(result.errors[field as keyof EnquiryErrors]));

      if (firstInvalidField) {
        window.requestAnimationFrame(() => {
          const element = document.getElementById(firstInvalidField[1]);
          element?.focus({ preventScroll: true });
          element?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'center',
          });
        });
      }
      return;
    }

    setErrors({});
    setSendState('idle');
    const projectTypeLabel =
      dict.contact.form.projectTypes.find((item) => item.value === projectType)?.label ??
      projectType;
    const engagementModelLabel =
      dict.contact.form.engagementOptions.find((item) => item.value === engagementModel)?.label ??
      engagementModel;

    const brief = formatEnquiryBrief(
      {
        name,
        email,
        company,
        projectType,
        engagementModel,
        message,
        consent,
      },
      dict.contact.form.briefLabels,
      projectTypeLabel,
      engagementModelLabel
    );

    onPreparedBriefChange(brief);
    setCopied(false);
    setSendState('idle');
  };

  const handleSend = async () => {
    if (!preparedBrief || sending || sendState === 'success') return;
    setSending(true);
    setSendState('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          projectType,
          engagementModel,
          message,
          consent,
          lang: dict.lang,
          website,
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as { code?: string };

      if (response.status === 503 && payload.code === 'email_not_configured') {
        setSendState('setup');
        return;
      }
      if (response.status === 429 && payload.code === 'rate_limited') {
        setSendState('rate-limited');
        return;
      }
      if (response.status === 413 && payload.code === 'payload_too_large') {
        setSendState('too-large');
        return;
      }
      if (response.status === 400) {
        setSendState('invalid');
        return;
      }
      if (!response.ok) {
        setSendState('error');
        return;
      }
      setSendState('success');
    } catch {
      setSendState('error');
    } finally {
      setSending(false);
    }
  };

  const handleCopy = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = preparedBrief;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  const handleDownload = () => {
    if (!preparedBrief) return;
    const blob = new Blob([preparedBrief], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `keryth-labs-enquiry-${dict.lang}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setConsent(false);
    setWebsite('');
    setErrors({});
    onPreparedBriefChange(null);
    setCopied(false);
    setSendState('idle');
  };

  const inputBaseClass =
    'w-full rounded-[12px] bg-[var(--black)]/75 border border-[var(--input-line)] px-4 py-3.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--gray)] placeholder:opacity-100 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/45 transition-colors';

  return (
    <section
      id={formOnly ? undefined : 'contact'}
      data-shape="0"
      className={formOnly ? 'min-w-0' : 'sec wrap'}
    >
      {!formOnly && (
        <div className="sec-head">
          <span className="sec-head-label studio-label">{dict.contact.label}</span>
          <Heading className="h-sec">
            <span>{dict.contact.headingStart} </span>
            <em>{dict.contact.headingEmphasis}</em>
          </Heading>
        </div>
      )}

      <div
        className={
          formOnly
            ? 'grid grid-cols-1 items-start'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'
        }
      >
        {!formOnly && (
          <>
            {/* Left column: honest studio details */}
        <div className="lg:col-span-5 flex flex-col gap-7 min-w-0">
          <p className="m-0 text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-[var(--ink)] max-w-[44ch]">
            {dict.contact.intro}
          </p>

          <dl className="m-0 border-t border-[var(--line)]">
            {dict.contact.details.map((detail) => (
              <div
                key={detail.label}
                className="flex flex-wrap items-baseline justify-between gap-3 py-4 border-b border-[var(--line)]"
              >
                <dt className="studio-label text-[var(--gray)]">{detail.label}</dt>
                <dd className="m-0 text-[15px] text-[var(--ink)]">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-5">
            <span className="studio-label text-[var(--gray)]">{dict.contact.directContactLabel}</span>
            {BUSINESS_EMAIL && (
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="group inline-flex flex-wrap items-center gap-3 text-[var(--ink)] transition-colors hover:text-white"
              >
                <Mail className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
                <span className="text-[14px]">{dict.contact.emailLinkLabel}</span>
                <span className="ms-auto break-all text-[13px] text-[var(--silver)] group-hover:text-[var(--ink)]">
                  <bdi dir="ltr">{BUSINESS_EMAIL}</bdi>
                </span>
              </a>
            )}
            {WHATSAPP_NUMBER && (
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-wrap items-center gap-3 text-[var(--ink)] transition-colors hover:text-white"
              >
                <MessageCircle className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
                <span className="text-[14px]">{dict.contact.whatsappLinkLabel}</span>
                <span className="ms-auto text-[13px] text-[var(--silver)] group-hover:text-[var(--ink)]">
                  <bdi dir="ltr" className="tabular-nums">{WHATSAPP_DISPLAY}</bdi>
                </span>
              </a>
            )}
          </div>

          <div className="glass-surface rounded-[18px] p-5 border border-transparent">
            <p className="m-0 text-[13.5px] leading-[1.6] text-[var(--silver)]">
              {dict.contact.locationNote}
            </p>
          </div>
        </div>
          </>
        )}

        {/* Right column: validated enquiry form & honest brief fallback */}
        <div
          className={
            formOnly
              ? 'w-full glass-surface rounded-[var(--r-g)] p-[clamp(24px,3.2vw,44px)] border border-transparent min-w-0'
              : 'lg:col-span-7 glass-surface rounded-[var(--r-g)] p-[clamp(24px,3.2vw,44px)] border border-transparent min-w-0'
          }
        >
          {preparedBrief ? (
            <div ref={preparedBriefRef} id="contact-brief" role="region" aria-live="polite" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2 border-b border-[var(--line)] pb-4">
                <span className="studio-label text-[var(--accent-pale)]">{dict.contact.label}</span>
                <h3 className="font-display font-normal text-[clamp(28px,2.8vw,40px)] leading-[1.1] text-[var(--ink)] m-0">
                  {dict.contact.form.preparedTitle}
                </h3>
                <p className="m-0 text-[14px] leading-[1.6] text-[var(--silver)]">
                  {dict.contact.form.preparedNotice}
                </p>
              </div>

              <pre className="m-0 p-4 rounded-[14px] bg-[var(--black)]/85 border border-[var(--line)] font-mono-code text-[12.5px] leading-[1.65] text-[var(--ink)] whitespace-pre-wrap break-words overflow-x-auto">
                {preparedBrief}
              </pre>

              {sendState === 'success' && (
                <p role="status" className="m-0 text-[14px] text-emerald-300">
                  {dict.contact.form.sendSuccessNotice}
                </p>
              )}
              {sendState === 'error' && (
                <p role="alert" className="m-0 text-[14px] text-[#ff9ba8]">
                  {dict.contact.form.sendErrorNotice}
                </p>
              )}
              {sendState === 'setup' && (
                <p role="alert" className="m-0 text-[14px] text-amber-200">
                  {dict.contact.form.sendSetupNotice}
                </p>
              )}
              {sendState === 'rate-limited' && (
                <p role="alert" className="m-0 text-[14px] text-[#ffcf86]">
                  {dict.contact.form.sendRateLimitNotice}
                </p>
              )}
              {sendState === 'too-large' && (
                <p role="alert" className="m-0 text-[14px] text-[#ffcf86]">
                  {dict.contact.form.sendPayloadTooLargeNotice}
                </p>
              )}
              {sendState === 'invalid' && (
                <p role="alert" className="m-0 text-[14px] text-[#ffcf86]">
                  {dict.contact.form.sendValidationNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                {sendState !== 'success' &&
                  sendState !== 'setup' &&
                  sendState !== 'too-large' &&
                  sendState !== 'invalid' && (
                  <button
                    type="button"
                    onClick={handleSend}
                    disabled={sending}
                    aria-busy={sending}
                    className="k-btn k-btn-solid w-full sm:w-auto disabled:cursor-wait disabled:opacity-65"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {sending
                        ? dict.contact.form.sendingButton
                        : sendState !== 'idle'
                          ? dict.contact.form.retryButton
                          : dict.contact.form.sendEmailButton}
                    </span>
                  </button>
                )}

                {BUSINESS_EMAIL && (
                  <a
                    href={buildEnquiryMailto(preparedBrief)}
                    className={`k-btn ${sendState === 'setup' ? 'k-btn-solid' : 'k-btn-ghost glass-surface'}`}
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{dict.contact.form.emailDraftButton}</span>
                  </a>
                )}

                {WHATSAPP_NUMBER && (
                  <a
                    href={buildEnquiryWhatsApp(preparedBrief)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="k-btn k-btn-ghost glass-surface"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{dict.contact.form.sendWhatsAppButton}</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="k-btn k-btn-ghost glass-surface"
                >
                  {copied ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {copied ? dict.contact.form.copiedButton : dict.contact.form.copyButton}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="k-btn k-btn-ghost glass-surface"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{dict.contact.form.downloadButton}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onPreparedBriefChange(null)}
                  className="ms-auto inline-flex items-center gap-2 text-[13.5px] text-[var(--silver)] hover:text-[var(--ink)] bg-transparent border-0 cursor-pointer py-2 px-1 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{dict.contact.form.editButton}</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="enquiry-website">Leave this field empty</label>
                <input
                  id="enquiry-website"
                  name="website"
                  type="text"
                  autoComplete="off"
                  tabIndex={-1}
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="enquiry-name" className="studio-label text-[var(--silver)]">
                    {dict.contact.form.nameLabel} *
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={dict.contact.form.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    className={`${inputBaseClass} ${
                      errors.name ? 'border-[#ff6b81]' : ''
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="enquiry-name-error"
                      role="alert"
                      className="m-0 text-[12.5px] text-[#ff8a9b]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="enquiry-email" className="studio-label text-[var(--silver)]">
                    {dict.contact.form.emailLabel} *
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={dict.contact.form.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email ? 'border-[#ff6b81]' : ''
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="enquiry-email-error"
                      role="alert"
                      className="m-0 text-[12.5px] text-[#ff8a9b]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="enquiry-company" className="studio-label text-[var(--silver)]">
                  {dict.contact.form.companyLabel}
                </label>
                <input
                  id="enquiry-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={dict.contact.form.companyPlaceholder}
                  className={inputBaseClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="enquiry-project-type" className="studio-label text-[var(--silver)]">
                    {dict.contact.form.projectTypeLabel}
                  </label>
                  <div className="relative min-w-0">
                    <select
                      id="enquiry-project-type"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => onProjectTypeChange(e.target.value as ProjectTypeKey)}
                      className={`${inputBaseClass} cursor-pointer appearance-none pe-11 text-[14px]`}
                    >
                      {dict.contact.form.projectTypes.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[var(--coal)] text-[var(--ink)]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gray)]" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="enquiry-engagement" className="studio-label text-[var(--silver)]">
                    {dict.contact.form.engagementLabel}
                  </label>
                  <div className="relative min-w-0">
                    <select
                      id="enquiry-engagement"
                      name="engagementModel"
                      value={engagementModel}
                      onChange={(e) => onEngagementModelChange(e.target.value as EngagementModelKey)}
                      className={`${inputBaseClass} cursor-pointer appearance-none pe-11 text-[14px]`}
                    >
                      {dict.contact.form.engagementOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[var(--coal)] text-[var(--ink)]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--gray)]" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="enquiry-message" className="studio-label text-[var(--silver)]">
                  {dict.contact.form.messageLabel} *
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder={dict.contact.form.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                  className={`${inputBaseClass} resize-y min-h-[128px] ${
                    errors.message ? 'border-[#ff6b81]' : ''
                  }`}
                />
                {errors.message && (
                  <p
                    id="enquiry-message-error"
                    role="alert"
                    className="m-0 text-[12.5px] text-[#ff8a9b]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-start gap-3 cursor-pointer text-[13.5px] leading-[1.55] text-[var(--silver)]">
                  <input
                    id="enquiry-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                    }}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? 'enquiry-consent-error' : undefined}
                    className="mt-0.5 w-5 h-5 accent-[var(--accent)] shrink-0 cursor-pointer"
                  />
                  <span>
                    {dict.contact.form.consentText}{' '}
                    <Link
                      href={`/${dict.lang}/privacy`}
                      className="text-[var(--accent-soft)] underline underline-offset-4 hover:text-[var(--ink)]"
                    >
                      {dict.contact.form.consentLinkText}
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p
                    id="enquiry-consent-error"
                    role="alert"
                    className="m-0 text-[12.5px] text-[#ff8a9b]"
                  >
                    {errors.consent}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button type="submit" className="k-btn k-btn-solid w-full sm:w-auto">
                  <span>{dict.contact.form.submitLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[13.5px] text-[var(--gray)] hover:text-[var(--ink)] bg-transparent border-0 cursor-pointer py-2 px-1 transition-colors"
                >
                  {dict.contact.form.resetLabel}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

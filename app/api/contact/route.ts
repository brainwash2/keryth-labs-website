import { NextRequest, NextResponse } from 'next/server';
import {
  formatEnquiryBrief,
  validateEnquiry,
  type EngagementModelKey,
  type EnquiryInput,
  type Locale,
  type ProjectTypeKey,
} from '@/lib/enquiry';
import { getDictionary } from '@/lib/i18n';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 4;
const RATE_LIMIT_MAX_ENTRIES = 2_048;
const RATE_LIMIT_PRUNE_INTERVAL_MS = 60 * 1000;

// This in-memory limiter is bounded and applies only within one running
// serverless instance. It is not a distributed abuse-control mechanism;
// use a shared store or edge/WAF rate limiting for cross-instance protection.
const requestWindows = new Map<string, { count: number; resetAt: number }>();
let lastRequestWindowPruneAt = 0;

const projectTypes = new Set<ProjectTypeKey>([
  'custom-software',
  'ecommerce',
  'ai-engineering',
  'automation',
  'digital-product',
  'other',
]);
const engagementModels = new Set<EngagementModelKey>([
  'focused',
  'product',
  'ongoing',
  'undecided',
]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getRateLimitKey(request: NextRequest): string {
  // Vercel overwrites x-real-ip / x-forwarded-for and documents both as the
  // public client IP. Trust the platform header in Vercel deployments; do not
  // fall back to a client-supplied forwarding chain if it is unexpectedly absent.
  const vercelClientIp = request.headers.get('x-real-ip')?.trim();
  if (vercelClientIp) return vercelClientIp;
  if (process.env.VERCEL === '1') return 'unknown';

  // Non-Vercel fallback for local development or a separately configured
  // reverse proxy. Only use this when the runtime's proxy trust contract is known.
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

function pruneExpiredRequestWindows(now: number): void {
  for (const [entryKey, entry] of requestWindows) {
    if (entry.resetAt <= now) requestWindows.delete(entryKey);
  }
  lastRequestWindowPruneAt = now;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const current = requestWindows.get(key);

  if (current && current.resetAt > now) {
    if (current.count >= RATE_LIMIT_MAX) return true;
    current.count += 1;
    return false;
  }

  if (current) requestWindows.delete(key);

  if (
    now - lastRequestWindowPruneAt >= RATE_LIMIT_PRUNE_INTERVAL_MS ||
    requestWindows.size >= RATE_LIMIT_MAX_ENTRIES
  ) {
    pruneExpiredRequestWindows(now);
  }

  // Do not evict active clients' counters to make room for new identities.
  // When the bounded table is full, fail closed for unseen/expired identities
  // until an existing entry expires and is pruned.
  if (requestWindows.size >= RATE_LIMIT_MAX_ENTRIES) return true;

  requestWindows.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  return false;
}

const MAX_REQUEST_BYTES = 12_000;
// Drain modest overruns so HTTP clients can receive the 413 response cleanly.
// The body is never buffered beyond MAX_REQUEST_BYTES; requests beyond this
// bounded drain ceiling are cancelled to limit bandwidth and request occupancy.
const MAX_DRAIN_BYTES = 64 * 1024;

function jsonError(status: number, code: string, message: string) {
  return NextResponse.json({ ok: false, code, error: message }, { status });
}

async function readJsonWithinLimit(
  request: NextRequest
): Promise<{ ok: true; value: unknown } | { ok: false; reason: 'too_large' | 'invalid_json' }> {
  const reader = request.body?.getReader();
  if (!reader) return { ok: false, reason: 'invalid_json' };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  let tooLarge = false;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;

      if (totalBytes > MAX_DRAIN_BYTES) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, reason: 'too_large' };
      }
      if (totalBytes > MAX_REQUEST_BYTES) {
        tooLarge = true;
        continue;
      }
      if (!tooLarge) chunks.push(value);
    }

    if (tooLarge) return { ok: false, reason: 'too_large' };

    const bytes = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }

    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, reason: 'invalid_json' };
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: NextRequest) {
  const contentLengthHeader = request.headers.get('content-length');
  const contentLength = contentLengthHeader ? Number(contentLengthHeader) : 0;
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return jsonError(413, 'payload_too_large', 'The enquiry is too large.');
  }

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return jsonError(403, 'invalid_origin', 'The request origin is not allowed.');
      }
    } catch {
      return jsonError(403, 'invalid_origin', 'The request origin is not allowed.');
    }
  }

  const key = getRateLimitKey(request);
  if (isRateLimited(key)) {
    return jsonError(429, 'rate_limited', 'Please wait before sending another enquiry.');
  }

  const parsed = await readJsonWithinLimit(request);
  if (!parsed.ok && parsed.reason === 'too_large') {
    return jsonError(413, 'payload_too_large', 'The enquiry is too large.');
  }
  if (!parsed.ok) {
    return jsonError(400, 'invalid_json', 'The request body must be valid JSON.');
  }
  const parsedPayload = parsed.value;

  if (
    parsedPayload === null ||
    typeof parsedPayload !== 'object' ||
    Array.isArray(parsedPayload)
  ) {
    return jsonError(400, 'invalid_payload', 'The request body must be a JSON object.');
  }
  const payload = parsedPayload as Record<string, unknown>;

  // Honeypot: return a generic success response without sending email to automated spam.
  if (typeof payload.website === 'string' && payload.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const lang: Locale = payload.lang === 'fr' ? 'fr' : payload.lang === 'ar' ? 'ar' : 'en';
  const dict = getDictionary(lang);
  const hasValidProjectType =
    typeof payload.projectType === 'string' &&
    projectTypes.has(payload.projectType as ProjectTypeKey);
  const hasValidEngagementModel =
    typeof payload.engagementModel === 'string' &&
    engagementModels.has(payload.engagementModel as EngagementModelKey);
  const input: EnquiryInput = {
    name: typeof payload.name === 'string' ? payload.name.trim() : '',
    email: typeof payload.email === 'string' ? payload.email.trim() : '',
    company: typeof payload.company === 'string' ? payload.company.trim() : '',
    projectType:
      typeof payload.projectType === 'string' && projectTypes.has(payload.projectType as ProjectTypeKey)
        ? (payload.projectType as ProjectTypeKey)
        : 'other',
    engagementModel:
      typeof payload.engagementModel === 'string' &&
      engagementModels.has(payload.engagementModel as EngagementModelKey)
        ? (payload.engagementModel as EngagementModelKey)
        : 'undecided',
    message: typeof payload.message === 'string' ? payload.message.trim() : '',
    consent: payload.consent === true,
  };

  if (
    input.name.length < 2 ||
    input.name.length > 120 ||
    !emailPattern.test(input.email) ||
    input.email.length > 254 ||
    input.company.length > 160 ||
    input.message.length < 15 ||
    input.message.length > 5000 ||
    !input.consent ||
    !hasValidProjectType ||
    !hasValidEngagementModel
  ) {
    return jsonError(400, 'invalid_enquiry', 'Please review the required enquiry fields.');
  }

  const validation = validateEnquiry(input, dict.contact.form.validation);
  if (!validation.valid) {
    return jsonError(400, 'invalid_enquiry', 'Please review the required enquiry fields.');
  }

  const recipient = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!recipient || !apiKey || !from) {
    return jsonError(503, 'email_not_configured', 'Email delivery is not configured. Use an alternative contact channel.');
  }

  const projectTypeLabel =
    dict.contact.form.projectTypes.find((item) => item.value === input.projectType)?.label ??
    input.projectType;
  const engagementModelLabel =
    dict.contact.form.engagementOptions.find((item) => item.value === input.engagementModel)?.label ??
    input.engagementModel;

  const brief = formatEnquiryBrief(
    input,
    dict.contact.form.briefLabels,
    projectTypeLabel,
    engagementModelLabel
  );
  const safeName = input.name.replace(/[\r\n]+/g, ' ').slice(0, 80);

  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      reply_to: input.email,
      subject: `KERYTH LABS — New project enquiry from ${safeName}`,
      text: brief,
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);

  if (!resendResponse || !resendResponse.ok) {
    return jsonError(502, 'email_delivery_failed', 'The email service could not accept the enquiry.');
  }
  return NextResponse.json({ ok: true });
}

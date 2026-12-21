# Project context

## Studio and website

KERYTH LABS is an independent software engineering studio based in Algeria and working with local and international clients. The studio presents services across custom software engineering, e-commerce, AI integrations, intelligent automation, internal tools, and digital products.

This repository is the public studio website, not the backend code for the projects shown in its portfolio. Its README states that the website does not require a database; the portfolio projects are presented from their own repositories and their backend services are not dependencies of this website.

**Repository:** https://github.com/brainwash2/keryth-labs-website  
**Production website:** https://keryth-labs-website.vercel.app/

The repository baseline used to create these documents was `5a817fa34ac40ee8866a6386aca6c77b6c378be7` on `main`. Re-check GitHub before relying on that SHA as the latest revision.

## Product and content principles

The website should communicate an independent engineering studio, not a generic template agency or a chatbot-only consultancy. Its scope includes custom software, e-commerce platforms, AI engineering and integrations, automation, internal tools, and digital products.

Do not invent or embellish business claims. In particular, do not create client testimonials, fabricated metrics, unverified project outcomes, certifications, guarantees, or claims that a project is live or commercially successful unless the repository or the user supplies evidence.

The portfolio currently contains four case-study entries:

| Order | Route slug |
| --- | --- |
| 01 | `radia-store` |
| 02 | `abc-store` |
| 03 | `dzwire-news` |
| 04 | `cryptobrainnews` |

The canonical slug list is in `lib/case-studies.ts`. Localized copy and project data are supplied through the site dictionaries. Do not rename or remove these slugs without explicit approval.

## Localization and routes

The supported locales are `en`, `fr`, and `ar`. The root route redirects to English. The locale layout sets the document language and direction; Arabic uses `dir="rtl"` and loads Noto Sans Arabic.

For each locale, inspect these routes:

| Route pattern | Page |
| --- | --- |
| `/[locale]` | Homepage |
| `/[locale]/work` | Work index |
| `/[locale]/services` | Engineering services |
| `/[locale]/pricing` | Pricing and engagement |
| `/[locale]/about` | About and process |
| `/[locale]/contact` | Contact and enquiry form |
| `/[locale]/legal` | Legal notice |
| `/[locale]/privacy` | Privacy notice |
| `/[locale]/work/radia-store` | Radia Store case study |
| `/[locale]/work/abc-store` | ABC Store case study |
| `/[locale]/work/dzwire-news` | DZWire News case study |
| `/[locale]/work/cryptobrainnews` | CryptoBrainNews case study |

The section route implementation currently declares `work`, `services`, `pricing`, and `about` as the primary section routes. Contact, legal, privacy, and case studies have their own route files.

Keep translated content semantically consistent across languages. Do not assume the Arabic version is correct merely because it renders right-to-left. Check actual Arabic text flow, punctuation, mixed-direction fragments, numerals, currencies, and inline Latin terms.

## Application architecture

- Next.js App Router with localized route segments.
- React components under `components/`.
- Shared dictionary data under `lib/i18n.ts` and `lib/i18n-ar.ts`.
- Localized metadata helpers in `lib/metadata.ts`.
- Case-study definitions and slug mapping in `lib/case-studies.ts`.
- Global styling and design tokens in `app/globals.css`.
- Browser regression tests in `tests/e2e/`.
- Optional visual-capture PDF assembly in `scripts/create-visual-evidence-pdfs.mjs`.

The app is configured for standalone output and strict TypeScript build behavior. Review the current source and configuration before proposing architecture changes.

## Current technology baseline

The baseline inspected for this documentation uses:

- Next.js 16.5.3, React 19, TypeScript 5.9.3.
- Tailwind CSS 4.3.5 and Motion.
- Lucide React.
- Bodoni Moda Variable, Plus Jakarta Sans Variable, and JetBrains Mono Variable.
- Noto Sans Arabic from `next/font/google` for the Arabic locale.
- ESLint 10.17.0 and `eslint-config-next` 16.5.3.
- Playwright 1.56.1.
- Node.js 22 in CI.

The versions above are a snapshot, not permission to upgrade or downgrade packages. `package.json` and `package-lock.json` are authoritative.

## Contact flow and environment

The contact form prepares and validates an enquiry brief in the browser. Server-side email delivery is optional and uses Resend when configured.

Environment variable names and intent:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional canonical origin used by metadata, sitemap, and robots. |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Public studio email displayed on the site and used as the enquiry recipient. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public WhatsApp number in international digits-only format. |
| `RESEND_API_KEY` | Server-only Resend API key. Never expose it with a `NEXT_PUBLIC_` prefix. |
| `RESEND_FROM_EMAIL` | Verified sender identity used by Resend. |

Use `.env.example` for placeholders and formatting notes. Never copy secrets into prompts, screenshots, commits, logs, or documentation.

When Resend is not configured, the site must clearly report that online email delivery is unavailable and retain the prepared brief for other contact paths. A successful UI mock is not proof of a real email delivery. Contact-flow browser tests must mock the API and must not call the live Resend service.

## SEO, security, and deployment

The App Router generates the sitemap and robots endpoints. Localized metadata is built through `lib/metadata.ts`. The Next.js configuration currently sets security response headers including content-type sniffing protection, referrer policy, frame protection, and a restrictive permissions policy.

Vercel builds the connected Git branch. Pull-request deployments are previews; production is served from the configured production branch/domain. Do not confuse preview status with production status, and do not alter production environment variables or deployment settings without approval.

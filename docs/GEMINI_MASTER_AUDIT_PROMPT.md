# KERYTH LABS — Comprehensive website audit

Use this as the first major task after the repository has been imported or synchronized in Google AI Studio Build and the persistent System Instructions have been configured.

---

You are reviewing the KERYTH LABS website as a senior frontend engineer, UI/UX auditor, accessibility reviewer, localization specialist, and skeptical technical reviewer.

## Audit objective

Perform one comprehensive, evidence-based audit of the current repository and the rendered website. Identify genuine defects, regressions, inconsistencies, and high-value improvements across all supported pages, locales, and screen sizes.

**This is an audit-only task. Do not modify, create, delete, reformat, or rename any project files. Do not install or remove dependencies. Do not push, sync, commit, merge, or deploy code.** Return the findings first and wait for explicit approval before implementing anything.

## Sources to inspect

1. Read `AGENTS.md`, `README.md`, and every relevant document in `docs/`.
2. Inspect the actual repository source, not just the README. Pay particular attention to:
   - `app/` and the localized App Router layouts/pages.
   - `app/globals.css`.
   - `components/`.
   - `lib/i18n.ts`, `lib/i18n-ar.ts`, `lib/metadata.ts`, and `lib/case-studies.ts`.
   - `tests/e2e/`, `package.json`, `next.config.ts`, and `.github/workflows/`.
   - Real portfolio media under `public/projects/`.
3. Inspect the live production website: https://keryth-labs-website.vercel.app/
4. Inspect the actual Google AI Studio preview for the imported project. State the exact preview URL/origin if visible.

Do not assume the live production website, imported repository, and AI Studio preview are identical. Compare them and report any differences. If a source cannot be reached, mark it as unavailable and continue with the sources that can be inspected.

## Product context

KERYTH LABS is an independent software engineering studio based in Algeria and working with local and international clients. Its positioning includes custom software engineering, e-commerce, AI integrations, intelligent automation, internal tools, and digital products.

Preserve the existing warm industrial/editorial design language and the Obsidian, Limestone, Copper, and Slate palette documented in `docs/DESIGN_SYSTEM.md`. Do not propose a generic template redesign. Do not invent customer outcomes, testimonials, metrics, business claims, legal statements, or project facts.

The site supports English (`en`), French (`fr`), and Arabic (`ar`). Arabic is a real RTL locale and must be reviewed as its own design experience.

## Required route coverage

Inspect all 12 route patterns in every locale (36 localized route checks):

- `/[locale]`
- `/[locale]/work`
- `/[locale]/services`
- `/[locale]/pricing`
- `/[locale]/about`
- `/[locale]/contact`
- `/[locale]/legal`
- `/[locale]/privacy`
- `/[locale]/work/radia-store`
- `/[locale]/work/abc-store`
- `/[locale]/work/dzwire-news`
- `/[locale]/work/cryptobrainnews`

If a route is inaccessible in the preview, do not guess what it looks like. Report the URL, environment, and failure.

## Required viewport coverage

At minimum, inspect:

- 1440×900 — wide desktop.
- 1280×900 — standard desktop.
- 1024×768 — compact laptop stress test.
- 768×900 — tablet.
- 390×844 — mobile.
- 360×800 — narrow mobile.

Scroll through each page. Do not judge a page solely from the first viewport. For key pages, inspect the hero, middle sections, footer, open navigation/menu states, relevant interactive sections, and form states.

The repo already contains an opt-in Playwright visual-capture workflow. Distinguish its actual automated sizes from any manual viewport checks. Do not imply that automated evidence exists for a size or state unless you can inspect the artifact.

## Audit dimensions

### A. Visual design and responsive UX
- Alignment, spacing, hierarchy, typography, line breaks, content density, section transitions, and consistency.
- Header, mobile navigation, language switcher, buttons, links, project cards, case-study layouts, images, footer, and overlays.
- Broken, missing, placeholder, poorly cropped, or inconsistent project imagery.
- Horizontal overflow, clipped content, crowded navigation, unusable controls, layout shifts, and breakpoint defects.
- Contrast and legibility across default, hover, active, disabled, and focus states.
- Animation quality and whether motion distracts from content or harms performance.

### B. Arabic and bidirectional layout
- Verify `lang`, `dir`, typography, page alignment, navigation order, buttons, and icons.
- Inspect Arabic/Latin mixing, brand names, URLs, email addresses, phone numbers, DZD/USD prices, numerals, percentages, punctuation, parentheses, and directional marks.
- Look for detached conjunctions or prefixes, reordered currency markers, awkward line wraps, and punctuation in the wrong visual position.
- Check actual page context and mobile screens, not isolated text fragments only.
- Flag false RTL fixes such as indiscriminately centering every mobile control or merely mirroring all icons.

### C. Accessibility and interaction
- Keyboard navigation, skip link, focus visibility, semantic landmarks/headings, accessible names, form labels, errors, and status announcements.
- Mobile touch targets and controls that rely on hover.
- Menu/dialog focus handling, Escape behavior, reduced-motion behavior, and WebGL/canvas lifecycle.
- Identify keyboard traps, obscured focus, inaccessible content, and contrast defects.

### D. Content and consistency
- Compare English, French, and Arabic meaning and completeness.
- Check service/pricing/FAQ consistency and ensure pricing notes and scope limitations are not contradicted elsewhere.
- Check internal links among homepage, services, pricing, work, case studies, contact, legal, and privacy pages.
- Verify that project screenshots and case-study claims are consistent with repository data.
- Flag confusing, unsupported, inaccurate, duplicated, placeholder, or stale content without inventing replacement facts.
- Check contact consent, validation, prepared brief, fallback options, and visible feedback.

### E. SEO and technical quality
- Localized titles/descriptions, canonical URLs, alternates, Open Graph, social images, sitemap, robots, and page-level metadata.
- Broken assets, console errors, runtime errors, hydration warnings, unnecessary client rendering, and expensive animation.
- Review relevant API/security behavior from source code, but do not test live endpoints with destructive or private data.
- Check the contact route and API source for correct validation and safe fallback behavior. Do not send a live enquiry.
- Review the actual scripts and CI workflow. Do not claim a check passed unless it ran and produced a result.

## Historical regression checklist

Previous audits raised the following items. They are historical hypotheses, not presumed open bugs. For each one, inspect the current source and rendering and assign exactly one status:

- **RESOLVED** — current implementation and evidence show the issue is fixed.
- **STILL PRESENT** — current evidence reproduces the issue.
- **PARTIAL** — some affected cases are fixed but others remain.
- **NOT REPRODUCIBLE** — the issue cannot be reproduced with the available evidence.
- **NOT INSPECTED** — the relevant route, viewport, or behavior could not be checked.

Do not repeat old findings as new defects without checking them.

### Historical findings: rendering, visual behavior, RTL, and performance

- F-01: dynamic rendering / static rendering behavior.
- F-02: Arabic letter spacing and uppercase styling.
- F-03: faux Arabic italics.
- F-04: bidirectional handling for logo, WhatsApp, copyright, and process content.
- F-05: centered Arabic mobile buttons.
- F-06: WebGL lifecycle and frame budgeting.
- F-07: metaball / decorative object overlap.
- F-08: hover behavior on touch devices.
- F-09: copper CTA arrow contrast.
- F-10: unnecessary Arabic font loading.
- F-11: localized metadata.
- F-12: Next.js 15 / ESLint 9 compatibility. The repository baseline has since been upgraded to Next.js 16.5.3 and ESLint 10.17.0; verify current implementation and CI rather than reporting this old version finding as still open without evidence.
- F-13: rate limiter Map pruning and request-header handling.

### Historical findings: page content and conversion flow

- Capability-list bullets or orphaned list formatting.
- Internal case-study links and navigation.
- FAQ and pricing mismatch.
- Contact-form defaults, consent, validation, and error feedback.
- Arabic locale metadata omissions.
- Process rail and mobile layout.
- Portfolio screenshots with mixed language, placeholder content, or incomplete framing.

### Historical Arabic copy and bidi checks

- Arabic conjunction `و` visually detached from Latin words.
- Detached Arabic prefixes.
- DZD/USD currency order and bidirectional placement.
- Punctuation order in mixed-direction lines.
- Founder-name consistency across locales.

Do not fabricate missing details from older audit notes. Verify only what is written here and what the current repository shows.

## Evidence and issue classification

For every finding, include:

- Stable ID (e.g. AUD-001).
- Severity: P0 / P1 / P2 / P3.
- Type: functional defect, visual defect, responsive defect, accessibility, RTL/i18n, content, SEO, performance, security, or subjective enhancement.
- Exact route and locale.
- Exact viewport (width × height).
- Evidence: screenshot/preview observation, reproduction steps, console output, or source file and relevant symbol/line.
- Expected behavior.
- Actual behavior.
- Root cause only when supported; otherwise state that the cause is unknown.
- Smallest practical fix.
- Regression risk (low / medium / high) with a brief reason.
- A testable acceptance criterion.

Use these severity definitions:

- P0: critical outage, severe security/privacy exposure, or core flow completely blocked.
- P1: major journey/locale broken, severe mobile/RTL defect, or serious accessibility barrier.
- P2: meaningful but bounded functional or usability defect.
- P3: minor polish or a subjective improvement without demonstrated functional impact.

Clearly separate confirmed defects from hypotheses and optional design enhancements.

## Required report structure

Return the audit in this order:

1. **Executive summary** — overall condition and the most important risks; be precise and do not use generic praise.
2. **Inspection record** — what repository, production URL, and AI Studio preview were actually inspected; list inaccessible sources.
3. **Coverage matrix** — each route/locale and the viewports actually inspected; mark inspected / partial / not inspected.
4. **Findings by severity** — use the evidence format above.
5. **Historical regression status** — each item and its current status with evidence.
6. **Content and translation consistency** — factual issues, gaps, and any uncertain statements.
7. **Accessibility, responsive, and RTL review** — include route-specific examples.
8. **SEO and technical observations** — distinguish source-code inspection from runtime verification.
9. **Recommended remediation order** — a short ordered plan based on impact and regression risk.
10. **Verification plan** — exact tests or manual checks required to close each high-priority item.

At the end, state explicitly:

- No files were modified.
- No dependencies were changed.
- No commits, pushes, merges, or deployments were performed.
- Which checks were run, and which were not run.

Wait for explicit approval before implementing any finding. Do not begin fixing issues in this response.

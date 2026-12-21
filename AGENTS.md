# KERYTH LABS — Repository instructions for coding agents

Read this file and the documents under `docs/` before inspecting or changing the application.

## Project identity and purpose

KERYTH LABS is an independent software engineering studio based in Algeria and working with local and international clients. This repository contains the public studio website. Its positioning covers custom software engineering, e-commerce, AI integrations, intelligent automation, internal tools, and digital products.

The public website is trilingual: English (`en`), French (`fr`), and Arabic (`ar`). Arabic is a true RTL locale, not merely translated LTR content.

## Required project context

Before work begins, read:

1. `README.md` — repository overview, stack, setup, environment variables, routes, and deployment.
2. `docs/PROJECT_CONTEXT.md` — architecture and product context.
3. `docs/DESIGN_SYSTEM.md` — implemented visual tokens and UI principles.
4. `docs/DEVELOPMENT_WORKFLOW.md` — local checks, CI, branches, and AI Studio workflow.
5. `docs/VISUAL_AUDIT_CHECKLIST.md` — expected audit coverage.
6. Relevant files in `docs/` for the task at hand.

Treat the checked-in source as the authority for implementation details. Treat the live website as evidence of the deployed experience, not as proof of what the current source contains. Explicitly report discrepancies.

## Operating rules

- Inspect first. For an audit or review request, produce evidence-based findings before proposing code changes.
- Do not modify files during an audit-only task. Wait for explicit approval before implementing findings.
- Do not perform a broad redesign, restructure, refactor, dependency upgrade, or content rewrite unless the user explicitly requests it.
- Prefer the smallest change that correctly addresses an approved problem.
- Preserve the existing brand identity, visual language, page architecture, and content intent.
- Do not invent clients, project outcomes, performance metrics, testimonials, capabilities, prices, legal claims, or delivery guarantees.
- Do not silently rewrite English, French, or Arabic copy. Identify translation/content issues and recommend exact changes for review.
- Preserve the existing four case-study slugs and their mapping in `lib/case-studies.ts` unless the user explicitly approves a content architecture change.
- Do not replace real project screenshots with generated or generic imagery.
- Do not add packages or external services without approval. Reuse the existing stack and dependencies.
- Do not weaken security, validation, privacy, consent, rate limiting, or response handling to make a test pass.
- Never expose, print, commit, or request production secrets. Use `.env.example` for variable names and placeholders only.
- Never claim an enquiry email was delivered unless the configured provider confirms acceptance. Contact-flow tests must use mocks and must not call the live Resend service.
- Never claim tests, browser checks, screenshots, or deployments succeeded unless you actually ran or inspected them. Distinguish automated evidence from manual visual judgment.
- Do not treat the AI Studio preview as production, or a Vercel preview as the production deployment.

## Git and release safety

- GitHub repository: `brainwash2/keryth-labs-website`.
- Production website: https://keryth-labs-website.vercel.app/
- The production branch is `main`.
- Never commit or push directly to `main`. Work on a dedicated branch and propose changes through a pull request.
- Do not merge a pull request, deploy, change repository settings, or alter production environment variables without explicit user approval.
- Before editing, inspect the branch, working tree, latest base commit, and relevant files. Never overwrite unknown user changes.
- Keep changes scoped. Show the files changed, rationale, and test evidence.

## Engineering constraints

The current baseline documented when these instructions were added uses:

- Next.js 16.5.3 (App Router), React 19, and TypeScript 5.9.3.
- Tailwind CSS 4.3.5, Motion, and Lucide React.
- ESLint 10.17.0 and `eslint-config-next` 16.5.3.
- Playwright 1.56.1 for browser-level regression coverage.
- Node.js 22 in CI.

Do not downgrade or replace the stack as part of unrelated work. Check `package.json` and the lockfile before making assumptions about installed versions.

## Internationalization and accessibility

- Keep locale routing consistent with `lib/i18n.ts`, `lib/i18n-ar.ts`, and the App Router.
- Keep `lang` and `dir` correct. Arabic must remain `lang="ar"` and `dir="rtl"`.
- Review Arabic punctuation, numerals, currency, phone numbers, mixed Latin/Arabic strings, and inline brand names for bidirectional isolation and correct reading order.
- Do not apply English-style uppercase transforms, tracking, or italic treatments blindly to Arabic.
- Preserve keyboard access, visible focus, semantic headings, labels, validation feedback, touch usability, and reduced-motion behavior.
- Hover-only interactions are not acceptable as the only way to access information or controls.

## Required checks

Use the repository's own scripts:

```bash
npm ci
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
```

Run the checks relevant to the change; for broad UI, routing, locale, or interaction work, run the complete sequence. The GitHub Actions workflow is the authoritative shared CI evidence. Visual evidence capture is an opt-in workflow and is not the same as the ordinary pull-request E2E run.

If a check cannot run in the current environment, state exactly which check was not run and why. Never substitute a guess for a result.

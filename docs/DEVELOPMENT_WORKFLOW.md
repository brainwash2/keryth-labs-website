# Development and review workflow

## Local environment

The project README specifies Node.js 22 or a compatible current LTS. CI currently pins Node.js 22. Use the committed lockfile and `npm ci` for reproducible installs.

From the repository root:

```bash
cp .env.example .env.local
npm ci
npx playwright install chromium
npm run dev
```

The local server runs at `http://localhost:3000`.

Available scripts from `package.json`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run ESLint across the repository. |
| `npm run typecheck` | Run TypeScript with no emit. |
| `npm run test:unit` | Run the enquiry unit tests. |
| `npm run build` | Build the production application. |
| `npm run test:e2e` | Run the Playwright browser regression suite. |
| `npm start` | Start the built Next.js application. |
| `npm run clean` | Run the Next.js clean command. |

## Pull request checks

The current `.github/workflows/e2e.yml` runs the core PR verification sequence:

1. Install with `npm ci`.
2. Run ESLint.
3. Install Playwright Chromium.
4. Run TypeScript checking.
5. Run unit tests.
6. Build the production app.
7. Run the Playwright E2E suite.

The workflow supplies test-only public contact values for the build. Contact-flow tests mock API responses and must not call the live Resend service.

Dependency auditing is handled by a separate GitHub Actions workflow. Do not assume that a green E2E workflow alone proves dependency audit status, or that a dependency audit proves visual correctness.

## Visual evidence workflow

Visual screenshot capture is intentionally opt-in. It is not performed by every normal pull-request E2E run.

The existing workflow can be manually dispatched with:

- `capture_visual_evidence=true`
- `preview_url=<the exact Vercel preview URL to inspect>`

The visual-capture job requires a valid preview URL. It runs `tests/e2e/visual-audit.spec.ts`, then uses `scripts/create-visual-evidence-pdfs.mjs` to assemble desktop/tablet and mobile PDF evidence. The uploaded visual evidence artifact is configured with a three-day retention period.

The current automated capture spec covers:

- Homepage and primary homepage sections in EN, FR, and AR at 1440×900, 1024×900, and 768×900 desktop/laptop/tablet sizes.
- Homepage and primary sections at 360×800 mobile.
- Every localized case study at 1280×900 desktop and 360×800 mobile.
- Mocked contact fallback and mocked success states at 390×844 mobile.

These are the automated capture dimensions in the current test file. A broader manual audit should also inspect intermediate widths and the exact viewports listed in `VISUAL_AUDIT_CHECKLIST.md`.

## Git branch and pull request policy

- Treat GitHub `main` as the production source branch.
- Before work, check the current branch and working tree. Do not overwrite uncommitted user work.
- Create a focused branch from the latest `origin/main`.
- Keep commits scoped and explain the reason for each group of changes.
- Run the relevant checks and report the actual results.
- Open a pull request against `main`.
- Do not merge or deploy without explicit user approval.

Never use an AI coding tool to bypass these controls by writing directly to `main`.

## Google AI Studio Build workflow

Google AI Studio Build supports importing a GitHub repository from the Add files (+) menu and documents two-way synchronization from the GitHub tab in Settings. Its UI and connection state can change, so inspect the current UI rather than assuming an existing workspace is linked.

Recommended sequence:

1. Keep GitHub as the source of truth. Start from the latest repository branch and confirm the commit before importing.
2. Open the existing AI Studio workspace and inspect its GitHub tab in Settings. If it is already linked to this repository, preserve that link and pull the latest repository state through the supported sync UI.
3. Do not disconnect a working repository binding just to re-import the project.
4. If the workspace is not linked, use Build mode's Add files (+) → Import from GitHub and select `brainwash2/keryth-labs-website`.
5. If the old workspace has lost its repository binding and the UI cannot link the existing repository, preserve that workspace and its ZIP export. Create a separate Build workspace using Import from GitHub rather than deleting or overwriting the old one.
6. After import or sync, verify that the source tree includes `AGENTS.md` and the full `docs/` directory. Ask Gemini to read them before doing repository work.
7. Use the system instructions in `docs/GEMINI_SYSTEM_INSTRUCTIONS.md` as persistent guidance. Use `docs/GEMINI_MASTER_AUDIT_PROMPT.md` for the initial read-only audit.
8. Keep the first pass read-only. Review the audit report and approve specific fixes before Gemini or another tool edits files.

### Protecting the production branch

AI Studio supports GitHub synchronization, but do not assume its current UI exposes the branch controls needed for a safe PR workflow.

- If the UI clearly lets you work on a dedicated feature branch, use that branch and keep changes isolated.
- If the UI only offers a direct push to `main`, do not push. Keep the work read-only, export a ZIP or copy proposed diffs, and apply approved changes locally on a dedicated branch.
- Never accept a sync warning that would overwrite newer GitHub commits without inspecting the full diff first.
- Preserve the existing GitHub repository and its commit history. Do not create a replacement repository unless the user explicitly requests it.

Google's current Build-mode guide describes GitHub import, two-way sync, and conflict review. Check the official guide for UI changes: https://ai.google.dev/gemini-api/docs/aistudio-build-mode

## Secrets and external services

- Use `.env.example` as the reference for variable names.
- Never paste real secret values into Gemini prompts, repository docs, source files, or screenshots.
- Keep `RESEND_API_KEY` server-only.
- Do not test live email delivery with fake client information or mocks represented as real delivery.
- Do not introduce a database requirement: the current website README explicitly says this site does not require one.

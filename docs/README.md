# KERYTH LABS project documentation

This folder contains the project context, design references, development workflow, visual audit checklist, and reusable Google AI Studio instructions for this repository.

## Read in this order

| Document | Purpose |
| --- | --- |
| [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) | What the website is, how its routes and app are structured, and what must remain true. |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | The implemented color, typography, layout, motion, and RTL foundations. |
| [DEVELOPMENT_WORKFLOW.md](./DEVELOPMENT_WORKFLOW.md) | Local commands, CI checks, branch rules, and Google AI Studio/GitHub workflow. |
| [VISUAL_AUDIT_CHECKLIST.md](./VISUAL_AUDIT_CHECKLIST.md) | Route-by-route, viewport, accessibility, content, and evidence checklist. |
| [GEMINI_SYSTEM_INSTRUCTIONS.md](./GEMINI_SYSTEM_INSTRUCTIONS.md) | Stable project-specific system instructions to paste into Google AI Studio. |
| [GEMINI_MASTER_AUDIT_PROMPT.md](./GEMINI_MASTER_AUDIT_PROMPT.md) | One-off comprehensive, read-only audit prompt. |

The repository-root [AGENTS.md](../AGENTS.md) is the entry point for coding agents. It links to the project documents and sets the safety rules for working in this codebase.

## Source of truth

The code, configuration, tests, and checked-in assets are authoritative for implementation facts. The live site is useful for evaluating the deployed experience, but it may differ from the checked-out source. Record any mismatch rather than silently assuming the two are identical.

The documents describe the codebase at the time they were added. When implementation changes, update the relevant documentation in the same pull request so that the guidance does not become stale.

## AI Studio usage

Use the system instructions as persistent project guidance. Use the master prompt for a single comprehensive audit. The first audit is read-only: Gemini must report what it can verify, identify what it cannot inspect, and wait for approval before making changes.

Do not allow an AI Studio sync to overwrite `main` or silently bypass the normal branch-and-pull-request workflow. See [DEVELOPMENT_WORKFLOW.md](./DEVELOPMENT_WORKFLOW.md).

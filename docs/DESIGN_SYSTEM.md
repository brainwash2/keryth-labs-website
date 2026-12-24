# Implemented design system

This document records the visual foundations found in `app/globals.css` and the locale layout at the time of inspection. It is a reference for preserving and evaluating the existing interface—not a brief to redesign it.

## Brand direction

The current website uses a warm industrial / editorial visual language: deep charcoal surfaces, limestone text, restrained copper accents, serif display typography, technical monospace labels, fine borders, subtle glass treatments, grain, and a restrained grid motif.

The visual identity should feel deliberate and engineered. Avoid generic SaaS gradients, random neon colors, excessive glass effects, unnecessary rounded cards, or visual decoration that competes with the content.

## Color tokens

The following values are defined in the global stylesheet:

| Token | Value | Intended role |
| --- | --- | --- |
| `--obsidian` | `#17191D` | Primary dark background |
| `--limestone` | `#EEECE5` | Warm light text / foreground |
| `--copper` | `#C77C53` | Signature accent |
| `--slate` | `#858A8E` | Muted cool neutral |
| `--coal` | `#202328` | Secondary dark surface |
| `--raise` | `#292D32` | Raised dark surface |
| `--silver` | `#BDB7AE` | Secondary text |
| `--gray` / `--dim` | `#969087` | Muted text |
| `--accent-soft` | `#D99A76` | Soft copper highlight |
| `--accent-pale` | `#E9C8B3` | Pale copper highlight |
| `--accent-deep` | `#A65F3D` | Deep copper tone |

Other functional tokens include translucent border colors, `--accent-glow`, `--g-tint`, and `--g-blur`. Prefer the existing variables over hard-coded duplicates. Verify the current stylesheet before introducing or changing any token.

## Typography

- **Display / editorial:** Bodoni Moda Variable (`--font-serif`).
- **Primary interface and body:** Plus Jakarta Sans Variable (`--font-sans`).
- **Technical labels and code-like details:** JetBrains Mono Variable (`--font-mono`).
- **Arabic locale:** Noto Sans Arabic, loaded through `next/font/google` and exposed as `--font-arabic`.

Large headings use responsive clamp-based sizing and tight editorial line heights. Small section labels use monospace text, tracking, uppercase treatment, and the copper-soft accent. Do not apply uppercase transforms or Latin tracking styles indiscriminately to Arabic. Do not simulate Arabic italics where the script does not support the intended typographic effect.

## Layout and surface language

Preserve the existing principles where appropriate:

- A consistent responsive page gutter through `--gutter`.
- A fixed navigation height token through `--nav-h`.
- Editorial split section headings and structured grid layouts.
- Fine, low-opacity borders rather than heavy card outlines.
- Dark layered surfaces, with glass blur and internal highlights used selectively.
- A subtle copper grid in the hero and low-opacity film grain.
- Copper accents as a signature detail, not a color used on every element.
- Project media presented in consistent aspect ratios and restrained image treatment.

The CSS contains shared classes such as `.wrap`, `.sec`, `.sec-head`, `.glass-surface`, `.studio-label`, `.font-display`, `.font-mono-code`, and `.proj-media`. Inspect their current definitions before creating parallel styles.

## Buttons and interaction

Buttons currently use pill-like geometry, clear contrast, restrained copper borders, and distinct solid/ghost variants. Interactive transitions should feel controlled and should not make the UI sluggish or obscure affordances.

- Keep controls visibly interactive and keyboard accessible.
- Preserve clear `:focus-visible` outlines.
- Hover animation must be restricted to suitable hover-capable fine pointers; touch devices must not depend on hover.
- Preserve active/touch feedback and adequate target sizes.
- Avoid adding motion that interferes with reading or form completion.

## Motion and decorative rendering

The site uses CSS motion and a WebGL canvas. Treat animation as progressive enhancement, not as a requirement for content access.

Review initialization, resize handling, cleanup, device load, frame budget, visibility, and fallback behavior before changing WebGL. The canvas is decorative and must not capture pointer input or block the site.

Honor the site's reduced-motion behavior. Do not add looping animation, scroll-driven movement, parallax, or animated gradients without checking the existing motion preferences and their effect on mobile devices.

## Responsive behavior

Check real layout behavior at the widths in `VISUAL_AUDIT_CHECKLIST.md`. Look for overflow, cramped navigation, clipped labels, poor text wrapping, uneven section spacing, image cropping, and controls that become difficult to use.

Do not solve all small-screen problems by shrinking typography. Reflow the layout intentionally while preserving hierarchy.

## RTL requirements

For `/ar`:

- Keep document direction set to RTL and validate actual rendered direction.
- Prefer logical CSS properties such as `margin-inline`, `padding-inline`, `inset-inline`, and `text-align: start`.
- Ensure icons, arrows, progress/process rails, navigation, and alignment communicate the correct direction.
- Keep mixed Arabic/Latin text, URLs, email addresses, phone numbers, currency, and numeric values readable using appropriate bidi isolation or direction rules.
- Check punctuation and line wrapping in context, not just individual strings.
- Confirm Arabic-specific typography remains legible at mobile sizes.

## Accessibility and contrast

Preserve semantic landmarks, heading order, accessible names, form labels, validation and submission feedback, visible focus, keyboard navigation, and reduced-motion support. Check contrast in the actual rendered state, including muted text, copper on dark backgrounds, borders, hover states, and button labels.

A visual improvement is not acceptable if it removes or weakens an accessibility behavior.

# Visual and experience audit checklist

Use this checklist for a complete read-only review of the current website. Record what was actually inspected. Do not mark a route, viewport, interaction, or accessibility behavior as verified unless it was rendered and checked.

## 1. Route coverage

Inspect every route in all three locales: `en`, `fr`, and `ar`.

| Page type | Route pattern |
| --- | --- |
| Homepage | `/[locale]` |
| Work index | `/[locale]/work` |
| Services | `/[locale]/services` |
| Pricing | `/[locale]/pricing` |
| About / process | `/[locale]/about` |
| Contact | `/[locale]/contact` |
| Legal notice | `/[locale]/legal` |
| Privacy notice | `/[locale]/privacy` |
| Radia Store | `/[locale]/work/radia-store` |
| ABC Store | `/[locale]/work/abc-store` |
| DZWire News | `/[locale]/work/dzwire-news` |
| CryptoBrainNews | `/[locale]/work/cryptobrainnews` |

This is 12 route patterns × 3 locales = 36 localized route checks. Confirm that routes load, localized navigation works, internal links resolve, and no locale falls back to another language unexpectedly.

Also inspect the root redirect, sitemap, robots endpoint, metadata, language/direction attributes, and not-found behavior where the environment permits.

## 2. Viewport coverage

Use the browser preview or a real browser to inspect at least these dimensions:

| Viewport | Primary purpose |
| --- | --- |
| 1440×900 | Wide desktop composition |
| 1280×900 | Standard desktop / case-study layout |
| 1024×768 | Compact laptop and navigation stress |
| 768×900 | Tablet and breakpoint behavior |
| 390×844 | Common mobile viewport and contact form |
| 360×800 | Narrow mobile and visual-regression baseline |

The repository's existing automated visual-capture spec uses 1440×900, 1024×900, 768×900, 360×800, 1280×900 for case studies, and 390×844 for mocked contact states. The 1024×768 dimension above is an additional manual stress check, not a claim about an existing automated capture.

Do not capture only the first viewport. Scroll through the full page and inspect each major section, footer, overlays, and interactive states.

## 3. Global visual quality

- [ ] Header and navigation are aligned, readable, and usable at each width.
- [ ] Wordmark and language switcher preserve their proportions and direction.
- [ ] Hero hierarchy, line breaks, and decorative art have no collisions.
- [ ] Section spacing is consistent and intentional.
- [ ] Text columns have comfortable line lengths and no awkward or orphaned wrapping.
- [ ] Buttons, links, labels, and cards have consistent alignment and hierarchy.
- [ ] Project images load, use suitable crops, and preserve the intended aspect ratio.
- [ ] No missing assets, broken icons, layout shifts, clipped content, or horizontal overflow.
- [ ] Footer, legal links, and direct-contact links are visible and functional.
- [ ] Colors, borders, overlays, and muted text remain legible.
- [ ] No unnecessary generic redesign elements have been introduced.

## 4. Homepage and section content

Inspect the homepage's primary sections:

- [ ] Hero / top section.
- [ ] Selected work.
- [ ] About.
- [ ] Services.
- [ ] Pricing / engagement.
- [ ] Process.
- [ ] FAQ.
- [ ] Contact section and footer.

For the dedicated section routes, verify the standalone page heading, content, navigation, CTA, responsive hierarchy, and relation to the homepage.

Check consistency between homepage claims, service descriptions, pricing, FAQs, case studies, and contact form options. Flag contradictions without inventing replacement business facts.

## 5. Case studies

Inspect all four case studies in EN, FR, and AR:

- [ ] Radia Store — `radia-store`.
- [ ] ABC Store — `abc-store`.
- [ ] DZWire News — `dzwire-news`.
- [ ] CryptoBrainNews — `cryptobrainnews`.

Check the first viewport and full page, hero title, project metadata, image, content hierarchy, outcomes/claims, navigation between work and the case study, CTA, and footer. Check that each case study accurately represents the source dictionary and does not invent metrics, features, or outcomes.

## 6. Arabic / RTL review

Treat this as a dedicated audit, not a mirrored version of the LTR check.

- [ ] `html` uses `lang="ar"` and `dir="rtl"`.
- [ ] Navigation order, alignment, and directional icons make sense.
- [ ] Headings, cards, buttons, breadcrumbs, process rails, and footer read naturally.
- [ ] Arabic words are not detached from conjunctions or prefixes by incorrect bidi behavior.
- [ ] Latin product names, email addresses, URLs, WhatsApp links, and phone numbers remain in the correct visual order.
- [ ] Prices, DZD/USD markers, percentages, and other numerals do not reorder or detach.
- [ ] Punctuation, parentheses, dashes, and mixed-direction lines render correctly.
- [ ] Arabic typography is legible and does not inherit inappropriate Latin tracking, uppercase, or italic styling.
- [ ] No layout is merely centered or mirrored as a substitute for a deliberate RTL design.

Record the exact route, viewport, and text fragment for any bidi defect.

## 7. Contact flow

Review the complete form and its visible states:

- [ ] Required fields and optional company field are clearly distinguished.
- [ ] Email and message validation are understandable and localized.
- [ ] Consent is visible, required, and linked to the privacy notice.
- [ ] Prepared brief is readable and retains user-entered information.
- [ ] Copy, download, edit, email-draft, and WhatsApp alternatives are clearly presented.
- [ ] Loading, success, delivery-unavailable, rate-limit, validation, and server-error states are distinct and accessible.
- [ ] A mocked success response is not described as proof of real email delivery.
- [ ] No contact data is sent to live services during testing.

## 8. Accessibility and interaction

- [ ] All navigation and controls work with a keyboard.
- [ ] Focus indicators are visible and not clipped.
- [ ] Skip link is usable.
- [ ] Heading levels and landmarks are semantic and ordered.
- [ ] Inputs have programmatic labels and useful error feedback.
- [ ] Dynamic status updates are announced appropriately.
- [ ] Menu and dialogs manage focus and Escape behavior correctly.
- [ ] Touch controls are adequately sized and do not rely on hover.
- [ ] Reduced-motion preference is honored.
- [ ] Decorative WebGL/canvas effects do not block input, content, or scrolling.
- [ ] Contrast is adequate for body text, secondary text, borders, and interactive states.

## 9. Technical and SEO checks

Where the tools allow, verify:

- [ ] Correct page title and description in all locales.
- [ ] Canonical and alternate-language metadata.
- [ ] Open Graph and social card metadata.
- [ ] Sitemap coverage for localized pages and case studies.
- [ ] No broken internal links or browser console errors.
- [ ] No failed first-party assets or missing fonts.
- [ ] No unhandled runtime errors or hydration warnings.
- [ ] No horizontal overflow at tested viewport sizes.
- [ ] No unnecessary client-side rendering or expensive animation introduced during the review.
- [ ] No exposed environment values or secrets in the browser.

## 10. Finding format and priority

Every issue should include evidence and a reproducible context.

| Field | Required content |
| --- | --- |
| ID | Stable identifier, e.g. VIS-001 |
| Severity | P0 / P1 / P2 / P3 |
| Type | Defect, regression, accessibility, content, SEO, performance, or subjective enhancement |
| Route / locale | Exact URL or route pattern and locale |
| Viewport | Exact width × height |
| Evidence | Screenshot, visible behavior, console output, or exact source file/line |
| Expected | What should happen |
| Actual | What was observed |
| Root cause | Only when supported by evidence; otherwise say unknown |
| Suggested fix | Smallest viable fix, not a speculative redesign |
| Risk | Low / medium / high with reason |
| Acceptance criterion | A testable condition for closure |

Priority guidance:

- **P0 — Critical:** site unavailable, severe data/security exposure, or a core flow completely blocked.
- **P1 — High:** major user journey or localized route broken, severe mobile/RTL defect, or serious accessibility barrier.
- **P2 — Normal:** visible functional or usability defect with a reasonable workaround.
- **P3 — Polish:** minor visual inconsistency or subjective improvement with no demonstrated functional impact.

Keep defects separate from subjective enhancements. Do not inflate severity to make aesthetic preferences appear urgent.

## 11. Audit completion

At the end, report:

- Exact routes and viewports inspected.
- Routes or checks not inspected, with the reason.
- Automated tests run and their actual outcomes.
- Findings grouped by severity.
- Historical findings marked with their current status.
- Highest-value next actions, ordered by user impact.

Do not edit files, change dependencies, push commits, or deploy as part of the initial audit.

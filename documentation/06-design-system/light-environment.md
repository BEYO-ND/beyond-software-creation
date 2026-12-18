# Light Environment
**Status:** Proposed
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, content, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-DS-003, REQ-BRD-003, REQ-A11Y-001, REQ-A11Y-005

---

## 1. Purpose
Defines the light architectural environment: the calm, paper-like reading space used for long-form content, legal documents, research and detail views. It is a first-class environment, not an inverted dark theme.

## 2. Scope
Covers visual rules for pages and regions using the Lumen and Ink families. Component behaviour is in [components](components.md); layout structure in [layouts](layouts.md). The dark counterpart is [dark environment](dark-environment.md).

## 3. When to use light
- Long-form articles, insights and publications.
- Legal pages: privacy, terms, security, accessibility.
- Research detail and documentation-style content.
- Industry and product details where reading dominates.
- Form flows where clarity and trust outweigh atmosphere.
- Admin screens (utilitarian, dense, low motion).
- Not for the immersive universe, Character stage or cinematic hero by default.

## 4. Art direction
**Lumen paper and precise structure.** Warm off-white surfaces, near-black ink, hairline rules and a single accessible accent. The mood is architectural: quiet, exact, generous margins, no decorative gradients. Depth comes from tone and spacing, not heavy shadows.

## 5. Colour roles
| Role | Token | Rule |
| --- | --- | --- |
| Canvas | `--surface-canvas` (`lumen-50`) | Page background; never pure white `#FFF` |
| Raised surface | `--surface-raised` (`lumen-100`) | Cards, table headers, inset panels |
| Glass | `--surface-glass` (ink 4%) | Rare; only over media with solid fallback |
| Primary text | `--text-primary` (`ink-950`) | Headings and body |
| Secondary text | `--text-secondary` (`ink-800`) | Supporting copy |
| Tertiary text | `--text-tertiary` (`ink-600`) | Meta and captions; still ≥ 4.5:1 |
| Accent | `--accent` (`signal-700`) | Links and primary accent text |
| Accent fill | `signal-600` with `lumen-50` text | Buttons and tags; verify contrast |
| Border | `--border-subtle` / `--border-strong` | Structure and inputs |
| Focus | `--focus-ring` (`signal-600`) | 2 px ring, 2 px offset |
| State | `--success-500`, `--warning-500`, `--danger-500`, `--info-500` | Pair with text; use darker text variants on light |

`signal-400` and `signal-300` are never used for small text on light surfaces; use `signal-700`. Glow effects are not used in this environment.

## 6. Typography
- Body text is the priority: `body-md` at 16 px minimum, 18 px preferred for Sinhala long reading.
- Editorial serif may be used for article titles and pull quotes; body stays humanist sans unless an editorial experiment is approved.
- Line height 1.6 Latin, 1.75–1.9 Sinhala.
- Maximum three weights per page; avoid ultra-light.
- Measure 60–75 Latin characters, 45–60 Sinhala.
- Links are underlined by default, not colour-only.

## 7. Surfaces and materials
| Material | Recipe | Use |
| --- | --- | --- |
| Lumen paper | `lumen-50` flat | Reading canvas |
| Inset panel | `lumen-100` + hairline border | Callouts, tables, metadata |
| Rule set | 1 px `border-subtle` | Section separation, editorial grid |
| Ink block | `ink-950` with `lumen-50` text | Rare inverted callout or CTA band |

Shadows are minimal (`shadow-1` at most) because light surfaces reveal blur and dirt quickly. Prefer borders and spacing.

## 8. Contrast and accessibility
- Body text ≥ 4.5:1; large text and UI indicators ≥ 3:1.
- Check accent buttons with `lumen-50` text; if contrast fails, darken the fill rather than shrinking text.
- Focus ring must be visible on both paper and inset panels.
- Links are distinguishable without colour (underline) and have descriptive text.
- Sinhala text at 200% zoom must not clip; test with real content.
- No colour-only status: chips carry labels and icons.

## 9. Imagery and diagrams
- Diagrams use ink strokes on paper with one accent; they must survive greyscale printing.
- Photography is warm, natural and real; no stock teams or implied offices.
- Figures sit in the prose measure with captions and credits; full-bleed images are exceptional.
- Data visualisation uses accessible categorical colours plus labels and patterns.
- Every image has provenance, licence and alt text.

## 10. 3D coordination
- Light pages may embed a small 3D or interactive diagram only when it explains structure and has a static fallback.
- The canvas is a framed inset, never the page background.
- Chrome and captions are DOM elements with verified contrast.
- No camera flights in a reading context; interaction is on demand and exits with Escape.

## 11. Composition example – research article
```
┌──────────────────────────────────────────────┐
│ header: logo · nav · mode · language · CTA   │  compact, hairline
├──────────────────────────────────────────────┤
│  Research · 2026-12-18            [EN | සිං] │  meta
│  Title of the research article               │  display-md, max 18 words
│  One-sentence abstract.                      │  body-lg, 68ch
│  Author / affiliation markers                │
│                                              │
│  ── rule ─────────────────────────────────── │
│  body prose, 68ch ...        margin notes     │  from lg only
│  [figure with caption]                       │
│  ...                                         │
│  ── rule ─────────────────────────────────── │
│  Related research · Collaborate with us →    │
└──────────────────────────────────────────────┘
```

## 12. Pitfalls
| Pitfall | Why it fails | Fix |
| --- | --- | --- |
| Pure white background | Glare and fatigue | Use `lumen-50` |
| Light accent text | Fails contrast | Use `signal-700` |
| Heavy drop shadows | Muddy, dated | Hairline + tone |
| Dark components pasted in | Jarring, inconsistent states | Define light variants |
| Long lines on wide screens | Reading fatigue | Cap at 720 px |
| Decorative gradients | Distracts from reading | Flat paper, one accent |

## 13. Risks and open questions
- Ink and accent values may change when the official logo colours arrive; contrast must be re-verified.
- Sinhala editorial typography is not yet tested across platforms.
- Users may expect the whole site dark after the homepage; environment transitions must feel intentional.
- `[OWNER INPUT REQUIRED: preferred reading environment for Insights]`.

## 14. Acceptance criteria
- [ ] Every text/surface pair passes WCAG 2.2 AA and is recorded.
- [ ] Links are distinguishable without colour.
- [ ] Long-form measure stays within 60–75 Latin characters.
- [ ] Both environments are reviewed side by side for the same components.
- [ ] No decorative glow or heavy shadow appears on reading surfaces.

## Related documentation
- [Colour system](../02-brand-identity/colour-system.md)
- [Typography](../02-brand-identity/typography.md)
- [Dark environment](dark-environment.md)
- [Design tokens](design-tokens.md)
- [Components](components.md)
- [Layouts](layouts.md)
- [Accessibility experience](../05-user-experience/accessibility-experience.md)

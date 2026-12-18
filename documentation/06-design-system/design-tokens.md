# Design Tokens

**Status:** Proposed (provisional values; official logo colours pending)
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, 3D, accessibility
**Last updated:** 2026-12-18
**Related requirements:** REQ-DS-001, REQ-BRD-004, REQ-BRD-005

---

## 1. Purpose
The single source of truth for every nameable visual decision: colour, type, space, shape, elevation, layering, motion, breakpoints and containers. **Scope.** Tokens ship as CSS custom properties mapped into the Tailwind theme; components consume semantic tokens, never raw values. Rationale lives in the [colour system](../02-brand-identity/colour-system.md) and [typography](../02-brand-identity/typography.md).

## 2. Naming convention
`--{category}-{role}-{variant}` in lowercase kebab-case. Roles describe meaning (`danger`, `surface-raised`), never appearance (`red`, `grey-box`). Numeric steps are reserved for primitive ramps (`signal-500`).

```css
--void-950               /* primitive: palette step */
--surface-canvas         /* semantic: role */
--button-primary-bg      /* component: one consumer */
--space-4: 16px;         /* category-role with scale step */
```

Rules: primitives are referenced only by semantics; a semantic token aliases exactly one primitive per environment; component tokens alias semantics only; deprecated tokens keep an alias for one major version.

## 3. Token tiers
| Tier | Example | Allowed to reference |
| --- | --- | --- |
| Primitive | `--void-900`, `--lumen-50`, `--signal-500` | Nothing |
| Semantic | `--surface-canvas`, `--text-primary` | Primitives |
| Component | `--card-bg`, `--button-primary-bg` | Semantic tokens |

## 4. Colour tokens
Provisional values from the colour system; each semantic token resolves per environment.

| Semantic token | Dark environment | Light environment | Use |
| --- | --- | --- | --- |
| `--surface-canvas` | `void-950` | `lumen-50` | Page background |
| `--surface-raised` | `void-800` | `lumen-100` | Cards, panels |
| `--surface-glass` | `rgba(255,255,255,.06)` | `rgba(10,13,17,.04)` | Overlays with solid fallback |
| `--text-primary` | `#F3F6F8` | `ink-950` | Body and headings |
| `--text-secondary` | `#AEB8C4` | `ink-800` | Supporting copy |
| `--text-tertiary` | `#7E8A97` | `ink-600` | Meta, captions |
| `--text-inverse` | `ink-950` | `lumen-50` | Text on accent |
| `--border-subtle` / `--border-strong` | `rgba(255,255,255,.10)` / `.20` | `rgba(10,13,17,.10)` / `.20` | Dividers, inputs |
| `--accent` / `--accent-contrast` | `signal-400` / `void-950` | `signal-700` / `lumen-50` | Primary accent and text on it |
| `--focus-ring` / `--link` | `signal-300` | `signal-600` / `signal-700` | Focus indicator, inline links |
| `--overlay-scrim` | `rgba(4,6,10,.72)` | `rgba(10,13,17,.48)` | Modals, drawers |

State: `--success-500`, `--warning-500`, `--danger-500`, `--info-500`, each with a `-surface` tint and an accessible `-text` pair. Data visualisation uses the 10-step sequential ramp and the colour-blind-safe categorical set; every chart also needs labels or patterns.

## 5. Typography tokens
Families: `--font-display: "Space Grotesk"`, `--font-body: "Inter"`, `--font-editorial: "Source Serif 4"`, `--font-mono: "JetBrains Mono"`, `--font-sinhala: "Noto Sans Sinhala"` (Proposed; owner fonts take precedence).

| Token | Size (min → max) | Line height | Use |
| --- | --- | --- | --- |
| `--text-display-xl` | 3.5rem → 6rem | 0.95 | Hero statements |
| `--text-display-lg` | 2.75rem → 4.5rem | 1.0 | Section openers |
| `--text-display-md` | 2rem → 3rem | 1.05 | Page titles |
| `--text-heading-lg` | 1.75rem → 2.25rem | 1.15 | Major headings |
| `--text-heading-md` | 1.375rem → 1.625rem | 1.25 | Subheads |
| `--text-heading-sm` | 1.125rem → 1.25rem | 1.35 | Card titles |
| `--text-body-lg` | 1.125rem | 1.65 | Intro copy |
| `--text-body-md` | 1rem | 1.6 | Default |
| `--text-body-sm` | 0.875rem | 1.55 | Meta, captions |
| `--text-label-md` | 0.875rem | 1.2 | UI labels |
| `--text-mono-sm` | 0.8125rem | 1.4 | Code, data |

Weights `--weight-regular: 400`, `--weight-medium: 500`, `--weight-semibold: 600`; maximum three per page. Sinhala line heights rise by 0.1–0.2 at every level, and Sinhala body text is never below 16 px (18 px preferred). Measures: `--measure-latin: 68ch`, `--measure-sinhala: 52ch`.

## 6. Spacing
4 px base unit; every value is a multiple of 4.

```css
--space-0: 0; --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
--space-5: 20px; --space-6: 24px; --space-8: 32px; --space-10: 40px;
--space-12: 48px; --space-16: 64px; --space-20: 80px; --space-24: 96px; --space-32: 128px;
```

## 7. Shape, elevation and layering
```css
--radius-none: 0; --radius-xs: 2px; --radius-sm: 4px; --radius-md: 8px;
--radius-lg: 12px; --radius-xl: 16px; --radius-2xl: 24px; --radius-full: 9999px;
--border-hairline: 1px; --border-strong: 2px; --border-focus: 2px;
--shadow-1: 0 1px 2px rgba(4,6,10,.24); --shadow-2: 0 8px 24px rgba(4,6,10,.28);
--shadow-3: 0 16px 48px rgba(4,6,10,.36); --shadow-glow: 0 0 32px rgba(44,201,187,.20);
--blur-sm: 4px; --blur-md: 8px; --blur-lg: 16px; --blur-xl: 24px;
--opacity-disabled: .40; --opacity-muted: .64; --opacity-scrim: .72; /* opacity pairs with blur */
--z-base: 0; --z-raised: 10; --z-sticky: 100; --z-header: 200; --z-dropdown: 300; --z-overlay: 400; --z-character: 450; --z-modal: 500; --z-toast: 600; --z-tooltip: 700;
```

Depth comes mainly from tone, border and blur; shadows are rare. Focus is a 2 px ring with 2 px offset, never a shadow alone. Glass uses `--blur-lg` maximum with a solid fallback. Z-index tokens are the only permitted values; arbitrary numbers are a defect.

## 8. Motion
```css
--motion-instant: 80ms; --motion-fast: 160ms; --motion-base: 240ms; --motion-slow: 400ms; --motion-cinematic: 800ms; --motion-ambient: 12s;
--ease-standard: cubic-bezier(0.2, 0, 0, 1);
--ease-entrance: cubic-bezier(0.16, 1, 0.3, 1);
```
Reduced motion replaces motion tokens with `--motion-instant` or a static state; see [animation guidelines](animation-guidelines.md).

## 9. Breakpoints and containers
```css
--bp-xs: 360px; --bp-sm: 480px; --bp-md: 768px; --bp-lg: 1024px; --bp-xl: 1280px;
--bp-2xl: 1440px; --bp-3xl: 1920px; --container-prose: 720px; --container-content: 1200px;
--container-wide: 1440px; --container-full: 100%;
```
Mobile-first `min-width` queries; no max-width breakpoints. `--bp-xs` is the reference design width, not a min-width query. Full details in [responsive design](responsive-design.md).

## 10. Consumption
```css
.card {
  background: var(--surface-raised); color: var(--text-primary);
  padding: var(--space-6); border-radius: var(--radius-lg); border: var(--border-hairline) solid var(--border-subtle);
}
```
Tailwind maps tokens as `bg-surface-raised`, `text-text-primary`, `p-6`, `rounded-lg`. Arbitrary values (`bg-[#123456]`) are prohibited in application code and flagged in review.

## 11. Governance
- Primitive changes require owner approval when brand-visible; semantic changes require design and accessibility review.
- Add a token only when an existing token cannot express the need; duplicates are rejected.
- Renames are major changes with a migration note and a one-cycle alias.
- Contrast is verified for every text/background pair and recorded with the token definition.

## 12. Risks and open questions
- All colour values are provisional until the official logo is supplied; a brand update may change every semantic mapping.
- Sinhala typography metrics need real-device testing before the scale is frozen.
- `[OWNER INPUT REQUIRED: approved brand fonts and licence terms]`.

## 13. Acceptance criteria
- [ ] No component contains a raw colour, spacing or z-index value.
- [ ] Every semantic token resolves in both environments and all text pairs pass WCAG 2.2 AA.
- [ ] Tokens export cleanly to CSS and Tailwind without manual duplication.

## Related documentation
- [Colour system](../02-brand-identity/colour-system.md)
- [Typography](../02-brand-identity/typography.md)
- [Design system overview](design-system-overview.md)
- [Components](components.md)
- [Responsive design](responsive-design.md)

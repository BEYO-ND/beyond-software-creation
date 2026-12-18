# Colour System

**Status:** Provisional – official values require the owner's logo
**Last updated:** 2026-12-18
**Related requirements:** REQ-BRD-004

---

## 1. Purpose

To define a semantic colour architecture that works in dark cinematic and
light architectural environments, remains accessible, and can absorb the
official logo colours without rework.

## 2. Important caveat

No official BEYO.ND logo or colour values were available. The primitives below
are a **proposed design direction**, not official brand colours. They must be
reconciled with the official logo before launch. Any previously seen colour is
not assumed official.

## 3. Token tiers

```
Primitive tokens   raw values        e.g. --void-900: #0A0E14
Semantic tokens    meaning          e.g. --surface-canvas: var(--void-950)
Component tokens   usage            e.g. --button-primary-bg: var(--signal-500)
```

Components consume semantic/component tokens only. Never hard-code hex values
in components.

## 4. Provisional primitives

### Void – dark cinematic foundation

| Token | Value | Use |
| --- | --- | --- |
| `void-950` | `#04060A` | Deepest canvas |
| `void-900` | `#080C12` | Page background |
| `void-850` | `#0C121B` | Section background |
| `void-800` | `#111927` | Elevated surface |
| `void-700` | `#1A2434` | Borders on dark, hover surface |
| `void-600` | `#273343` | Muted UI |
| `void-500` | `#3A4859` | Disabled text on dark |

### Lumen – light architectural foundation

| Token | Value | Use |
| --- | --- | --- |
| `lumen-50` | `#FBFBF9` | Page background (light) |
| `lumen-100` | `#F4F4EF` | Subtle section fill |
| `lumen-200` | `#E9E9E1` | Surface alt |
| `lumen-300` | `#D8D8CE` | Borders |
| `lumen-400` | `#B5B5A9` | Muted decorative |

### Ink – text on light

| Token | Value | Use |
| --- | --- | --- |
| `ink-950` | `#0A0D11` | Primary text |
| `ink-800` | `#222830` | Secondary text |
| `ink-600` | `#4A525C` | Tertiary text |
| `ink-400` | `#767E88` | Disabled / meta |

### Signal – accent family (provisional)

| Token | Value | Use |
| --- | --- | --- |
| `signal-300` | `#8CF2E8` | Glow, focus halo on dark |
| `signal-400` | `#5FE6D9` | Primary accent on dark |
| `signal-500` | `#2CC9BB` | Interactive accent |
| `signal-600` | `#129A90` | Accessible accent on light |
| `signal-700` | `#0B6E66` | Text/link on light |
| `orbit-400` | `#8B7CF6` | Secondary accent (AI / research) |
| `orbit-600` | `#5B4BD1` | Accessible secondary on light |

### Semantic states

| Token | Value | Use |
| --- | --- | --- |
| `success-500` | `#3FBF87` | Success |
| `warning-500` | `#E5A83B` | Warning |
| `danger-500` | `#E45C6A` | Error |
| `info-500` | `#4C9AE8` | Informational |

### Neutrals for data visualisation

A 10-step sequential ramp plus a colour-blind-safe categorical set (blue,
orange, teal, magenta, olive, violet) with pattern/label redundancy.

## 5. Semantic tokens

| Semantic token | Dark environment | Light environment |
| --- | --- | --- |
| `--surface-canvas` | `void-950` | `lumen-50` |
| `--surface-raised` | `void-800` | `lumen-100` |
| `--surface-glass` | `rgba(255,255,255,0.06)` | `rgba(10,13,17,0.04)` |
| `--text-primary` | `#F3F6F8` | `ink-950` |
| `--text-secondary` | `#AEB8C4` | `ink-800` |
| `--text-tertiary` | `#7E8A97` | `ink-600` |
| `--text-inverse` | `ink-950` | `lumen-50` |
| `--border-subtle` | `rgba(255,255,255,0.10)` | `rgba(10,13,17,0.10)` |
| `--border-strong` | `rgba(255,255,255,0.20)` | `rgba(10,13,17,0.20)` |
| `--accent` | `signal-400` | `signal-700` |
| `--accent-contrast` | `void-950` | `lumen-50` |
| `--focus-ring` | `signal-300` | `signal-600` |
| `--link` | `signal-300` | `signal-700` |
| `--overlay-scrim` | `rgba(4,6,10,0.72)` | `rgba(10,13,17,0.48)` |

## 6. Accessibility rules

- Body text: contrast ≥ 4.5:1; large text ≥ 3:1; UI components and focus
  indicators ≥ 3:1 against adjacent colours (WCAG 2.2 AA).
- Never use colour alone to convey state: pair with icon, label or pattern.
- Focus ring: 2 px solid, 2 px offset, visible on every background.
- Accent colours are tested on both environments; `signal-400` is not used as
  small text on light backgrounds (use `signal-700`).
- 3D scenes use UI chrome for text; never rely on in-scene lighting for
  legibility.
- Verify every pair with a contrast checker in CI or the design tool and record
  the result in the design system.

## 7. Environment rules

**Dark environment** (immersive, hero, 3D, character, footer):
void canvas, luminous accents, glass surfaces, restrained gradients.

**Light environment** (long-form, docs, legal, insights):
lumen canvas, ink text, signal-600/700 accents, crisp borders.

Transitions between environments are intentional moments, not random swaps.

## 8. Gradients and effects

- Gradients: at most two hue stops from the same family, low saturation.
- Glow: reserved for focus, the Character's core, and 3D depth cues.
- Grain: very low opacity (≤ 3%) to prevent banding on dark gradients.
- Glass: blur ≤ 16 px, with a solid fallback for unsupported browsers.

## 9. Dark mode and light mode

The site is not a simple inverted theme: each environment has its own
composition rules. Both are first-class and tested independently.

## 10. Acceptance criteria

- [ ] Official logo colours incorporated and approved by owner.
- [ ] All semantic pairs pass WCAG 2.2 AA.
- [ ] Tokens exported to CSS variables and the design tool.
- [ ] Colour-blind simulation reviewed for data visualisations.
- [ ] No component uses raw hex values.

## Related documents

- [Design tokens](../06-design-system/design-tokens.md)
- [Typography](typography.md)
- [Dark environment](../06-design-system/dark-environment.md)
- [Light environment](../06-design-system/light-environment.md)
- [Logo usage](logo-usage.md)

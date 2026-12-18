# Iconography
**Status:** Proposed (custom set not yet drawn)
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, content, accessibility
**Last updated:** 2026-12-18
**Related requirements:** REQ-DS-005, REQ-A11Y-002, REQ-BRD-006

---

## 1. Purpose
Defines how BEYO.ND icons are drawn, named, licensed, delivered and labelled so that a small set stays coherent across nine template families and two languages.

## 2. Scope
Covers UI icons and their accessible use. Logos, the Character, illustrations and 3D models are not icons; they are covered by [logo usage](../02-brand-identity/logo-usage.md), character documentation and [visual language](../02-brand-identity/visual-language.md).

## 3. Principles
1. **One idea per icon.** If it needs two metaphors, it is an illustration.
2. **Geometric and slightly soft.** Precise construction with rounded joins – scientific, not cold.
3. **Stroke, not fill, by default.** Filled variants exist only for selected states or very small sizes.
4. **Text carries meaning.** Icons support labels; they do not replace text for critical actions.

## 4. Construction grid
```
24 × 24 viewBox: 2 px padding, 20 × 20 live area
┌──────────────────────┐
│  ┌────────────────┐  │   keyline shapes:
│  │  20 × 20       │  │   circle 20, square 18,
│  │   ┌────────┐   │  │   portrait 16 × 20
│  │   │ 12 core│   │  │
│  │   └────────┘   │  │
│  └────────────────┘  │
└──────────────────────┘
```

- Canvas: 24 × 24 units, no bleed.
- Stroke: 1.5 units, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Live area: 20 × 20; nothing touches the outer 2-unit padding.
- Common coordinates fall on the 2-unit grid; curves may deviate for optical balance.
- Filled areas are allowed only for status dots, character marks and badges.

## 5. Style rules
- Use one continuous outline; avoid doubled strokes where shapes meet.
- Minimum internal gap between strokes: 1.5 units at 24 px.
- Corners: 2-unit outer radius by default; tighter only inside small details.
- Arrowheads, chevrons and plus signs share one geometry across the set.
- Perspective is forbidden; icons are flat and front-facing.

## 6. Sizes and rendering
| Size | Use | Notes |
| --- | --- | --- |
| 16 px | Dense UI, table actions | Use the simplified 16 variant, not a scaled 24 |
| 20 px | Inline with body-small, chips | Optical correction applied |
| 24 px | Default UI, navigation | Master artwork |
| 32 px | Feature or empty states | Scaled from master; no extra detail |

Icons inherit `currentColor`. No hard-coded fills except where a token-driven accent is explicitly part of the icon (status dot). Stroke width does not scale below 24 px: the 16 px variant uses a 1.5 stroke redrawn on a 16 grid equivalent.

## 7. Categories and names
| Category | Purpose | Example names |
| --- | --- | --- |
| `nav` | Wayfinding | `arrow-left`, `chevron-down`, `menu`, `close`, `external` |
| `action` | User actions | `search`, `filter`, `download`, `share`, `copy`, `edit` |
| `content` | Content types | `article`, `publication`, `product`, `case-study`, `industry` |
| `engineering` | Capability metaphors | `lattice`, `node`, `aperture`, `system`, `automation` |
| `data` | Charts and data states | `chart-line`, `table`, `database`, `vector` |
| `ai` | AI/character affordances | `spark`, `orbit`, `assistant`, `preliminary` |
| `status` | Feedback | `success`, `warning`, `danger`, `info`, `pending` |
| `media` | Media controls | `play`, `pause`, `mute`, `captions`, `transcript` |
| `contact` | Communication | `mail`, `phone`, `whatsapp`, `calendar`, `location` |

Categories are semantic, not visual: an icon lives where it is used, even if it looks like another category.

## 8. Naming convention
`icon-{category}-{name}` with an optional `-{variant}` for size or state:

```
icon-nav-arrow-left
icon-action-search
icon-status-warning
icon-media-play-16
icon-engineering-node-filled
```

- Lowercase kebab-case, no spaces, no size numbers except when a separate drawing exists.
- Names describe meaning, not appearance (`warning`, not `triangle-exclamation`).
- The React component is `IconNavArrowLeft`; the file is `icon-nav-arrow-left.svg`.

## 9. Accessibility
1. Decorative icon inside a labelled control: `aria-hidden="true"`, `focusable="false"`.
2. Icon-only button: accessible name via `aria-label` or visually hidden text; the icon stays hidden from AT.
3. Standalone meaningful icon: `<title>` plus `role="img"` and `aria-labelledby`, or visible text.
4. Never encode state by icon alone: pair with text or an accessible description.
5. Status icons include the state in adjacent text ("Warning: upload failed").
6. Icon targets meet 44 × 44 px even when the glyph is 24 px.

## 10. Custom versus licensed
- The BEYO.ND icon set is **custom and owned**, drawn to this specification. It is the default.
- Open-source icons (for example from an OSS set) may be used only if the licence permits commercial use, attribution is recorded, and the icon is redrawn to this grid and stroke.
- Mixing two icon styles in one interface is prohibited.
- Third-party brand marks (WhatsApp, GitHub, LinkedIn) keep their official geometry and trademark rules; they are not recoloured into the BEYO.ND style.
- Every asset records source, licence and author in the brand asset inventory.

## 11. Delivery
| Format | Use | Rule |
| --- | --- | --- |
| SVG sprite | Static pages, email-safe contexts | Symbols in one optimised sprite, loaded once |
| React components | Application UI | Tree-shakeable, typed props (`size`, `title`), `currentColor` |
| Raw SVG | Design tooling and exports | Optimised with SVGO, no editor metadata |

- No icon fonts: they break accessibility and text scaling.
- Optimise SVGs (remove metadata, merge paths where safe, keep viewBox).
- Icons are reviewed as a contact sheet at 16, 24 and 32 px before release.
- Deprecated icons remain for one major version with an alias.

## 12. Do and don't
| Do | Don't |
| --- | --- |
| Keep one stroke weight across a screen | Mix filled, outline and emoji icons |
| Pair icons with labels | Use a lightbulb for "AI" because it looks nice |
| Mirror directional icons in RTL layouts | Mirror clocks, logos or asymmetric objects |
| Redraw for 16 px | Shrink a 24 px icon to 16 px |

Sinhala interfaces do not require icon mirroring; layout direction remains left-to-right.

## 13. Risks and open questions
- The custom set does not exist yet; every icon is `Planned`.
- Icon meaning is culturally variable; test engineering metaphors with international and Sri Lankan audiences.
- `[OWNER INPUT REQUIRED: brand mark used inside icons, if any]`.

## 14. Acceptance criteria
- [ ] Every icon is on the 24 px grid with a 1.5 px stroke or an approved 16 px redraw.
- [ ] Icon-only controls have accessible names and 44 px targets.
- [ ] All third-party icons have recorded licences.
- [ ] No icon font is used in the product.

## Related documentation
- [Visual language](../02-brand-identity/visual-language.md)
- [Brand guidelines](../02-brand-identity/brand-guidelines.md)
- [Design system overview](design-system-overview.md)
- [Components](components.md)

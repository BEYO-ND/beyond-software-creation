# Design System Overview

**Status:** Proposed (token values provisional until the official logo is supplied)
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, 3D, content, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-DS-001 … REQ-DS-005, REQ-BRD-003, REQ-A11Y-002

---

## 1. Purpose

Defines how BEYO.ND expresses itself consistently across a bilingual, hybrid 2D/3D product: the principles, the token-to-component-to-pattern layers, and the rules for changing them. It is the entry point for the rest of this folder.

## 2. Scope

Covers design principles, architecture of the system, governance, versioning, accessibility and adoption. Detailed token values, component specifications, layouts, iconography, motion and environments are in the sibling documents. It does not define the brand itself ([brand guidelines](../02-brand-identity/brand-guidelines.md)) or page content ([product requirements](../03-product-requirements/product-requirements-document.md)).

## 3. Design principles

1. **Structured light.** Interfaces use light, layering and precise geometry to reveal structure – not decoration.
2. **Content before chrome.** Type and content lead; surfaces recede; one focal idea per viewport.
3. **Two first-class environments.** Dark cinematic and light architectural are designed independently, never as a naive inversion.
4. **Accessible by construction.** Semantic HTML, visible focus, contrast and reduced motion are part of every component's definition.
5. **Bilingual by design.** Latin and Sinhala metrics, line heights and wrapping are considered in every token and component.
6. **Honest states.** Loading, empty, error, preliminary and simulated states are designed, labelled and never disguised.
7. **Calm motion.** Motion explains change; it never delays reading or traps attention.
8. **Progressive depth.** 2D content is complete; 3D and Character are enhancements with equivalent fallbacks.

## 4. Layers

| Layer | What it contains | Consumed by | Document |
| --- | --- | --- | --- |
| Primitive tokens | Raw colour ramps, type families, numeric scales | Semantic tokens only | [Design tokens](design-tokens.md) |
| Semantic tokens | Roles such as `surface-canvas`, `text-primary`, `motion-base` | Components and layouts | [Design tokens](design-tokens.md) |
| Component tokens | Per-component values mapped from semantics | One component | [Components](components.md) |
| Components | Reusable UI primitives with states and accessibility rules | Patterns and pages | [Components](components.md) |
| Patterns | Navigation, forms, enquiry flow, immersive shell, AI panel | Page templates | [Layouts](layouts.md) |
| Layouts | Page templates and grids | Product pages | [Layouts](layouts.md) |
| Environments | Dark and light art direction | Layouts and 3D | [Dark](dark-environment.md) · [Light](light-environment.md) |

**Rule:** components consume semantic or component tokens only. A raw hex value in a component is a defect.

## 5. Foundations index

| Foundation | Summary | Document |
| --- | --- | --- |
| Colour | Void, Lumen, Ink, Signal and state families; semantic roles per environment | [Tokens](design-tokens.md) |
| Typography | Fluid scale, Latin/Sinhala pairing, measure and hierarchy | [Tokens](design-tokens.md) |
| Spacing and shape | 4 px base, radii, borders, elevation | [Tokens](design-tokens.md) |
| Motion | Duration and easing tokens, choreography, reduced motion | [Animation guidelines](animation-guidelines.md) |
| Iconography | 24 px grid, 1.5 px stroke, naming and delivery | [Iconography](iconography.md) |
| Environments | Dark cinematic and light architectural rules | [Dark](dark-environment.md) · [Light](light-environment.md) |
| Responsive | Breakpoints, grids, quality tiers and testing matrix | [Responsive design](responsive-design.md) |

## 6. Governance

| Role | Responsibility |
| --- | --- |
| Design lead | Owns tokens, components and visual consistency. `[OWNER INPUT REQUIRED: named owner]` |
| Front-end lead | Owns implementation parity, Tailwind mapping and accessibility of code. |
| Accessibility reviewer | Reviews contrast, focus, semantics and motion for every new component. |
| Content lead | Reviews labels, microcopy and bilingual content rules. |
| Owner | Approves brand-level changes (colour, typography, logo-derived values). |

Change classes:

- **Patch** – wording, icon swap within the set, bug fix. Reviewed by the design and front-end leads.
- **Minor** – new component or token alias. Requires an accessibility check and a changelog entry.
- **Major** – renamed/removed tokens, changed semantic meaning, new environment rule. Requires owner approval where brand-visible and a migration note for every consumer.

## 7. Versioning

- The design system follows semantic versioning: `MAJOR.MINOR.PATCH`.
- Tokens are versioned together with components; a token rename is a major change even if the visual result is identical.
- Deprecated tokens stay for one major cycle with an alias and a console warning in development.
- The current version is recorded in the changelog alongside the release it shipped with. `[OWNER INPUT REQUIRED: changelog location]`

## 8. Accessibility contract

Every component must document:

1. Semantic element and accessible name.
2. Keyboard behaviour and focus order.
3. Contrast of every text/background pair (minimum 4.5:1 body, 3:1 large text and UI).
4. Reduced-motion behaviour.
5. Screen-reader announcement for dynamic states.
6. Bilingual behaviour (Sinhala wrapping, line height, truncation).

A component without this contract is `Draft` and may not be used in a released template.

## 9. Adoption model

- `Draft` – being designed; not for production.
- `Experimental` – usable behind review; API may change.
- `Stable` – approved for production; documented and tested.
- `Deprecated` – replaced; migration path documented.

Teams adopt `Stable` components first. Experimental components are allowed in L2 experiences with a named owner and an exit plan.

## 10. Tooling

| Concern | Choice | Notes |
| --- | --- | --- |
| Tokens | CSS custom properties | Single source of truth; exported to Tailwind theme |
| Styling | Tailwind CSS | Utility classes map to tokens; no arbitrary hex values |
| Primitives | Radix UI | Behaviour and accessibility; visuals fully custom |
| Animation | Motion | `prefers-reduced-motion` respected by default |
| 3D | React Three Fiber + Three.js | DOM chrome stays outside the canvas |
| Documentation | Markdown in this folder | Optional Storybook for component playgrounds |
| Visual testing | Playwright screenshots | Both environments and both languages |

Storybook is optional: if adopted, it must render the real components with real tokens and include an accessibility panel; it is never the source of truth.

## 11. Risks and open questions

- Token values are provisional until the official logo colours and fonts are supplied; a rebrand could ripple through every component.
- Sinhala font rendering differs by OS and may require per-platform testing.
- A small team may not sustain a heavy component library; the catalogue should stay curated rather than exhaustive.
- Dark and light environments double visual QA cost.

## 12. Acceptance criteria

- [ ] Every foundation document in this folder is approved by the design lead.
- [ ] Every `Stable` component passes the accessibility contract and visual regression in both environments.
- [ ] No component uses raw colour values.
- [ ] Token changes follow the governance classes above.

## Related documentation

- [Design tokens](design-tokens.md)
- [Components](components.md)
- [Layouts](layouts.md)
- [Iconography](iconography.md)
- [Animation guidelines](animation-guidelines.md)
- [Dark environment](dark-environment.md)
- [Light environment](light-environment.md)
- [Responsive design](responsive-design.md)
- [Brand guidelines](../02-brand-identity/brand-guidelines.md)
- [Colour system](../02-brand-identity/colour-system.md)

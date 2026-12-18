# Responsive Behaviour

**Status:** Proposed · breakpoint values provisional until design-system tokens are approved
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, 3D, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-UX-005, REQ-3D-007, REQ-PERF-004, REQ-A11Y-002

---

## 1. Purpose

Defines how the experience adapts across screen sizes, inputs, languages and
device capability. Mobile is first-class, not degraded.

## 2. Scope

Covers breakpoints, layout, 3D tiers, touch targets, mobile navigation, Sinhala
rendering and performance tiers. Component detail belongs to the design system.

## 3. Breakpoints

| Token | Range | Target | Grid | Container |
| --- | --- | --- | --- | --- |
| `xs` | 0–479 px | Small phones | 4 columns | Fluid, 16 px gutter |
| `sm` | 480–767 px | Large phones | 4 columns | Fluid, 20 px |
| `md` | 768–1023 px | Tablets | 8 columns | Fluid, 24 px |
| `lg` | 1024–1279 px | Small laptops | 12 columns | 960 px |
| `xl` | 1280–1535 px | Desktops | 12 columns | 1200 px |

Mobile-first CSS; content-driven breakpoints; no horizontal scroll at 320 px or
400% zoom except for intentionally scrollable tables.

## 4. Layout adaptation

| Area | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| Header | Logo, menu, language, CTA | Logo, menu, CTA | Full nav, mode, language, CTA |
| Engineering divisions | Vertical cards | Two columns | Layered index + detail |
| Industry hub | Single column, accordion | Two-column blocks | Editorial grid |
| Insight article | Single column, ~16 px | 640 px measure | 680–720 px + margin notes |
| Enquiry form | One field group per screen | Two columns where safe | Two columns with summary |

Content priority is identical at every size: the same essential information is
present, only reordered.

## 5. 3D adaptation

| Level | Signal | Scene behaviour |
| --- | --- | --- |
| Fallback (no 3D) | No WebGL2, reduced motion, save-data, low memory | Static labelled image + DOM node list |
| `low` | Small phone, low DPR, older GPU | Low-poly LOD, 512–1024 textures, 30 fps, simple lighting |
| `medium` | Typical phone/tablet | Medium LOD, 1024 textures, 30–60 fps, reduced effects |
| `high` | Desktop with capable GPU | Full LOD, 2048 textures, post-processing within budget |
| `ultra` | High-end desktop with measured headroom | Maximum LOD and effects within the ultra budget |

- 3D never loads automatically on mobile; a visible "Explore in 3D" action
  shows an honest size/time hint.
- Touch camera controls never fight page scroll; vertical drags scroll unless
  the visitor is in an explicit "interact" state.
- Every scene has a DOM equivalent and a visible exit.

## 6. Touch targets and input

- Minimum target 44 × 44 px with at least 8 px spacing (WCAG 2.2 requires
  24 × 24 px; BEYO.ND targets the larger size).
- No hover-dependent content; focus and tap states are equivalent.
- Forms use appropriate `inputmode`, `autocomplete` and ≥ 16 px text.

## 7. Mobile navigation

1. Menu button with accessible name and expanded state.
2. Full-height drawer, focus trapped; Escape/close restores focus.
3. Language switch visible at the top level, not buried.
4. Nested sections expand in place; no more than two levels; the CTA is pinned
   and the mode switch is explained, not hidden.

## 8. Sinhala text at small sizes

Sinhala has complex conjuncts, ascenders and descenders; English metrics do not fit.

| Concern | Rule |
| --- | --- |
| Font | Sinhala-capable stack with tested fallback; `font-display: swap` |
| Size | Body ≥ 17–18 px at small widths; buttons ≥ 16 px |
| Line height | 1.7–1.9 for body; avoid tight leading |
| Mixed text | Wrap English technical terms in `lang="en"` spans |
| Testing | 320 px width, 200% zoom, TalkBack/VoiceOver with Sinhala |

Machine translation is never final; native review is required.

## 9. Performance tiers

| Tier | Detection | Experience |
| --- | --- | --- |
| Essential | Save-data, very slow connection, no JS | Server HTML, system fonts, no 3D |
| Light | Slow 3G, low memory | Compressed images, minimal motion, 3D click-to-load |
| Standard | Typical mobile/desktop | Full content, optional 3D at medium quality |
| Rich | Fast connection, capable device | Full 3D and enhanced transitions |

Respect `Save-Data` and `prefers-reduced-motion`; never override a preference;
keep the quality choice in session scope.

## 10. Testing matrix

| Device class | Browsers | Focus |
| --- | --- | --- |
| Small Android | Chrome, Firefox | 320–390 px, Sinhala, low bandwidth |
| iPhone | Safari | Safe areas, touch targets, reduced motion |
| Windows laptop | Chrome, Edge, Firefox | Keyboard, zoom 200–400% |
| Large display / no WebGL | Any | Line length, max container, fallback parity |

## 11. Risks and open questions

- Breakpoints are provisional pending token approval.
- Real device distribution is unknown. `[RESEARCH REQUIRED: device and browser analytics]`
- Sinhala font rendering varies by OS; fallback testing is essential.
- Mobile 3D may not justify its cost; measure before shipping.

## 12. Acceptance criteria

- [ ] All pages work at 320 px width without losing content.
- [ ] Touch targets meet the 44 px target.
- [ ] Sinhala is readable at small sizes and 200% zoom.
- [ ] Mobile navigation is fully keyboard accessible.

## Related documentation

- [Interaction design](interaction-design.md)
- [Accessibility experience](accessibility-experience.md)
- [Performance budgets](../19-performance-and-accessibility/performance-budgets.md)

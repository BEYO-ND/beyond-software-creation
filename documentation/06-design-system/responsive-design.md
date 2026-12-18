# Responsive Design
**Status:** Proposed (breakpoints provisional until token approval)
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, 3D, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-UX-005, REQ-PERF-004, REQ-3D-007, REQ-A11Y-002, REQ-A11Y-005

---

## 1. Purpose
Defines how the design system adapts across screen sizes, input methods, languages and device capability. Mobile is a first-class experience with the same content, not a reduced one.

## 2. Scope
Covers breakpoints, grid, typography scaling, component behaviour, touch targets, 3D quality tiers, table handling, Sinhala considerations and the testing matrix. Layout templates are in [layouts](layouts.md); the broader UX adaptation rules are in [responsive behaviour](../05-user-experience/responsive-behaviour.md).

## 3. Breakpoints
| Token | Query | Reference width | Grid | Container | Gutter / margin |
| --- | --- | --- | --- | --- | --- |
| `xs` | Base, no min-width | 360 px design width; support from 320 px | 4 | Fluid | 16 px |
| `sm` | `min-width: 480px` | 480 px | 4 | Fluid | 20 px |
| `md` | `min-width: 768px` | 768 px | 8 | Fluid | 24 px gutter / 32 px margin |
| `lg` | `min-width: 1024px` | 1024 px | 12 | 960 px | 24 px / 48 px |
| `xl` | `min-width: 1280px` | 1280 px | 12 | 1200 px | 32 px / 64 px |
| `2xl` | `min-width: 1440px` | 1440 px | 12 | 1200 px content; 1440 px wide compositions | 32 px / auto |
| `3xl` | `min-width: 1920px` | 1920 px | 12 | 1200 px content, centred | 32 px / auto |

Notes: 360 px is the design and test baseline, not a hard minimum; 320 px must remain usable. `xs` has no min-width query. Breakpoints are content-driven and reviewed when layouts break, not chosen to match popular devices.

## 4. Approach
- Mobile-first CSS with `min-width` queries only; no `max-width` breakpoints.
- No device sniffing or user-agent routing. Capability detection (WebGL, save-data, reduced motion) is separate from layout.
- Container queries are allowed for reusable components (cards, tables) where the component, not the viewport, determines layout.
- Content priority is identical at every size: reorder, collapse or disclose – never delete essential information.
- Print styles are out of scope for v1 except legal pages, which must print legibly.

## 5. Typography scaling
- Fluid type with `clamp()` between the minimum (360 px) and maximum (≥1280 px) values in [design tokens](design-tokens.md).
- Body text never below 16 px on mobile; Sinhala body 16 px minimum, 18 px preferred for long reading.
- Display type reduces to its minimum at 360 px; no display size below `heading-lg` for page titles.
- Long Sinhala headings wrap naturally first; `overflow-wrap: anywhere` is a last resort.
- Line length is capped by `--measure-*`, not by the viewport.

## 6. Component behaviour
| Component | `xs` / `sm` | `md` | `lg` and above |
| --- | --- | --- | --- |
| Header | Logo, menu, language, CTA | Logo, menu, CTA | Full nav, mode, language, CTA |
| Primary nav | Full-height drawer | Drawer | Horizontal, max 7 items + More |
| Cards | 1 column | 2 columns | 2–3 columns |
| Engineering index | Vertical list | Two columns | Layered index + detail |
| Industry hub | Accordion | Two-column blocks | Editorial grid |
| Insight article | Single column | 640 px measure | 720 px + margin notes |
| Enquiry form | One field group per screen | Two columns where safe | Two columns + summary sidebar |
| Dialog | Full-height sheet | Centred | Centred |
| Data table | Horizontal scroll, sticky first column | Scroll with hint | Full table |
| AI panel | Full-width sheet | Sheet | Side panel |
| Character | Launcher only, small | Launcher | Launcher with optional side panel |
| Footer | Accordion columns | Two columns | Full sitemap columns |

## 7. Touch targets and input
- Minimum 44 × 44 px with 8 px spacing (WCAG 2.2 requires 24 × 24; BEYO.ND targets the larger size).
- Every hover affordance has tap and focus equivalents.
- Inputs use appropriate `inputmode`, `autocomplete` and ≥ 16 px text to avoid iOS zoom.
- Sticky headers and bottom bars respect safe-area insets.
- No gesture is required: swipe, pinch and drag are always optional enhancements.

## 8. 3D quality tiers
| Level | Detection | Scene behaviour |
| --- | --- | --- |
| Fallback (no 3D) | No WebGL2, reduced motion, save-data, very low memory | Static labelled image + DOM node list |
| `low` | Small phone, low DPR, older GPU | Low LOD, 512–1024 px textures, 30 fps, simple lighting |
| `medium` | Typical phone or tablet | Medium LOD, 1024 px textures, 30–60 fps, reduced effects |
| `high` | Desktop with capable GPU | Full LOD, 2048 px textures, post-processing within budget |
| `ultra` | High-end desktop with measured headroom | Maximum LOD and effects within the ultra budget |

3D never loads automatically on mobile; "Explore in 3D" shows an honest size and time hint. Touch drags do not fight page scroll unless the visitor has entered an explicit interaction state.

## 9. Table handling
- Tables keep a `<caption>` and header cells at every size.
- Below `md`, the wrapper scrolls horizontally with a visible scroll hint and sticky first column; keyboard users can scroll it with arrow keys when focused.
- Never truncate cell content to fit; wrap instead.
- Admin and enquiry lists may switch to a stacked card view where row comparison is not essential.
- Numeric columns align right with tabular figures; units appear in headers.
- Sort controls remain reachable without hover.

## 10. Sinhala considerations
| Concern | Rule |
| --- | --- |
| Font | Sinhala-capable stack with tested fallback; `font-display: swap` |
| Size | Body ≥ 17–18 px at small widths; controls ≥ 16 px |
| Line height | 1.7–1.9 for body; never Latin leading on Sinhala |
| Mixed script | Wrap English terms in `lang="en"` spans; never mix inside a word |
| Letter spacing | None; no faux bold or italic |
| Testing | 320 px, 200% zoom, Chrome/Safari/Firefox, Android/iOS, TalkBack/VoiceOver |
| Translation | Human review only; machine translation is never final |

## 11. Performance tiers
| Tier | Detection | Experience |
| --- | --- | --- |
| Essential | Save-data, very slow connection, no JS | Server HTML, system fonts, no 3D |
| Light | Slow 3G, low memory | Compressed images, minimal motion, click-to-load 3D |
| Standard | Typical mobile or desktop | Full content, optional 3D at medium quality |
| Rich | Fast connection and capable device | Full 3D and enhanced transitions |

Preferences are never overridden; the quality choice stays in session scope.

## 12. Testing matrix
| Device class | Browsers | Focus |
| --- | --- | --- |
| Small Android (360–390 px) | Chrome, Firefox | Sinhala, low bandwidth, touch targets |
| iPhone (safe areas) | Safari | Reduced motion, keyboard-less forms, 200% zoom |
| Tablet | Chrome, Safari | 8-column layout, orientation change |
| Windows laptop | Chrome, Edge, Firefox | Keyboard, 200–400% zoom, dark/light |
| Large display / no WebGL | Any | Line length, max container, fallback parity |

Also test: 320 px width, 400% zoom, forced colours, offline/error states, and both languages on every template.

## 13. Risks and open questions
- Breakpoints are provisional until token approval.
- Real device distribution is unknown: `[RESEARCH REQUIRED: device and browser analytics]`.
- Sinhala rendering varies by OS; fallback fonts may change line breaks.
- Mobile 3D may not justify its cost; measure before shipping.
- Container query support is good in modern browsers but needs a fallback strategy.

## 14. Acceptance criteria
- [ ] All pages work from 320 px to 1920 px without losing content.
- [ ] Touch targets meet the 44 px target.
- [ ] Sinhala is readable at small sizes and 200% zoom.
- [ ] Tables remain usable and announced correctly at every size.
- [ ] 3D quality tiers and click-to-load behaviour are verified on real devices.

## Related documentation
- [Responsive behaviour](../05-user-experience/responsive-behaviour.md)
- [Layouts](layouts.md)
- [Design tokens](design-tokens.md)
- [Components](components.md)
- [Typography](../02-brand-identity/typography.md)
- [Interaction design](../05-user-experience/interaction-design.md)
- [Accessibility experience](../05-user-experience/accessibility-experience.md)

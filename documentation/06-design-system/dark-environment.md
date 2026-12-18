# Dark Environment
**Status:** Proposed
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, 3D, content, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-DS-003, REQ-BRD-003, REQ-3D-001, REQ-A11Y-001

---

## 1. Purpose
Defines the dark cinematic environment: its art direction, colour roles, typography, materials and coordination with 3D. It is the signature BEYO.ND mood, used where immersion, depth and intelligence are the message.

## 2. Scope
Covers visual rules for pages and regions using the Void family. It does not change component behaviour ([components](components.md)) or layout structure ([layouts](layouts.md)). The light counterpart is [light environment](light-environment.md).

## 3. When to use dark
- Hero and first impression on the home page.
- Immersive, 3D and Character contexts.
- Engineering universe and experience pages.
- Footer and global closing bands.
- Product or portfolio moments where depth supports the story.
- Not for long legal text, dense admin screens or long research reading by default.

## 4. Art direction
**Structured light in deep space.** Near-black surfaces with precise geometry, a single luminous focal element and generous negative space. Light should look like it passes through structure, not like neon applied on top. Restraint is the premium signal: one accent per moment, at most two gradient hue stops from one family.

## 5. Colour roles
| Role | Token | Rule |
| --- | --- | --- |
| Canvas | `--surface-canvas` (`void-950`) | Majority of the area; never pure black `#000` |
| Raised surface | `--surface-raised` (`void-800`) | One step above canvas; use for cards and panels |
| Glass | `--surface-glass` + `--blur-lg` max | Only over imagery or 3D; solid fallback required |
| Primary text | `--text-primary` | Headings and body; verify ≥ 4.5:1 |
| Secondary text | `--text-secondary` | Supporting copy only; verify ≥ 4.5:1 |
| Tertiary text | `--text-tertiary` | Meta and captions ≥ 4.5:1 or treat as decorative |
| Accent | `--accent` (`signal-400`) | One focal accent per view; not for small text on light |
| Border | `--border-subtle` / `--border-strong` | Hairlines structure; strong borders for inputs |
| Focus | `--focus-ring` (`signal-300`) | 2 px ring, 2 px offset, visible on every surface |
| State | `--success-500`, `--warning-500`, `--danger-500`, `--info-500` | Always paired with text or icon |

Glow is reserved for focus, the Character's core and 3D depth cues. Grain ≤ 3% opacity prevents banding on large gradients.

## 6. Typography
- Display sizes may run large (`display-xl`), but only for statements ≤ 12 words.
- Body text uses 400–500 weight; avoid ultra-light weights on dark backgrounds.
- Maximum three weights per page.
- Sinhala line height increases by 0.1–0.2; no clipped conjuncts.
- Text over imagery or 3D sits on a scrim or solid panel; never rely on scene lighting.
- Measure stays at 60–75 Latin characters even when the canvas is wide.

## 7. Surfaces and materials
| Material | Recipe | Use |
| --- | --- | --- |
| Void glass | `void-950` + faint white overlay + hairline border | Header, overlays |
| Frosted panel | `surface-glass`, blur ≤ 16 px, 1 px luminous edge | Cards over media |
| Hairline grid | 1 px `border-subtle` | Diagrams, section structure |
| Lumen inset | Light band inside a dark page | Rare editorial break |

Do not stack more than two translucent layers; contrast collapses quickly.

## 8. Contrast and accessibility
- Body text ≥ 4.5:1; large text and non-text UI ≥ 3:1 against the adjacent colour.
- Test each text/surface pair, including glass over imagery at its lightest point.
- Focus indicators ≥ 3:1 against both the component and the surrounding surface.
- No colour-only meaning; state chips include labels.
- Respect reduced motion and provide static scene alternatives.
- Verify with a contrast checker and record results in the token definition.

## 9. 3D coordination
- The canvas provides atmosphere; all text and controls stay in DOM chrome.
- Chrome uses glass or solid panels with verified contrast; the scene never determines legibility.
- Scene palette: void, glass, luminous accents; at most two light sources plus ambient.
- Objects emerge from darkness with rim light; avoid noisy particle fields behind text.
- Camera motion follows [animation guidelines](animation-guidelines.md); Escape exits.
- On low-tier devices, reduce post-processing and particle density before reducing scene meaning.

## 10. Imagery
- Abstract architecture, macro materials, long exposures, topographic data, generative line fields and conceptual 3D renders.
- Real artefacts or screenshots only when they exist and are approved.
- No generic stock teams, no fake dashboards, no implied offices.
- Every image has provenance, licence and alt text.
- Images on dark use a subtle inner edge or tonal matte so they do not float ambiguously.

## 11. Composition example – home hero
```
┌──────────────────────────────────────────────┐
│ header: logo · nav · mode · language · CTA   │  glass, hairline
│                                              │
│  BEYOND DIMENSIONS            quiet 3D form   │  display-xl, 2 lines
│  One sentence of positioning. right 5 cols    │  body-lg, 52ch
│  [Primary CTA]   [Explore engineering →]      │
│                                              │
│  ── capability strip ─────────────────────── │  hairline top
└──────────────────────────────────────────────┘
```

One focal statement, one accent, generous empty space. The 3D form is quiet; no particles behind the text.

## 12. Pitfalls
| Pitfall | Why it fails | Fix |
| --- | --- | --- |
| Neon overload | Reads as cyberpunk cliché, not premium engineering | One accent, low saturation |
| Thin text on dark | Strokes disappear | 400+ weight, larger sizes |
| Glass everywhere | Contrast and performance collapse | Limit to overlays with fallback |
| Pure black canvas | Harsh, banding-prone | Use `void-950` |
| 3D text in the scene | Unreadable and inaccessible | DOM chrome only |
| Dark for legal pages | Fatigue in long reading | Switch to light environment |

## 13. Risks and open questions
- The official logo colours may change the accent family; every pairing must be re-verified.
- OLED displays exaggerate contrast; test on LCD too.
- Dark-first screenshots may mislead stakeholders about the light experience; review both.
- `[OWNER INPUT REQUIRED: brand approval of the dark-first impression]`.

## 14. Acceptance criteria
- [ ] Every text/surface pair passes WCAG 2.2 AA and is recorded.
- [ ] No page relies on 3D lighting for text legibility.
- [ ] Glass has a solid fallback and no more than two translucent layers stack.
- [ ] Reduced-motion and static-scene variants are reviewed.
- [ ] Imagery has provenance, licence and alt text.

## Related documentation
- [Colour system](../02-brand-identity/colour-system.md)
- [Visual language](../02-brand-identity/visual-language.md)
- [Light environment](light-environment.md)
- [Design tokens](design-tokens.md)
- [Components](components.md)
- [Layouts](layouts.md)
- [Animation guidelines](animation-guidelines.md)
- [Typography](../02-brand-identity/typography.md)

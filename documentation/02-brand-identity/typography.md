# Typography

**Status:** Proposed · owner font preferences `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-BRD-005, REQ-A11Y-005

---

## 1. Purpose

To define a bilingual typographic system that is premium, legible, performant
and accessible in both Latin and Sinhala scripts.

## 2. Design intent

- **Display:** geometric, technical, slightly warm – expresses futuristic
  precision without coldness.
- **Body:** highly legible humanist sans for long reading.
- **Editorial:** an optional serif for research and insight articles.
- **Mono:** code, data, architecture labels.
- **Sinhala:** a dedicated Sinhala family that matches the visual weight and
  rhythm of the Latin faces.

## 3. Proposed families

| Role | Family | Licence | Sinhala support | Status |
| --- | --- | --- | --- | --- |
| Display (Latin) | Space Grotesk | Open Font Licence | No | Proposed |
| Body (Latin) | Inter | Open Font Licence | No | Proposed |
| Editorial serif | Source Serif 4 | Open Font Licence | No | Optional |
| Mono | JetBrains Mono | Open Font Licence | No | Proposed |
| Sinhala sans | Noto Sans Sinhala | Open Font Licence | Yes | Proposed |
| Sinhala display | Yaldevi | Open source (verify licence) | Yes | Evaluate |
| Sinhala serif | Abhaya Libre | OFL-1.1 (verified) | Yes | Evaluate |

Font licences must be verified before shipping. If the owner has brand fonts,
they take precedence once licensed and tested for Sinhala coverage.
`[OWNER INPUT REQUIRED: existing brand fonts]`

**Sinhala font verification (accessed 2026-12-18):** Abhaya Libre (Mooniak) is
released under SIL OFL 1.1 and documents OpenType support for Sinhala, Pali and
Sanskrit; Noto Sans Sinhala is available on Google Fonts. Yaldevi's licence and
Sinhala coverage still require verification before use. Source:
https://github.com/mooniak/abhaya-libre-font · https://fonts.google.com/noto/specimen/Noto+Sans+Sinhala

## 4. Script pairing rules

- Latin and Sinhala never mix inside a single word.
- When a sentence contains both (for example a product name), set the Sinhala
  run in the Sinhala family using `lang="si"` spans.
- Sinhala line height: 1.75–1.9 for body (script has ascenders/descenders and
  conjuncts); test for clipping, never rely on Latin metrics.
- No faux italics or faux bold for either script.
- Sinhala is never set in all-caps (not applicable) and never letter-spaced.
- Minimum Sinhala body size: 16 px; 18 px preferred for long reading.
- Test conjuncts, ligatures and punctuation with real Sinhala content.

## 5. Type scale

Fluid scale using `clamp()`; rem-based:

| Token | Size (min → max) | Line height | Use |
| --- | --- | --- | --- |
| `display-xl` | 3.5rem → 6rem | 0.95 | Hero statements |
| `display-lg` | 2.75rem → 4.5rem | 1.0 | Section openers |
| `display-md` | 2rem → 3rem | 1.05 | Page titles |
| `heading-lg` | 1.75rem → 2.25rem | 1.15 | Major headings |
| `heading-md` | 1.375rem → 1.625rem | 1.25 | Subheads |
| `heading-sm` | 1.125rem → 1.25rem | 1.35 | Card titles |
| `body-lg` | 1.125rem | 1.65 | Intro copy |
| `body-md` | 1rem | 1.6 | Default |
| `body-sm` | 0.875rem | 1.55 | Meta, captions |
| `label-md` | 0.875rem | 1.2 | UI labels |
| `mono-sm` | 0.8125rem | 1.4 | Code, data |

Sinhala overrides line height upward by ~0.1–0.2 at each level.

## 6. Weights

- Display: 500–600.
- Body: 400 (regular), 500 (emphasis), 600 (strong labels).
- Avoid ultra-light weights on dark backgrounds (thin strokes disappear).
- Maximum of three weights per page.

## 7. Font loading strategy

- Self-host WOFF2 via the framework's font pipeline (`next/font/local` or
  `next/font/google` with self-hosting).
- Subset Latin for the Latin faces; Sinhala subsetting is risky due to complex
  shaping – load full Sinhala WOFF2 with `unicode-range` and `font-display: swap`
  for non-critical, `optional` for display-only faces.
- Preload only the body regular and the display face used above the fold.
- Fallback stacks:
  - Latin: `"Inter", system-ui, -apple-system, "Segoe UI", sans-serif`
  - Sinhala: `"Noto Sans Sinhala", "Iskoola Pota", sans-serif`
- Target: total font payload ≤ 150 KB compressed for the initial page
  (see [performance budgets](../19-performance-and-accessibility/performance-budgets.md)).

## 8. Hierarchy rules

- One H1 per page; no skipped heading levels.
- Display type is for short statements (≤ 12 words), never paragraphs.
- Measure: 60–75 characters for Latin body; 45–60 for Sinhala (test).
- Left-aligned by default; centred only for short hero statements.
- Numbers in data contexts use tabular figures (`font-variant-numeric`).

## 9. Responsive behaviour

- Scale reduces to the minimum at 360 px width.
- No text below 16 px for body on mobile.
- Long Sinhala headings wrap with `overflow-wrap: anywhere` only as a last
  resort; test first.

## 10. Accessibility

- Text can zoom to 200% without loss of content (WCAG 2.2 reflow).
- No text baked into images.
- Contrast verified against the colour system.
- Dyslexia-friendly alternative is not required, but generous line height and
  measure are.
- Users can override fonts; layout must survive.

## 11. Acceptance criteria

- [ ] Owner fonts (if any) evaluated.
- [ ] Sinhala rendering tested on Chrome, Safari, Firefox, Android, iOS.
- [ ] Font payload within budget.
- [ ] Type scale documented in tokens and implemented in the design tool.
- [ ] No faux styles, no clipping, no skipped headings.

## Related documents

- [Colour system](colour-system.md)
- [Design tokens](../06-design-system/design-tokens.md)
- [Sinhala content guidelines](../17-internationalization/sinhala-content-guidelines.md)
- [Performance budgets](../19-performance-and-accessibility/performance-budgets.md)

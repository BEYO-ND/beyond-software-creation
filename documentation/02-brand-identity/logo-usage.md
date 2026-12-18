# Logo Usage

**Status:** Rules Proposed · official logo `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-BRD-001, REQ-BRD-002

---

## 1. Purpose

To protect and correctly apply the official **BEYO.ND – N-DIMENSIONAL** logo.
The logo is the owner's identity. It is never recreated or substituted.

## 2. Availability

At documentation time, **no logo file exists in the workspace**. Therefore:

- The logo is `[OWNER INPUT REQUIRED]`.
- No logo has been drawn, approximated or generated in this documentation.
- Any identity mark shown in mockups must be labelled `[LOGO PLACEHOLDER]`
  until the official asset is supplied.
- Colour and typography decisions that depend on the logo's geometry are
  provisional (see [colour system](colour-system.md)).

Required owner files: primary logo (SVG), monochrome (SVG), reversed/light
version (SVG), symbol-only mark (SVG), favicon-ready mark (SVG + PNG), and
raster exports at 2×/3× (PNG).

## 3. Clear space

Clear space is defined relative to the logo's own geometry once supplied.
Until then, the rule is:

> Clear space ≥ the height of the logo's primary counter or the cap height of
> the wordmark, whichever is larger, on all sides.

No text, edge, icon or other logo enters that zone.

## 4. Minimum sizes

Provisional, to be confirmed against the final logo detail:

| Context | Minimum |
| --- | --- |
| Full lockup, digital | 120 px wide (or 32 px tall) |
| Symbol only, digital | 24 px |
| Full lockup, print | 30 mm wide |
| Favicon | Simplified symbol only, 16/32/180 px exports |

If the wordmark becomes unreadable at the minimum size, the symbol-only variant
is used instead.

## 5. Approved variations (pending owner confirmation)

1. **Primary** – full lockup on light background.
2. **Reversed** – full lockup on dark background.
3. **Monochrome dark** – single-colour dark version.
4. **Monochrome light** – single-colour light version.
5. **Symbol** – for favicons, app icons, small spaces and 3D scene markers.

No gradient, glow, outline or 3D extrusion of the logo is permitted unless the
owner's official asset already contains it.

## 6. Background compatibility

| Background | Use |
| --- | --- |
| BEYO.ND Void (near-black) | Reversed or light logo |
| BEYO.ND Lumen (warm white) | Primary or dark logo |
| Mid-tone or imagery | Only on a guaranteed contrast area, or with an approved safe-zone panel |
| Busy 3D scene | Never directly; use a fixed UI chrome area |

## 7. Responsive behaviour

- Desktop header: full lockup, comfortable clear space.
- Tablet: full lockup or compact lockup.
- Mobile: symbol or compact lockup; never squeezed or wrapped.
- Scrolled header: may reduce to symbol.
- 3D scenes: logo lives in UI chrome, not floating in the scene, unless a
  specific approved art direction says otherwise.

## 8. Incorrect usage

- Distorting, stretching, rotating, skewing or re-drawing.
- Changing the dot, letterforms, spacing or spelling.
- Recolouring outside approved variants.
- Placing on low-contrast or busy backgrounds.
- Adding effects, outlines, shadows or emoji.
- Using the logo as a pattern or texture.
- Replacing it with text "BEYOND" styled to imitate it.
- Generating a "new" logo with an image model.

## 9. Co-existence with other marks

Separate the BEYO.ND logo from partner/client marks by a clear spacer at least
equal to the logo's clear space. The BEYO.ND mark leads unless a contractual
lockup states otherwise.

## 10. Asset management

- Source of truth: `[OWNER INPUT REQUIRED: asset repository or Drive folder]`.
- Every export is named `beyond-logo_<variant>_<colour>_<format>_<size>`.
- The inventory is [brand asset inventory](brand-asset-inventory.md).
- Brand assets are versioned; deprecated files are archived, not silently
  replaced.

## 11. Acceptance criteria

- [ ] Owner supplies all required logo variations.
- [ ] Clear-space and minimum-size values are confirmed against the final mark.
- [ ] Header, footer, favicon, 3D and social usages are reviewed.
- [ ] A misuse audit is part of the release checklist.

## Related documents

- [Brand guidelines](brand-guidelines.md)
- [Brand asset inventory](brand-asset-inventory.md)
- [Colour system](colour-system.md)

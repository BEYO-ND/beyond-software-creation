# Brand Asset Inventory

**Status:** In progress – owner assets missing (original derivations on disk pending official sign-off)
**Last updated:** 2026-12-30
**Related requirements:** REQ-BRD-006

---

## 1. Purpose

A single register of every brand asset, its source, format, status and owner.
No asset is assumed to exist.

## 2. Inventory

| ID | Asset | Format(s) | Status | Source / Storage | Notes |
| --- | --- | --- | --- | --- | --- |
| BA-001 | Primary logo (full colour) | SVG, PNG | **Original derivation** (`public/brand/beyond-lockup.png`, 580x440) | `public/brand/beyond-lockup.png` | Pending official SVG master sign-off; never stretch/rotate/recolour/filter |
| BA-002 | Reversed logo (dark backgrounds) | SVG, PNG | **Missing** | `[OWNER INPUT REQUIRED]` | |
| BA-003 | Monochrome logo (black) | SVG, PNG | **Missing** | `[OWNER INPUT REQUIRED]` | |
| BA-004 | Monochrome logo (white) | SVG, PNG | **Missing** | `[OWNER INPUT REQUIRED]` | |
| BA-005 | Symbol/favicon mark | SVG, PNG 16/32/180 | **Original derivation** (`public/brand/beyond-symbol.png`, 294x294) | `public/brand/beyond-symbol.png` | Pending official SVG master sign-off; symbol minimum 24px |
| BA-006 | Brand fonts (licences) | WOFF2, licence | **Pending** | `[OWNER INPUT REQUIRED]` | May use open-source fonts |
| BA-007 | Official colour values | HEX/RGB/CMYK/Pantone | **Missing** | `[OWNER INPUT REQUIRED]` | Do not assume |
| BA-008 | Logo usage guide (if it exists) | PDF | **Missing** | `[OWNER INPUT REQUIRED]` | |
| BA-009 | Company photography | JPG/TIFF | **Missing** | `[OWNER INPUT REQUIRED]` | Consent required |
| BA-010 | Team portraits | JPG | **Missing** | `[OWNER INPUT REQUIRED]` | Consent required |
| BA-011 | Product screenshots | PNG/WebP | **Missing** | `[OWNER INPUT REQUIRED]` | Only real products |
| BA-012 | Project/case-study media | Any | **Missing** | `[OWNER INPUT REQUIRED]` | Publication permission required |
| BA-013 | Social profile images | PNG | **Missing** | `[OWNER INPUT REQUIRED]` | Official profiles only |
| BA-014 | Presentation template | PPTX/Keynote | **Missing** | `[OWNER INPUT REQUIRED]` | |
| BA-015 | 3D brand objects (logo-safe) | GLB | Not planned | – | Never a 3D recreation of the logo without owner approval |
| BA-016 | Character reference sheet | PNG/SVG | Concept stage | This documentation | ORIN is a design concept |
| BA-017 | Icon set | SVG | Proposed | Design system | Original icons |
| BA-018 | Motion logo animation | Lottie/MP4 | Pending owner logo | Design | Optional |

## 3. Ownership and storage

- Asset owner: BEYOND Software Creation.
- Storage location: `[OWNER INPUT REQUIRED]`.
- Access control: brand assets are internal until published.
- Versioning: date + version suffix; superseded assets archived.

## 4. Missing-asset impact

| Missing | Blocks |
| --- | --- |
| Logo files | Final palette, header/footer design, favicon, social images, 3D brand markers |
| Brand fonts | Typography finalisation (open-source fallbacks can proceed) |
| Photography | About/team/portfolio pages (can launch without fabricated imagery) |

## 5. Asset request checklist for the owner

- [ ] Logo SVG + monochrome + reversed + symbol
- [ ] Favicon exports
- [ ] Official colour values (if defined)
- [ ] Font licences or approval to use open-source alternatives
- [ ] Any existing brand guide
- [ ] Approved photography and consent records
- [ ] Social handles and official profile links

## Related documents

- [Logo usage](logo-usage.md)
- [Brand guidelines](brand-guidelines.md)
- [Typography](typography.md)

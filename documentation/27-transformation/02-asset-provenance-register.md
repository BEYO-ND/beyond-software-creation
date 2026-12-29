# Brand Asset Discovery & Provenance Register

**Date:** 2026-12-29
**Status:** Genuine raster assets located on the owner's machine and on the `BEYO-ND` GitHub organisation profile; copied byte-identically. Formal owner sign-off and vector (SVG) originals are still requested per `documentation/02-brand-identity/logo-usage.md` and `brand-asset-inventory.md`.

---

## 1. Summary of discovery

Earlier repository documentation (`documentation/02-brand-identity/logo-usage.md` §2, `brand-asset-inventory.md`) stated that no logo file existed in the workspace because logo files had never been committed to this repository. During Phase 1 asset research, matching brand raster assets were found on the machine and on GitHub and cross-verified at the pixel level.

### Verified chain of evidence

1. **GitHub organisation `BEYO-ND`** (`https://github.com/BEYO-ND`) exists and owns this repository (`BEYO-ND/beyond-software-creation`).
2. Its public profile avatar (`https://github.com/BEYO-ND.png`, downloaded to `/tmp/opencode/brand-audit/org-avatar.png`, 294×294 RGBA PNG) contains a 237×211 px symbol bounding box (`x:33..270, y:40..251`, alpha > 128: **6,863 pixels**).
3. The local file `beyond-lockup.png` (580×440 RGBA PNG, transparent background) contains a symbol bounding box at `x:158..395, y:48..259` (alpha > 128: **6,863 pixels**).
4. Comparing `org-avatar[40:251, 33:270]` with `beyond-lockup[48:259, 158:395]` produced **`np.array_equal(...) == True` and maximum channel difference `0`** — pixel-for-pixel identical symbol bitmaps.
5. `beyond-lockup.png` with sha256 `8a658df228a84d6dfea40e59f5fe68eb02e8da282dee334d048d1447afc86e01` appears byte-identically in three independent locations on the machine:
   - `/home/dulshan/Downloads/beyond-lockup.png`
   - `/home/dulshan/Desktop/Beyond/beyon.ed/doc/beyond-lockup.png` (also used on book covers / inner-page watermarks in `beyo.ed`)
   - `/home/dulshan/Desktop/Beyonder/beyonder/book/manuscript/generated/beyond-lockup.png` (used on the BEYONDER book brand page; referenced by `book/manuscript/STYLE.md` §Brand page and `beyonder_book.tex`)
   - Also mirrored under `/home/dulshan/Downloads/` / `LoveLaundry.LK` documentation assets.
6. **Text recognition (RapidOCR, ONNX):**
   - Wordmark: `BEYO.ND` — confidence **0.997** (bbox `x:7..570, y:302..374`).
   - Tagline line: `BEYOND` — confidence **0.998**; `· N-DIMENSIONAL` — confidence **0.971** (bbox `x:44..536, y:402..420`). Column-gap analysis of the wordmark confirms six letter spans (`B`, `E`, `Y`, `O`, square dot at `x:375..381`, `N`, `D` — 7 spans including the dot, spelling **B E Y O . N D**).
   - Braille dot-matrix rendering independently confirmed the geometric wordmark `BEYO.ND` and an open two-stroke diagonal/ribbon emblem above it (two parallel perspective ribbons with an aperture gap between them — no text inside the symbol).
7. **Colour and polarity:**
   - The PNG is **light-on-transparent** (reversed variant for dark backgrounds): mean RGB of opaque pixels is `[211, 230, 243]` (near-white ice-blue), 90th percentile `[249, 252, 255]`, with blue-accent pixels in the mark (median `[156, 211, 247]`, saturated blue tones down to `[29, 100, 181]`).
   - Because it is light-on-transparent, it belongs on **dark surfaces (Void `#04060A` / `#080C12`)**, matching `logo-usage.md` §5 ("Reversed — full lockup on dark background") and §6 ("BEYO.ND Void (near-black) → Reversed or light logo"). Placing it on Lumen (light) backgrounds is **not** permitted; if used in a light section it must sit inside a dark Void safe-zone panel.
8. **Derivation of the standalone symbol:** `org-avatar.png` is the organisation's own published standalone-symbol asset on a transparent canvas, not a crop we invented or a redraw. It is copied byte-identically as `public/brand/beyond-symbol.png`.

## 2. Files preserved in this repository

| Repository path | Origin | Dimensions / bytes | SHA-256 | Alteration |
| --- | --- | --- | --- | --- |
| `public/brand/beyond-lockup.png` | `/home/dulshan/Downloads/beyond-lockup.png` (byte-identical to `beyon.ed/doc/` and `beyonder/book/manuscript/generated/`) | 580×440 px, 155,037 bytes | `8a658df228a84d6dfea40e59f5fe68eb02e8da282dee334d048d1447afc86e01` | **None** — byte-for-byte copy (`cmp` verified) |
| `public/brand/beyond-symbol.png` | GitHub org `BEYO-ND` avatar (`https://github.com/BEYO-ND.png`) | 294×294 px, 67,739 bytes | `386dd742fc8fbaeb918bd07e062f9b9ca85e38540a74f84b841cd63154f3c30b` | **None** — byte-for-byte copy (`cmp` verified); symbol pixels identical to lockup symbol |
| `app/icon.png` | Scale-only export of `beyond-symbol.png` | 32×32 px, 2,162 bytes | `0d760757d5f43a01489b6d6220620c45cbf406c9aa3f02b8b5c024f5eb9db676` | Lanczos geometric downscale only (per `logo-usage.md` §4 favicon 32 px export); no recolour, background fill, outline or effect |
| `app/apple-icon.png` | Scale-only export of `beyond-symbol.png` | 180×180 px, 33,120 bytes | `05a132bbcbd7647e0101e57428d9dadb0ae05b1abb4f94c32d2110bfc62db54f` | Lanczos geometric downscale only (per `logo-usage.md` §4 180 px favicon/app-icon export) |
| `app/favicon.ico` | ICO v3 PNG-payload container wrapping the exact `app/icon.png` bytes | 32×32 px PNG inside ICO, 2,184 bytes | `151866f52be10e019df5c3b47eb53f9a0455936d0986ef7374b3e149ce2e5691` | Container packaging only — the embedded PNG byte stream is **unmodified** (`app/icon.png` bytes verbatim) |

Note: another file named `beyond-mark.png` (584×390, sha256 prefix `05d5b9741c7b`, found in LoveLaundry documentation and shop apps) is a horizontal lockup without tagline (symbol above/beside `BEYO.ND` wordmark, light-on-transparent). It was **not** needed because the full official lockup and org-published symbol already cover header, footer and icon usage.

## 3. Usage rules enforced by implementation

- Full lockup displayed with intrinsic aspect ratio preserved (`width` / `height` attributes set, CSS `height: auto`), never stretched, skewed, rotated, animated in scale, or given CSS drop-shadow/glow/filters.
- Minimum display width: **≥ 120 px** for the full lockup (e.g. 140–164 px in header/footer with generous clear space; mobile uses the full lockup at ≥ 128 px where it fits comfortably at 320 px width, or symbol ≥ 24 px when appropriate — at 320 px header width a 136 px lockup plus controls fits without crowding; clear space ≥ wordmark cap height ~56 px scaled = ~13–14 px, enforced with ≥ 16 px separation).
- Logo is placed **only on dark Void surfaces** (header chrome, hero chrome safe-zone, footer, dark OG image card) — never on Lumen light sections.
- Logo lives in **UI chrome** (header, footer, static brand panel and OG card), never mapped onto 3D meshes or floating inside the interactive 3D scene.
- No recolouring, no monochrome filter (`filter: invert(...)`, `brightness(0)` etc. are explicitly avoided — zero CSS filters on logo `<img>`), no CSS `opacity` dimming that could wash out legibility beyond normal inactive states (we keep opacity 1).
- Symbol used at ≥ 24 px (icons use 32/180 px).

## 4. Remaining asset limitations (not fabricated)

1. **No SVG/vector master located in repo or `public/` search** — high-resolution PNG (580×440 lockup, 294×294 symbol) is used instead; owner should supply vector SVG masters for print and 2×/3× hi-DPI exports.
2. **Owner confirmation of canonical asset source:** although the symbol is pixel-identical to the `BEYO-ND` GitHub organisation avatar and the lockup is used on the BEYONDER book brand page and `beyo.ed`, formal owner sign-off as the canonical public website logo is still recorded as a governance follow-up.
3. **Official brand hex values:** the logo mark itself contains an ice-blue → sky-blue gradient on near-white wordmark; no official HEX/Pantone specification sheet was supplied. UI accent tokens retain BEYO.ND's documented Signal teal family (provisional) harmonised with a restrained sky-blue secondary accent drawn from the logo's own tonal family (never applied to the logo asset itself).
4. **Transparent light symbol on light browser tab chrome:** the unmodified favicon exports are transparent with light strokes, so on light-themed browser tab bars their contrast is lower than on dark tab bars. An owner-supplied favicon master with an approved dark backing or dark-outline variant is recommended for production polish; we refuse to recolour the logo ourselves to work around it.

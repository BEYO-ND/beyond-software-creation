# Phase 3 — Creative Direction: "The Living Engineering Ecosystem"

- **Phase:** 3 of 12 (Creative Direction)
- **Date:** 2026-12-29
- **Branch:** `feat/beyond-flagship-transformation`
- **Working title / design codename:** **N-DIMENSIONAL CORE — The Living Engineering Ecosystem**
- **Inputs:** Phase 1 baseline audit (`01-phase-1-audit.md`, `02-asset-provenance-register.md`) and Phase 2 research inventory (`03-phase-2-research-inventory.md`: 67 GitHub repositories, 19 reference sites). Official brand rules: `documentation/02-brand-identity/logo-usage.md` and `brand-asset-inventory.md`.

---

## 1. The core idea

Most software failures are **dimensionality failures**: a business problem is viewed as only an IT ticket, only a design brief, only an AI feature, or only a hosting bill — while operations, people, data, integration, security and maintenance live in dimensions nobody projected onto the plan.

**BEYOND Software Creation's position:** *a dimension is a limit of perspective.* BEYO.ND works across dimensions and projects complex systems cleanly into buildable, dependable software.

From that idea we derive one coherent visual and narrative system — not a logo recreation, not generic particles, not a stock SaaS template:

> **The Living Engineering Ecosystem is a high-dimensional space of business constraints, capabilities and systems that comes into focus when projected with rigour.**

Every homepage section is one facet of that projection:

1. **Identity (Hero)** — the Dimensional Core itself: an interactive N-dimensional geometric structure rotating in 4D space and projected into our 3D/2D screen, surrounded by 9 capability orbitals.
2. **Vision** — why single-dimension thinking fails, and the 3 philosophical movements (preserved and deepened from existing `/philosophy` content).
3. **Engineering Capabilities** — an interactive architectural projection map linking **9 capability domains** to the **8 Engineering Divisions** (existing division slugs and 11-field richness preserved).
4. **Software Solutions** — concrete solution patterns organised by business outcome (not 8 identical icon cards), bridging to `/solutions` and `/engineering`.
5. **Technology Ecosystem** — an honest, layered technology landscape (languages, frameworks, data, cloud, integration, AI, security, quality tooling) with explicit statement that listing a technology denotes engineering familiarity/capability, not vendor partnership or certification.
6. **Featured Projects / R&D Evidence** — 4 real, verified internal initiatives (`BEYONDER`, `Beyond Security`, `Hospitality Plus ERP`, `beyo.ed`), each carrying an explicit lifecycle label, problem, approach, stack, capabilities, original vector architecture preview and honest business impact (no invented numbers or client claims).
7. **Interconnected Methodology (9 stages)** — Discovery → Research → Strategy → Architecture → Design → Engineering → Testing → Deployment → Continuous Improvement, drawn as a **connected cycle with feedback arcs** (Continuous Improvement loops back into Discovery and Architecture) with an interactive stage inspector — never 9 isolated cards.
8. **Business Value & Governance** — architectural editorial Lumen interlude (warm architectural paper contrast against Void sections): what changes for a business (clarity before code, integration by default, security in design, measurable quality gates, maintainability) stated qualitatively and honestly, plus governance commitments (no invented metrics, AI disclosed and bounded, accessibility built-in).
9. **Collaboration / Contact** — direct transition from value to action: real enquiry form (all 7 required fields, strict validation, honest delivery states) plus clear explanation of what happens after submission and why no fake confirmation is ever shown.

---

## 2. Brand asset discipline (non-negotiable)

Verified from `logo-usage.md` and pixel-level inspection of `public/brand/beyond-lockup.png` and `public/brand/beyond-symbol.png` (Phase 1 `02-asset-provenance-register.md`):

| Rule | Implementation |
|---|---|
| Official assets only, byte-identical | Use `next/image` (or unoptimized `<img>` — `next/image` with `unoptimized` for exact original bytes; we configure `unoptimized` on brand logos so Next never re-encodes pixel values or colour profile!) pointing to `/brand/beyond-lockup.png` and `/brand/beyond-symbol.png`. **Note:** `next/image` default optimisation converts PNG to WebP and can slightly alter anti-aliased edge pixels — brand marks use `unoptimized` to preserve exact source pixels. |
| Never redraw, distort, stretch, rotate, recolour, filter, glow, shadow or 3D-extrude | Exact intrinsic aspect ratio (`width=580 height=440` for lockup with `className="h-auto w-[120px]"`; `width=294 height=294` for symbol). Zero CSS `filter`, `drop-shadow`, `box-shadow` on the `<img>`, `opacity` animation, `transform` rotation or `mix-blend-mode`. |
| Minimum clear space on all sides ≥ max(counter height, wordmark cap height) | Measured lockup wordmark cap height = 50–53 px at native 580 px width (≈9% of lockup width). At **120 px wide** lockup: image box 120×91.03 px, top internal margin 48 px → rendered 9.93 px, bottom 22 px → 4.55 px, ink cap height ≈10.34 px. Inside a constant **116 px tall** desktop header bar (`py-3` = 12 px each side → image 91 px + 24 px = 115 px), ink-to-bar-edge clearance top = (48/440)×91 + 12 ≈ **21.9 px** and bottom = (22/440)×91 + 12 ≈ **16.6 px** — both **> 10.34 px cap height**. Verified programmatically via Playwright bounding boxes in Phase 11. |
| Full lockup minimum width | Lockup never rendered below **120 px** wide anywhere (header desktop = **120 px**; footer = **152 px**; mobile `<dialog>` = **136 px**). Where space is constrained (<1024 px header), use the **symbol** variant. |
| Symbol minimum size | Symbol never rendered below **32 px** in chrome (mobile header = **38 px**, dialog = **32 px** — above the 24 px minimum). Favicon uses 32 px PNG (`app/icon.png`), 180 px Apple touch icon (`app/apple-icon.png`) and ICO container wrapping exact 32 px PNG bytes (committed in Phase 1). |
| Light/reversed artwork only on dark Void | Official PNGs are light/ice-blue linework on transparency. They appear **only** on Void (`#04060a` / `#080c12`) surfaces: header bar, footer and mobile `<dialog>` — all permanently dark Void. Never inside `data-surface="lumen"` sections. Never inside `<canvas>` or the 3D/N-dimensional scene (logo lives in UI chrome only, per rule §8). Never accompanied by imitation "BEYO.ND" or "BEYOND" logo-style text. |
| Known limitation (disclosed, never "fixed" by recolouring) | Light-on-transparent symbol favicon has low visibility on light browser tab chrome. We refuse to recolour or add a backing box into the master artwork without an official dark-background favicon asset from the brand owner. Recorded in Remaining Limitations. |

---

## 3. Art direction: restrained deep-space architecture

### 3.1 Visual vocabulary
- **Materials:** matte void surfaces, hairline borders (`1px` at 10–18% white), etched grid lines (32–90 px cadence, masked radially so edges fade without glow), precise crosshair ticks and coordinate indices. Surfaces have flat or near-flat gradients (`rgba(255,255,255,0.03)` to `0`) — no frosted-glass soup, no heavy box shadows, no neon bloom.
- **Depth without glow:** depth is communicated by **stroke weight (0.6–1.5 px), alpha layering, overlap order and subtle surface tint**, never by Gaussian blur halos (`box-shadow: 0 0 40px …`) around everything. One soft ambient radial wash per hero (opacity ≤0.10) gives atmosphere without turning text contrast into a gamble.
- **Contrast-first type:** body and headline text never sit on top of busy canvas lines. In the hero, text column sits on a clean Void gradient scrim (`linear-gradient(90deg, #04060a 0%, rgba(4,6,10,0.92) 65%, transparent 100%)` on desktop) and the Dimensional Core occupies its own dedicated visual column/stage, ensuring WCAG AA contrast at every animation frame (verified by axe-core in all motion states).
- **Editorial rhythm (avoid repetitive card grids):**
  - Hero: asymmetric 12-column split (copy left 5–6 cols, Dimensional Core stage right 6–7 cols; stacked cleanly on mobile with visual below CTAs or compact behind/under text — **copy first in DOM and visually above fold**).
  - Vision: large editorial statement + 3 numbered typographic movements separated by hairlines (no boxes).
  - Capabilities: left column = 9 selectable domain buttons in a structured index rail; right = interactive SVG architectural projection diagram + active domain dossier (mapped divisions, problems addressed, related solutions). Non-card, diagram-led.
  - Software Solutions: 3–4 horizontal **solution blueprint rows** (full-width bands with outcome statement, typical building blocks and linked divisions — an alternating editorial ledger, not a 3×3 icon grid).
  - Technology Ecosystem: layered **architecture stack diagram** (experience → application services → intelligence & automation → data → integration & security → cloud & delivery) as interactive semantic tabs/table.
  - Featured Projects: 2 large **featured editorial case plates** on top (BEYONDER + Hospitality Plus ERP or alternating full-width split features) + 2 compact horizontal technical dossiers — mixed editorial scale, each with bespoke SVG architecture diagram.
  - Methodology: interconnected horizontal SVG cycle/flow on desktop + interactive stage stepper with accessible manual tabs and detail panel; compact vertical connector timeline on narrow mobile.
  - Business Value: Lumen editorial spread — large typographic statement on left, structured 2×2 value principles as ruled rows (not shadowed cards) + governance note.
  - Contact: 2-column split — left explains collaboration model, response honesty (no invented response-time SLA like "we reply in 2 hours" — phrase as "every enquiry is reviewed by an engineer"; only promise what we control) and privacy link; right holds the form on a raised Void panel.

### 3.2 Colour system (all contrast ratios computed, AA minimum 4.5:1 for normal text)

**Dark Void theme (`:root`, default — used on header, footer and almost all sections):**

| Token | Hex / value | Role | Approx. contrast on Void `#04060a` |
|---|---|---|---|
| `--surface-canvas` | `#04060a` | Void base | — |
| `--surface-raised` | `#0b111a` | Panels, inputs, diagram backdrop | — |
| `--surface-elevated` | `#111a27` | Hovered / selected surfaces | — |
| `--text-primary` (`ink`) | `#f3f6f8` | Headlines, primary body | **~18.6:1** |
| `--text-secondary` (`ink-muted`) | `#b4c0ce` | Body descriptions | **~11.0:1** |
| `--text-tertiary` (`ink-faint`) | `#8e9aa8` | Eyebrows, captions, indices | **~7.3:1** (raised from baseline `#7e8a97` for headroom) |
| `--accent` | `#5fe6d9` | Signal teal — primary CTA, active indicators, links-on-hover | **~12.9:1** |
| `--accent-strong` | `#8cf2e8` | Hover accent / focus | **~15.6:1** |
| `--accent-contrast` | `#041211` (or `#04060a`) | Text on accent-filled buttons (dark on teal) | **>12:1** |
| `--violet` (`orbit`) | `#b3a6ff` | Secondary dimensional accent (fine lines/nodes only, never neon) | **~10.6:1** |
| `--border-subtle` | `rgba(255,255,255,0.11)` | Hairlines | Non-text boundary |
| `--border-strong` | `rgba(255,255,255,0.24)` | Interactive boundaries (3:1 UI contrast where required) | — |
| `--focus-ring` | `#8cf2e8` | `:focus-visible` 2 px outline + 3 px offset | **~15:1** |
| `--success` / `--warning` / `--danger` | `#4ade9e` / `#f5b74e` / `#ff7a85` | Form status text/icons on dark | All **>7:1** on `#0b111a` |

**Light Lumen interlude (`[data-surface="lumen"]`, used for Business Value section only; logo never placed here):**

| Token | Value | Role | Contrast on `#f5f4ee` |
|---|---|---|---|
| `--surface-canvas` | `#f5f4ee` | Warm architectural paper | — |
| `--surface-raised` | `#ffffff` / `#edece5` | Ruled surface tint | — |
| `--text-primary` | `#0a1018` | Lumen headings | **~17.5:1** |
| `--text-secondary` | `#2c3644` | Lumen body | **~11.5:1** |
| `--text-tertiary` | `#4e5968` | Lumen captions | **~6.7:1** |
| `--accent` | `#0b6e66` | Deep signal teal for text/links on light | **~5.8:1** |
| `--accent-contrast` | `#ffffff` | Button text on deep teal `#0b6e66` | **~5.8:1** |
| `--focus-ring` | `#0b6e66` | Focus ring on light | **~5.8:1** |
| `--border-subtle` / `--border-strong` | `rgba(10,16,24,0.12)` / `rgba(10,16,24,0.32)` | Hairlines | — |

Tailwind v4 `@theme inline` maps `--color-canvas`, `--color-raised`, `--color-ink`, `--color-ink-muted`, `--color-ink-faint`, `--color-accent`, etc. to `var(--surface-canvas)`, `var(--text-primary)`, … so switching `--surface-*` variables inside `[data-surface="lumen"]` cascades cleanly without duplicating utility classes. We verify computed styles in Playwright.

**Anti-patterns explicitly banned:** neon outer glows, glowing purple/blue mesh backgrounds on every section, `emissiveIntensity` bloom materials, rainbow gradients on text, glassmorphism blur panels stacked over busy imagery, emoji as icons, stock 3D abstract blobs.

---

## 4. Typography & bilingual typesetting (English + Sinhala)

| Family | Next font loader settings | Role & cost |
|---|---|---|
| **Space Grotesk** | `Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" })` (variable font, 1 woff2 file, ~20–25 KB) | Display headings (`display-xl/lg/md`), big numerals — geometric, architectural. Preloaded (Latin only). |
| **Inter** | `Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })` (variable font, 1 woff2 file, ~32 KB) | Body, nav, buttons, forms. Preloaded (Latin only). |
| **Noto Sans Sinhala** | `Noto_Sans_Sinhala({ subsets: ["sinhala"], weight: ["400", "600"], variable: "--font-noto-sinhala", display: "swap", preload: false })` | Sinhala body & display. **Not preloaded on English pages** (eliminates baseline's Sinhala bytes from EN critical path); 2 weights only (400 regular, 600 semibold/bold) so Sinhala uses zero faux bold. Loads via render-blocking CSS on `/si` pages. |
| ~~JetBrains Mono~~ | **Removed** | Baseline loaded JetBrains Mono woff2 (~25–30 KB) merely for tiny 2-digit eyebrow indices. Replaced by `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` system stack (0 network bytes) and Space Grotesk tabular numerals. |

**Measured impact target:** baseline font transfer = **237.1 KB** on every route (all 4 families preloaded). New EN initial preloaded fonts = **2 variable Latin woff2 files (~50 KB total)** — a **~79% reduction** in font bytes on the critical path. Sinhala font files download only on `/si` routes that actually render Sinhala text (browser skips unused `@font-face` downloads on EN because `:lang(si)` never matches).

**Sinhala typographic rules (enforced in CSS under `:lang(si)` and unit/e2e tests):**
- `font-family: var(--font-sinhala);`
- `line-height: 1.8` for body and general copy (within required 1.75–1.9), `1.5` for large display headings (vowel signs above/below Sinhala consonants need headroom — we test visually via bounding-box overlap checks that descenders/vowel marks don't collide).
- `font-size` body **≥16 px (`1rem`)** — no `text-sm` (14 px) body copy in Sinhala; minimum text size 14 px only for non-body badges if needed, and even badges bumped to 15–16 px where comfortable.
- `letter-spacing: 0 !important;` and `text-transform: none !important;` on `.eyebrow`, `.display-*`, buttons and nav inside `:lang(si)` (Latin uppercase tracking destroys Sinhala glyph shaping and looks amateurish; all-caps is meaningless in Sinhala script which has no case).
- `font-style: normal !important;` and `font-synthesis: none;` on `:lang(si)` — no faux italic or synthetic weights.
- **Latin product/technology terms** (Next.js, PostgreSQL, TypeScript, FastAPI, React, WebSocket, C++ etc.) stay in Latin script wrapped in `<span lang="en" dir="ltr">` (or inline `<code>` / `.latin-term` span with `font-family: var(--font-inter)` and `letter-spacing: normal`) followed by a clear Sinhala explanation on first use in a paragraph — never bare unexplained jargon dumps, and never awkward phonetic transliterations of technical identifiers. Mixed-script `<span lang="en">` also gives screen readers correct pronunciation switching!
- Headline sizing in Sinhala: Space Grotesk is Latin-only, so `:lang(si) .display-xl/.display-lg/.display-md` switches `font-family` to `var(--font-sinhala)` with `font-weight: 600` and fluid `clamp()` sizes slightly tuned down (e.g. `display-xl` → `clamp(2.25rem, 1.5rem + 3.4vw, 4.25rem)`, line-height `1.35`) so long Sinhala headlines wrap naturally without overflow at 320 px.

---

## 5. Signature hero visual: The Dimensional Core (mathematical specification)

Chosen after Phase 2 research comparing hero concepts (Three.js/R3F WebGL, shader fields, particle clouds, 3D logo extrusion, pure SVG):
- Rejected: 3D recreation of the BEYOND logo (violates logo rule §3/§7 and looks derivative); particle clouds (generic template look); full-screen GLSL grain gradients (shader cost + text contrast risk).
- Chosen: **Interactive N-dimensional geometric structure + procedural dimensional core + connected geometric systems transforming in real time** — a genuine **4D hypercube (tesseract) with inner harmonic sub-cores and a 9-node capability constellation**.

### 5.1 Geometry & projection math (pure TypeScript module `lib/core/hypercube.ts`, unit-tested)

1. **Vertices:** 16 vertices `V[i] = (x, y, z, w)` with `x, y, z, w ∈ {−1, +1}`. Inner harmonic core adds a second scaled tesseract at scale `0.52` (16 more vertices, rotated in opposite XW phase so the structure breathes between expansion and contraction) — 32 vertices total, still tiny.
2. **Edges:** connect two vertices iff their Hamming distance in `(x, y, z, w)` equals exactly 1 → **32 edges** per tesseract (64 total with inner core), plus 8 diagonal connector filaments linking outer to inner corresponding vertices.
3. **Faces:** the **24 square faces** per tesseract (choose 2 varying axes from 4 = 6 pairs × 4 fixed sign combinations = 24 faces). Faces are depth-sorted back-to-front (painter's algorithm on mean 3D `z`) and filled with very low alpha (`0.018–0.055`) ice-teal or ice-violet tint so overlapping faces give genuine volumetric depth without muddying line work.
4. **SO(4) rotations** in six 4D rotation planes, parameterised by angles `(aXW, aYW, aZW, aXY, aXZ, aYZ)`:
   - Primary motion rotates `XW` and `ZW` (and gently `YW`), which moves vertices along the **4th axis `w`** through the projection hyperplane — creating the signature tesseract inversion (outer cube turns inside-out through inner cube) that a mere 3D rotation never produces.
   - Secondary slow 3D-plane rotations `XY` and `YZ` keep orientation readable.
5. **4D → 3D perspective projection** (distance from 4D camera to 3D hyperplane `d4 = 3.4`):
   `k4 = d4 / (d4 − w_rot)` (clamp `w_rot` to ≤ `d4 − 0.8` for numerical safety); `(x3, y3, z3) = (x_rot*k4, y_rot*k4, z_rot*k4)`.
6. **3D → 2D perspective projection** (3D camera distance `d3 = 6.2`, focal `f` scaled to canvas size):
   `k3 = f / (d3 + z3)` (after optional pointer-tilt rotation in `XZ` and `YZ`); screen `px = cx + x3*k3`, `py = cy + y3*k3`.
7. **Capability constellation:** 9 nodes on an outer 3D ring of radius `2.55`, slowly precessing, labelled with 2-digit indices `01`–`09` (indices only on canvas — accessible text labels live in the adjacent HTML legend/list so screen readers get clean text and canvas isn't cluttered with tiny text). Hovering/selecting a capability domain in the hero's compact domain chips (optional lightweight row) or capability section highlights its node colour. Keep hero self-contained: pointer parallax tilt + slow auto-rotation + "Pause motion" / "Rotate 4D" accessible control button in the hero visual corner (visible focus ring, `aria-pressed` state).

### 5.2 Rendering architecture & progressive enhancement contract

- **Server-rendered SVG baseline (`DimensionalCorePoster`):** calls the **exact same pure projection function** at a carefully chosen canonical angle set `(0.42, 0.31, 0.18, 0.22, 0, 0.15)` and emits static `<polygon>` + `<line>` + `<circle>` SVG elements inside a `<div className="core-stage">` with fixed aspect ratio (`aspect-[1/1]`, explicit `width`/`height` via `viewBox="0 0 560 560"`) — **zero CLS, zero hydration mismatch, visible immediately in initial HTML, fully functional with JavaScript disabled**.
- **Progressive interactive canvas enhancement (`DimensionalCoreCanvas`, client component):**
  - Mounted inside the hero client island (`components/hero/hero-core.tsx`), with `canvas` absolutely positioned `inset-0` over the SVG poster and `pointer-events-none` (interactive pointer tracking listens on the parent stage container via `onPointerMove` so links/controls remain reachable and touch scrolling is never blocked — **no `touch-action: none` on page regions, never intercept wheel events**).
  - Enhancement activates only when all are true:
    1. Motion is allowed: neither `prefers-reduced-motion: reduce` nor our manual Motion toggle (`data-motion="off"` on `<html>`) is active;
    2. `navigator.connection?.saveData !== true`;
    3. Canvas 2D context is available (`getContext("2d")` — works even on devices where WebGL is disabled/broken);
    4. Component is intersecting viewport (`IntersectionObserver`, threshold `0.05`);
    5. `document.visibilityState === "visible"`.
  - When active, fades canvas in via CSS opacity transition (`opacity: 0 → 1`, 300ms) over the SVG poster. When paused by reduced-motion or manual motion toggle, canvas opacity returns to 0 revealing the static SVG poster (so user sees crisp vector geometry, never a frozen blurred half-rendered bitmap). When merely offscreen/hidden tab, rAF simply stops and resumes on return without visual jump.
  - **Demand-driven loop:** if rotation velocity is zero (e.g. after user pauses), rAF stops scheduling itself (R3F `loop.ts` lesson). During auto-rotation, angles advance by tiny time-based `delta` steps (`delta` capped at 50 ms to prevent huge jumps after tab switch — Lume/Three clock lesson).
  - **DPR & pixel budget:** `dpr = Math.min(window.devicePixelRatio || 1, 1.5)`; also cap total backing pixels (`width*height*dpr² ≤ 2_200_000`, scaling `dpr` down if larger — `paper-design/shaders` `maxPixelCount` lesson).
  - **Adaptive frame monitor:** rolling 40-frame average; if average frame interval > 38 ms, drop DPR to `1.0`; if still > 50 ms after another 40 frames (hysteresis prevents flip-flopping), disable canvas enhancement and leave the crisp SVG poster (our `onFallback` rule).
  - **Zero WebGL / Three bytes:** `@react-three/fiber` and `three` removed from `package.json` and `@types/three` removed from `devDependencies`. Old `components/universe/` removed (its honest concept — "An interactive map of the eight Engineering Divisions. The HTML list carries the same information; 3D is an enhancement" — is preserved and upgraded in our non-card interactive SVG capability architecture map in Section 3 of the homepage).

---

## 6. Motion system (unified, accessible, no scroll hijacking)

One motion vocabulary across the entire site, implemented with CSS transitions/animations + IntersectionObserver, no animation library:

| Token / class | Value | Use |
|---|---|---|
| `--ease-entrance` | `cubic-bezier(0.22, 1, 0.36, 1)` | Critically damped entrance deceleration (no overshoot bounce — Popmotion lesson) |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Hover colour/border/transform feedback |
| `--dur-fast` | `160ms` | Button/arrow micro-feedback |
| `--dur-med` | `320ms` | Menu open/close, tab indicator |
| `--dur-reveal` | `620ms` | Scroll-into-view editorial reveal |

- **Reveal contract (no-JS safe by construction):** content is **visible by default** (`opacity: 1; transform: none`) in SSR HTML. Only when `<html data-motion="on" class="js">` (class `js` added by a tiny inline `<script>` in `<head>` — or set in `useEffect` on a root client controller, never hiding anything until IO is connected — safest: client `Reveal` component starts visible, and in `useEffect` if `motionAllowed` and element is below viewport, adds a class to transition from 8px translate/0→1 opacity within one frame) — simplest robust pattern that passes "content visible with JS disabled" and "content visible with motion off" **100% of the time**: CSS only animates elements having `.motion-ready` which JS adds *and immediately observes*, with `@media (prefers-reduced-motion: reduce)` and `html[data-motion="off"]` forcing `opacity: 1 !important; transform: none !important; animation: none !important; transition-duration: 0.01ms !important`. Even if IO never fires for an element, fallback CSS animation completes to `opacity: 1` (`forwards` keyframe with max delay 300ms) — never an element stuck at `opacity: 0`. We test both `emulateMedia({ reducedMotion: 'reduce' })` and manual toggle and JS-disabled contexts asserting `opacity === '1'`.
- **Hover & press feedback:** `transform: translateY(-1px)` on secondary buttons, arrow `translateX(3px)` on `.link-arrow`, hairline colour shift on rows — all `transform`/`color`/`border-color` only (never layout-affecting properties → CLS = 0).
- **Manual Motion toggle in header (plus inside mobile `<dialog>`):** `<button aria-pressed="true|false">` labelled in EN/SI ("Motion on" / "Reduce motion" state communicated clearly via `aria-pressed` and visible label) toggles `document.documentElement.dataset.motion = on|off`, persists to `localStorage` (`beyond:motion`) and cookie (so SSR renders matching `data-motion` attribute on repeat visits without flash!). SSR reads cookie via `cookies()` in root layout — note: `await cookies()` makes layout dynamic! **Important trade-off:** calling `cookies()` in root layout forces all pages to dynamic rendering (`ƒ`), hurting static SSG and performance! Instead:
  - Root layout stays **static SSG** with `data-motion="auto"`. Default CSS treats `"auto"` as motion-on unless `prefers-reduced-motion: reduce`.
  - A tiny **synchronous inline `<script>` in `<head>`** (no external request, ~250 bytes, CSP-compatible) reads `localStorage.getItem('beyond:motion')` synchronously before first paint and sets `document.documentElement.dataset.motion` to `'off'` or `'on'` — zero flash, zero hydration mismatch (React doesn't reconcile `<html>` attribute differences when `suppressHydrationWarning` is set on `<html>`), and keeps **all pages statically prerendered (`○` / `●`)**! This is the standard theme-script pattern used by next-themes — clean and fast.

---

## 7. Navigation, header & language switching

- **Header anatomy (always on Void `#04060a`):**
  - Constant height per breakpoint: **116 px desktop (`≥1024px`)**, **76 px tablet/mobile (`<1024px`)**? Wait — let's recheck clear space at 116 px vs scroll compactness:
    - Desktop bar **108 px** tall (`h-[108px]`): lockup 120 px wide = 91.03 px tall. Top/bottom bar padding = `(108 − 91.03)/2 = 8.48 px`. Ink-to-bar-top distance = `8.48 + 48/440*91.03 = 8.48 + 9.93 = 18.41 px` (≥ 10.34 px cap height ✓); ink-to-bar-bottom distance = `8.48 + 22/440*91.03 = 8.48 + 4.55 = 13.03 px` (≥ 10.34 px ✓). **108 px** desktop bar height is comfortable and verified by exact math! Use **112 px** for extra margin (`py` ≈ 10.5 px → bottom ink clearance = `10.5 + 4.55 = 15.05 px` > 10.34 px ✓). Choose **112 px desktop, 68 px mobile** (symbol 36 px tall: 36 px box, symbol ink bottom margin 44 px native → 5.4 px + 16 px bar pad = 21.4 px clearance > counter/cap height of symbol — symbol counter height: symbol has a stylised 'B'/cube geometry ~18 px at 294 native → ~2.2 px at 36 px render; well below 21.4 px ✓).
    - Height **never changes on scroll** (zero CLS); only background opacity/border transitions from translucent Void gradient at top to solid `rgba(4,6,10,0.94)` + `backdrop-blur-md` + bottom hairline once `window.scrollY > 24` (passive scroll listener with rAF throttle — cheap).
  - Left: official logo link to `/` (EN) or `/si` (SI)? Standard i18n UX: clicking brand logo on `/si/philosophy` goes to `/si` (locale home), with `aria-label`? Careful with `label-content-name-mismatch` (baseline desktop A11y warning came from `<a aria-label="BEYO.ND home">` wrapping text `BEYO.ND N-DIMENSIONAL`). For an image-only link, `aria-label="BEYO.ND"` or `<span className="sr-only">BEYO.ND — {homeLabel}</span>` with `aria-hidden` alt? Best accessible pattern for a logo image link: give `<img alt="BEYO.ND">` (official brand wordmark alt, matching visible wordmark "BEYO.ND" inside image) and **no `aria-label` on the `<a>`** (or `aria-label` containing "BEYO.ND" as prefix — Lighthouse checks that accessible name contains visible label text; image `alt="BEYO.ND"` is treated as the visible text label for image links in Lighthouse's `label-content-name-mismatch`? Safer: omit `aria-label` on the link entirely so accessible name comes purely from `alt="BEYO.ND"` — guaranteed no mismatch and matches visible wordmark!). Add `title` or visually hidden home hint? Omit extra text — clean link accessible name "BEYO.ND" to home is standard and WCAG 2.4.4 compliant via context of header nav.
  - Desktop primary navigation (≥1024 px, grouped mega menu — 5 top-level items, uncluttered):
    1. **Philosophy** (`/philosophy`) — direct link.
    2. **Engineering** (`/engineering`) — disclosure button (`aria-expanded`, `aria-controls`) + chevron; opens mega panel with 3 columns: *Engineering Divisions* (all 8 divisions with concise mandate subtitle — preserves division discovery), *Services & Capabilities* (`/engineering` services overview, `/solutions` software solutions, `/technologies` technology landscape, `/process` methodology), *Featured* link to `/projects`.
    3. **Solutions** (`/solutions`) — direct link (or grouped with `/industries`? Keep direct `/solutions` and put Industries under **Industries** item or inside Solutions mega? Master nav preservation requires `/industries` reachable; let's use 5 clear top-level items:
       - **Philosophy** → `/philosophy`
       - **Engineering** → mega menu (`/engineering` overview + 8 divisions + `/process`, `/technologies`) — trigger is a `<Link>` for main label + adjacent disclosure `<button>`? Split buttons confuse users; cleaner accessible pattern: **top-level `<Link href="/engineering">Engineering</Link>` plus adjacent dedicated toggle `<button aria-label="Toggle engineering menu" aria-expanded>`** — but `label-content-name-mismatch` flags `aria-label` not containing visible text! Button has only chevron icon (`aria-hidden`), so `aria-label` containing visible text is N/A (Lighthouse rule only applies when visible text exists and is omitted from `aria-label`; icon-only button with `aria-label="Engineering menu"` has no visible text — rule passes! Even better: visible text inside button "Menu" hidden? Simplest bulletproof pattern: make the **entire top-level item a `<button aria-expanded>`**? Then keyboard/mouse users can't directly click to `/engineering`? They can click "All engineering divisions" first link in panel, and `/engineering` is in footer/sitemap too — but direct link is better UX.
       - **Cleanest pattern used by Stripe/IBM/IBM-style headers and passes axe/Lighthouse:** a `<div className="relative">` containing `<Link href="/engineering">Engineering</Link>` immediately followed by `<button type="button" aria-expanded={open} aria-controls="mega-engineering" aria-label={labels.engineeringMenuLabel} className="...chevron 32x32 min-target...">`. Icon-only button has no visible text → `label-content-name-mismatch` never triggers. Keyboard: Tab to link (Enter navigates), Tab to toggle button (Enter/Space toggles, ArrowDown opens panel & focuses first link, Escape closes & returns focus to button), hover-with-intent (`onPointerEnter` with 80ms open / 180ms close delay, `onPointerLeave`) opens panel for mouse users, focus leaving the group closes it (`onBlur` checking `relatedTarget` containment). Panel itself stays inside the header group so hover continuity is seamless.
       - Top-level items: **Philosophy** (`/philosophy`), **Engineering** (link + mega toggle), **Solutions** (link `/solutions` + mega toggle containing `/solutions`, `/industries`, `/technologies`, `/projects`? Or keep Solutions direct and Industries direct). Let's keep it clean and predictable:
         - **Philosophy** `/philosophy`
         - **Engineering** `/engineering` + mega toggle (8 divisions + capabilities/services links)
         - **Solutions** `/solutions`
         - **Industries** `/industries`
         - **Projects** `/projects`
       - Plus right-side utility cluster: **Process** link (`/process`, secondary weight) OR put Process inside Engineering mega menu & footer and keep header clean with **5 items + Process?** 5 nav items + About/Process in mega & footer: Let's make top-level: **Philosophy**, **Engineering** (mega), **Solutions** (mega toggle containing Software Solutions `/solutions`, Technologies `/technologies`, Process `/process`, Industries `/industries`? Too nested). Simplicity wins: **Philosophy, Engineering (mega), Industries, Projects, Process** as 5 top-level items, with Solutions linked inside Engineering mega & prominent hero CTA & footer. `/solutions` and `/about` and `/technologies` are linked from homepage sections, footer and relevant mega columns. Actually `/solutions` is a flagship required page — give it top-level visibility and fold `/process` into Engineering mega + footer:
         **Top-level (6 links, fits 1024 px? Let's check widths at 1024 px!)**
         At 1024 px: padding-inline 48px×2 = 96px → inner width 928 px. Logo 120 px + right utilities (language switcher ~74 px + Motion button ~40 px + CTA "Start a project" ~130 px + gaps ~32 px ≈ 276 px) leaves 928 − 120 − 276 − 32 = **500 px** for 6 nav items — at ~14px font Sinhala labels are longer (~90–120 px each × 6 = 650 px → overflows at 1024 px in Sinhala!).
         **Solution:** desktop full nav breakpoint at **`xl` (≥1280px)**! Below 1280 px (`<1280px`), show logo + language switcher + compact "Menu" button opening the **native `<dialog>` mobile/tablet menu** (or drawer style `<dialog>` on the right). This guarantees **zero header crowding at 1024 px and 1280 px in both English and Sinhala** — a classic i18n responsive pitfall solved by design! At `xl` (1280–2560 px) show **5 top-level items**: Philosophy, Engineering (+mega toggle), Solutions, Projects, Industries (Process, Technologies, About in Engineering/Solutions mega or footer). Let's give Engineering mega 3 columns (Divisions 1–4, Divisions 5–8, Explore: Services `/engineering`, Solutions `/solutions`, Technologies `/technologies`, Process `/process`, Industries `/industries`, About `/about`). Top-level: **Philosophy · Engineering ▾ · Solutions · Projects · Industries** (5 items, ~420 px even in Sinhala at 1280 px: inner width at 1280 = 1280 − 128 = 1152 px; logo 120 + right cluster 290 = 410 → 742 px left for 5 items → very comfortable!).
       - Right cluster: Language switcher (`EN | සිං` — **Sinhala label written `සිංහල`** at least in dialog/footer or short `සිං`? Use `EN` and `සිංහල` — 5 chars, fits fine in `<xl` and `xl`; button shows current/target clearly with `lang` attribute on each option), Motion toggle icon+text (compact, `aria-pressed`), primary CTA "Start a project" → `/contact` (`bg-accent text-accent-contrast`), and `<1280px` menu button opening `<dialog>`.
  - Active route indicator: `usePathname()` compared against locale-stripped path (`stripLocalePrefix(pathname)` helper shared & unit-tested): active top-level link gets `aria-current="page"` (exact) or `data-active="true"` (`aria-current` only on exact page match; parent section gets visual active underline without stealing `aria-current` semantics from subpages — for `/engineering/enterprise-platforms`, `Engineering` trigger link gets `data-active="true"` and a visible dot/underline, inner division link in mega menu gets `aria-current="page"`).

- **Mobile / tablet `<dialog>` menu (`<1280px`):**
  - Native `<dialog id="mobile-menu" aria-labelledby="mobile-menu-title">` styled as a right-side sheet (`margin: 0 0 0 auto; width: min(100vw, 420px); height: 100dvh; max-height: 100dvh; background: #04060a; border-left: 1px solid var(--border-subtle)`), `::backdrop { background: rgba(2,4,8,0.72); }` (no `backdrop-filter` blur cost needed).
  - Controlled via `dialogRef.current.showModal()` / `.close()`; `onCancel` (Escape) lets native close happen and syncs React state via `onClose` event (single source of truth — no state/DOM drift!). Close on `usePathname()` change. Return focus to menu trigger button on close (native `<dialog>` returns focus to previously focused element automatically; we also explicitly call `menuButtonRef.current?.focus()` if focus isn't inside header — verified in Playwright).
  - Inside `<dialog>`: top bar with official symbol (32 px) + close button (`min 44×44px`, `aria-label` icon-only), full official lockup at **132 px wide** inside a calm Void brand block with verified clear space (padding ≥24 px around it — clear space far exceeds cap height), grouped navigation `<nav aria-label={mobileNavLabel}>` with sections (Primary pages; Engineering divisions all 8 links; Company & more: About, Process, Technologies, Privacy), language switcher (EN / සිංහල links), Motion toggle button, and primary CTA to `/contact`.
  - With **JavaScript disabled**: `<dialog>` won't open via React state, so render the `<dialog>` markup hidden by default (`display: none` via `:not([open])` native rule) — and ensure primary navigation links are still reachable without JS? At `<1280px` with JS disabled, a closed `<dialog>` would hide nav links! **Progressive enhancement fix:** use a CSS-only fallback or render mobile nav as an inline `<details>`? Even simpler: `<details>` isn't modal; master prompt specifically asks for native `<dialog>` or equivalent accessible overlay. With JS disabled, `<dialog>` closed hides links — unless we also include a **no-JS navigation fallback**: wrap a `<noscript>` block in the header containing a compact wrapping list of primary links (`Philosophy · Engineering · Solutions · Projects · Industries · Process · Contact` + `සිංහල` switch link) styled cleanly on small screens inside `<noscript><nav className="...">...</nav></noscript>`. React renders `<noscript>` children escaped? In React, `<noscript>` content isn't rendered into DOM when JS is enabled (React handles `<noscript>` specially — actually React renders children inside `<noscript>` on server HTML; browser parses them only when scripting is disabled!). Safer & cleaner: put `<noscript>` with raw HTML or just style a `<div className="no-js-nav">` shown by default and hidden by our head script `document.documentElement.classList.add('js')` (`.js .no-js-nav { display: none }` — with JS enabled, `js` class is present from `<head>` before body renders, so zero flash; with JS disabled, `js` class is absent and `.no-js-nav` displays a compact wrap of links!). That works with pure CSS, zero React `<noscript>` quirks, and is trivially testable in Playwright `javaScriptEnabled: false`. Use this for mobile nav fallback!

- **Language switching:**
  - Switcher uses plain `<a>` (or `<Link>`) `<Link href={targetPath} hrefLang={targetLocale} lang={targetLocale}>` so **it works with JavaScript disabled** (full page navigation is fine and 100% reliable for language switching!). On click, client `onClick` also writes `localStorage.setItem('beyond:lang', targetLocale)` (preference persistence for *future non-default landing paths* — **never** auto-redirecting `/` or explicit URLs on arrival; preference is used only to show a gentle non-intrusive hint or remembered when user later visits bare root? Keep strictly honest & non-surprising: persist preference in `localStorage` and cookie `beyond_locale` (Max-Age 1 year, SameSite=Lax) for user preference memory, without overriding URL-chosen locale — matching W3C internationalisation best practice that URL determines content language and cookies remember explicit choice). Document this exact policy in `09-localization.md`.
  - Mapping exact current path: `switchLocalePath(currentPathname, targetLocale)`:
    - `/` ↔ `/si`
    - `/engineering` ↔ `/si/engineering`
    - `/engineering/enterprise-platforms` ↔ `/si/engineering/enterprise-platforms`
    - `/projects/beyonder` ↔ `/si/projects/beyonder`
    - `/nonexistent` → `/si` fallback if path not matched? Keep direct string transformation `/foo` ↔ `/si/foo` — safe and predictable.

---

## 8. Honest content & data integrity policy (applies to every component)

1. **Zero fabricated facts:**
   - Never hardcode `beyond.lk` anywhere (unrelated WooCommerce shop). Canonicals, `metadataBase`, `sitemap.ts`, `robots.ts`, JSON-LD and OG URLs use `getSiteUrl()` (`lib/config.ts`) which reads `process.env.NEXT_PUBLIC_SITE_URL`, validates it is a well-formed `http:`/`https:` URL and explicitly rejects hostnames ending in `beyond.lk`, falling back to `http://localhost:3000`. Add unit tests asserting default is never `beyond.lk` and invalid strings fall back safely.
   - No street address, phone number, WhatsApp number, public email address, social handles, founding year, employee count, client logos, testimonials, revenue, ROI percentages or delivery-time SLAs. Sri Lanka presence is stated only at country/market level ("Sri Lanka · serving Sri Lankan and international teams" — grounded in company identity and Colombo/Sri Lanka context without inventing a street address).
   - JSON-LD `Organization` + `WebSite` includes only `name` (`BEYOND Software Creation`), `alternateName` (`BEYO.ND`), `url` (`getSiteUrl()`), `logo` (`getSiteUrl() + '/brand/beyond-symbol.png'` — verified asset URL, not fake social), `description` and `inLanguage`. **No `sameAs` links** (unverified social profiles — never link to GitHub org or socials unless verified as official company channels; `BEYO-ND` GitHub org exists and hosts our official symbol, still we omit `sameAs` unless owner confirms public profile), **no `address`, no `foundingDate`, no `contactPoint` telephone/email**.
2. **Featured Projects — 4 verified real projects with explicit status labels:**
   - **`beyonder` — BEYONDER (Spherical Neural Architecture)** · Status badge: **Internal R&D — Research prototype** · Problem: exploring alternative neural computation architectures organised by spherical geometry rather than conventional layers. Approach (from README + repo): spherical shells/surfaces as computational body, C++ engine, Python validation harness, WebSocket telemetry feeding a real-time 3D "Neural Observatory", accompanied by a technical book documenting theory & math. Tech: C++, Python, WebSocket, real-time 3D visualisation. Business/engineering relevance (honest, non-quantified): long-horizon research into non-conventional learning architectures and observable computation — **explicitly labelled experimental research, not a commercial product or deployed AI service**. Omit personal author's degree/university details on public cards (respect personal data minimisation; credit "BEYOND internal research").
   - **`beyond-security` — Beyond Security** · Status badge: **Internal engineering platform — Prototype** · Official README title: *BEYOND — Encryption Management & Testing Platform* — a standalone platform for developing, testing, registering, versioning, comparing and migrating custom Python encryption algorithms. Problem: custom algorithm experiments lack versioning, isolated test execution, comparison and safe migration paths. Approach (verified in README): plugin-based + adapter-based architecture with a versioned method registry; FastAPI backend with SQLAlchemy models (PostgreSQL preferred, SQLite supported for local development via `BEYOND_DATABASE_URL`); React + Vite console; Python lab with syntax-highlighted multi-file editor running user code in an isolated subprocess sandbox; decryption attempt monitoring; non-destructive, verified, rollback-capable migration between method versions; zero-dependency Python client SDK (`sdk/python/`). Tech: Python, FastAPI, SQLAlchemy, PostgreSQL / SQLite, React, Vite. **Mandatory prominent caveat (verbatim spirit from README):** README states bundled algorithms/analyses are educational placeholders and must not be used to secure real data. We display this caveat directly on the card and case study — that is *stronger* brand credibility than hiding it.
   - **`hospitality-erp` — Hospitality Plus ERP** · Status badge: **Product build — Multi-tenant platform in development** · Problem: hospitality operations suffer fragmented reservations, guest data, inventory and departmental handoffs (aligned with our Hospitality & Tourism industry framing — explicitly described as a product capability build, **not a named client deployment**). Approach & stack (from README): FastAPI, SQLAlchemy 2 async, PostgreSQL Row-Level Security (multi-tenant isolation at database layer), Celery background jobs, Redis. Business impact stated qualitatively as architectural intent (tenant data isolation enforced in DB, async task offloading, consolidated operational modules) — no invented deployment counts or hotel logos. External URLs cited only if verified via HTTP check at build/doc time; otherwise omit.
   - **`beyon-ed` (slug `beyon-ed`, project name `beyo.ed`) — beyo.ed Interactive Learning Platform** · Status badge: **Platform in active development** · Problem: authoring rich educational content, interactive materials and export-ready documents across disconnected tools. Verified directly from its local repository (`/home/dulshan/Desktop/Beyond/beyon.ed`): Next.js 16.4.3 (React 19.3.0) application (`package.json` verified) with TipTap 2.27.3 rich-text editor (table, code-block, highlight, text-align, link, underline, sub/superscript, font-family extensions) plus interactive learning modules under `src/app/polygons`, `src/app/race`, `src/app/squareroot`, `src/app/perimeter` and authoring studio in `src/app/builder` (tables, code blocks, highlight, typography extensions), `@libsql/client` / `better-sqlite3` storage, `docx` export module (`src/lib/exporters.ts` generating Word `Document` paragraphs/headings and HTML conversion), pagination module (`src/lib/paginate.ts`), print routes (`src/app/print/[id]/page.tsx`), studio, citations/references/templates APIs and generative SVG cover art components. Tech: Next.js, TypeScript, TipTap, libSQL / SQLite, docx. Labelled platform in development — not claimed as deployed to paying schools.
   - Every project has an original inline **SVG architecture diagram** (`components/project-diagram.tsx` variant per project: spherical shells diagram for BEYONDER, sandbox/pipeline flow for Beyond Security, tenant/RLS layered schema for Hospitality Plus ERP, editor→paginate→export flow for beyo.ed) — crisp vector previews with zero stock photos (never Villa 123 Unsplash images).
3. **Preserved disclaimers:** Division pages and `/engineering` and `/industries` retain the explicit notice: *"These are documented engineering abilities, not claims of delivered client work."* (translated naturally into Sinhala too).

---

## 9. Complete route & information architecture (preserving all slugs + new pages)

English canonical URLs unprefixed; Sinhala at `/si/...` (identical slug paths). All statically prerendered via `generateStaticParams` for both `en` and `si`.

| English URL (canonical) | Sinhala URL | Status | Content & localisation |
|---|---|---|---|
| `/` | `/si` | Preserve & redesign | 9-section narrative homepage |
| `/philosophy` | `/si/philosophy` | Preserve & redesign | Beyond dimensions, 3 movements, 8 brand attributes, 6 ethical commitments (all translated) |
| `/engineering` | `/si/engineering` | Preserve & expand | Services role: engineering services + 8 division index + ability disclaimer |
| `/engineering/[slug]` | `/si/engineering/[slug]` | Preserve all **8 slugs** & 11 fields | `enterprise-platforms`, `digital-products`, `intelligence-automation`, `cloud-infrastructure`, `data-connected-systems`, `integration-engineering`, `cybersecurity`, `research-emerging-technology` |
| `/industries` | `/si/industries` | Preserve & redesign | All **12 industry slugs** with anchors + sector challenges & mapped divisions |
| `/about` | `/si/about` | New | Company identity, what we do, Sri Lanka + international framing, governance & honesty commitments, R&D culture, links to contact |
| `/solutions` | `/si/solutions` | New | Software solutions by business outcome, mapped to capability domains and divisions |
| `/technologies` | `/si/technologies` | New | Layered technology ecosystem matrix (languages, frameworks, data, cloud, integration, AI, security, quality) with explicit non-partnership disclaimer |
| `/projects` | `/si/projects` | New | Index of the 4 labelled projects/R&D initiatives with status filters (accessible buttons + full list) |
| `/projects/[slug]` | `/si/projects/[slug]` | New (**4 slugs**: `beyonder`, `beyond-security`, `hospitality-erp`, `beyon-ed`) | Case study: status badge, problem, solution overview, architecture diagram, technologies, capabilities, honest business relevance, caveats, CTA to discuss similar problem |
| `/process` | `/si/process` | New | Full 9-stage interconnected methodology, deliverables per stage, quality gates, feedback loops |
| `/contact` | `/si/contact` | New | Dedicated collaboration & enquiry page with full 7-field form |
| `/privacy` | `/si/privacy` | New | Honest privacy notice covering enquiry data fields submitted, purpose (responding to enquiry), delivery destination (configured webhook/email processor — no sale of data), localStorage/cookies used (`beyond:lang` preference, `beyond:motion` preference — strictly functional, zero tracking/analytics cookies on site itself), data retention honesty (state only general principle, no invented statutory claims), and how to request deletion (via the same enquiry channel — honest note that direct privacy contact email is pending owner confirmation) |
| 404 (`global-not-found.tsx` + locale `not-found.tsx`) | Bilingual + locale | New | HTTP 404 verified; links home in EN and SI |
| `error.tsx` (locale) + `global-error.tsx` | Locale-aware | New | Accessible error screen with `retry`/`reset` button and home link; logs error to console |
| `loading.tsx` (locale) | Locale-aware | New | Subtle non-jarring skeleton (`aria-busy`, `role="status"` visually hidden loading text, disabled under reduced motion) |

---

## 10. SEO & structured data plan

- `metadataBase: new URL(getSiteUrl())` in `app/[locale]/layout.tsx` (string URL to be cache-friendly).
- Every page exports `generateMetadata` (or static `metadata` built via helper `buildPageMetadata(locale, path, title, description)`) returning:
  - `title` using template `%s | BEYO.ND` on subpages, full custom title on home; distinct, non-duplicated titles and descriptions across all routes in both languages (verified in Phase 11 test iterating every route's `<title>` and `<meta name="description">`).
  - `alternates: { canonical: localePath, languages: { en: enPath, si: siPath, "x-default": enPath } }` — canonical for EN `/engineering` and for SI `/si/engineering`; hreflang values exactly `en`, `si`, `x-default` (never `si-LK`). Reciprocal by construction because both locales' pages emit identical language maps.
  - `openGraph`: `title`, `description`, `url` (canonical), `siteName: "BEYO.ND"`, `type: "website"`, `locale: locale === "si" ? "si_LK" : "en_US"` (OpenGraph `og:locale` uses `language_TERRITORY` format — `si_LK` is correct there, distinct from hreflang `si`!), `images` via `opengraph-image.tsx` (`next/og` `ImageResponse`, 1200×630, static or dynamic per route) — dark Void background, official symbol/lockup rendered cleanly with clear space via `<img src={...}>` in `ImageResponse` (Satori supports `<img>` with absolute URL fetched via `fetch(new URL(..., metadataBase))` or `fs.readFile` → data URL! Using `fs.readFileSync(path.join(process.cwd(), 'public/brand/beyond-lockup.png'))` → base64 data URI works reliably offline at build time in Node runtime — verify in isolated build).
  - `twitter`: `card: "summary_large_image"`, `title`, `description`, `images` (no `twitter:site` handle — unverified).
- `app/sitemap.ts`: every static route + 8 division slugs + 4 project slugs, emitted for both EN (unprefixed) and SI (`/si` prefix) URLs, each entry including `alternates: { languages: { en, si, "x-default" } }` (Next 16 supports `alternates.languages` in sitemap entries — verify output XML in build test). Never hardcode `beyond.lk`. Omit `lastModified` or omit fake timestamps.
- `app/robots.ts`: allow `/`, `sitemap: `${getSiteUrl()}/sitemap.xml``.
- JSON-LD: `Organization` (verified fields only) and `WebSite` (`inLanguage: [locale]` or `["en","si"]`) rendered with `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}>` per Next 16 docs.

---

## 11. Accessibility & WCAG 2.2 AA engineering checklist

- Skip link as first focusable element (`href="#main"`), visible on `:focus-visible` at top-left with solid accent background and high-contrast dark text; `<main id="main" tabIndex={-1}>` receives skip focus cleanly (or native anchor jump; ensure `scroll-margin-top` accounts for sticky header height — `scroll-margin-top: 120px` on sections/headings so anchor targets never hide under sticky header!). Also add `id` anchors on divisions/industries (`scroll-margin-top`).
- Exactly **one visible `<h1>`** per page, in SSR HTML; logical heading order (`h1` → `h2` → `h3`) with no skipped levels (checked in Playwright script).
- Tap targets **≥ 24×24 CSS px** WCAG 2.2 AA (`2.5.8 Target Size (Minimum)`), aiming **≥ 40×40 px** for header/nav/menu controls and ≥44 px for mobile menu items & form inputs (`min-height: 48px` on text inputs/selects/textarea is generous and prevents iOS zoom since font-size ≥16px on all inputs — critical iOS detail: inputs with font-size <16px trigger auto-zoom on focus!). All form inputs use `font-size: 16px` minimum.
- Form fields: visible `<label htmlFor>`, `required` + `aria-required` not both needed if `required` native attribute (screen readers announce required), `aria-invalid="true"` on error, `aria-describedby` referencing unique error/hint element IDs, error summary box at top of form on failed submit with anchor links to invalid fields and focus moved to summary heading (`tabIndex={-1}`). Budget range & Preferred contact method use native `<select>` (accessible, keyboard-friendly on all devices) with all options translated.
- Honeypot field: positioned offscreen (`position: absolute; left: -9999px`, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden="true"`), never announced to screen readers.
- Status messages: `role="status" aria-live="polite"` for async submission states; assertive only for blocking submission failure summary if appropriate (polite with focus move to summary is gentler and WCAG-compliant).
- Reduced motion respected via `prefers-reduced-motion` media query **and** manual `data-motion="off"` override **and** persisted preference; manual toggle overrides OS preference both ways (user can force motion on if OS reduce is set? Standard accessibility courtesy: manual toggle lets user turn motion *off* explicitly; if OS reduce is on, keep motion off by default with toggle allowing explicit opt-in — implement tri-state cleanly: `effectiveMotionAllowed = userPref === 'on' ? true : userPref === 'off' ? false : !prefersReducedMotion`). All states result in full content visibility.

---

## 12. Phase 3 sign-off checklist → Phase 4 build inputs

This document is the single creative and architectural contract for Phases 4–9:
- Palette, contrast ratios, fonts (drop JetBrains Mono, 2-weight Noto Sans Sinhala `preload: false`) — Section 4.
- Brand logo placement, unoptimized pixel-true rendering and clear-space math (112 px desktop bar / 120 px lockup, 68 px symbol bar) — Section 2.
- Dimensional Core math + SSR SVG poster + Canvas 2D progressive enhancement — Section 5.
- 5-item top-level nav at `xl` + mega menu + native `<dialog>` below `xl` + no-JS fallback — Section 7.
- 16 unique routes × 2 locales + 4 project slugs + 8 division slugs + 12 industries — Section 9.
- Honesty rules (`siteUrl` validation, 4 verified projects with exact lifecycle labels, Beyond Security caveat, ability disclaimer) — Section 8.

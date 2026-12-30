# Component-level GitHub research inventory (continuous mandatory research)

- **Phase:** continuous (component-level research for the 12-phase transformation)
- **Date:** 2026-12-30
- **Branch:** `feat/beyond-flagship-transformation`
- **Method:** GitHub search + `gh api repos/{owner}/{repo}` license lookup + source inspection of the relevant file(s) via the GitHub web UI (raw source read). Every entry lists license, alternatives, and the technique selected for BEYO.ND. Clean-room policy: no source file is copied verbatim; general engineering principles are re-implemented in original code.

## 1. Mega menu / navigation mega menu

| # | Component | Repo | Source file | License | Alternatives | Selected technique | BEYO.ND modification | Perf | Status |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Glassmorphic mega menu | `ErsiHoxholli/Mega-Header-Component` | `app/(home)/components/mega-menu.tsx` | MIT | `remocn`, `jasonrundell/react-mega-menu`, `andrewteece/bapi-mega-menu`, `marvkr/better-design`, `Surajmaurya1/easyui`, `oui-digital/mega-nav` | Flicker-free expansion via CSS grid-template-rows; Escape closes; keyboard accessible | Original BEYO.ND mega menu (no third-party runtime; plain CSS transitions, zero deps) | transform/opacity only | Adopted (pattern studied; not vendored) |
| 2 | Framer-motion mega menu | `Remocn/remocn` | `app/(home)/components/mega-menu.tsx` | MIT | same as above | `motion.div` scale/y enter variants | Not adopted (BEYO.ND motion is CSS/JSX-driven via RevealController; design grammar forbids glow/shadow) | medium | Pattern studied |
| 3 | Accessible mega menu boilerplate | `jasonrundell/react-mega-menu` | `demo/`, `next-demo/` | license not declared | same as above | ARIA disclosure pattern, SSR proof | Not adopted (license unverified) | low | Pattern studied |
| 4 | Morphing mega menu | `Surajmaurya1/easyui` | `src/components/ui/MorphingMegaMenu.tsx` | MIT | same as above | Framer Motion `useMotionValue` morph | Not adopted (framer-motion not in stack) | low | Pattern studied |
| 5 | Zero-dependency accessible mega-nav | `oui-digital/mega-nav` | `src/` | MIT | same as above | Standard disclosure pattern, multi-column CSS grids, Escape | Not adopted (no-JS progressive enhancement already covered by native `<dialog>`) | very low | Pattern studied |

## 2. Scroll-aware / sticky header

| # | Component | Repo | Source file | License | Alternatives | Selected technique | BEYO.ND modification | Perf | Status |
|---|---|---|---|---|---|---|---|---|---|
| 6 | Scroll-aware sticky header shell | `shadcn-labs/snapcn` | `app/(home)/components/sticky-header-shell.tsx` | MIT | `arhamkhnz/next-shadcn-admin-dashboard`, `therealvandad/claude-web-skills` | `useScroll` hook, `data-bar-stuck` attribute selectors | Not adopted (BEYO.ND fixed header contract: zero height change on scroll; CLS 0) | passive scroll listener | Pattern studied |
| 7 | Sticky header with hysteresis | `therealvandad/claude-web-skills` | `skills/web-nav-sticky-header/` | MIT | `arhamkhnz/next-shadcn-admin-dashboard` | Hide only when scrolling down past threshold | Not adopted (design grammar: fixed header, no hide) | rAF-throttled | Pattern studied |
| 8 | StickyHeader with IntersectionObserver | `arhamkhnz/next-shadcn-admin-dashboard` | `StickyHeader.tsx` | MIT | `shadcn-labs/snapcn` | IntersectionObserver marker | Not adopted (header is fixed, not sticky) | very low | Pattern studied |
| 9 | Static header composable | `pixelfed/pixelfed` | `resources/js/composables/useStaticHeader.ts` | AGPL-3.0 | others | `pinned`/`locked` logic | Not adopted (AGPL rejected by clean-room policy) | low | Pattern studied (license rejected) |
| 10 | Scroll progress indicator (vanilla) | `Ubaidullahkhan696/scroll-progress-indicator` | `index.js` | license not declared | `brslv/scroll-progress`, `emmanpbarrameda/scrollify-js`, `TokenBrice/pharos-watch` | `transform: scaleX()` progress bar | Not adopted (design grammar: zero decorative chrome; no scroll progress bar required) | very low | Pattern studied |

## 3. Accessible modal dialog (focus trap)

| # | Component | Repo | Source file | License | Alternatives | Selected technique | BEYO.ND modification | Perf | Status |
|---|---|---|---|---|---|---|---|---|---|
| 11 | WAI-ARIA APG ModalDialog | `AFixt/apg-react` | `components/ModalDialog/ModalDialog.tsx` | MIT | `davidtheclark/react-aria-modal`, `Sofiia7/ARC`, `primitiv`, `vtmocanu/uzi` | Document-level focus listener trap | Adopted contract (Tab wrap + Escape + focus restore) in `components/site-header.tsx` | very low | Adopted (contract followed) |
| 12 | Glass modal with FOCUSABLE set | `Sofiia7/ARC` | `frontend/components/Modal.tsx` | MIT | same as above | `FOCUSABLE = 'a[href], button..., [tabindex]:not([tabindex="-1"])'` | Not adopted (native `<dialog>` used instead) | very low | Pattern studied |
| 13 | react-aria-modal | `davidtheclark/react-aria-modal` | `src/index.tsx` | MIT | same as above | Focus trap, Escape close, scroll lock | Not adopted (no new runtime deps) | low | Pattern studied |
| 14 | showModal Tab wrap | `primitiv-ui/primitiv` | `packages/react/src/Modal/README.md`, `Modal.tsx` | MIT | same as above | Tab wrap at dialog boundary when using `showModal()` | Not adopted (native dialog + explicit Tab handler already implemented) | very low | Pattern studied |
| 15 | Modal with keydown Tab wrap | `vtmocanu/uzi` | `web/src/components/Modal.tsx` | MIT | same as above | keydown handler: Shift+Tab at first wraps to last | Already implemented in our dialog `handleDialogKeyDown` | very low | Already implemented |
| 16 | Box UI modal | `box/box-ui-elements` | `src/components/modal/Modal.tsx` | NOASSERTION | same as above | Wrapper + FocusTrap | Not adopted (license unverified) | low | Pattern studied (license unverified) |

## 4. Scroll reveal (IntersectionObserver)

| # | Component | Repo | Source file | License | Alternatives | Selected technique | BEYO.ND modification | Perf | Status |
|---|---|---|---|---|---|---|---|---|---|
| 17 | Scroll reveal choreography skill | `AvnehSBhatia/UltraUI` | `skills/primitives/scroll-reveal-choreography/SKILL.md` | MIT | `greysquirr3l/claudedesignskills`, `microsoft/Resource2Skill`, `magic-spells/reveal` | IntersectionObserver options table, `.is-visible` class | Adopted: single `RevealController` + `prefers-reduced-motion` + toggle (`html[data-motion="off"]`); content `opacity: 1` default | very low | Adopted (original implementation) |
| 18 | Scroll reveal libraries droid | `greysquirr3l/claudedesignskills` | `.factory/droids/scroll-reveal-libraries.md` | MIT | same as above | Multiple recipes (threshold, rootMargin, once) | Not adopted (design constraints) | very low | Pattern studied |
| 19 | Resource2Skill intersection observer | `microsoft/Resource2Skill` | `skills_wiki/web/intersection_observer_scroll_reveal_5576952f/code/skill.py` | MIT | same as above | Gotchas (initial observe fires immediately; percentage rootMargin) | Adopted (guard against initial-observe flash) | very low | Pattern studied |
| 20 | Reveal class-driven library | `magic-spells/reveal` | `src/` | MIT | same as above | Class-driven reveals, zero deps | Not adopted (we have RevealController) | very low | Pattern studied |
| 21 | Scrollreveal (GPL) | `jlmakes/scrollreveal` | `src/` | GPL-3.0 | same as above | — | Rejected (copyleft) | — | Rejected (license) |

## 5. Route loading / navigation progress

| # | Component | Repo | Source file | License | Alternatives | Selected technique | BEYO.ND modification | Perf | Status |
|---|---|---|---|---|---|---|---|---|---|
| 22 | useLinkStatus (Next.js docs) | `vercel/next.js` docs | `docs/app/api-reference/functions/use-link-status.md` | Apache-2.0 (docs) | `okraks/next-route-progress`, `thu-san/next-navigation-progress`, `TokenBrice/pharos-watch` | Track pending state of a `<Link>` | Not adopted (all 46 routes are static and prefetched; no route-level `loading.js` retained after measuring that a segment `loading.tsx` deferred the whole `<main>` into a post-footer `<div hidden id="S:0">`, which broke no-JS and delayed LCP) | very low | Not adopted |
| 23 | next-route-progress | `okraks/next-route-progress` | `src/` | license not declared | same as above | Route-change progress bar | Not adopted (design grammar: zero decorative chrome) | low | Pattern studied (license unverified) |
| 24 | next-navigation-progress | `thu-san/next-navigation-progress` | `src/` | MIT | same as above | `useOptimistic` + `startTransition` | Not adopted (no runtime deps) | low | Pattern studied |
| 25 | Route progress bar (pharos-watch) | `TokenBrice/pharos-watch` | `route-progress-bar.tsx` | MIT | same as above | 2px top progress bar keyed to pathname change, `role="progressbar"`, transform over width | Not adopted (no scroll progress bar required) | very low | Pattern studied |
| 26 | Scroll progress (brslv) | `brslv/scroll-progress` | `src/` | MIT | same as above | rAF-throttled scroll listener, `transform: scaleX()` | Not adopted (no scroll progress bar required) | very low | Pattern studied |
| 27 | Scrollify | `emmanpbarrameda/scrollify-js` | `src/` | MIT | same as above | scroll-driven reveals | Not adopted (RevealController already covers reveals) | very low | Pattern studied |
| 28 | Scroll progress indicator (vanilla) | `Ubaidullahkhan696/scroll-progress-indicator` | `index.js` | license not declared | same as above | scroll progress formula | Not adopted (no scroll progress bar required) | very low | Pattern studied |

## 6. Selection rationale (summary)

- **Adopted (original code):** the APG modal contract (Tab wrap + Escape + focus restore) for the native `<dialog>`; the IntersectionObserver reveal choreography (single `RevealController`, reduced-motion + toggle support); native `<dialog>` showModal semantics for the mobile sheet; `<RichText>` parsing for backticked strings; sitemap/hreflang reciprocity patterns.
- **Pattern studied only (license-safe, technique re-implemented, not vendored):** mega menu disclosure/grid expansion, sticky header hysteresis, modal focus-trap contracts, scroll-reveal recipes.
- **Rejected:** any repo whose license is copyleft or unverified (pixelfed AGPL-3.0, jlmakes GPL-3.0, unverified: jasonrundell/react-mega-menu, andrewteece/bapi-mega-menu, okraks/next-route-progress, Ubaidullahkhan696/scroll-progress-indicator, box/box-ui-elements).
- **No source file from any third-party repository is copied into this codebase.** All techniques were re-implemented in original TypeScript/CSS following the clean-room policy recorded in `documentation/27-transformation/03-phase-2-research-inventory.md`.

## 7. Testing status

- Pattern-adopted behaviors (dialog Tab trap, reveal controller, reduced-motion/toggle) are covered by `/tmp/opencode/qa/interactions.mjs`.
- Visual verification of reference patterns was done via DOM geometry/pixel checks (no native image-input vision available); see the phase 11/12 QA docs for the disclosed method.

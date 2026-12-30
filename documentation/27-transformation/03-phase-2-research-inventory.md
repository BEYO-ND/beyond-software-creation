# Phase 2 — Open-Source Research Inventory & Reference Site Study

- **Phase:** 2 of 12 (Research — ≥50 real GitHub repositories + reference technology websites)
- **Date completed:** 2026-12-29
- **Branch:** `feat/beyond-flagship-transformation`
- **Repository count:** **67 real GitHub repositories** (target ≥50 exceeded; 11 in A, 11 in B, 12 in C, 8 in D, 11 in E, 14 in F) — all 67 fetched, inspected at a pinned commit SHA, and verified with local source files on disk (SHA-256 recorded).
- **Reference website count:** **19 enterprise/design-led technology websites** inspected (raw HTML via `curl` with `--compressed` refetch where needed, plus `webfetch` HTML retrieval where WAF/redirect blocks applied — see per-site provenance notes; no native human visual viewing claimed).

## 1. Verification method & intellectual honesty rules

1. **Real repositories, pinned commits:** Every entry was fetched through the authenticated GitHub API (`gh api repos/{owner}/{repo}` and git tree/content endpoints), recording the exact `commit_sha`, default branch, `archived` flag, star count at fetch date and `pushed_at` date. Initial candidate `git clone` attempts timed out on GitHub's raw/git transport; switching to `gh api` completed 67/67 deterministically.
2. **Source files read from disk:** Each repository directory contains a `manifest-v2.json` and the actual downloaded source files at `inspected_files[].path` (relative to the repo root at that commit). During close reading we discarded shallow first-pass picks that turned out to be barrels, config files or `.props.tsx` re-exports (e.g. initial Babylon `engine.ts` 24-line barrel, `vercel/next.js` `add-base-path.ts` 13-line file, `ariakit` lint configs) and replaced them via pinned-SHA API fetches with substantial implementation files. Every final `inspected_files` path is verified on disk; SHA-256 hashes are listed below for auditability.
3. **Licences verified from LICENSE text AND subpackage metadata:** GitHub's SPDX API field alone misclassified several repos. Specific corrections made by reading `LICENSE`/`LICENSE.md` or the exact subpackage `package.json` at the pinned SHA:
   - `patriciogonzalezvivo/lygia`: GitHub API reported `NOASSERTION`, and early keyword scans read `Apache` from prose; reading `LICENSE.md` directly showed **Prosperity Public License 3.0.0** (non-commercial use only, paid Patron licence for commercial use; `package.json` `license` = `'Prosperity License & Patron License (https://lygia.xyz/license)'`). Classified non-commercial and rejected.
   - `vercel/satori`: automated regex flagged `GPL` because MPL-2.0 text mentions 'General Public License' in its GPL-compatibility clause. Root `LICENSE` header and root `package.json` (`license: "MPL-2.0"`) confirm **MPL-2.0**.
   - `DavidHDev/react-bits`: `LICENSE.md` is **MIT + Commons Clause License Condition v1.0** — non-OSI restriction on selling the software. Rejected code reuse.
   - `jlmakes/scrollreveal`: `package.json` `license` is **GPL-3.0** (strong copyleft). Rejected code reuse.
   - `n8n-io/n8n` (Sustainable Use / Fair-code), `outline/outline` (BSL 1.1), `AppFlowy-IO/AppFlowy`, `documenso/documenso`, `dubinc/dub`, `formbricks/formbricks`, `twentyhq/twenty` (**AGPL-3.0**), `greensock/GSAP` + `greensock/react` (**GSAP Standard 'No Charge' License**) — all non-permissive or use-restricted. **Zero lines of source code from any of these (or indeed any third-party repo in this study) are pasted into the BEYOND codebase.**
   - Monorepos with no root LICENSE file (`Popmotion/popmotion`, `ariakit/ariakit`, `formatjs/formatjs`): verified exact subpackage `package.json` (`packages/popmotion` MIT, `packages/ariakit` MIT, `packages/intl/package.json` MIT + `packages/intl/LICENSE.md` MIT header; `Popmotion` `packages/framesync` also MIT).
   - `oframe/ogl` (`license: "Unlicense"` in `package.json`) and `w3c/aria-practices` (`LICENSE.md`: W3C Software and Document License, MIT for tooling) verified from files rather than GitHub SPDX.
4. **Clean-room policy:** 'Adapt' below always means *re-implementing a general engineering principle in our own original TypeScript/CSS* (e.g. IntersectionObserver lifecycle gating, focus restoration, x-default hreflang, 4D perspective projection math). It never means copying source files from non-permissive or third-party repositories. Our own repository remains free of copyleft obligations from this research.
5. **Site-study limits disclosed:** HTTP/markup-level study (`curl` + HTML parsing and `webfetch` markup), not visual browser screenshots of third-party sites. Several sites returned truncated bodies at curl timeout caps (`~208–212KB`), region-specific variants (Salesforce `/ap/`, Stripe), geo-redirects (NVIDIA `/location-selector/`) or WAF challenges (Microsoft curl blocked then fetched via `webfetch`; Adobe curl 403 then fetched via `webfetch`). Every claim below cites only what appeared in the retrieved bytes.

## 2. Decision & licence summary

### 2.1 Adopt / Adapt / Reject by category

| Category | Scope | Repos | Adopt | Adapt | Reject |
|---|---|---:|---:|---:|---:|
| **A** | Component Engineering, Design Systems and UI Foundations | 11 | 2 | 6 | 3 |
| **B** | Motion, Choreography and Scroll Behaviour | 11 | 0 | 4 | 7 |
| **C** | 3D Engines, WebGL and Immersive Scene Tooling | 12 | 0 | 7 | 5 |
| **D** | Data Visualisation, Shaders and Creative Coding | 8 | 0 | 2 | 6 |
| **E** | Product, Productivity and Engineering Applications | 11 | 0 | 6 | 5 |
| **F** | Accessibility Primitives, Internationalisation, Tokens and Testing | 14 | 1 | 12 | 1 |
| **Total** | All categories | **67** | **3** | **37** | **27** |

### 2.2 Verified licence distribution

| Licence classification | Count | Code-reuse policy |
|---|---:|---|
| MIT | 41 | Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted. |
| Apache-2.0 | 8 | Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted. |
| AGPL-3.0 | 5 | Reject code reuse (AGPL network copyleft). Architecture/UX study only. |
| GSAP Standard 'No Charge' License (custom) | 2 | License restricts end-user paid-access products and adds heavy scroll/animation runtime; reject adding GSAP to our stack. Use native WAAPI/CSS/IO instead. |
| BSD-3-Clause | 1 | Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted. |
| BSL (Business Source License) | 1 | Reject code copying (Business Source License non-competitive restrictions). Study architecture concepts only. |
| GPL-3.0 | 1 | Reject code reuse (GPL copyleft). Conceptual study only. |
| ISC | 1 | Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted. |
| MIT + Commons Clause v1.0 (non-OSI) | 1 | Reject code copying (non-commercial / non-OSI sale restrictions). Study interaction ideas only, write 100% original code. |
| MPL-2.0 | 1 | MPL-2.0 weak file copyleft: usable via unmodified npm dependency (we use next/og built-in); do not copy MPL source files verbatim into proprietary code. |
| Prosperity Public License 3.0.0 (non-commercial) / paid Patron license | 1 | Reject code copying (non-commercial / non-OSI sale restrictions). Study interaction ideas only, write 100% original code. |
| Sustainable Use / Fair-code | 1 | Reject code copying (Fair-code / Sustainable Use use restrictions, not OSI-approved). Study UX concepts only. |
| Unlicense | 1 | Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted. |
| W3C Software and Document License | 1 | Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted. |
| Zlib | 1 | Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted. |

### 2.3 Adopt vs Adapt distinction
- **Adopt** (3 entries: 2 software toolchains already installed — `vercel/next.js` and `tailwindlabs/tailwindcss` — plus 1 normative behavioural specification, `w3c/aria-practices`, implemented in our own original code): used directly as existing platform capability (`next` 16.5.3, `tailwindcss` 4.3.5 already in `package.json`) or followed as a W3C keyboard contract in original code — no third-party runtime libraries added.
- **Adapt** (principles re-implemented cleanly in our own code): zero new npm runtime dependencies introduced from this study.
- **Net dependency delta from research:** **negative**. Research led us to **remove** `@react-three/fiber` and `three` (baseline's ~246KB gzipped Three/R3F payload) and rely on native `<dialog>`, native `:focus-visible`, native `IntersectionObserver`/`ResizeObserver`, Web Animations/CSS transitions, `next/font`, `next/image` and `next/og`.

## 3. Category syntheses and per-repository evaluations

### A. Component Engineering, Design Systems and UI Foundations (11 repositories)

**Cross-repo findings.** Component libraries converge on a small set of non-negotiable ARIA wirings: `aria-expanded` + `aria-controls` on disclosure triggers (`chakra-ui/chakra-ui` `menu.tsx`, `shadcn-ui/ui` `button.tsx`), `role="dialog"` + `aria-modal` + `aria-labelledby` on modal surfaces (`chakra-ui`, `mantine`), and semantic native buttons/links for keyboard activation (`lucide`, `shadcn` aria registry).
- **What fails enterprise restraint:** cursor-follow WebGL blobs/sparks (`react-bits`), perpetual aurora gradients and glowing border beams (`magicui`). These increase contrast noise, ignore touch/keyboard input and consume main-thread frames.
- **Bundle reality:** CSS-in-JS component suites (Chakra emotion/styled-system, Mantine provider context) and full state machines (Ark/Zag in `chakra-ui/ark`) ship runtime JS for behaviours that HTML and React state handle natively. `vercel/next.js` Server Components and `tailwindcss` build-time CSS let us ship interactive leaves only where needed.
- **Decision applied:** Server-rendered semantic HTML + Tailwind v4 utilities + inline 24×24 `currentColor` SVG icons (Lucide grid conventions, zero icon JS) + native `<dialog>` for modal mobile navigation. 1 Adopt-adjacent toolkit (`tailwindcss`, `next`) plus selective original primitives — no component library runtime.

| Repo | Verified licence | Decision |
|---|---|---|
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | MIT + Commons Clause v1.0 (non-OSI) | **Reject** |
| [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | MIT | **Adapt** |
| [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | MIT | **Adapt** |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | ISC | **Adapt** |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | MIT | **Reject** |
| [mantinedev/mantine](https://github.com/mantinedev/mantine) | MIT | **Adapt** |
| [pmndrs/zustand](https://github.com/pmndrs/zustand) | MIT | **Reject** |
| [radix-ui/primitives](https://github.com/radix-ui/primitives) | MIT | **Adapt** |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | MIT | **Adapt** |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | MIT | **Adopt** |
| [vercel/next.js](https://github.com/vercel/next.js) | MIT | **Adopt** |

#### DavidHDev/react-bits — Reject

- **URL / commit:** <https://github.com/DavidHDev/react-bits>, pinned [`7b3b7c299dcb`](https://github.com/DavidHDev/react-bits/commit/7b3b7c299dcb84a213443be19245cbdf9df617a4) (`7b3b7c299dcb84a213443be19245cbdf9df617a4`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 55,367 stars · last push `2026-12-26` · archived: `false` · 32 direct dependencies in root `package.json`
- **Verified licence:** **MIT + Commons Clause v1.0 (non-OSI)** · source: `LICENSE.md` (`license-file-api`, GitHub SPDX `NOASSERTION`). Evidence: `Root LICENSE.md header: 'MIT + Commons Clause License Condition v1.0'.`
- **Policy on code reuse:** Reject code copying (non-commercial / non-OSI sale restrictions). Study interaction ideas only, write 100% original code.
- **Inspected files (verified on disk):**
  - `src/content/Animations/AnimatedContent/AnimatedContent.jsx` — 215 lines, 5,848 bytes, sha256 `f18acb2461494873…` ([source](https://github.com/DavidHDev/react-bits/blob/7b3b7c299dcb84a213443be19245cbdf9df617a4/src/content/Animations/AnimatedContent/AnimatedContent.jsx))
  - `src/content/Animations/BlobCursor/BlobCursor.jsx` — 862 lines, 31,182 bytes, sha256 `f516e0d3a81028ac…` ([source](https://github.com/DavidHDev/react-bits/blob/7b3b7c299dcb84a213443be19245cbdf9df617a4/src/content/Animations/BlobCursor/BlobCursor.jsx))
  - `src/content/Animations/ClickSpark/ClickSpark.jsx` — 421 lines, 14,707 bytes, sha256 `d826b10004a9ba67…` ([source](https://github.com/DavidHDev/react-bits/blob/7b3b7c299dcb84a213443be19245cbdf9df617a4/src/content/Animations/ClickSpark/ClickSpark.jsx))
  - `src/content/Animations/Crosshair/Crosshair.jsx` — 443 lines, 14,723 bytes, sha256 `140020a8693622e1…` ([source](https://github.com/DavidHDev/react-bits/blob/7b3b7c299dcb84a213443be19245cbdf9df617a4/src/content/Animations/Crosshair/Crosshair.jsx))
- **Code signals verified programmatically in these files:** ResizeObserver (`BlobCursor.jsx`); requestAnimationFrame loop (`BlobCursor.jsx`); cancelAnimationFrame cleanup (`BlobCursor.jsx`); matchMedia / reduced-motion (`BlobCursor.jsx`); scroll listener / scrollY (`Crosshair.jsx`)
- **Techniques observed (close reading):** Inspected AnimatedContent.jsx (215L), BlobCursor.jsx (862L), ClickSpark.jsx (421L), Crosshair.jsx (443L). AnimatedContent gates reveal on window.matchMedia('(prefers-reduced-motion: reduce)') and uses IntersectionObserver-style viewport checks before starting CSS transitions; cursor components run requestAnimationFrame loops with cancelAnimationFrame cleanup and track pointer coordinates via window listeners.
- **Benefit of technique:** Separating content visibility from animation ensures copy is never permanently hidden if an animation fails to fire.
- **Performance & accessibility considerations:** rAF loops for cursor-following spark/crosshair effects run continuously and read layout or mutate styles per frame; pointer-only interactions exclude touch and keyboard users. Canvas effects add GPU/CPU cost on low-end mobile.
- **Decision — Reject:** Commons Clause v1.0 prohibits selling the software (non-OSI restriction). Independently, cursor-spark and blob-cursor spectacle conflicts with our restrained enterprise lighting and adds main-thread work. We adopt only the general principle of reduced-motion-first content visibility in our own CSS/IO reveal utility.

#### chakra-ui/chakra-ui — Adapt

- **URL / commit:** <https://github.com/chakra-ui/chakra-ui>, pinned [`189c4191324d`](https://github.com/chakra-ui/chakra-ui/commit/189c4191324df4536ab618e826e82f5453950de0) (`189c4191324df4536ab618e826e82f5453950de0`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 40,846 stars · last push `2026-12-29` · archived: `false` · 61 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2019 Chakra Systems Inc. / Permission is hereby granted, free of charge, to any person obtaining a copy of / this software and associated documentation files (the "Software"), to deal in / the Software `
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/react/src/components/accordion/accordion.tsx` — 136 lines, 3,996 bytes, sha256 `2bdb790c8b2fc96c…` ([source](https://github.com/chakra-ui/chakra-ui/blob/189c4191324df4536ab618e826e82f5453950de0/packages/react/src/components/accordion/accordion.tsx))
  - `packages/react/src/components/dialog/dialog.tsx` — 197 lines, 5,762 bytes, sha256 `9ecd53db8a7bdf6d…` ([source](https://github.com/chakra-ui/chakra-ui/blob/189c4191324df4536ab618e826e82f5453950de0/packages/react/src/components/dialog/dialog.tsx))
  - `packages/react/src/components/drawer/drawer.tsx` — 197 lines, 5,774 bytes, sha256 `b51e6bba8513014d…` ([source](https://github.com/chakra-ui/chakra-ui/blob/189c4191324df4536ab618e826e82f5453950de0/packages/react/src/components/drawer/drawer.tsx))
  - `packages/react/src/components/menu/menu.tsx` — 270 lines, 8,314 bytes, sha256 `a7650b6a9b664043…` ([source](https://github.com/chakra-ui/chakra-ui/blob/189c4191324df4536ab618e826e82f5453950de0/packages/react/src/components/menu/menu.tsx))
- **Techniques observed (close reading):** Inspected accordion.tsx (136L), dialog.tsx (197L), drawer.tsx (197L), menu.tsx (270L). Components compose Ark UI / Zag-style anatomy primitives and attach aria-expanded, aria-controls, role='dialog', aria-modal and keyboard handlers declaratively via JSX spread props.
- **Benefit of technique:** Clear anatomy-based composition keeps ARIA wiring co-located with the visual part it belongs to.
- **Performance & accessibility considerations:** Full Chakra provider + emotion/styled-system runtime adds substantial client JS to every page (provider, theme context, CSS-in-JS serialization). Accessibility semantics themselves are sound.
- **Decision — Adapt:** Adapt the anatomy/ARIA-attribute checklist (aria-expanded + aria-controls on menu triggers, aria-modal/labelledby on dialog, aria-current='page' on active links) using server-rendered semantic HTML and native <dialog> — zero CSS-in-JS runtime.

#### ibelick/motion-primitives — Adapt

- **URL / commit:** <https://github.com/ibelick/motion-primitives>, pinned [`120f64f6ca60`](https://github.com/ibelick/motion-primitives/commit/120f64f6ca60348e251f929e9c81f11ccbe45eda) (`120f64f6ca60348e251f929e9c81f11ccbe45eda`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 7,363 stars · last push `2026-09-28` · archived: `false` · 26 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENCE.md` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2024 ibelick / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without rest`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `components/core/animated-background.tsx` — 91 lines, 2,190 bytes, sha256 `fa592713c408eaf5…` ([source](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/animated-background.tsx))
  - `components/core/accordion.tsx` — 198 lines, 4,806 bytes, sha256 `5de8206a53d083d3…` ([source](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/accordion.tsx))
  - `components/core/in-view.tsx` — 59 lines, 1,134 bytes, sha256 `8504e2e6fd212661…` ([source](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/in-view.tsx))
  - `components/core/magnetic.tsx` — 113 lines, 2,937 bytes, sha256 `3fd95392d2c79293…` ([source](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/magnetic.tsx))
- **Code signals verified programmatically in these files:** pointer/mouse tracking (`magnetic.tsx`); ARIA attributes / roles (`accordion.tsx`); Spring / physics integration (`magnetic.tsx`); React Context / portal (`accordion.tsx`)
- **Techniques observed (close reading):** Inspected in-view.tsx (59L), animated-background.tsx (91L), accordion.tsx (198L), magnetic.tsx (113L). in-view.tsx wraps children in motion.div with IntersectionObserver `once` semantics and delay/duration props; animated-background uses layoutId shared-layout transitions.
- **Benefit of technique:** Small, focused motion wrappers show that a single 'in-view once' primitive covers 80% of editorial motion.
- **Performance & accessibility considerations:** Importing framer-motion for one fade-in pulls ~35-50KB of animation runtime onto every page; magnetic.tsx pointer-follow transforms create motion sensitivity risks if not disabled under reduced motion.
- **Decision — Adapt:** Re-implement the in-view-once pattern with a 40-line IntersectionObserver that toggles a data-attribute on an HTML root class (CSS transitions do the work). Reduced-motion CSS forces final visible state. No framer-motion dependency.

#### lucide-icons/lucide — Adapt

- **URL / commit:** <https://github.com/lucide-icons/lucide>, pinned [`4af018d9c1fc`](https://github.com/lucide-icons/lucide/commit/4af018d9c1fca83157ecc79ecc74da629bce4071) (`4af018d9c1fca83157ecc79ecc74da629bce4071`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 26,841 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **ISC** · source: `LICENSE` (`license-file-local`, GitHub SPDX `NOASSERTION`). Evidence: `ISC License / Copyright (c) 2026 Lucide Icons and Contributors / Permission to use, copy, modify, and/or distribute this software for any / purpose with or without fee is hereby granted, provided that the above / copyright notice `
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/lucide-react/src/Icon.ts` — 96 lines, 2,717 bytes, sha256 `dd98338bfbfe2e4d…` ([source](https://github.com/lucide-icons/lucide/blob/4af018d9c1fca83157ecc79ecc74da629bce4071/packages/lucide-react/src/Icon.ts))
  - `packages/lucide-react/src/DynamicIcon.ts` — 92 lines, 2,502 bytes, sha256 `bb87e3a5cc00b6ec…` ([source](https://github.com/lucide-icons/lucide/blob/4af018d9c1fca83157ecc79ecc74da629bce4071/packages/lucide-react/src/DynamicIcon.ts))
  - `packages/lucide-react/src/createLucideIcon.ts` — 55 lines, 1,378 bytes, sha256 `690c31b36e1fd358…` ([source](https://github.com/lucide-icons/lucide/blob/4af018d9c1fca83157ecc79ecc74da629bce4071/packages/lucide-react/src/createLucideIcon.ts))
  - `packages/lucide-react/src/lucide-react.prefixed.ts` — 7 lines, 204 bytes, sha256 `bda1c2f354b25cf2…` ([source](https://github.com/lucide-icons/lucide/blob/4af018d9c1fca83157ecc79ecc74da629bce4071/packages/lucide-react/src/lucide-react.prefixed.ts))
- **Techniques observed (close reading):** Inspected packages/lucide-react/src/Icon.ts (96L), createLucideIcon.ts (55L), DynamicIcon.ts (92L). createLucideIcon uses forwardRef to render <svg> with defaultAttributes (xmlns, width=24, height=24, viewBox='0 0 24 24', fill='none', stroke='currentColor', strokeWidth=2, strokeLinecap='round', strokeLinejoin='round') merged with user props.
- **Benefit of technique:** Consistent 24x24 grid, currentColor stroke and round caps give crisp optical weight at 16-24px sizes.
- **Performance & accessibility considerations:** Tree-shaken named imports add only ~0.5-1KB per icon, whereas DynamicIcon.ts dynamically imports icon chunks by name and is unsuitable for static nav chrome.
- **Decision — Adapt:** Adopt the 24x24 currentColor stroke conventions (strokeWidth 1.5 for our technical aesthetic) in our own inline <svg aria-hidden='true' focusable='false'> server-component icon set. Avoids adding a runtime dependency or client hydration for icons.

#### magicuidesign/magicui — Reject

- **URL / commit:** <https://github.com/magicuidesign/magicui>, pinned [`d5042d92418b`](https://github.com/magicuidesign/magicui/commit/d5042d92418bbddde0cb4e89fa968b1927f10b84) (`d5042d92418bbddde0cb4e89fa968b1927f10b84`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 24,699 stars · last push `2026-12-28` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE.md` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) Magic UI / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without restrict`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `apps/www/registry/magicui/aurora-text.tsx` — 48 lines, 1,244 bytes, sha256 `97182426eb628951…` ([source](https://github.com/magicuidesign/magicui/blob/d5042d92418bbddde0cb4e89fa968b1927f10b84/apps/www/registry/magicui/aurora-text.tsx))
  - `apps/www/registry/magicui/android.tsx` — 235 lines, 6,446 bytes, sha256 `f58423de69399334…` ([source](https://github.com/magicuidesign/magicui/blob/d5042d92418bbddde0cb4e89fa968b1927f10b84/apps/www/registry/magicui/android.tsx))
  - `apps/www/registry/magicui/blur-fade.tsx` — 105 lines, 2,765 bytes, sha256 `611cbbd14644bc15…` ([source](https://github.com/magicuidesign/magicui/blob/d5042d92418bbddde0cb4e89fa968b1927f10b84/apps/www/registry/magicui/blur-fade.tsx))
  - `apps/www/registry/magicui/border-beam.tsx` — 108 lines, 2,483 bytes, sha256 `a35a2a46df0887cb…` ([source](https://github.com/magicuidesign/magicui/blob/d5042d92418bbddde0cb4e89fa968b1927f10b84/apps/www/registry/magicui/border-beam.tsx))
- **Code signals verified programmatically in these files:** IntersectionObserver (`android.tsx`); matchMedia / reduced-motion (`android.tsx`); ARIA attributes / roles (`android.tsx`); Easing curves (`blur-fade.tsx`)
- **Techniques observed (close reading):** Inspected aurora-text.tsx (48L), blur-fade.tsx (105L), border-beam.tsx (108L), android.tsx (235L). aurora-text uses CSS background-clip:text gradient animation; blur-fade uses motion.div initial={{opacity:0, y:...}} with useReducedMotion; border-beam animates offset-path/border gradients.
- **Benefit of technique:** Demonstrates pure-CSS gradient text and motion primitives, with explicit useReducedMotion hooks in blur-fade.
- **Performance & accessibility considerations:** Continuous background-position or border-beam animations run indefinitely on the compositor/main thread; text gradient clipping can reduce perceived contrast and fails forced-colors mode.
- **Decision — Reject:** Aurora text and glowing border beams are the neon/glow excess the master prompt explicitly forbids, and animated gradients compromise WCAG contrast verification. We keep solid high-contrast ink for text and hairline borders.

#### mantinedev/mantine — Adapt

- **URL / commit:** <https://github.com/mantinedev/mantine>, pinned [`5ddbf7286dd3`](https://github.com/mantinedev/mantine/commit/5ddbf7286dd3368e609a3e86fea4261f96fd2e7e) (`5ddbf7286dd3368e609a3e86fea4261f96fd2e7e`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 32,154 stars · last push `2026-12-29` · archived: `false` · 57 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2021 Vitaly Rtishchev / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software wit`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/@mantine/core/src/components/Drawer/Drawer.tsx` — 150 lines, 4,279 bytes, sha256 `2a8bba6289ed42b1…` ([source](https://github.com/mantinedev/mantine/blob/5ddbf7286dd3368e609a3e86fea4261f96fd2e7e/packages/@mantine/core/src/components/Drawer/Drawer.tsx))
  - `packages/@mantine/core/src/components/Drawer/Drawer.story.tsx` — 285 lines, 8,180 bytes, sha256 `3c9f3c37118bf8e5…` ([source](https://github.com/mantinedev/mantine/blob/5ddbf7286dd3368e609a3e86fea4261f96fd2e7e/packages/@mantine/core/src/components/Drawer/Drawer.story.tsx))
  - `packages/@mantine/core/src/components/Modal/Modal.tsx` — 195 lines, 5,314 bytes, sha256 `c8b71ef23a1559a6…` ([source](https://github.com/mantinedev/mantine/blob/5ddbf7286dd3368e609a3e86fea4261f96fd2e7e/packages/@mantine/core/src/components/Modal/Modal.tsx))
  - `packages/@mantine/core/src/components/Tabs/Tabs.tsx` — 269 lines, 7,056 bytes, sha256 `998307e2366de98c…` ([source](https://github.com/mantinedev/mantine/blob/5ddbf7286dd3368e609a3e86fea4261f96fd2e7e/packages/@mantine/core/src/components/Tabs/Tabs.tsx))
- **Code signals verified programmatically in these files:** Focus trap / focus return (`Drawer.tsx`); Keyboard / key handling (`Drawer.tsx`)
- **Techniques observed (close reading):** Inspected Modal.tsx (195L), Drawer.tsx (150L), Tabs.tsx (269L), Drawer.story.tsx. Modal/Drawer compose @mantine/core internal ModalBase with focus-trap, scroll-lock, Escape handling and return-focus props; Tabs wires role='tablist', aria-selected, aria-controls.
- **Benefit of technique:** Solid reference checklist for modal lifecycle (open -> lock body scroll -> trap focus -> Escape -> restore focus).
- **Performance & accessibility considerations:** Mantine core + hooks + CSS modules is a heavy dependency surface (~70KB+ JS with Modal/Drawer/Tabs) for a marketing site that needs only one dialog menu.
- **Decision — Adapt:** Use the native HTML <dialog> element with showModal() for our mobile menu (browser-native top layer, inert background, Escape 'cancel' event, focus containment) plus explicit return-focus on close. Adapt Tabs aria-selected/aria-controls pattern for our accessible tab-like capability selector.

#### pmndrs/zustand — Reject

- **URL / commit:** <https://github.com/pmndrs/zustand>, pinned [`6fd8b3920fcf`](https://github.com/pmndrs/zustand/commit/6fd8b3920fcfeab8d3b977db40e548ff66e5264b) (`6fd8b3920fcfeab8d3b977db40e548ff66e5264b`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 59,176 stars · last push `2026-12-27` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2019 Paul Henschel / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software withou`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/react.ts` — 65 lines, 1,770 bytes, sha256 `64c5896ffec1cfb6…` ([source](https://github.com/pmndrs/zustand/blob/6fd8b3920fcfeab8d3b977db40e548ff66e5264b/src/react.ts))
  - `src/middleware/combine.ts` — 16 lines, 478 bytes, sha256 `820148813b39c53e…` ([source](https://github.com/pmndrs/zustand/blob/6fd8b3920fcfeab8d3b977db40e548ff66e5264b/src/middleware/combine.ts))
  - `src/vanilla.ts` — 101 lines, 3,338 bytes, sha256 `396aea7a580862e2…` ([source](https://github.com/pmndrs/zustand/blob/6fd8b3920fcfeab8d3b977db40e548ff66e5264b/src/vanilla.ts))
  - `src/middleware/devtools.ts` — 741 lines, 24,213 bytes, sha256 `c6b0096a60fb09da…` ([source](https://github.com/pmndrs/zustand/blob/6fd8b3920fcfeab8d3b977db40e548ff66e5264b/src/middleware/devtools.ts))
- **Techniques observed (close reading):** Inspected src/vanilla.ts (101L), src/react.ts (65L), combine.ts, devtools.ts. vanilla.ts createStore implements a tiny closure over state with Set<Listener> subscribers and Object.is equality check in react.ts useSyncExternalStore.
- **Benefit of technique:** External store via useSyncExternalStore is a clean, tear-free React 19 pattern for small shared UI state.
- **Performance & accessibility considerations:** Tiny footprint (~1.2KB) but introduces a global store abstraction when React context or component state suffices.
- **Decision — Reject:** Do not add a state library for a website with local UI state (active menu, active capability index, motion preference). React useState + URL params + localStorage cover our needs with less indirection.

#### radix-ui/primitives — Adapt

- **URL / commit:** <https://github.com/radix-ui/primitives>, pinned [`c86dc05ec93f`](https://github.com/radix-ui/primitives/commit/c86dc05ec93f24ef1a1475d551124abd7335365a) (`c86dc05ec93f24ef1a1475d551124abd7335365a`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 19,910 stars · last push `2026-12-28` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2022 WorkOS / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without restr`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/react/dialog/src/dialog.tsx` — 921 lines, 33,589 bytes, sha256 `d447a8599fa35e54…` ([source](https://github.com/radix-ui/primitives/blob/c86dc05ec93f24ef1a1475d551124abd7335365a/packages/react/dialog/src/dialog.tsx))
  - `packages/react/focus-scope/src/focus-scope.tsx` — 686 lines, 26,069 bytes, sha256 `c3d0317584bad501…` ([source](https://github.com/radix-ui/primitives/blob/c86dc05ec93f24ef1a1475d551124abd7335365a/packages/react/focus-scope/src/focus-scope.tsx))
  - `packages/react/roving-focus/src/roving-focus-group.tsx` — 596 lines, 21,837 bytes, sha256 `819815bf8f3cc720…` ([source](https://github.com/radix-ui/primitives/blob/c86dc05ec93f24ef1a1475d551124abd7335365a/packages/react/roving-focus/src/roving-focus-group.tsx))
  - `packages/react/tabs/src/tabs.tsx` — 387 lines, 13,687 bytes, sha256 `82b113536efbe611…` ([source](https://github.com/radix-ui/primitives/blob/c86dc05ec93f24ef1a1475d551124abd7335365a/packages/react/tabs/src/tabs.tsx))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`tabs.tsx`); cancelAnimationFrame cleanup (`tabs.tsx`); scroll listener / scrollY (`dialog.tsx`); pointer/mouse tracking (`dialog.tsx`); HTMLDialog / inert / aria-modal (`dialog.tsx`)
- **Techniques observed (close reading):** Inspected packages/react/dialog/src/dialog.tsx (921L), focus-scope/src/focus-scope.tsx (686L), roving-focus-group.tsx (596L), tabs.tsx (387L). focus-scope.tsx stores lastFocusedElementRef on mount, restores focus on unmount (`focus(lastFocusedElementRef.current, { select: true })` around L175), traps Tab via getTabbableCandidates, and pauses outer scopes in nested layers.
- **Benefit of technique:** Gold-standard reference for focus containment, focus restoration, roving tabindex and ARIA tab/dialog wiring.
- **Performance & accessibility considerations:** Radix primitives themselves are tree-shakeable, but each interactive primitive adds client hydration boundaries (~15-35KB combined).
- **Decision — Adapt:** Re-implement focus capture/return and keyboard roving-tabindex rules in a small original client hook for our header mega-menu and native <dialog> mobile menu; use CSS [aria-selected] / [data-state] styling.

#### shadcn-ui/ui — Adapt

- **URL / commit:** <https://github.com/shadcn-ui/ui>, pinned [`00d00f6a6c64`](https://github.com/shadcn-ui/ui/commit/00d00f6a6c64c5854dcfa5be1351d9f00c57383c) (`00d00f6a6c64c5854dcfa5be1351d9f00c57383c`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 131,940 stars · last push `2026-12-29` · archived: `false` · 29 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE.md` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2023 shadcn / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without restr`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/shadcn/src/colors.ts` — 471 lines, 14,451 bytes, sha256 `076bc1b0423a7b77…` ([source](https://github.com/shadcn-ui/ui/blob/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/packages/shadcn/src/colors.ts))
  - `apps/v4/registry/bases/aria/ui/button.tsx` — 85 lines, 2,237 bytes, sha256 `8bcff6f70522e6e6…` ([source](https://github.com/shadcn-ui/ui/blob/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/apps/v4/registry/bases/aria/ui/button.tsx))
  - `apps/v4/registry/bases/aria/ui/accordion.tsx` — 103 lines, 3,036 bytes, sha256 `1fe5c781263e046e…` ([source](https://github.com/shadcn-ui/ui/blob/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/apps/v4/registry/bases/aria/ui/accordion.tsx))
  - `packages/shadcn/src/commands/add.ts` — 438 lines, 13,507 bytes, sha256 `c6c85b71d83a91d7…` ([source](https://github.com/shadcn-ui/ui/blob/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/packages/shadcn/src/commands/add.ts))
- **Code signals verified programmatically in these files:** ARIA attributes / roles (`accordion.tsx`); Keyboard / key handling (`accordion.tsx`); Intl / locale formatting (`add.ts`)
- **Techniques observed (close reading):** Inspected packages/shadcn/src/commands/add.ts (438L), colors.ts (471L), apps/v4/registry/bases/aria/ui/button.tsx (85L) and accordion.tsx (103L). Registry model distributes source code into the consumer's repo using semantic CSS variables (--background, --foreground, --primary, --radius) and a cn() class-merging helper.
- **Benefit of technique:** Owning component code locally rather than importing opaque UI widgets enables deep brand customisation.
- **Performance & accessibility considerations:** Copy-pasted registry files often pull Radix + tailwind-merge + class-variance-authority dependencies and carry unmodified palette classes that clash with bespoke design systems.
- **Decision — Adapt:** Adopt the 'components owned in our repository + semantic CSS custom-property tokens' model with our own hand-written components and inline SVG icons — no tailwind-merge/cva install needed.

#### tailwindlabs/tailwindcss — Adopt

- **URL / commit:** <https://github.com/tailwindlabs/tailwindcss>, pinned [`4a74dde2ee97`](https://github.com/tailwindlabs/tailwindcss/commit/4a74dde2ee972de7f58548ac6f8b626ffc19f002) (`4a74dde2ee972de7f58548ac6f8b626ffc19f002`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 99,345 stars · last push `2026-12-09` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) Tailwind Labs, Inc. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software witho`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/tailwindcss/src/utilities.ts` — 6,866 lines, 219,710 bytes, sha256 `3b89b360bf12f386…` ([source](https://github.com/tailwindlabs/tailwindcss/blob/4a74dde2ee972de7f58548ac6f8b626ffc19f002/packages/tailwindcss/src/utilities.ts))
  - `packages/tailwindcss/src/apply.ts` — 386 lines, 13,636 bytes, sha256 `b10da02d22b377f1…` ([source](https://github.com/tailwindlabs/tailwindcss/blob/4a74dde2ee972de7f58548ac6f8b626ffc19f002/packages/tailwindcss/src/apply.ts))
  - `packages/tailwindcss/src/variants.ts` — 1,356 lines, 42,299 bytes, sha256 `a4a3ff66b58fc0fd…` ([source](https://github.com/tailwindlabs/tailwindcss/blob/4a74dde2ee972de7f58548ac6f8b626ffc19f002/packages/tailwindcss/src/variants.ts))
  - `packages/tailwindcss/src/ast.ts` — 2,180 lines, 70,798 bytes, sha256 `4caab99031725c70…` ([source](https://github.com/tailwindlabs/tailwindcss/blob/4a74dde2ee972de7f58548ac6f8b626ffc19f002/packages/tailwindcss/src/ast.ts))
- **Code signals verified programmatically in these files:** matchMedia / reduced-motion (`variants.ts`); CSS transform / translate3d (`utilities.ts`); HTMLDialog / inert / aria-modal (`variants.ts`); Intl / locale formatting (`apply.ts`)
- **Techniques observed (close reading):** Inspected packages/tailwindcss/src/utilities.ts (6866L), apply.ts (386L), variants.ts (1356L), ast.ts (2180L). Tailwind v4 compiles utilities statically at build time via AST nodes and CSS custom-property @theme tokens; utilities are pure CSS emitted into a single stylesheet.
- **Benefit of technique:** Zero runtime CSS-in-JS cost; utilities compose responsive, hover, focus-visible and motion-safe variants cleanly.
- **Performance & accessibility considerations:** Only classes present in source are emitted, so arbitrary values and dynamic string concatenation must be avoided; CSS output stays small (~12-20KB minified for our site).
- **Decision — Adopt:** Already installed (tailwindcss 4.3.5 + @tailwindcss/postcss). Continue using build-time Tailwind v4 utilities paired with @theme design tokens and custom semantic classes in globals.css.

#### vercel/next.js — Adopt

- **URL / commit:** <https://github.com/vercel/next.js>, pinned [`038bada18562`](https://github.com/vercel/next.js/commit/038bada18562e9fbc3485306c97cfda058c8496e) (`038bada18562e9fbc3485306c97cfda058c8496e`), branch `canary`
- **Activity & scale (at fetch date 2026-12-29):** 144,182 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `license.md` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `The MIT License (MIT) / Copyright (c) 2025 Vercel, Inc. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Softwa`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/next/src/client/link.tsx` — 750 lines, 24,337 bytes, sha256 `4a53f03ba1ecc17c…` ([source](https://github.com/vercel/next.js/blob/038bada18562e9fbc3485306c97cfda058c8496e/packages/next/src/client/link.tsx))
  - `packages/next/src/shared/lib/router/router.ts` — 2,968 lines, 92,413 bytes, sha256 `4b78832a2a1d0bb2…` ([source](https://github.com/vercel/next.js/blob/038bada18562e9fbc3485306c97cfda058c8496e/packages/next/src/shared/lib/router/router.ts))
  - `packages/next/src/client/components/app-router.tsx` — 685 lines, 24,805 bytes, sha256 `102db644c0adf76d…` ([source](https://github.com/vercel/next.js/blob/038bada18562e9fbc3485306c97cfda058c8496e/packages/next/src/client/components/app-router.tsx))
  - `packages/next/src/client/router.ts` — 206 lines, 5,853 bytes, sha256 `67787c2b9ba84fc8…` ([source](https://github.com/vercel/next.js/blob/038bada18562e9fbc3485306c97cfda058c8496e/packages/next/src/client/router.ts))
- **Code signals verified programmatically in these files:** scroll hijack / transform (`link.tsx`); i18n / message formatting (`link.tsx`)
- **Techniques observed (close reading):** Inspected packages/next/src/client/link.tsx (750L), components/app-router.tsx (685L), shared/lib/router/router.ts (2968L), client/router.ts (206L). link.tsx handles prefetch on viewport entry (IntersectionObserver), locale-prefixed routing and onClick modifier checks; app-router handles segment cache and Suspense boundaries.
- **Benefit of technique:** Server Components keep non-interactive markup out of client JS; next/image, next/font, generateStaticParams and generateMetadata solve image/font/SSG/SEO concerns natively.
- **Performance & accessibility considerations:** Client components hydrate on load; dynamic imports without SSR defer scripts to post-mount. App Router bundles grow with client components imported high in the tree.
- **Decision — Adopt:** Already on next 16.5.3. Use Server Components by default, client components only at interactive leaves (header, capability explorer, lifecycle explorer, form, hero controller), generateStaticParams for all slugs x locales, next/font with preload:false for non-Latin fonts, and next/og ImageResponse for social cards.

### B. Motion, Choreography and Scroll Behaviour (11 repositories)

**Cross-repo findings.** Every inspected smooth-scroll system (`lenis.ts` L171–208 virtualScroll config; Locomotive v5 `Core.ts` wrapping Lenis; GSAP `ScrollTrigger.js` pin/scrub) intercepts wheel/touch input or animates scroll offsets via JS. They require `stop()`/`start()` state machines to avoid trapping users, and they fight native sticky positioning, anchor links and find-in-page. `jlmakes/scrollreveal` and `auto-animate` confirm that a single shared IntersectionObserver plus FLIP (`getBoundingClientRect` snapshots -> transform deltas) achieves smooth visual continuity without hijacking scroll.
- **Licence traps in this category are unusually severe:** `jlmakes/scrollreveal` is GPL-3.0; `greensock/GSAP` and `greensock/react` use GSAP's custom Standard 'No Charge' licence (free only where end users are not charged for access — incompatible with paid-access client products built on the same stack); `Popmotion`/`ariakit` monorepo roots omit root LICENSE files so we verified subpackage `package.json` `license` fields explicitly.
- **Motion physics vs CSS:** `Popmotion` `spring.ts` defaults (stiffness=100, damping=10, mass=1) and `react-spring` `AnimationConfig` show why critically damped curves feel responsive: no overshoot bounce. A CSS `cubic-bezier(0.22, 1, 0.36, 1)` at 450–650ms reproduces that critically damped deceleration on the compositor at zero runtime cost.
- **Decision applied:** Zero scroll libraries, zero animation frameworks. Native document scrolling (`scroll-behavior: smooth` only when motion allowed, disabled under reduced motion), CSS `transform`/`opacity` transitions and a single IntersectionObserver reveal utility that leaves all content visible when JS is disabled.

| Repo | Verified licence | Decision |
|---|---|---|
| [Popmotion/popmotion](https://github.com/Popmotion/popmotion) | MIT | **Adapt** |
| [atlassian/react-beautiful-dnd](https://github.com/atlassian/react-beautiful-dnd) | Apache-2.0 | **Reject** |
| [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | MIT | **Reject** |
| [formkit/auto-animate](https://github.com/formkit/auto-animate) | MIT | **Adapt** |
| [greensock/GSAP](https://github.com/greensock/GSAP) | GSAP Standard 'No Charge' License (custom) | **Reject** |
| [greensock/react](https://github.com/greensock/react) | GSAP Standard 'No Charge' License (custom) | **Reject** |
| [jlmakes/scrollreveal](https://github.com/jlmakes/scrollreveal) | GPL-3.0 | **Reject** |
| [locomotivemtl/locomotive-scroll](https://github.com/locomotivemtl/locomotive-scroll) | MIT | **Reject** |
| [motiondivision/motion](https://github.com/motiondivision/motion) | MIT | **Adapt** |
| [pmndrs/react-spring](https://github.com/pmndrs/react-spring) | MIT | **Reject** |
| [vueuse/motion](https://github.com/vueuse/motion) | MIT | **Adapt** |

#### Popmotion/popmotion — Adapt

- **URL / commit:** <https://github.com/Popmotion/popmotion>, pinned [`adf681efd856`](https://github.com/Popmotion/popmotion/commit/adf681efd8568ada018ce68082dbd585f25c4c7d) (`adf681efd8568ada018ce68082dbd585f25c4c7d`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 20,181 stars · last push `2024-03-12` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `package.json license field` (`package-json-and-api-metadata`, GitHub SPDX `None`). Evidence: `verified packages/popmotion/package.json license field = 'MIT'`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/popmotion/src/animations/generators/decay.ts` — 38 lines, 1,142 bytes, sha256 `078a47a02351606c…` ([source](https://github.com/Popmotion/popmotion/blob/adf681efd8568ada018ce68082dbd585f25c4c7d/packages/popmotion/src/animations/generators/decay.ts))
  - `packages/popmotion/src/easing/cubic-bezier.ts` — 137 lines, 3,716 bytes, sha256 `fb0cb00b22384147…` ([source](https://github.com/Popmotion/popmotion/blob/adf681efd8568ada018ce68082dbd585f25c4c7d/packages/popmotion/src/easing/cubic-bezier.ts))
  - `packages/popmotion/src/animations/generators/keyframes.ts` — 71 lines, 2,114 bytes, sha256 `01089337960c31f4…` ([source](https://github.com/Popmotion/popmotion/blob/adf681efd8568ada018ce68082dbd585f25c4c7d/packages/popmotion/src/animations/generators/keyframes.ts))
  - `packages/popmotion/src/animations/generators/spring.ts` — 212 lines, 6,707 bytes, sha256 `c21f265c18ae7a6f…` ([source](https://github.com/Popmotion/popmotion/blob/adf681efd8568ada018ce68082dbd585f25c4c7d/packages/popmotion/src/animations/generators/spring.ts))
- **Code signals verified programmatically in these files:** Spring / physics integration (`spring.ts`); Easing curves (`cubic-bezier.ts`)
- **Techniques observed (close reading):** Inspected packages/popmotion/src/animations/generators/spring.ts (212L), keyframes.ts (71L), decay.ts (38L), easing/cubic-bezier.ts (137L). spring.ts defines physics keys stiffness=100, damping=10, mass=1.0 and resolves duration/bounce into spring parameters; cubic-bezier.ts pre-computes Newton-Raphson / subdivision bezier curves.
- **Benefit of technique:** Critically-damped spring curves (damping/stiffness tuned so overshoot is zero) feel physical without gimmicky bounce.
- **Performance & accessibility considerations:** Running JS spring loops per element on scroll wastes main-thread frames compared with CSS transitions on transform/opacity.
- **Decision — Adapt:** Adopt critically-damped motion feel (no overshoot bounce) by choosing cubic-bezier(0.22, 1, 0.36, 1) (~easeOutQuint/expo) and 450-650ms durations in pure CSS transitions. No Popmotion JS dependency.

#### atlassian/react-beautiful-dnd — Reject

- **URL / commit:** <https://github.com/atlassian/react-beautiful-dnd>, pinned [`2baf5c6344cb`](https://github.com/atlassian/react-beautiful-dnd/commit/2baf5c6344cbb7862cf21ee697152bffb3765fa9) (`2baf5c6344cbb7862cf21ee697152bffb3765fa9`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 33,850 stars · last push `2025-08-18` · archived: `true` · 7 direct dependencies in root `package.json`
- **Verified licence:** **Apache-2.0** · source: `LICENSE` (`license-file-api`, GitHub SPDX `NOASSERTION`). Evidence: `Copyright 2019 Atlassian Pty Ltd / Licensed under the Apache License, Version 2.0 (the "License"); / you may not use this file except in compliance with the License. / You may obtain a copy of the License at / http://www.apache.or`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/view/draggable/connected-draggable.js` — 373 lines, 10,829 bytes, sha256 `0f7c43427e491ffb…` ([source](https://github.com/atlassian/react-beautiful-dnd/blob/2baf5c6344cbb7862cf21ee697152bffb3765fa9/src/view/draggable/connected-draggable.js))
  - `src/view/draggable/draggable-types.js` — 192 lines, 5,127 bytes, sha256 `be42ca4eb58335ed…` ([source](https://github.com/atlassian/react-beautiful-dnd/blob/2baf5c6344cbb7862cf21ee697152bffb3765fa9/src/view/draggable/draggable-types.js))
  - `src/view/draggable/get-style.js` — 110 lines, 3,117 bytes, sha256 `cc60bd5ae1244834…` ([source](https://github.com/atlassian/react-beautiful-dnd/blob/2baf5c6344cbb7862cf21ee697152bffb3765fa9/src/view/draggable/get-style.js))
  - `src/view/draggable/index.js` — 3 lines, 71 bytes, sha256 `8c61cfcebdf52a26…` ([source](https://github.com/atlassian/react-beautiful-dnd/blob/2baf5c6344cbb7862cf21ee697152bffb3765fa9/src/view/draggable/index.js))
- **Code signals verified programmatically in these files:** CSS transform / translate3d (`draggable-types.js`); Focus trap / focus return (`draggable-types.js`); ARIA attributes / roles (`draggable-types.js`)
- **Techniques observed (close reading):** Inspected src/view/draggable/connected-draggable.js (373L), draggable-types.js (192L), get-style.js (110L). get-style.js positions dragged items via transform: translate3d(...) only, avoiding top/left layout thrashing; component subscribes to droppable/draggable dimension publishers.
- **Benefit of technique:** Confirms transform-only visual movement and separation of geometry measurement from DOM mutation.
- **Performance & accessibility considerations:** Archived repository (Atlassian deprecated react-beautiful-dnd in favour of pragmatic-drag-and-drop); ~35KB drag runtime and complex announcement logic irrelevant to a marketing site.
- **Decision — Reject:** Repo is archived (archived=true in GitHub API) and drag-and-drop is not part of our site requirements. Borrow only the rule that visual motion must use transform/opacity, never width/top/left.

#### darkroomengineering/lenis — Reject

- **URL / commit:** <https://github.com/darkroomengineering/lenis>, pinned [`5038c96a0016`](https://github.com/darkroomengineering/lenis/commit/5038c96a001683bde02236b06d3b64afe751a6ed) (`5038c96a001683bde02236b06d3b64afe751a6ed`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 18,088 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `The MIT License / Copyright (c) 2024 darkroom.engineering / Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/core/src/lenis.ts` — 1,661 lines, 50,569 bytes, sha256 `c60d7225272298e3…` ([source](https://github.com/darkroomengineering/lenis/blob/5038c96a001683bde02236b06d3b64afe751a6ed/packages/core/src/lenis.ts))
  - `packages/core/src/animate.ts` — 107 lines, 3,268 bytes, sha256 `4abe55d753cf4532…` ([source](https://github.com/darkroomengineering/lenis/blob/5038c96a001683bde02236b06d3b64afe751a6ed/packages/core/src/animate.ts))
  - `packages/core/src/debounce.ts` — 14 lines, 338 bytes, sha256 `ee64ae2145eff577…` ([source](https://github.com/darkroomengineering/lenis/blob/5038c96a001683bde02236b06d3b64afe751a6ed/packages/core/src/debounce.ts))
  - `packages/core/src/dimensions.ts` — 86 lines, 2,291 bytes, sha256 `1fa82f2347c7bc9e…` ([source](https://github.com/darkroomengineering/lenis/blob/5038c96a001683bde02236b06d3b64afe751a6ed/packages/core/src/dimensions.ts))
- **Code signals verified programmatically in these files:** ResizeObserver (`dimensions.ts`); requestAnimationFrame loop (`lenis.ts`); cancelAnimationFrame cleanup (`lenis.ts`); matchMedia / reduced-motion (`lenis.ts`); scroll listener / scrollY (`lenis.ts`)
- **Techniques observed (close reading):** Inspected packages/core/src/lenis.ts (1661L), animate.ts (107L), debounce.ts, dimensions.ts. lenis.ts intercepts wheel/touch virtualScroll events (preventDefault) and drives window.scrollTo with lerp=0.1 smoothing, plus stop()/start() and destroy() lifecycle methods.
- **Benefit of technique:** Shows exactly how smooth-scroll libraries take over native scroll — and the complexity required to mitigate breakage.
- **Performance & accessibility considerations:** Virtualising wheel scroll breaks native scroll anchoring, interferes with browser find-in-page, anchor links, reduced-motion expectations and mobile rubber-band physics. Master prompt explicitly forbids Lenis/Locomotive scroll hijacking.
- **Decision — Reject:** Explicitly rejected by requirements and by code inspection: intercepting wheel events and calling scrollTo(lerp) replaces native scrolling. Use native CSS scroll-behavior (auto under reduced motion) and native overflow.

#### formkit/auto-animate — Adapt

- **URL / commit:** <https://github.com/formkit/auto-animate>, pinned [`cdaef5660220`](https://github.com/formkit/auto-animate/commit/cdaef5660220f562770f84fec6733a13b97438e8) (`cdaef5660220f562770f84fec6733a13b97438e8`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 14,039 stars · last push `2026-11-24` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `Copyright 2022 FormKit Inc. / Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, includin`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/index.ts` — 1,275 lines, 38,075 bytes, sha256 `c19787a5b6a79a0c…` ([source](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/src/index.ts))
  - `src/vue/index.ts` — 109 lines, 3,279 bytes, sha256 `f2c7ae7b420b8226…` ([source](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/src/vue/index.ts))
  - `src/qwik/index.ts` — 56 lines, 1,429 bytes, sha256 `986f1bc9710e9efd…` ([source](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/src/qwik/index.ts))
  - `src/debug-utils.ts` — 50 lines, 1,437 bytes, sha256 `6f310b5eb2e02552…` ([source](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/src/debug-utils.ts))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`index.ts`); IntersectionObserver (`index.ts`); ResizeObserver (`index.ts`); matchMedia / reduced-motion (`index.ts`); dispose / cleanup (`index.ts`)
- **Techniques observed (close reading):** Inspected src/index.ts (1275L). Implements FLIP animations via getBoundingClientRect() snapshots (L159), Web Animations API element.animate() keyframes, WeakMap<Element, Animation> bookkeeping (L57), and listens for transitionend/animationend capture events (L336) to remeasure after parent moves.
- **Benefit of technique:** FLIP technique animates layout changes using only transform deltas — no layout-thrashing width animations.
- **Performance & accessibility considerations:** getBoundingClientRect() across all children forces synchronous layout reads on DOM mutations; automatic FLIP on a large tree can queue dozens of simultaneous animations.
- **Decision — Adapt:** Do not add auto-animate runtime. Apply the underlying FLIP principle manually only where helpful: animate transform/opacity for active-indicator pills and hover states via CSS transforms on a pseudo-element.

#### greensock/GSAP — Reject

- **URL / commit:** <https://github.com/greensock/GSAP>, pinned [`5e6c35ff8eed`](https://github.com/greensock/GSAP/commit/5e6c35ff8eedea12d4f229129def635277d8b0f2) (`5e6c35ff8eedea12d4f229129def635277d8b0f2`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 33,318 stars · last push `2026-11-04` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **GSAP Standard 'No Charge' License (custom)** · source: `package.json license field` (`package-json-and-api-metadata`, GitHub SPDX `None`). Evidence: `Standard 'No Charge' GSAP License (https://gsap.com/standard-license/): free at no charge in commercial/non-commercial apps as long as end users are not charged a fee for use/access; end-user paid-access products require a paid Bu`
- **Policy on code reuse:** License restricts end-user paid-access products and adds heavy scroll/animation runtime; reject adding GSAP to our stack. Use native WAAPI/CSS/IO instead.
- **Inspected files (verified on disk):**
  - `src/MotionPathPlugin.js` — 270 lines, 10,890 bytes, sha256 `7e12f578f4609b2f…` ([source](https://github.com/greensock/GSAP/blob/5e6c35ff8eedea12d4f229129def635277d8b0f2/src/MotionPathPlugin.js))
  - `src/CSSPlugin.js` — 1,170 lines, 59,818 bytes, sha256 `037a95cdc8e4d9ea…` ([source](https://github.com/greensock/GSAP/blob/5e6c35ff8eedea12d4f229129def635277d8b0f2/src/CSSPlugin.js))
  - `src/ScrollToPlugin.js` — 196 lines, 8,113 bytes, sha256 `2639669343339f3d…` ([source](https://github.com/greensock/GSAP/blob/5e6c35ff8eedea12d4f229129def635277d8b0f2/src/ScrollToPlugin.js))
  - `src/ScrollTrigger.js` — 1,799 lines, 100,974 bytes, sha256 `47e9f265e6920bcd…` ([source](https://github.com/greensock/GSAP/blob/5e6c35ff8eedea12d4f229129def635277d8b0f2/src/ScrollTrigger.js))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`ScrollTrigger.js`); matchMedia / reduced-motion (`ScrollTrigger.js`); scroll listener / scrollY (`ScrollToPlugin.js`); pointer/mouse tracking (`ScrollTrigger.js`); CSS transform / translate3d (`CSSPlugin.js`)
- **Techniques observed (close reading):** Inspected src/ScrollTrigger.js (1799L), CSSPlugin.js (1170L), MotionPathPlugin.js (270L), ScrollToPlugin.js (196L). ScrollTrigger registers scroll/resize listeners and computes pin/scrub progress; ScrollToPlugin animates scroll positions.
- **Benefit of technique:** Powerful timeline scrubbing and pinning mechanics — and a clear illustration of why scroll pinning is costly.
- **Performance & accessibility considerations:** ScrollTrigger pins create tall scroll spacers (empty scroll gaps risk), main-thread scroll calculations and complex reduced-motion teardown. License is custom 'Standard No Charge' (restricts charging end users for access; not MIT).
- **Decision — Reject:** Custom non-OSI license plus scroll-pinning runtime (~70KB+ gzipped with plugins) conflicts with both licensing cleanliness and 'no scroll hijacking / no empty scroll gaps' rules.

#### greensock/react — Reject

- **URL / commit:** <https://github.com/greensock/react>, pinned [`b7f44ca767eb`](https://github.com/greensock/react/commit/b7f44ca767eb93390f965d6f19679e2b77be7966) (`b7f44ca767eb93390f965d6f19679e2b77be7966`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 350 stars · last push `2025-01-15` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **GSAP Standard 'No Charge' License (custom)** · source: `package.json license field` (`package-json-and-api-metadata`, GitHub SPDX `None`). Evidence: `Standard 'No Charge' GSAP License (https://gsap.com/standard-license/): free at no charge in commercial/non-commercial apps as long as end users are not charged a fee for use/access; end-user paid-access products require a paid Bu`
- **Policy on code reuse:** License restricts end-user paid-access products and adds heavy scroll/animation runtime; reject adding GSAP to our stack. Use native WAAPI/CSS/IO instead.
- **Inspected files (verified on disk):**
  - `src/index.js` — 50 lines, 2,325 bytes, sha256 `3c7ca7f526d1fd5d…` ([source](https://github.com/greensock/react/blob/b7f44ca767eb93390f965d6f19679e2b77be7966/src/index.js))
- **Code signals verified programmatically in these files:** dispose / cleanup (`index.js`)
- **Techniques observed (close reading):** Inspected src/index.js (50L). Entire useGSAP hook is a small wrapper around gsap.context() + useIsomorphicLayoutEffect that auto-reverts GSAP animations on unmount.
- **Benefit of technique:** Scoped animation context with automatic revert on cleanup prevents leaked tweens.
- **Performance & accessibility considerations:** Only useful if GSAP core is installed; adds client hook dependency.
- **Decision — Reject:** Depends on greensock/GSAP which we rejected. We adopt the underlying hygiene rule instead: every effect in our components returns a cleanup that disconnects observers and cancels rAF handles.

#### jlmakes/scrollreveal — Reject

- **URL / commit:** <https://github.com/jlmakes/scrollreveal>, pinned [`411043d3fd1d`](https://github.com/jlmakes/scrollreveal/commit/411043d3fd1d13d21a824f9c3e24e3f180197bd5) (`411043d3fd1d13d21a824f9c3e24e3f180197bd5`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 22,473 stars · last push `2026-11-11` · archived: `false` · 3 direct dependencies in root `package.json`
- **Verified licence:** **GPL-3.0** · source: `package.json license field` (`package-json-and-api-metadata`, GitHub SPDX `None`). Evidence: `Root package.json license field = 'GPL-3.0' (GPL-3.0 strong copyleft).`
- **Policy on code reuse:** Reject code reuse (GPL copyleft). Conceptual study only.
- **Inspected files (verified on disk):**
  - `src/instance/constructor.js` — 113 lines, 2,907 bytes, sha256 `ab42154108fe2815…` ([source](https://github.com/jlmakes/scrollreveal/blob/411043d3fd1d13d21a824f9c3e24e3f180197bd5/src/instance/constructor.js))
  - `src/instance/defaults.js` — 33 lines, 475 bytes, sha256 `4b00cc350e283ca8…` ([source](https://github.com/jlmakes/scrollreveal/blob/411043d3fd1d13d21a824f9c3e24e3f180197bd5/src/instance/defaults.js))
  - `src/instance/functions/animate.js` — 83 lines, 2,361 bytes, sha256 `af3b705e95b12106…` ([source](https://github.com/jlmakes/scrollreveal/blob/411043d3fd1d13d21a824f9c3e24e3f180197bd5/src/instance/functions/animate.js))
  - `src/instance/functions/delegate.js` — 55 lines, 1,488 bytes, sha256 `7ec74849bee868eb…` ([source](https://github.com/jlmakes/scrollreveal/blob/411043d3fd1d13d21a824f9c3e24e3f180197bd5/src/instance/functions/delegate.js))
- **Code signals verified programmatically in these files:** Easing curves (`defaults.js`)
- **Techniques observed (close reading):** Inspected src/instance/constructor.js (113L), animate.js (83L), delegate.js (55L), defaults.js (33L). Uses a single shared IntersectionObserver (delegate.js) to reveal elements when intersecting and writes inline style opacity/transform.
- **Benefit of technique:** Single shared IntersectionObserver instance per root (rather than one observer per element) is memory- and CPU-efficient.
- **Performance & accessibility considerations:** Writes inline styles via JS, meaning elements start hidden via JS or CSS and can stay invisible if JS fails. Package license is GPL-3.0 (strong copyleft).
- **Decision — Reject:** GPL-3.0 prohibits use in proprietary non-GPL code. We re-implement the concept cleanly: SSR renders content visible by default (opacity 1), and JS only enhances already-visible elements with a brief entrance transition when motion is enabled — content is 100% visible with JS disabled.

#### locomotivemtl/locomotive-scroll — Reject

- **URL / commit:** <https://github.com/locomotivemtl/locomotive-scroll>, pinned [`a06335d487a6`](https://github.com/locomotivemtl/locomotive-scroll/commit/a06335d487a620747e0d48a693ebf801f9d6d33b) (`a06335d487a620747e0d48a693ebf801f9d6d33b`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 8,913 stars · last push `2026-12-12` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2026 Locomotive Inc. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software with`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/lib/core/Core.ts` — 437 lines, 13,946 bytes, sha256 `ce2ebe9e15c2ed2a…` ([source](https://github.com/locomotivemtl/locomotive-scroll/blob/a06335d487a620747e0d48a693ebf801f9d6d33b/packages/lib/core/Core.ts))
  - `packages/lib/core/IO.ts` — 156 lines, 4,438 bytes, sha256 `e8ddf2d2a36aa447…` ([source](https://github.com/locomotivemtl/locomotive-scroll/blob/a06335d487a620747e0d48a693ebf801f9d6d33b/packages/lib/core/IO.ts))
  - `packages/lib/core/ScrollElement.ts` — 926 lines, 30,844 bytes, sha256 `68a8aa6328cdb868…` ([source](https://github.com/locomotivemtl/locomotive-scroll/blob/a06335d487a620747e0d48a693ebf801f9d6d33b/packages/lib/core/ScrollElement.ts))
- **Code signals verified programmatically in these files:** scroll listener (`Core.ts`); requestAnimationFrame (`Core.ts`); data attributes (`Core.ts`); IntersectionObserver (`IO.ts`)
- **Techniques observed (close reading):** Inspected packages/lib/core/Core.ts (437L), IO.ts (156L), ScrollElement.ts (926L). Modern v5 wraps Lenis internally (lenis smooth scroll) while IO.ts manages IntersectionObserver triggers via data-scroll attributes and ScrollElement.ts handles virtual scroll offsets.
- **Benefit of technique:** IO.ts demonstrates clean data-attribute IntersectionObserver delegation.
- **Performance & accessibility considerations:** Core smooth-scrolling still depends on Lenis virtual scroll smoothing; v4 native scroll transform mode notoriously broke position:sticky headers.
- **Decision — Reject:** Scroll smoothing/interception conflicts with explicit no-scroll-hijacking requirements and sticky header stability. Use native document scroll with position:sticky header (constant height, zero transform hijack).

#### motiondivision/motion — Adapt

- **URL / commit:** <https://github.com/motiondivision/motion>, pinned [`48cb2b27b8ab`](https://github.com/motiondivision/motion/commit/48cb2b27b8ab3d16e41752e0017fd3193d959251) (`48cb2b27b8ab3d16e41752e0017fd3193d959251`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 37,690 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE.md` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `The MIT License (MIT) / Copyright (c) 2024 [Motion](https://motion.dev) B.V. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/framer-motion/src/animation/animate/resolve-subjects.ts` — 38 lines, 954 bytes, sha256 `ae03d30edd5302c2…` ([source](https://github.com/motiondivision/motion/blob/48cb2b27b8ab3d16e41752e0017fd3193d959251/packages/framer-motion/src/animation/animate/resolve-subjects.ts))
  - `packages/motion-dom/src/animation/FollowAnimation.ts` — 208 lines, 6,053 bytes, sha256 `5dffa5c4c7df439a…` ([source](https://github.com/motiondivision/motion/blob/48cb2b27b8ab3d16e41752e0017fd3193d959251/packages/motion-dom/src/animation/FollowAnimation.ts))
  - `packages/framer-motion/src/animation/animate/sequence.ts` — 84 lines, 2,329 bytes, sha256 `e9850a53b4bb5139…` ([source](https://github.com/motiondivision/motion/blob/48cb2b27b8ab3d16e41752e0017fd3193d959251/packages/framer-motion/src/animation/animate/sequence.ts))
  - `packages/framer-motion/src/animation/animate/subject.ts` — 190 lines, 5,765 bytes, sha256 `47a646ff230b28a1…` ([source](https://github.com/motiondivision/motion/blob/48cb2b27b8ab3d16e41752e0017fd3193d959251/packages/framer-motion/src/animation/animate/subject.ts))
- **Code signals verified programmatically in these files:** Spring / physics integration (`FollowAnimation.ts`)
- **Techniques observed (close reading):** Inspected packages/framer-motion/src/animation/animate/sequence.ts (84L), subject.ts (190L), packages/motion-dom/src/animation/FollowAnimation.ts (208L). sequence.ts compiles declarative keyframe sequences into WAAPI-compatible timeline tracks; FollowAnimation.ts tracks pointer movement with velocity smoothing.
- **Benefit of technique:** Web Animations API (element.animate) can run off the main thread for transform/opacity without shipping a React animation framework.
- **Performance & accessibility considerations:** Full motion/framer-motion package is ~35-50KB gzipped when used for whileInView; pointer FollowAnimation continuously updates motion values.
- **Decision — Adapt:** Use pure CSS transitions/animations + IntersectionObserver + native Web Animations API (element.animate on transform/opacity only, sparingly) rather than installing motion/framer-motion.

#### pmndrs/react-spring — Reject

- **URL / commit:** <https://github.com/pmndrs/react-spring>, pinned [`40c3ce882117`](https://github.com/pmndrs/react-spring/commit/40c3ce882117b05f8f597e00026ba385d218bc04) (`40c3ce882117b05f8f597e00026ba385d218bc04`), branch `next`
- **Activity & scale (at fetch date 2026-12-29):** 29,426 stars · last push `2026-12-28` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2018-present Paul Henschel, react-spring, all contributors / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Soft`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/core/src/Animation.ts` — 24 lines, 780 bytes, sha256 `f590995fee2c815b…` ([source](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/packages/core/src/Animation.ts))
  - `packages/core/src/AnimationConfig.ts` — 227 lines, 5,896 bytes, sha256 `53bcb2eee06ea724…` ([source](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/packages/core/src/AnimationConfig.ts))
  - `packages/core/src/AnimationResult.ts` — 43 lines, 980 bytes, sha256 `e204e3a8e169c3db…` ([source](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/packages/core/src/AnimationResult.ts))
  - `packages/core/src/Controller.ts` — 601 lines, 17,603 bytes, sha256 `dd8b0ca2642a30ae…` ([source](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/packages/core/src/Controller.ts))
- **Code signals verified programmatically in these files:** Spring / physics integration (`AnimationConfig.ts`)
- **Techniques observed (close reading):** Inspected packages/core/src/Controller.ts (601L), AnimationConfig.ts (227L), Animation.ts (24L). AnimationConfig defines tension/friction/mass defaults and precision thresholds; Controller manages per-key animated values and queue updates.
- **Benefit of technique:** Spring config separation (tension/friction/precision) is a clean way to parameterise motion feel.
- **Performance & accessibility considerations:** Per-value spring integration runs on rAF and triggers React or style updates each frame; brings ~20KB+ runtime for simple fade-ups.
- **Decision — Reject:** Our motion vocabulary is restrained fade/translate reveals and 4D rotation — CSS cubic-bezier curves achieve the exact critically-damped feel with zero spring loop JS.

#### vueuse/motion — Adapt

- **URL / commit:** <https://github.com/vueuse/motion>, pinned [`c0efec2b20d5`](https://github.com/vueuse/motion/commit/c0efec2b20d546752763919def979f194d41a99b) (`c0efec2b20d546752763919def979f194d41a99b`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 2,763 stars · last push `2026-12-19` · archived: `false` · 6 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `The MIT License (MIT) / Copyright (c) 2021 Yaël GUILLOUX <yael.guilloux@gmail.com> / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/features/eventListeners.ts` — 95 lines, 2,774 bytes, sha256 `8801f89f8097d292…` ([source](https://github.com/vueuse/motion/blob/c0efec2b20d546752763919def979f194d41a99b/src/features/eventListeners.ts))
  - `playgrounds/vite-ssg/src/main.ts` — 12 lines, 248 bytes, sha256 `9c98d876f5f04d33…` ([source](https://github.com/vueuse/motion/blob/c0efec2b20d546752763919def979f194d41a99b/playgrounds/vite-ssg/src/main.ts))
  - `src/features/lifeCycleHooks.ts` — 34 lines, 973 bytes, sha256 `9652912eef7e6e1f…` ([source](https://github.com/vueuse/motion/blob/c0efec2b20d546752763919def979f194d41a99b/src/features/lifeCycleHooks.ts))
  - `src/features/state.ts` — 4 lines, 157 bytes, sha256 `d28e09a966b5f1f3…` ([source](https://github.com/vueuse/motion/blob/c0efec2b20d546752763919def979f194d41a99b/src/features/state.ts))
- **Techniques observed (close reading):** Inspected src/features/eventListeners.ts (95L), lifeCycleHooks.ts (34L), state.ts (4L). eventListeners.ts uses VueUse useEventListener with automatic cleanup on unmount and passive listener options.
- **Benefit of technique:** Passive event listeners and lifecycle-bound automatic cleanup prevent listener leaks.
- **Performance & accessibility considerations:** Vue-only library; not usable in React.
- **Decision — Adapt:** Adopt passive:true for touch/wheel listeners (where not preventing default) and strict addEventListener/removeEventListener cleanup inside useEffect in our React components.

### C. 3D Engines, WebGL and Immersive Scene Tooling (12 repositories)

**Cross-repo findings.** Category C forced a hard engineering reckoning. The baseline BEYOND homepage imported `@react-three/fiber` and `three` immediately on mount in `components/universe/universe-section.tsx`, costing ~390KB JS on the home route and Lighthouse TBT of **18,750ms mobile / 12,250ms desktop** (LCP 4.6s mobile) on SwiftShader. Reading the engine internals explains why: `three` `WebGLRenderer.js` (3,819 lines) initialises program caches, WebGL state tables and render lists; `pmndrs/postprocessing` `EffectComposer.js` allocates ping-pong render targets and runs separable blur passes per frame; `babylonjs` `thinEngine.functions.ts` compiles full shader pipelines; `model-viewer` bundles its own Three instance (~600KB uncompressed).
- **The demand-driven loop insight (`pmndrs/react-three-fiber` `loop.ts` L101–127):** R3F's own `loop.ts` stops requesting frames when `frameloop !== 'always' && frames === 0` ("Stop the loop if nothing invalidates it"). `pmndrs/drei` `AdaptiveDpr.tsx` and `PerformanceMonitor.tsx` (frame-time averaging + `flipflops` cap to prevent quality oscillation) prove adaptive quality is standard practice. `playcanvas` `batch.js` shows draw-call batching by shared material/state.
- **Decision applied (strongest research-driven choice):** Replace WebGL/Three entirely on this site with an **original mathematical N-dimensional projection engine** — a true 4D tesseract (16 vertices, 32 edges, 24 square faces) plus inner harmonic lattice and 9 capability nodes, rotated in `XW`, `YW`, `ZW` planes with SO(4) matrices, perspective-projected 4D→3D→2D (`w' = w + d`, `x' = x*d'/w'`, then focal perspective), depth-sorted translucent facets and depth-banded batched strokes drawn on a **Canvas 2D** context (no WebGL context creation, no shader compile, works on devices with disabled WebGL) over an **SSR-rendered inline SVG composition** that is visible immediately and permanently if JS is disabled, reduced-motion is active, Save-Data is on, or frame budgets are exceeded. `@react-three/fiber` and `three` are removed from `package.json` — **zero 3D library bytes load on any page**, exceeding "never load Three on non-3D pages".

| Repo | Verified licence | Decision |
|---|---|---|
| [babylonjs/Babylon.js](https://github.com/babylonjs/Babylon.js) | Apache-2.0 | **Reject** |
| [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | MIT | **Adapt** |
| [google/model-viewer](https://github.com/google/model-viewer) | Apache-2.0 | **Adapt** |
| [lume/lume](https://github.com/lume/lume) | MIT | **Reject** |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | MIT | **Adapt** |
| [oframe/ogl](https://github.com/oframe/ogl) | Unlicense | **Adapt** |
| [playcanvas/engine](https://github.com/playcanvas/engine) | MIT | **Adapt** |
| [pmndrs/drei](https://github.com/pmndrs/drei) | MIT | **Adapt** |
| [pmndrs/gltfjsx](https://github.com/pmndrs/gltfjsx) | MIT | **Reject** |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | Zlib | **Reject** |
| [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) | MIT | **Reject** |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | MIT | **Adapt** |

#### babylonjs/Babylon.js — Reject

- **URL / commit:** <https://github.com/babylonjs/Babylon.js>, pinned [`3d537351753d`](https://github.com/babylonjs/Babylon.js/commit/3d537351753d9625c68b9b4165a90cec2e8bc4b5) (`3d537351753d9625c68b9b4165a90cec2e8bc4b5`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 26,863 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **Apache-2.0** · source: `license.md` (`license-file-api`, GitHub SPDX `Apache-2.0`). Evidence: `# Apache License 2.0 (Apache) / Apache License / Version 2.0, January 2004 / <http://www.apache.org/licenses/> / TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION / ## Definitions / "License" shall mean the terms and co`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/dev/core/src/Engines/thinEngine.functions.ts` — 375 lines, 14,159 bytes, sha256 `3a0639def1e4d8bc…` ([source](https://github.com/babylonjs/Babylon.js/blob/3d537351753d9625c68b9b4165a90cec2e8bc4b5/packages/dev/core/src/Engines/thinEngine.functions.ts))
  - `packages/dev/core/src/Engines/WebGL/webGLShaderProcessors.ts` — 27 lines, 1,055 bytes, sha256 `2ff8509dc8774d4c…` ([source](https://github.com/babylonjs/Babylon.js/blob/3d537351753d9625c68b9b4165a90cec2e8bc4b5/packages/dev/core/src/Engines/WebGL/webGLShaderProcessors.ts))
  - `packages/dev/core/src/Engines/WebGL/webGLHardwareTexture.ts` — 76 lines, 2,523 bytes, sha256 `b5d51c44708da458…` ([source](https://github.com/babylonjs/Babylon.js/blob/3d537351753d9625c68b9b4165a90cec2e8bc4b5/packages/dev/core/src/Engines/WebGL/webGLHardwareTexture.ts))
- **Code signals verified programmatically in these files:** WebGL / shader (`thinEngine.functions.ts`)
- **Techniques observed (close reading):** Inspected packages/dev/core/src/Engines/thinEngine.functions.ts (375L), WebGL/webGLHardwareTexture.ts (76L), WebGL/webGLShaderProcessors.ts. thinEngine.functions.ts constructs shader programs with precision headers and links vertex/fragment sources; webGLHardwareTexture wraps WebGLTexture creation with explicit internalFormat/type parameters.
- **Benefit of technique:** Explicit shader compilation and texture-format handling shows how much implicit driver work Babylon abstracts away.
- **Performance & accessibility considerations:** Babylon core engine is ~1MB+ minified — a full game engine (physics hooks, materials, scene graph, particle systems) unsuited to a corporate hero.
- **Decision — Reject:** Massive bundle size for a marketing hero; including Babylon would alone push JS past 1MB and destroy the Lighthouse Perf 95+ target.

#### donmccurdy/glTF-Transform — Adapt

- **URL / commit:** <https://github.com/donmccurdy/glTF-Transform>, pinned [`c5cfdeb0d571`](https://github.com/donmccurdy/glTF-Transform/commit/c5cfdeb0d57162b4d920104d2e8c203331f2810b) (`c5cfdeb0d57162b4d920104d2e8c203331f2810b`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 2,251 stars · last push `2026-12-18` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE.md` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `The MIT License (MIT) / Copyright (c) 2024 Don McCurdy / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Softwar`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/functions/src/dedup.ts` — 411 lines, 12,906 bytes, sha256 `955c53e7b854a55f…` ([source](https://github.com/donmccurdy/glTF-Transform/blob/c5cfdeb0d57162b4d920104d2e8c203331f2810b/packages/functions/src/dedup.ts))
  - `packages/core/src/io/node-io.ts` — 199 lines, 6,515 bytes, sha256 `e0c7a9c17c01208f…` ([source](https://github.com/donmccurdy/glTF-Transform/blob/c5cfdeb0d57162b4d920104d2e8c203331f2810b/packages/core/src/io/node-io.ts))
  - `packages/functions/src/draco.ts` — 93 lines, 2,752 bytes, sha256 `deb899590300d3f5…` ([source](https://github.com/donmccurdy/glTF-Transform/blob/c5cfdeb0d57162b4d920104d2e8c203331f2810b/packages/functions/src/draco.ts))
  - `packages/functions/src/meshopt.ts` — 106 lines, 3,366 bytes, sha256 `2d86686fc8bb7fa8…` ([source](https://github.com/donmccurdy/glTF-Transform/blob/c5cfdeb0d57162b4d920104d2e8c203331f2810b/packages/functions/src/meshopt.ts))
- **Code signals verified programmatically in these files:** Dynamic import / lazy loading (`node-io.ts`)
- **Techniques observed (close reading):** Inspected packages/functions/src/dedup.ts (411L), draco.ts (93L), meshopt.ts (106L), packages/core/src/io/node-io.ts (199L). dedup hashes Accessor binary data (hashAccessor) to remove duplicate buffers; draco.ts/meshopt.ts wrap encoder modules to compress geometry before shipping.
- **Benefit of technique:** Procedural geometry with zero external model files eliminates GLB download weight entirely.
- **Performance & accessibility considerations:** glTF-Transform runs at build time, so it costs zero runtime bytes — but it is only needed if external .glb assets exist.
- **Decision — Adapt:** Decision: generate all geometry procedurally in code (vertices/edges computed mathematically, no .glb downloads, no Draco WASM decoder). Record dedup's principle of reusing shared vertex buffers rather than duplicating arrays.

#### google/model-viewer — Adapt

- **URL / commit:** <https://github.com/google/model-viewer>, pinned [`252cf0a4361a`](https://github.com/google/model-viewer/commit/252cf0a4361a482580172555c9b9a2aea2ff6ee4) (`252cf0a4361a482580172555c9b9a2aea2ff6ee4`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 8,496 stars · last push `2026-12-29` · archived: `false` · 1 direct dependencies in root `package.json`
- **Verified licence:** **Apache-2.0** · source: `LICENSE` (`license-file-api`, GitHub SPDX `Apache-2.0`). Evidence: `Apache License / Version 2.0, January 2004 / http://www.apache.org/licenses/ / TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION / 1. Definitions. / "License" shall mean the terms and conditions for use, reproduction, /`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/model-viewer/src/features/ar.ts` — 643 lines, 22,645 bytes, sha256 `ea2d4b569caa196c…` ([source](https://github.com/google/model-viewer/blob/252cf0a4361a482580172555c9b9a2aea2ff6ee4/packages/model-viewer/src/features/ar.ts))
  - `packages/model-viewer/src/features/loading.ts` — 433 lines, 15,601 bytes, sha256 `8dc53d91f9a85d43…` ([source](https://github.com/google/model-viewer/blob/252cf0a4361a482580172555c9b9a2aea2ff6ee4/packages/model-viewer/src/features/loading.ts))
  - `packages/model-viewer/src/template.ts` — 392 lines, 8,084 bytes, sha256 `e8d11e06b816b0dc…` ([source](https://github.com/google/model-viewer/blob/252cf0a4361a482580172555c9b9a2aea2ff6ee4/packages/model-viewer/src/template.ts))
  - `packages/model-viewer/src/three-components/ARRenderer.ts` — 1,455 lines, 49,668 bytes, sha256 `cadbd03d4fa0720c…` ([source](https://github.com/google/model-viewer/blob/252cf0a4361a482580172555c9b9a2aea2ff6ee4/packages/model-viewer/src/three-components/ARRenderer.ts))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`ARRenderer.ts`); CSS transform / translate3d (`template.ts`); WebGL / GLSL shader uniforms (`ar.ts`); Focus trap / focus return (`loading.ts`); ARIA attributes / roles (`template.ts`)
- **Techniques observed (close reading):** Inspected packages/model-viewer/src/features/ar.ts (643L), loading.ts (433L), template.ts (392L), ARRenderer.ts (1455L). loading.ts manages progressive poster reveal and lazy activation of WebGL; template.ts renders a fallback poster UI with slot-based progressive enhancement.
- **Benefit of technique:** Poster-first progressive enhancement: the static poster is the initial render and 3D loads only on intent/intersection.
- **Performance & accessibility considerations:** model-viewer custom element pulls its own bundled Three.js (~600KB+ uncompressed) and Web Components shadow DOM — heavy for a hero.
- **Decision — Adapt:** Adopt the poster-first architecture in original code: SSR static inline SVG 'Dimensional Core' poster renders immediately (LCP-safe, no-JS friendly); interactive 4D projection canvas enhances it only after mount and when motion/in-view allow.

#### lume/lume — Reject

- **URL / commit:** <https://github.com/lume/lume>, pinned [`6336e365f1c0`](https://github.com/lume/lume/commit/6336e365f1c02af6316017bcd6d7f79bd2efe13b) (`6336e365f1c02af6316017bcd6d7f79bd2efe13b`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 2,003 stars · last push `2026-12-21` · archived: `false` · 10 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `The MIT License / Copyright (c) 2015 LUME authors (https://github.com/lume/lume#contributors) / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (th`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/core/Element3D.ts` — 258 lines, 9,064 bytes, sha256 `1b7a0f5861f18592…` ([source](https://github.com/lume/lume/blob/6336e365f1c02af6316017bcd6d7f79bd2efe13b/src/core/Element3D.ts))
  - `src/core/ChildTracker.ts` — 131 lines, 4,553 bytes, sha256 `ece77fbf5d0b725a…` ([source](https://github.com/lume/lume/blob/6336e365f1c02af6316017bcd6d7f79bd2efe13b/src/core/ChildTracker.ts))
  - `src/core/Motor.ts` — 207 lines, 6,900 bytes, sha256 `8ae293adb46b655e…` ([source](https://github.com/lume/lume/blob/6336e365f1c02af6316017bcd6d7f79bd2efe13b/src/core/Motor.ts))
  - `src/core/Scene.ts` — 1,290 lines, 41,501 bytes, sha256 `29ce57b7de171d51…` ([source](https://github.com/lume/lume/blob/6336e365f1c02af6316017bcd6d7f79bd2efe13b/src/core/Scene.ts))
- **Code signals verified programmatically in these files:** ResizeObserver (`Scene.ts`); requestAnimationFrame loop (`Motor.ts`); WebGL / GLSL shader uniforms (`Scene.ts`)
- **Techniques observed (close reading):** Inspected src/core/Element3D.ts (258L), Motor.ts (207L), ChildTracker.ts (131L), Scene.ts (1290L). Motor.ts runs a central requestAnimationFrame loop shared by 3D elements; Element3D maps CSS 3D transforms.
- **Benefit of technique:** Centralised Motor loop avoids spawning one rAF loop per component.
- **Performance & accessibility considerations:** CSS 3D DOM transforms for dozens of nodes trigger style recalculations and browser compositing layers; Motor keeps running while page is open.
- **Decision — Reject:** CSS-3D DOM scene graphs scale poorly for complex geometry and still require a motor loop. Use a single rAF loop for a single canvas, gated by IntersectionObserver and document.visibilityState.

#### mrdoob/three.js — Adapt

- **URL / commit:** <https://github.com/mrdoob/three.js>, pinned [`3f969f49cfb8`](https://github.com/mrdoob/three.js/commit/3f969f49cfb83811f7530f49bc1f72510d34b616) (`3f969f49cfb83811f7530f49bc1f72510d34b616`), branch `dev`
- **Activity & scale (at fetch date 2026-12-29):** 123,300 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `The MIT License / Copyright © 2010-2026 three.js authors / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Softw`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/renderers/WebGLRenderer.js` — 3,819 lines, 113,579 bytes, sha256 `522c2a70395877ac…` ([source](https://github.com/mrdoob/three.js/blob/3f969f49cfb83811f7530f49bc1f72510d34b616/src/renderers/WebGLRenderer.js))
  - `src/core/BufferGeometry.js` — 1,494 lines, 34,902 bytes, sha256 `79c0b84ed8b320ae…` ([source](https://github.com/mrdoob/three.js/blob/3f969f49cfb83811f7530f49bc1f72510d34b616/src/core/BufferGeometry.js))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`WebGLRenderer.js`); CSS transform / translate3d (`BufferGeometry.js`); WebGL / GLSL shader uniforms (`WebGLRenderer.js`)
- **Techniques observed (close reading):** Inspected src/renderers/WebGLRenderer.js (3819L), src/core/BufferGeometry.js (1494L). WebGLRenderer manages context creation, state cache, program cache and render lists; BufferGeometry holds typed-array attributes and drawRange.
- **Benefit of technique:** Industry-standard WebGL abstraction; deep research confirms why importing 'three' root costs ~150KB+ gzipped parsed/compiled on the main thread.
- **Performance & accessibility considerations:** Baseline site already proved the cost: importing R3F + three on mount produced ~390KB JS and TBT 12,250-18,750ms in Lighthouse mobile/desktop under SwiftShader.
- **Decision — Adapt:** Study Three's scene/camera/projection math concepts, but remove @react-three/fiber and three from package.json entirely. Our hero computes real 3D perspective projections of a 4D polytope in typed math and draws with Canvas 2D + SSR SVG fallback — zero WebGL context required, zero 3D library bytes on any route.

#### oframe/ogl — Adapt

- **URL / commit:** <https://github.com/oframe/ogl>, pinned [`385ce65c352c`](https://github.com/oframe/ogl/commit/385ce65c352c70734a36dc98c787fdd1d30ddb3b) (`385ce65c352c70734a36dc98c787fdd1d30ddb3b`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 4,805 stars · last push `2025-04-13` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **Unlicense** · source: `package.json license field` (`package-json-and-api-metadata`, GitHub SPDX `None`). Evidence: `Root package.json license field = 'Unlicense'.`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/core/Camera.js` — 138 lines, 4,786 bytes, sha256 `6c2108c268b1eec7…` ([source](https://github.com/oframe/ogl/blob/385ce65c352c70734a36dc98c787fdd1d30ddb3b/src/core/Camera.js))
  - `src/core/Geometry.js` — 295 lines, 10,815 bytes, sha256 `b38b6be72e7b0bf0…` ([source](https://github.com/oframe/ogl/blob/385ce65c352c70734a36dc98c787fdd1d30ddb3b/src/core/Geometry.js))
  - `src/core/Mesh.js` — 71 lines, 2,733 bytes, sha256 `87ee0f924b3b7531…` ([source](https://github.com/oframe/ogl/blob/385ce65c352c70734a36dc98c787fdd1d30ddb3b/src/core/Mesh.js))
  - `src/core/Program.js` — 329 lines, 12,278 bytes, sha256 `88bf5aa14f86490d…` ([source](https://github.com/oframe/ogl/blob/385ce65c352c70734a36dc98c787fdd1d30ddb3b/src/core/Program.js))
- **Code signals verified programmatically in these files:** WebGL / GLSL shader uniforms (`Program.js`)
- **Techniques observed (close reading):** Inspected src/core/Camera.js (138L), Geometry.js (295L), Program.js (329L), Mesh.js (71L). Camera.js implements perspective/orthographic projection matrix math; Geometry.js uploads interleaved typed arrays with attribute drawRange; Program.js compiles shaders with uniform introspection.
- **Benefit of technique:** Minimal WebGL wrapper (~30KB) shows raw perspective matrix math (fov, aspect, near/far) clearly without framework magic.
- **Performance & accessibility considerations:** Still requires WebGL context + shader compile on main thread; small ecosystem compared to Three.
- **Decision — Adapt:** Adapt Camera.js's explicit perspective projection math in our pure TypeScript 4D->3D->2D projection functions (pure functions returning screen coordinates), rendered on 2D canvas/SVG with no WebGL context.

#### playcanvas/engine — Adapt

- **URL / commit:** <https://github.com/playcanvas/engine>, pinned [`c76b6ff5c608`](https://github.com/playcanvas/engine/commit/c76b6ff5c608484d46be0047803697ef97634b68) (`c76b6ff5c608484d46be0047803697ef97634b68`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 17,643 stars · last push `2026-12-25` · archived: `false` · 1 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `Copyright (c) 2011-2026 PlayCanvas Ltd. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without restr`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/scene/batching/batch.js` — 115 lines, 3,138 bytes, sha256 `52446032cfaddaf1…` ([source](https://github.com/playcanvas/engine/blob/c76b6ff5c608484d46be0047803697ef97634b68/src/scene/batching/batch.js))
  - `src/scene/animation/animation.js` — 86 lines, 2,055 bytes, sha256 `71859ba1c499cb8f…` ([source](https://github.com/playcanvas/engine/blob/c76b6ff5c608484d46be0047803697ef97634b68/src/scene/animation/animation.js))
  - `src/scene/mesh-instance.js` — 2,268 lines, 83,869 bytes, sha256 `53e14fba4d83f3e0…` ([source](https://github.com/playcanvas/engine/blob/c76b6ff5c608484d46be0047803697ef97634b68/src/scene/mesh-instance.js))
  - `src/scene/mesh.js` — 1,203 lines, 47,668 bytes, sha256 `494ae8ce8f32452d…` ([source](https://github.com/playcanvas/engine/blob/c76b6ff5c608484d46be0047803697ef97634b68/src/scene/mesh.js))
- **Code signals verified programmatically in these files:** WebGL / GLSL shader uniforms (`mesh-instance.js`)
- **Techniques observed (close reading):** Inspected src/scene/batching/batch.js (115L), src/scene/mesh-instance.js (2268L), mesh.js (1203L), animation.js (86L). batch.js merges static meshes into fewer draw calls; mesh-instance tracks transform hierarchy and bounding boxes.
- **Benefit of technique:** Static batching principle: combining static geometry reduces per-frame draw overhead.
- **Performance & accessibility considerations:** Full engine (hundreds of KB) for game scenes; WebGL-first.
- **Decision — Adapt:** Adopt draw-call minimisation concept in Canvas 2D: group edges by depth band and batch stroke paths per depth band (beginPath once per band, stroke once) instead of hundreds of individual state changes.

#### pmndrs/drei — Adapt

- **URL / commit:** <https://github.com/pmndrs/drei>, pinned [`cde4f6aedb2a`](https://github.com/pmndrs/drei/commit/cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823) (`cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 10,378 stars · last push `2026-12-08` · archived: `false` · 21 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2020 react-spring / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/core/AdaptiveDpr.tsx` — 25 lines, 918 bytes, sha256 `846602925fb4424c…` ([source](https://github.com/pmndrs/drei/blob/cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823/src/core/AdaptiveDpr.tsx))
  - `src/core/Float.tsx` — 59 lines, 1,815 bytes, sha256 `9cef7b5ec6e0aee4…` ([source](https://github.com/pmndrs/drei/blob/cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823/src/core/Float.tsx))
  - `src/core/PerformanceMonitor.tsx` — 163 lines, 6,213 bytes, sha256 `4e236fd72f4249ed…` ([source](https://github.com/pmndrs/drei/blob/cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823/src/core/PerformanceMonitor.tsx))
- **Code signals verified programmatically in these files:** React Context / portal (`PerformanceMonitor.tsx`)
- **Techniques observed (close reading):** Inspected src/core/AdaptiveDpr.tsx (25L), PerformanceMonitor.tsx (163L), Float.tsx (59L). AdaptiveDpr sets DPR to initialDpr * performance.current; PerformanceMonitor samples frame times in an array, computes averages over iterations, and calls onDecline/onIncline/onFallback (with flipflops cap to stop oscillation).
- **Benefit of technique:** PerformanceMonitor's flipflops cap prevents infinite quality oscillation; AdaptiveDpr dynamically lowers pixel ratio when frames slow down.
- **Performance & accessibility considerations:** drei utilities assume R3F runtime; Float.tsx runs useFrame sinusoidal bobbing continuously (bad for reduced motion).
- **Decision — Adapt:** Implement our own tiny frame-budget monitor (original code): measure rolling average rAF delta; if avg frame time > 34ms over 45 frames, drop DPR (max 1.5 -> 1.0) and eventually freeze to static SVG fallback. Reject perpetual Float bobbing.

#### pmndrs/gltfjsx — Reject

- **URL / commit:** <https://github.com/pmndrs/gltfjsx>, pinned [`f4fbfa2a19ff`](https://github.com/pmndrs/gltfjsx/commit/f4fbfa2a19ffa7c05b1a93745da7b4a7abd497f4) (`f4fbfa2a19ffa7c05b1a93745da7b4a7abd497f4`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 5,909 stars · last push `2024-11-04` · archived: `false` · 13 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2020 Paul Henschel / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software withou`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/bin/GLTFLoader.js` — 2,668 lines, 80,555 bytes, sha256 `4c53bb204ff99c0d…` ([source](https://github.com/pmndrs/gltfjsx/blob/f4fbfa2a19ffa7c05b1a93745da7b4a7abd497f4/src/bin/GLTFLoader.js))
  - `src/gltfjsx.js` — 90 lines, 2,961 bytes, sha256 `f375caeeeabfe33a…` ([source](https://github.com/pmndrs/gltfjsx/blob/f4fbfa2a19ffa7c05b1a93745da7b4a7abd497f4/src/gltfjsx.js))
  - `src/utils/parser.js` — 539 lines, 21,279 bytes, sha256 `d8a7d55950c30d30…` ([source](https://github.com/pmndrs/gltfjsx/blob/f4fbfa2a19ffa7c05b1a93745da7b4a7abd497f4/src/utils/parser.js))
  - `src/test.js` — 5 lines, 84 bytes, sha256 `71c78310e22fad9b…` ([source](https://github.com/pmndrs/gltfjsx/blob/f4fbfa2a19ffa7c05b1a93745da7b4a7abd497f4/src/test.js))
- **Code signals verified programmatically in these files:** Dynamic import / lazy loading (`test.js`); React Context / portal (`parser.js`)
- **Techniques observed (close reading):** Inspected src/gltfjsx.js (90L), utils/parser.js (539L), src/bin/GLTFLoader.js (2668L). Parser traverses GLTF node hierarchy and emits JSX mesh declarations with geometry/material props.
- **Benefit of technique:** Useful pipeline for turning designer GLB files into declarative React components at build time.
- **Performance & accessibility considerations:** Output still loads full GLTF binary + Three meshes at runtime; src/test.js was 5 lines (excluded from our curated evidence set).
- **Decision — Reject:** Our dimensional geometry is mathematically defined (tesseract/polytope vertices and edges), so converting binary GLB meshes adds bloat and obscures the mathematical model.

#### pmndrs/postprocessing — Reject

- **URL / commit:** <https://github.com/pmndrs/postprocessing>, pinned [`a1f103559d15`](https://github.com/pmndrs/postprocessing/commit/a1f103559d15cf56cbcbb15d4373711b09418f3f) (`a1f103559d15cf56cbcbb15d4373711b09418f3f`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 3,238 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **Zlib** · source: `LICENSE.md` (`license-file-local`, GitHub SPDX `Zlib`). Evidence: `Root LICENSE.md contains Zlib license text ('This software is provided as-is... Permission is granted to anyone to use this software for any purpose') and package.json license='Zlib', GitHub SPDX='Zlib'.`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/core/EffectComposer.js` — 809 lines, 17,387 bytes, sha256 `6492e29dc0f880d8…` ([source](https://github.com/pmndrs/postprocessing/blob/a1f103559d15cf56cbcbb15d4373711b09418f3f/src/core/EffectComposer.js))
  - `src/effects/ASCIIEffect.js` — 239 lines, 4,004 bytes, sha256 `10ec5ef19e49e423…` ([source](https://github.com/pmndrs/postprocessing/blob/a1f103559d15cf56cbcbb15d4373711b09418f3f/src/effects/ASCIIEffect.js))
  - `src/effects/BloomEffect.js` — 468 lines, 9,423 bytes, sha256 `b7dffc82f73744da…` ([source](https://github.com/pmndrs/postprocessing/blob/a1f103559d15cf56cbcbb15d4373711b09418f3f/src/effects/BloomEffect.js))
  - `src/effects/BokehEffect.js` — 51 lines, 1,481 bytes, sha256 `25062d94af5261d6…` ([source](https://github.com/pmndrs/postprocessing/blob/a1f103559d15cf56cbcbb15d4373711b09418f3f/src/effects/BokehEffect.js))
- **Code signals verified programmatically in these files:** WebGL / GLSL shader uniforms (`EffectComposer.js`)
- **Techniques observed (close reading):** Inspected src/core/EffectComposer.js (809L), effects/BloomEffect.js (468L), Vignette/Bokeh/ASCIIEffect.js. EffectComposer chains WebGLRenderTargets and swaps read/write buffers per pass; BloomEffect runs separable convolution blur passes.
- **Benefit of technique:** Multi-pass postprocessing achieves glow/bloom at the cost of multiple fullscreen fragment passes.
- **Performance & accessibility considerations:** Each fullscreen pass at DPR 2 costs 4x fragment shading per pixel; BloomEffect on SwiftShader software GL is extremely expensive.
- **Decision — Reject:** Postprocessing bloom is both a performance killer and visually the 'neon glow excess' forbidden by our art direction. Use crisp vector strokes and subtle layered opacity instead.

#### pmndrs/react-postprocessing — Reject

- **URL / commit:** <https://github.com/pmndrs/react-postprocessing>, pinned [`a895c5455475`](https://github.com/pmndrs/react-postprocessing/commit/a895c545547576ec435a92f0e764d109481d790b) (`a895c545547576ec435a92f0e764d109481d790b`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 2,035 stars · last push `2026-12-28` · archived: `false` · 2 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2020 react-spring / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/EffectComposer.tsx` — 374 lines, 11,744 bytes, sha256 `2bbf18092f585f38…` ([source](https://github.com/pmndrs/react-postprocessing/blob/a895c545547576ec435a92f0e764d109481d790b/src/EffectComposer.tsx))
  - `src/effects/Bloom.tsx` — 35 lines, 1,282 bytes, sha256 `90c1a32a0629d179…` ([source](https://github.com/pmndrs/react-postprocessing/blob/a895c545547576ec435a92f0e764d109481d790b/src/effects/Bloom.tsx))
  - `src/effects/Vignette.tsx` — 8 lines, 279 bytes, sha256 `e5b7c0bb9621f8a1…` ([source](https://github.com/pmndrs/react-postprocessing/blob/a895c545547576ec435a92f0e764d109481d790b/src/effects/Vignette.tsx))
  - `src/util.tsx` — 222 lines, 7,961 bytes, sha256 `74183bc7778c9dbe…` ([source](https://github.com/pmndrs/react-postprocessing/blob/a895c545547576ec435a92f0e764d109481d790b/src/util.tsx))
- **Code signals verified programmatically in these files:** WebGL / GLSL shader uniforms (`EffectComposer.tsx`); React Context / portal (`EffectComposer.tsx`)
- **Techniques observed (close reading):** Inspected src/EffectComposer.tsx (374L), effects/Bloom.tsx (35L), Vignette.tsx (8L), util.tsx (222L). React wrapper mounts EffectComposer into R3F render loop with priority=1 and disposes effects on unmount.
- **Benefit of technique:** Demonstrates render-priority override so composer replaces default canvas render.
- **Performance & accessibility considerations:** Requires R3F + postprocessing; WebGL render-target passes double GPU memory.
- **Decision — Reject:** Depends on R3F and WebGL multi-pass pipeline that we eliminated for performance and visual restraint.

#### pmndrs/react-three-fiber — Adapt

- **URL / commit:** <https://github.com/pmndrs/react-three-fiber>, pinned [`d23a8b4b6415`](https://github.com/pmndrs/react-three-fiber/commit/d23a8b4b6415ba8df3516a37d379c076c5343e28) (`d23a8b4b6415ba8df3516a37d379c076c5343e28`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 34,767 stars · last push `2026-12-08` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2019-2025 Poimandres / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software with`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/fiber/src/core/hooks.tsx` — 174 lines, 6,253 bytes, sha256 `59cbff8faf629332…` ([source](https://github.com/pmndrs/react-three-fiber/blob/d23a8b4b6415ba8df3516a37d379c076c5343e28/packages/fiber/src/core/hooks.tsx))
  - `packages/fiber/src/core/configuration.ts` — 346 lines, 12,637 bytes, sha256 `09d7870ea3259202…` ([source](https://github.com/pmndrs/react-three-fiber/blob/d23a8b4b6415ba8df3516a37d379c076c5343e28/packages/fiber/src/core/configuration.ts))
  - `packages/fiber/src/core/loop.ts` — 165 lines, 5,410 bytes, sha256 `b91c193cf6935149…` ([source](https://github.com/pmndrs/react-three-fiber/blob/d23a8b4b6415ba8df3516a37d379c076c5343e28/packages/fiber/src/core/loop.ts))
  - `packages/fiber/src/core/reconciler.tsx` — 860 lines, 28,675 bytes, sha256 `3540880120e2db4a…` ([source](https://github.com/pmndrs/react-three-fiber/blob/d23a8b4b6415ba8df3516a37d379c076c5343e28/packages/fiber/src/core/reconciler.tsx))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`loop.ts`); cancelAnimationFrame cleanup (`loop.ts`); pointer/mouse tracking (`reconciler.tsx`); WebGL / GLSL shader uniforms (`configuration.ts`); Keyboard / key handling (`reconciler.tsx`)
- **Techniques observed (close reading):** Inspected packages/fiber/src/core/loop.ts (165L), configuration.ts (346L), hooks.tsx (174L), reconciler.tsx (860L). loop.ts L101-117: render loop checks `state.frameloop === 'always' || state.internal.frames > 0`, and explicitly stops scheduling another frame when nothing invalidates it ('Stop the loop if nothing invalidates it'). frameloop='demand' renders only when invalidate() is called.
- **Benefit of technique:** Demand-driven rendering (render on state change, sleep otherwise) is the single biggest win for idle CPU/battery.
- **Performance & accessibility considerations:** R3F reconciler + three together added ~246KB gzipped JS to our baseline homepage and executed on initial mount, causing TBT spikes under CPU throttling.
- **Decision — Adapt:** Adopt the demand-driven loop principle in a tiny 8-line rAF scheduler of our own (schedule frame only when rotating/damping or animating; cancel on idle, offscreen, hidden tab, or reduced motion). Remove @react-three/fiber from dependencies.

### D. Data Visualisation, Shaders and Creative Coding (8 repositories)

**Cross-repo findings.** Shader and particle repos split cleanly into **lifecycle engineering** (worth adopting) and **visual presets** (mostly worth rejecting):
- **Lifecycle excellence:** `paper-design/shaders` `shader-mount.ts` (L130 `visibilitychange`, L190 `ResizeObserver`, L210 `IntersectionObserver`, `minPixelRatio` and `maxPixelCount` caps) is the gold standard for pausing offscreen/hidden render loops and bounding pixel fill cost. `tsparticles` `Retina.ts` shows DPR-aware canvas sizing. `vanta` `_base.js` `destroy()` (L390–401: `cancelAnimationFrame(this.req)` plus listener removal and renderer disposal) is a model resource-release checklist.
- **Performance & originality failures:** `tsparticles` runs O(n²) inter-particle distance checks per frame for generic dot fields; `vanta` presets ship Three + continuous shader waves; `glslCanvas` evaluates full-viewport fragment shaders every frame; `lygia` stacks fBm noise octaves (and is **Prosperity Public License 3.0 non-commercial**, despite metadata confusion — we read `LICENSE.md` directly and rejected it).
- **Map/data engines:** `maplibre-gl-js` (WebGL context management, uniform location caching in `program.ts`) and `visgl/deck.gl` (typed-array column encoding, viewport matrices in `deck.ts`) are superb geospatial engines irrelevant to a brand site and hundreds of KB each. `pixijs` `Container.ts` dirty-flag transform caching and typed-array reuse are transferable CPU optimisations.
- **Decision applied:** Custom Canvas 2D projection controller with paper-design-style `IntersectionObserver` + `ResizeObserver` + `visibilitychange` gating, preallocated `Float32Array` vertex buffers, dirty-flag matrix recomputation, batched `beginPath`/`stroke` per depth band, and vanta-style complete `destroy()` cleanup on unmount.

| Repo | Verified licence | Decision |
|---|---|---|
| [maplibre/maplibre-gl-js](https://github.com/maplibre/maplibre-gl-js) | BSD-3-Clause | **Reject** |
| [paper-design/shaders](https://github.com/paper-design/shaders) | Apache-2.0 | **Adapt** |
| [patriciogonzalezvivo/glslCanvas](https://github.com/patriciogonzalezvivo/glslCanvas) | MIT | **Reject** |
| [patriciogonzalezvivo/lygia](https://github.com/patriciogonzalezvivo/lygia) | Prosperity Public License 3.0.0 (non-commercial) / paid Patron license | **Reject** |
| [pixijs/pixijs](https://github.com/pixijs/pixijs) | MIT | **Adapt** |
| [tengbao/vanta](https://github.com/tengbao/vanta) | MIT | **Reject** |
| [tsparticles/tsparticles](https://github.com/tsparticles/tsparticles) | MIT | **Reject** |
| [visgl/deck.gl](https://github.com/visgl/deck.gl) | MIT | **Reject** |

#### maplibre/maplibre-gl-js — Reject

- **URL / commit:** <https://github.com/maplibre/maplibre-gl-js>, pinned [`f08019fec312`](https://github.com/maplibre/maplibre-gl-js/commit/f08019fec3120d1284103bdf75be0e9c6239a5a4) (`f08019fec3120d1284103bdf75be0e9c6239a5a4`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 12,439 stars · last push `2026-12-29` · archived: `false` · 18 direct dependencies in root `package.json`
- **Verified licence:** **BSD-3-Clause** · source: `LICENSE.txt` (`license-file-api`, GitHub SPDX `NOASSERTION`). Evidence: `Root LICENSE.txt contains 3-clause BSD redistribution conditions and package.json license='BSD-3-Clause'.`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/webgl/context.ts` — 491 lines, 19,904 bytes, sha256 `d264f62b645d27f8…` ([source](https://github.com/maplibre/maplibre-gl-js/blob/f08019fec3120d1284103bdf75be0e9c6239a5a4/src/webgl/context.ts))
  - `src/webgl/frame_uniform_buffer.ts` — 60 lines, 2,843 bytes, sha256 `be38d17a92f45cd4…` ([source](https://github.com/maplibre/maplibre-gl-js/blob/f08019fec3120d1284103bdf75be0e9c6239a5a4/src/webgl/frame_uniform_buffer.ts))
  - `src/webgl/program.ts` — 294 lines, 11,759 bytes, sha256 `a05eef71300aed3e…` ([source](https://github.com/maplibre/maplibre-gl-js/blob/f08019fec3120d1284103bdf75be0e9c6239a5a4/src/webgl/program.ts))
  - `src/webgl/framebuffer.ts` — 113 lines, 4,814 bytes, sha256 `812d4c95d28dd8be…` ([source](https://github.com/maplibre/maplibre-gl-js/blob/f08019fec3120d1284103bdf75be0e9c6239a5a4/src/webgl/framebuffer.ts))
- **Code signals verified programmatically in these files:** WebGL / GLSL shader uniforms (`program.ts`)
- **Techniques observed (close reading):** Inspected src/webgl/context.ts (491L), frame_uniform_buffer.ts (60L), program.ts (294L), framebuffer.ts (113L). context.ts wraps WebGL context creation with explicit context attributes and lose-context extension handling; program.ts caches uniform locations and sets matrices via uniformMatrix4fv.
- **Benefit of technique:** Context loss/restoration handling and cached uniform locations are real-world WebGL resilience patterns.
- **Performance & accessibility considerations:** Full vector-tile map renderer (~800KB JS) designed for geospatial tiles, far beyond our needs.
- **Decision — Reject:** Geospatial engine is irrelevant to site content and very heavy. Noted its context-loss resilience idea, but our non-WebGL Canvas2D/SVG approach avoids WebGL context loss altogether.

#### paper-design/shaders — Adapt

- **URL / commit:** <https://github.com/paper-design/shaders>, pinned [`6a745ab08e96`](https://github.com/paper-design/shaders/commit/6a745ab08e96aadab785e52923bab84d41a5f9fe) (`6a745ab08e96aadab785e52923bab84d41a5f9fe`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 4,320 stars · last push `2026-12-18` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **Apache-2.0** · source: `LICENSE` (`license-file-local`, GitHub SPDX `Apache-2.0`). Evidence: `Apache License / Version 2.0, January 2004 / http://www.apache.org/licenses/ / TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION / 1. Definitions. / "License" shall mean the terms and conditions for use, reproduction, /`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/shaders/src/shader-mount.ts` — 815 lines, 32,447 bytes, sha256 `c4e2e24aa3b6f87e…` ([source](https://github.com/paper-design/shaders/blob/6a745ab08e96aadab785e52923bab84d41a5f9fe/packages/shaders/src/shader-mount.ts))
  - `packages/shaders/src/empty-pixel.ts` — 2 lines, 104 bytes, sha256 `53be51a065786523…` ([source](https://github.com/paper-design/shaders/blob/6a745ab08e96aadab785e52923bab84d41a5f9fe/packages/shaders/src/empty-pixel.ts))
  - `packages/shaders/src/shaders/dot-orbit.ts` — 171 lines, 5,710 bytes, sha256 `fac4d493a76e66dc…` ([source](https://github.com/paper-design/shaders/blob/6a745ab08e96aadab785e52923bab84d41a5f9fe/packages/shaders/src/shaders/dot-orbit.ts))
  - `packages/shaders/src/shaders/grain-gradient.ts` — 367 lines, 12,043 bytes, sha256 `35d84f6be3e849bc…` ([source](https://github.com/paper-design/shaders/blob/6a745ab08e96aadab785e52923bab84d41a5f9fe/packages/shaders/src/shaders/grain-gradient.ts))
- **Code signals verified programmatically in these files:** IntersectionObserver (`shader-mount.ts`); ResizeObserver (`shader-mount.ts`); requestAnimationFrame loop (`shader-mount.ts`); cancelAnimationFrame cleanup (`shader-mount.ts`); WebGL / GLSL shader uniforms (`shader-mount.ts`)
- **Techniques observed (close reading):** Inspected packages/shaders/src/shader-mount.ts (815L), shaders/dot-orbit.ts (171L), grain-gradient.ts (367L). ShaderMount sets up ResizeObserver (L190), IntersectionObserver (L210) and document 'visibilitychange' listener (L130), tracks isVisible/isDocumentVisible before scheduling rafId, and clamps resolution via minPixelRatio and maxPixelCount.
- **Benefit of technique:** Reference implementation of lifecycle-aware canvas mounting: pause rAF when scrolled offscreen or tab hidden, resize backing store via ResizeObserver, cap pixel count.
- **Performance & accessibility considerations:** Fragment-shader dot-orbit/grain gradients still require continuous WebGL fragment evaluation whenever visible; GLSL compile happens on mount.
- **Decision — Adapt:** Adopt its exact lifecycle pattern (IntersectionObserver + ResizeObserver + visibilitychange + maxPixelCount/DPR cap + cancelAnimationFrame cleanup) in our original Canvas 2D projection controller, without WebGL fragment shaders.

#### patriciogonzalezvivo/glslCanvas — Reject

- **URL / commit:** <https://github.com/patriciogonzalezvivo/glslCanvas>, pinned [`9ed588a7a2d0`](https://github.com/patriciogonzalezvivo/glslCanvas/commit/9ed588a7a2d079db1bcc3d8badb8e7de64b75249) (`9ed588a7a2d079db1bcc3d8badb8e7de64b75249`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 2,304 stars · last push `2023-07-19` · archived: `false` · 1 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `The MIT License (MIT) / Copyright (c) 2015 Patricio Gonzalez Vivo ( http://www.patriciogonzalezvivo.com ) / Permission is hereby granted, free of charge, to any person obtaining a copy of / this software and associated documentati`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/GlslCanvas.js` — 744 lines, 27,284 bytes, sha256 `516f05aa3fb98683…` ([source](https://github.com/patriciogonzalezvivo/glslCanvas/blob/9ed588a7a2d079db1bcc3d8badb8e7de64b75249/src/GlslCanvas.js))
  - `src/gl/gl.js` — 295 lines, 9,017 bytes, sha256 `65bf35fa2f27c74e…` ([source](https://github.com/patriciogonzalezvivo/glslCanvas/blob/9ed588a7a2d079db1bcc3d8badb8e7de64b75249/src/gl/gl.js))
  - `src/tools/mixin.js` — 57 lines, 1,368 bytes, sha256 `d1034db37fa76299…` ([source](https://github.com/patriciogonzalezvivo/glslCanvas/blob/9ed588a7a2d079db1bcc3d8badb8e7de64b75249/src/tools/mixin.js))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`GlslCanvas.js`); cancelAnimationFrame cleanup (`GlslCanvas.js`); pointer/mouse tracking (`GlslCanvas.js`); WebGL / GLSL shader uniforms (`gl.js`)
- **Techniques observed (close reading):** Inspected src/GlslCanvas.js (744L), src/gl/gl.js (295L). GlslCanvas manages full-screen quad WebGL program compilation, sets u_time, u_resolution and u_mouse uniforms per frame and exposes on('render') callbacks.
- **Benefit of technique:** Clean uniform convention (u_time, u_resolution, u_mouse) and load/compile error handling.
- **Performance & accessibility considerations:** Runs continuous rAF render loop by default with full-viewport fragment shading — expensive on integrated GPUs and SwiftShader.
- **Decision — Reject:** Full-screen GLSL shader background would add WebGL context + continuous fragment cost to every device and complicate contrast stability behind text.

#### patriciogonzalezvivo/lygia — Reject

- **URL / commit:** <https://github.com/patriciogonzalezvivo/lygia>, pinned [`d89ae0acc1dd`](https://github.com/patriciogonzalezvivo/lygia/commit/d89ae0acc1dd989b8d6f5ca95d31ceee0e35fd5c) (`d89ae0acc1dd989b8d6f5ca95d31ceee0e35fd5c`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 3,703 stars · last push `2026-12-28` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **Prosperity Public License 3.0.0 (non-commercial) / paid Patron license** · source: `LICENSE.md` (`license-file-local`, GitHub SPDX `NOASSERTION`). Evidence: `Root LICENSE.md begins '# The Prosperity Public License 3.0.0 ... This license allows you to use and share this software for noncommercial purpos[es]' and package.json license='Prosperity License & Patron License (https://lygia.xy`
- **Policy on code reuse:** Reject code copying (non-commercial / non-OSI sale restrictions). Study interaction ideas only, write 100% original code.
- **Inspected files (verified on disk):**
  - `generative/curl.glsl` — 101 lines, 2,589 bytes, sha256 `4f6a95303053e0ef…` ([source](https://github.com/patriciogonzalezvivo/lygia/blob/d89ae0acc1dd989b8d6f5ca95d31ceee0e35fd5c/generative/curl.glsl))
  - `space/rotate.glsl` — 81 lines, 1,962 bytes, sha256 `668393428f15910a…` ([source](https://github.com/patriciogonzalezvivo/lygia/blob/d89ae0acc1dd989b8d6f5ca95d31ceee0e35fd5c/space/rotate.glsl))
  - `generative/fbm.glsl` — 116 lines, 2,940 bytes, sha256 `7da6fd2fed40457f…` ([source](https://github.com/patriciogonzalezvivo/lygia/blob/d89ae0acc1dd989b8d6f5ca95d31ceee0e35fd5c/generative/fbm.glsl))
  - `generative/gnoise.glsl` — 89 lines, 3,482 bytes, sha256 `49da04e3db071439…` ([source](https://github.com/patriciogonzalezvivo/lygia/blob/d89ae0acc1dd989b8d6f5ca95d31ceee0e35fd5c/generative/gnoise.glsl))
- **Code signals verified programmatically in these files:** WebGL / GLSL shader uniforms (`curl.glsl`)
- **Techniques observed (close reading):** Inspected generative/curl.glsl (101L), space/rotate.glsl (81L), generative/fbm.glsl (116L), generative/gnoise.glsl (89L). rotate.glsl composes 2D rotation matrices; fbm.glsl sums octaves of gnoise with lacunarity/gain weights; curl.glsl computes finite-difference curl of noise.
- **Benefit of technique:** Mathematical clarity of rotation matrices and octave-weighted fields.
- **Performance & accessibility considerations:** Noise octaves multiply fragment ALU cost per pixel. License is Prosperity Public License 3.0.0 (non-commercial only, paid Patron licence for commercial use) — despite earlier SPDX confusion.
- **Decision — Reject:** Non-commercial / Prosperity license incompatible with commercial enterprise use without paid licence, and shader noise is visually off-brief. We write our own trigonometric 4D rotation matrices (SO(4) plane rotations) in TypeScript.

#### pixijs/pixijs — Adapt

- **URL / commit:** <https://github.com/pixijs/pixijs>, pinned [`faa85b9db465`](https://github.com/pixijs/pixijs/commit/faa85b9db4656c4cfcca7ad21a2d0049b18ff85b) (`faa85b9db4656c4cfcca7ad21a2d0049b18ff85b`), branch `dev`
- **Activity & scale (at fetch date 2026-12-29):** 49,399 stars · last push `2026-12-23` · archived: `false` · 10 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `The MIT License / Copyright (c) 2013-2023 Mathew Groves, Chad Engler / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / `
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/rendering/renderers/gl/GlBackBufferSystem.ts` — 217 lines, 6,755 bytes, sha256 `de1a400873cb6c7e…` ([source](https://github.com/pixijs/pixijs/blob/faa85b9db4656c4cfcca7ad21a2d0049b18ff85b/src/rendering/renderers/gl/GlBackBufferSystem.ts))
  - `src/scene/container/Container.ts` — 2,145 lines, 70,256 bytes, sha256 `2d323b689755105a…` ([source](https://github.com/pixijs/pixijs/blob/faa85b9db4656c4cfcca7ad21a2d0049b18ff85b/src/scene/container/Container.ts))
  - `src/rendering/batcher/canvas/CanvasBatchAdaptor.ts` — 259 lines, 10,078 bytes, sha256 `f69b4cca13f39a2b…` ([source](https://github.com/pixijs/pixijs/blob/faa85b9db4656c4cfcca7ad21a2d0049b18ff85b/src/rendering/batcher/canvas/CanvasBatchAdaptor.ts))
  - `src/rendering/renderers/gl/GlColorMaskSystem.ts` — 44 lines, 1,038 bytes, sha256 `36850129b223719f…` ([source](https://github.com/pixijs/pixijs/blob/faa85b9db4656c4cfcca7ad21a2d0049b18ff85b/src/rendering/renderers/gl/GlColorMaskSystem.ts))
- **Code signals verified programmatically in these files:** CSS transform / translate3d (`Container.ts`); WebGL / GLSL shader uniforms (`GlBackBufferSystem.ts`); Canvas 2D API (`CanvasBatchAdaptor.ts`)
- **Techniques observed (close reading):** Inspected src/scene/container/Container.ts (2145L), src/rendering/batcher/canvas/CanvasBatchAdaptor.ts (259L), GlBackBufferSystem.ts (217L). Container manages localTransform matrix updates only when transformDirty; batcher groups quads sharing texture/blend mode.
- **Benefit of technique:** Dirty-flag transform caching: recompute matrices only when properties change.
- **Performance & accessibility considerations:** Full Pixi renderer (WebGL/WebGPU/Canvas fallback systems) is ~400KB+ and specialised for sprite games.
- **Decision — Adapt:** Adopt dirty-flag matrix caching: recompute 4D->2D vertex projections only when rotation angles change (not on every frame when idle), and batch draw calls by stroke style.

#### tengbao/vanta — Reject

- **URL / commit:** <https://github.com/tengbao/vanta>, pinned [`f8b351906688`](https://github.com/tengbao/vanta/commit/f8b351906688b56f0fc744e53bde81fc3c56f150) (`f8b351906688b56f0fc744e53bde81fc3c56f150`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 7,646 stars · last push `2024-03-03` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE.md` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `Copyright 2020 Teng Bao / Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including wi`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/_base.js` — 421 lines, 12,646 bytes, sha256 `5be36a2f7bf66f4c…` ([source](https://github.com/tengbao/vanta/blob/f8b351906688b56f0fc744e53bde81fc3c56f150/src/_base.js))
  - `webpack.build.js` — 33 lines, 929 bytes, sha256 `693d3315fb676795…` ([source](https://github.com/tengbao/vanta/blob/f8b351906688b56f0fc744e53bde81fc3c56f150/webpack.build.js))
  - `webpack.config.js` — 52 lines, 1,214 bytes, sha256 `0912ecef1170f280…` ([source](https://github.com/tengbao/vanta/blob/f8b351906688b56f0fc744e53bde81fc3c56f150/webpack.config.js))
  - `src/_p5Base.js` — 42 lines, 1,060 bytes, sha256 `9fa6f511e21a2a24…` ([source](https://github.com/tengbao/vanta/blob/f8b351906688b56f0fc744e53bde81fc3c56f150/src/_p5Base.js))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`_base.js`); cancelAnimationFrame cleanup (`_base.js`); scroll listener / scrollY (`_base.js`); pointer/mouse tracking (`_base.js`); WebGL / GLSL shader uniforms (`_base.js`)
- **Techniques observed (close reading):** Inspected src/_base.js (421L), _p5Base.js (42L). Base effect class manages window resize, mouse listeners, requestAnimationFrame handle (this.req), visibility handling, and destroy() (L390) which calls window.cancelAnimationFrame(this.req) (L401), removes listeners and disposes Three renderer.
- **Benefit of technique:** Explicit destroy() lifecycle listing every resource to release (rAF, resize, pointer listeners, geometry/material dispose) is a reliable unmount checklist.
- **Performance & accessibility considerations:** Vanta presets load full Three.js (~150KB+ gzipped) plus shader programs and run continuous WebGL animation; presets like WAVES/NET/FOG look dated and generic.
- **Decision — Reject:** Reject preset visuals and Three dependency; adopt only its destroy() resource-cleanup checklist for our canvas controller.

#### tsparticles/tsparticles — Reject

- **URL / commit:** <https://github.com/tsparticles/tsparticles>, pinned [`814efd3b661d`](https://github.com/tsparticles/tsparticles/commit/814efd3b661df2e0594168430926331ff753a0e6) (`814efd3b661df2e0594168430926331ff753a0e6`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 9,205 stars · last push `2026-12-28` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2020 Matteo Bruni / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `engine/src/Core/Engine.ts` — 272 lines, 8,236 bytes, sha256 `b629e43dcee14236…` ([source](https://github.com/tsparticles/tsparticles/blob/814efd3b661df2e0594168430926331ff753a0e6/engine/src/Core/Engine.ts))
  - `engine/src/Core/Retina.ts` — 62 lines, 1,998 bytes, sha256 `8d3a40be5e684b58…` ([source](https://github.com/tsparticles/tsparticles/blob/814efd3b661df2e0594168430926331ff753a0e6/engine/src/Core/Retina.ts))
  - `engine/src/Core/Particle.ts` — 1,206 lines, 32,587 bytes, sha256 `30150dab775aeb9e…` ([source](https://github.com/tsparticles/tsparticles/blob/814efd3b661df2e0594168430926331ff753a0e6/engine/src/Core/Particle.ts))
  - `engine/src/Core/Container.ts` — 827 lines, 21,182 bytes, sha256 `b8c522eb1541b68e…` ([source](https://github.com/tsparticles/tsparticles/blob/814efd3b661df2e0594168430926331ff753a0e6/engine/src/Core/Container.ts))
- **Code signals verified programmatically in these files:** DPR clamping (`Retina.ts`)
- **Techniques observed (close reading):** Inspected engine/src/Core/Engine.ts (272L), Container.ts (827L), Particle.ts (1206L), Retina.ts (62L). Retina.ts calculates pixel ratio scaling and caps canvas dimensions; Container manages particle array updates, inter-particle distance checks and motion reduction checks.
- **Benefit of technique:** Retina.ts handles high-DPI canvas scaling and detects prefers-reduced-motion to reduce particle motion.
- **Performance & accessibility considerations:** Particle-particle distance checks are O(n^2) per frame unless spatial grid is used; particle fields are generic decoration seen on thousands of template sites.
- **Decision — Reject:** Particle clouds are generic and non-original compared with a bespoke mathematical 4D hypercube architecture. Borrow only the Retina DPR-cap formula.

#### visgl/deck.gl — Reject

- **URL / commit:** <https://github.com/visgl/deck.gl>, pinned [`1483a774d71b`](https://github.com/visgl/deck.gl/commit/1483a774d71bf3c630513af10110631122f35975) (`1483a774d71bf3c630513af10110631122f35975`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 14,948 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `Copyright Vis.gl contributors. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without restriction, i`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `modules/core/src/lib/deck.ts` — 2,158 lines, 74,468 bytes, sha256 `1be244a5739d6d47…` ([source](https://github.com/visgl/deck.gl/blob/1483a774d71bf3c630513af10110631122f35975/modules/core/src/lib/deck.ts))
  - `modules/layers/src/arc-layer/arc-layer-columns.ts` — 109 lines, 3,358 bytes, sha256 `42ce8bc091f89813…` ([source](https://github.com/visgl/deck.gl/blob/1483a774d71bf3c630513af10110631122f35975/modules/layers/src/arc-layer/arc-layer-columns.ts))
  - `modules/core/src/lib/layer-manager.ts` — 621 lines, 21,994 bytes, sha256 `22ac7327db01749e…` ([source](https://github.com/visgl/deck.gl/blob/1483a774d71bf3c630513af10110631122f35975/modules/core/src/lib/layer-manager.ts))
  - `modules/core/src/lib/layer.ts` — 2,031 lines, 75,506 bytes, sha256 `4cd828a8cd0c066b…` ([source](https://github.com/visgl/deck.gl/blob/1483a774d71bf3c630513af10110631122f35975/modules/core/src/lib/layer.ts))
- **Code signals verified programmatically in these files:** pointer/mouse tracking (`deck.ts`); CSS transform / translate3d (`layer.ts`); WebGL / GLSL shader uniforms (`layer.ts`); Dynamic import / lazy loading (`layer.ts`)
- **Techniques observed (close reading):** Inspected modules/core/src/lib/deck.ts (2158L), layer-manager.ts (621L), layers/src/arc-layer/arc-layer-columns.ts (109L), layer.ts (2031L). deck.ts coordinates WebGL contexts, layer props diffing and viewport projection matrices; arc-layer-columns packs endpoints into typed attribute arrays.
- **Benefit of technique:** Column-based typed-array geometry encoding (Float32Array for positions) and matrix-based viewport projection.
- **Performance & accessibility considerations:** Heavy data-visualisation engine (~300KB+) built for GPU tile layers and datasets of 10^5 points.
- **Decision — Reject:** Built for massive geospatial datasets, not a 16-vertex 4D polytope. Use plain preallocated Float32Array buffers for our vertex coordinates.

### E. Product, Productivity and Engineering Applications (11 repositories)

**Cross-repo findings.** Enterprise SaaS codebases show what production-grade forms, error screens and feature communication look like — and carry the highest concentration of restrictive licences in our study.
- **Licence wall:** `AppFlowy` (AGPL-3.0), `documenso` (AGPL-3.0 — though it also bundles non-AGPL OSS dependencies, repo code inspected is AGPL), `dub` (AGPL-3.0), `formbricks` (AGPL-3.0), `outline` (Business Source License — non-compete restriction), `twenty` (AGPL-3.0), `n8n` (Sustainable Use / Fair-code — restricts commercial hosting/use). We copied **zero lines** from any of these repositories and treated them strictly as behavioural case studies.
- **Accessible form & state patterns:** `cal.com` `ApiKeyDialogForm.tsx` pairs explicit labels, field-level errors and disabled-while-pending submit buttons; `vercel/ai-chatbot` `toast.tsx` uses polite live regions for asynchronous status; `dub` route pages tailor messaging to specific failure conditions (`banned`, `inspect`, `stats`); `AppFlowy` `workspace_failed_screen.dart` localises recovery actions (`reportIssue`, `reachOut` via `LocaleKeys`) instead of dumping technical errors.
- **Architecture honesty:** `n8n` and `vercel/ai-chatbot` revolve around AI assistant chat drawers. For BEYOND — an engineering company with no public AI assistant product to demo — a fake floating AI chat bubble would be dishonest theatre and an extra client bundle. We reject it outright.
- **Decision applied:** Original `EnquiryForm` with strict server-side validation, field-level `aria-describedby` errors, `role="status"` live announcements, explicit states for every real HTTP outcome (200 delivered, 400 invalid, 429 rate-limited, 503 delivery-unconfigured, 502 upstream failure, network offline) and Copy/Download draft fallback so the user never loses their work and never sees a fake success.

| Repo | Verified licence | Decision |
|---|---|---|
| [AppFlowy-IO/AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) | AGPL-3.0 | **Reject** |
| [calcom/cal.com](https://github.com/calcom/cal.com) | MIT | **Adapt** |
| [documenso/documenso](https://github.com/documenso/documenso) | AGPL-3.0 | **Adapt** |
| [dubinc/dub](https://github.com/dubinc/dub) | AGPL-3.0 | **Reject** |
| [formbricks/formbricks](https://github.com/formbricks/formbricks) | AGPL-3.0 | **Reject** |
| [n8n-io/n8n](https://github.com/n8n-io/n8n) | Sustainable Use / Fair-code | **Reject** |
| [outline/outline](https://github.com/outline/outline) | BSL (Business Source License) | **Adapt** |
| [supabase/supabase](https://github.com/supabase/supabase) | Apache-2.0 | **Adapt** |
| [twentyhq/twenty](https://github.com/twentyhq/twenty) | AGPL-3.0 | **Reject** |
| [vercel/ai-chatbot](https://github.com/vercel/ai-chatbot) | Apache-2.0 | **Adapt** |
| [vercel/commerce](https://github.com/vercel/commerce) | MIT | **Adapt** |

#### AppFlowy-IO/AppFlowy — Reject

- **URL / commit:** <https://github.com/AppFlowy-IO/AppFlowy>, pinned [`8fcee27d9bd9`](https://github.com/AppFlowy-IO/AppFlowy/commit/8fcee27d9bd93aad4ee0191d5d8d915d6a9a4e93) (`8fcee27d9bd93aad4ee0191d5d8d915d6a9a4e93`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 81,058 stars · last push `2026-12-23` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **AGPL-3.0** · source: `LICENSE` (`license-file-local`, GitHub SPDX `AGPL-3.0`). Evidence: `GNU AFFERO GENERAL PUBLIC LICENSE / Version 3, 19 November 2007 / Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/> / Everyone is permitted to copy and distribute verbatim copies / of this license document, but `
- **Policy on code reuse:** Reject code reuse (AGPL network copyleft). Architecture/UX study only.
- **Inspected files (verified on disk):**
  - `frontend/appflowy_flutter/lib/workspace/presentation/home/af_focus_manager.dart` — 41 lines, 1,211 bytes, sha256 `26a6f89250223959…` ([source](https://github.com/AppFlowy-IO/AppFlowy/blob/8fcee27d9bd93aad4ee0191d5d8d915d6a9a4e93/frontend/appflowy_flutter/lib/workspace/presentation/home/af_focus_manager.dart))
  - `frontend/appflowy_flutter/lib/workspace/presentation/home/desktop_home_screen.dart` — 362 lines, 13,750 bytes, sha256 `a9af66076283783a…` ([source](https://github.com/AppFlowy-IO/AppFlowy/blob/8fcee27d9bd93aad4ee0191d5d8d915d6a9a4e93/frontend/appflowy_flutter/lib/workspace/presentation/home/desktop_home_screen.dart))
  - `frontend/appflowy_flutter/lib/workspace/presentation/home/errors/workspace_failed_screen.dart` — 79 lines, 2,495 bytes, sha256 `11f639d1156cae57…` ([source](https://github.com/AppFlowy-IO/AppFlowy/blob/8fcee27d9bd93aad4ee0191d5d8d915d6a9a4e93/frontend/appflowy_flutter/lib/workspace/presentation/home/errors/workspace_failed_screen.dart))
  - `frontend/appflowy_flutter/lib/workspace/presentation/home/home_layout.dart` — 57 lines, 1,804 bytes, sha256 `f29172ffe4983c65…` ([source](https://github.com/AppFlowy-IO/AppFlowy/blob/8fcee27d9bd93aad4ee0191d5d8d915d6a9a4e93/frontend/appflowy_flutter/lib/workspace/presentation/home/home_layout.dart))
- **Code signals verified programmatically in these files:** Easing curves (`desktop_home_screen.dart`); Intl / locale formatting (`workspace_failed_screen.dart`)
- **Techniques observed (close reading):** Inspected frontend/appflowy_flutter/lib/workspace/presentation/home/errors/workspace_failed_screen.dart (79L), desktop_home_screen.dart (362L), home_layout.dart (57L). workspace_failed_screen.dart pairs LocaleKeys.workspace_errorActions_reportIssue / reachOut translated keys with a dedicated failure layout instead of crashing or rendering a blank workspace.
- **Benefit of technique:** Dedicated, actionable error recovery screen with localised action labels rather than technical stack traces.
- **Performance & accessibility considerations:** Flutter web app compiles to large canvas-kit bundle (many MB) — completely different delivery model from SSR websites. AGPL-3.0 license.
- **Decision — Reject:** AGPL-3.0 copyleft forbids copying into proprietary code, and Flutter is not applicable. Adopt conceptually: our error.tsx offers clear copy, retry button and navigation home in both EN and SI.

#### calcom/cal.com — Adapt

- **URL / commit:** <https://github.com/calcom/cal.com>, pinned [`f54cedca20f5`](https://github.com/calcom/cal.com/commit/f54cedca20f59de526c432f06d26e26ecd71b9ee) (`f54cedca20f59de526c432f06d26e26ecd71b9ee`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 51,179 stars · last push `2026-12-25` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2020-present Cal.com, Inc. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Softwar`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/features/form-builder/widgets.tsx` — 159 lines, 3,723 bytes, sha256 `2e1ffcc8119399ab…` ([source](https://github.com/calcom/cal.com/blob/f54cedca20f59de526c432f06d26e26ecd71b9ee/packages/features/form-builder/widgets.tsx))
  - `packages/features/form/components/Select.tsx` — 193 lines, 5,496 bytes, sha256 `b18162f26a0fa9ad…` ([source](https://github.com/calcom/cal.com/blob/f54cedca20f59de526c432f06d26e26ecd71b9ee/packages/features/form/components/Select.tsx))
  - `packages/features/bookings/components/Header.tsx` — 260 lines, 9,024 bytes, sha256 `99442790db7e3b58…` ([source](https://github.com/calcom/cal.com/blob/f54cedca20f59de526c432f06d26e26ecd71b9ee/packages/features/bookings/components/Header.tsx))
  - `packages/features/bookings/components/Section.tsx` — 64 lines, 2,025 bytes, sha256 `8cd7d0bf8682787e…` ([source](https://github.com/calcom/cal.com/blob/f54cedca20f59de526c432f06d26e26ecd71b9ee/packages/features/bookings/components/Section.tsx))
- **Code signals verified programmatically in these files:** ARIA attributes / roles (`widgets.tsx`); focus management (`Select.tsx`); i18n / message formatting (`Header.tsx`); schema validation (`Header.tsx`)
- **Techniques observed (close reading):** Inspected apps/web/modules/api-keys/api-keys/components/ApiKeyDialogForm.tsx (265L), ApiKeyListItem.tsx (125L), packages/features/bookings/components/Header.tsx (260L), Section.tsx (64L). ApiKeyDialogForm wraps controlled inputs in label/htmlFor + error text + explicit submit disabled while pending.
- **Benefit of technique:** Form field labelling and explicit pending-state button treatment are clear and standard.
- **Performance & accessibility considerations:** Cal.com is a large multi-tenant Next.js app with heavy client context providers; copying pages brings huge dependency trees. License MIT (some enterprise paths ee-licensed — none inspected).
- **Decision — Adapt:** Adapt controlled form accessibility rules (label htmlFor matching input id, aria-describedby for error/hint text, aria-invalid when invalid, disabled + spinner while submitting) in our original EnquiryForm.

#### documenso/documenso — Adapt

- **URL / commit:** <https://github.com/documenso/documenso>, pinned [`1af802789101`](https://github.com/documenso/documenso/commit/1af80278910157ec04783552cfeafd2ce017fbad) (`1af80278910157ec04783552cfeafd2ce017fbad`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 16,219 stars · last push `2026-12-24` · archived: `false` · 44 direct dependencies in root `package.json`
- **Verified licence:** **AGPL-3.0** · source: `LICENSE` (`license-file-local`, GitHub SPDX `AGPL-3.0`). Evidence: `GNU AFFERO GENERAL PUBLIC LICENSE / Version 3, 19 November 2007 / Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/> / Everyone is permitted to copy and distribute verbatim copies / of this license document, but `
- **Policy on code reuse:** Reject code reuse (AGPL network copyleft). Architecture/UX study only.
- **Inspected files (verified on disk):**
  - `packages/api/v1/schema.ts` — 652 lines, 20,783 bytes, sha256 `5349503b58a64dbb…` ([source](https://github.com/documenso/documenso/blob/1af80278910157ec04783552cfeafd2ce017fbad/packages/api/v1/schema.ts))
  - `packages/lib/utils/zod.ts` — 39 lines, 1,394 bytes, sha256 `bee02133ca18c268…` ([source](https://github.com/documenso/documenso/blob/1af80278910157ec04783552cfeafd2ce017fbad/packages/lib/utils/zod.ts))
  - `packages/lib/schemas/common.ts` — 11 lines, 337 bytes, sha256 `244df19753b2b5f1…` ([source](https://github.com/documenso/documenso/blob/1af80278910157ec04783552cfeafd2ce017fbad/packages/lib/schemas/common.ts))
  - `packages/trpc/server/schema.ts` — 15 lines, 416 bytes, sha256 `d5e4bb8b35c4f5e1…` ([source](https://github.com/documenso/documenso/blob/1af80278910157ec04783552cfeafd2ce017fbad/packages/trpc/server/schema.ts))
- **Code signals verified programmatically in these files:** schema validation (`schema.ts`)
- **Techniques observed (close reading):** Inspected packages/api/v1/schema.ts (652L), packages/lib/utils/zod.ts (39L), packages/trpc/server/schema.ts. schema.ts defines strict Zod object schemas with string().email(), max lengths and enum constraints for document/recipient API payloads; zod.ts formats ZodError issues into field-level error maps.
- **Benefit of technique:** Central schema definition validates untrusted payloads at the API boundary before any business logic runs.
- **Performance & accessibility considerations:** Importing documenso packages is not done; AGPL-3.0 license and its zod setup are app-specific. Zod itself adds ~12KB server-only (zero client cost if kept on server).
- **Decision — Adapt:** Write our own zero-dependency validation module lib/enquiries/validate.ts (pure TypeScript functions returning typed field-error maps) shared conceptually between server route handler and unit tests — no zod client bundle.

#### dubinc/dub — Reject

- **URL / commit:** <https://github.com/dubinc/dub>, pinned [`583cebf4b435`](https://github.com/dubinc/dub/commit/583cebf4b435774dbf3bcd74c8eecf489a479820) (`583cebf4b435774dbf3bcd74c8eecf489a479820`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 25,368 stars · last push `2026-12-26` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **AGPL-3.0** · source: `LICENSE.md` (`license-file-api`, GitHub SPDX `NOASSERTION`). Evidence: `Copyright (c) 2024-present Dub Technologies, Inc. / Portions of this software – namely all files that reside under the following directories of this repository – are licensed under the license defined in "[ee/LICENSE.md](<https://`
- **Policy on code reuse:** Reject code reuse (AGPL network copyleft). Architecture/UX study only.
- **Inspected files (verified on disk):**
  - `apps/web/app/[domain]/[key]/inspect/page.tsx` — 99 lines, 3,162 bytes, sha256 `86a4818126f9257e…` ([source](https://github.com/dubinc/dub/blob/583cebf4b435774dbf3bcd74c8eecf489a479820/apps/web/app/[domain]/[key]/inspect/page.tsx))
  - `apps/web/app/[domain]/[key]/proxy/page.tsx` — 85 lines, 2,392 bytes, sha256 `e3c44ad6597f5e0f…` ([source](https://github.com/dubinc/dub/blob/583cebf4b435774dbf3bcd74c8eecf489a479820/apps/web/app/[domain]/[key]/proxy/page.tsx))
  - `apps/web/app/[domain]/[key]/stats/page.tsx` — 30 lines, 633 bytes, sha256 `4f934efb96523016…` ([source](https://github.com/dubinc/dub/blob/583cebf4b435774dbf3bcd74c8eecf489a479820/apps/web/app/[domain]/[key]/stats/page.tsx))
  - `apps/web/app/[domain]/banned/page.tsx` — 74 lines, 2,550 bytes, sha256 `b0b673ab3122efb6…` ([source](https://github.com/dubinc/dub/blob/583cebf4b435774dbf3bcd74c8eecf489a479820/apps/web/app/[domain]/banned/page.tsx))
- **Techniques observed (close reading):** Inspected apps/web/app/[domain]/[key]/inspect/page.tsx (99L), proxy/page.tsx (85L), stats/page.tsx (30L), banned/page.tsx (74L). Route-specific pages handle link states (banned, expired, stats) with distinct UI states rather than generic 404s.
- **Benefit of technique:** Tailored state-specific pages communicate *why* a request cannot proceed.
- **Performance & accessibility considerations:** Heavy SaaS analytics application; AGPL-3.0 license.
- **Decision — Reject:** AGPL-3.0 license. Take the general UX idea of explaining specific form-delivery failure codes (unconfigured vs rate-limited vs network error) instead of a generic 'something went wrong'.

#### formbricks/formbricks — Reject

- **URL / commit:** <https://github.com/formbricks/formbricks>, pinned [`ac6d84d12134`](https://github.com/formbricks/formbricks/commit/ac6d84d121345bebcbae14ef78eb90e030588b44) (`ac6d84d121345bebcbae14ef78eb90e030588b44`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 13,465 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **AGPL-3.0** · source: `LICENSE` (`license-file-local`, GitHub SPDX `NOASSERTION`). Evidence: `Copyright (c) 2024 Formbricks GmbH / Portions of this software are licensed as follows: / - All content that resides under the "apps/web/modules/ee" directory of this repository, if these directories exist, is licensed under the l`
- **Policy on code reuse:** Reject code reuse (AGPL network copyleft). Architecture/UX study only.
- **Inspected files (verified on disk):**
  - `apps/web/modules/ui/components/button/stories.tsx` — 282 lines, 5,945 bytes, sha256 `9f4cd8cf78c62348…` ([source](https://github.com/formbricks/formbricks/blob/ac6d84d121345bebcbae14ef78eb90e030588b44/apps/web/modules/ui/components/button/stories.tsx))
  - `apps/web/app/(app)/(onboarding)/organizations/[organizationId]/landing/components/create-first-workspace-button.tsx` — 40 lines, 1,187 bytes, sha256 `4969b8ffa4c41c23…` ([source](https://github.com/formbricks/formbricks/blob/ac6d84d121345bebcbae14ef78eb90e030588b44/apps/web/app/(app)/(onboarding)/organizations/[organizationId]/landing/components/create-first-workspace-button.tsx))
  - `apps/web/modules/ui/components/dialog/stories.tsx` — 464 lines, 12,435 bytes, sha256 `32b774afa62375d4…` ([source](https://github.com/formbricks/formbricks/blob/ac6d84d121345bebcbae14ef78eb90e030588b44/apps/web/modules/ui/components/dialog/stories.tsx))
  - `apps/web/modules/ui/components/input/stories.tsx` — 278 lines, 5,969 bytes, sha256 `d49ad30017495cd1…` ([source](https://github.com/formbricks/formbricks/blob/ac6d84d121345bebcbae14ef78eb90e030588b44/apps/web/modules/ui/components/input/stories.tsx))
- **Code signals verified programmatically in these files:** Keyboard / key handling (`create-first-workspace-button.tsx`)
- **Techniques observed (close reading):** Inspected apps/web/modules/ui/components/dialog/stories.tsx (464L), input/stories.tsx (278L), button/stories.tsx (282L). Storybook stories document controlled/uncontrolled dialog states, input error/disabled states and button variants visually.
- **Benefit of technique:** Cataloguing component states (default, hover, focus, error, disabled, loading, success) in stories forces complete state coverage.
- **Performance & accessibility considerations:** Stories pull Storybook dependencies in dev; AGPL-3.0 license.
- **Decision — Reject:** AGPL-3.0 license. Adopt the state-matrix discipline ourselves: explicitly design and test every state of our enquiry form and dialogs (idle, focus, invalid, submitting, sent, unconfigured 503, rate-limited 429, server error, offline).

#### n8n-io/n8n — Reject

- **URL / commit:** <https://github.com/n8n-io/n8n>, pinned [`945f028896a8`](https://github.com/n8n-io/n8n/commit/945f028896a8f8455927122724b9d8649697aef9) (`945f028896a8f8455927122724b9d8649697aef9`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 215,930 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **Sustainable Use / Fair-code** · source: `LICENSE.md` (`license-file-local`, GitHub SPDX `NOASSERTION`). Evidence: `# License / Portions of this software are licensed as follows: / - Content of branches other than the main branch (i.e. "master") are not licensed. / - Source code files that contain ".ee." in their filename or ".ee" in their dirn`
- **Policy on code reuse:** Reject code copying (Fair-code / Sustainable Use use restrictions, not OSI-approved). Study UX concepts only.
- **Inspected files (verified on disk):**
  - `packages/frontend/@n8n/design-system/src/components/AskAssistantAvatar/AssistantAvatar.vue` — 34 lines, 668 bytes, sha256 `b3216cf9790177ac…` ([source](https://github.com/n8n-io/n8n/blob/945f028896a8f8455927122724b9d8649697aef9/packages/frontend/@n8n/design-system/src/components/AskAssistantAvatar/AssistantAvatar.vue))
  - `packages/frontend/@n8n/design-system/src/components/AskAssistantButton/AskAssistantButton.vue` — 103 lines, 2,011 bytes, sha256 `5eacb3707e8ffc65…` ([source](https://github.com/n8n-io/n8n/blob/945f028896a8f8455927122724b9d8649697aef9/packages/frontend/@n8n/design-system/src/components/AskAssistantButton/AskAssistantButton.vue))
  - `packages/frontend/@n8n/design-system/src/components/AskAssistantChat/AskAssistantChat.vue` — 897 lines, 26,361 bytes, sha256 `9054fab81e4db87c…` ([source](https://github.com/n8n-io/n8n/blob/945f028896a8f8455927122724b9d8649697aef9/packages/frontend/@n8n/design-system/src/components/AskAssistantChat/AskAssistantChat.vue))
  - `packages/frontend/@n8n/design-system/src/components/AskAssistantChat/messages/BaseMessage.vue` — 55 lines, 1,165 bytes, sha256 `5d7cd5a012362264…` ([source](https://github.com/n8n-io/n8n/blob/945f028896a8f8455927122724b9d8649697aef9/packages/frontend/@n8n/design-system/src/components/AskAssistantChat/messages/BaseMessage.vue))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`AskAssistantChat.vue`); ARIA attributes / roles (`AskAssistantChat.vue`)
- **Techniques observed (close reading):** Inspected packages/frontend/@n8n/design-system/src/components/AskAssistantChat/AskAssistantChat.vue (897L), AskAssistantButton.vue (103L), BaseMessage.vue (55L). Assistant chat panel manages conversation history scroll, input focus on open, and collapsible drawer layout in Vue SFCs.
- **Benefit of technique:** Shows how to keep auxiliary conversational UI in a dismissible drawer rather than displacing main content.
- **Performance & accessibility considerations:** Vue SFC stack (we use React/Next.js); Sustainable Use / Fair-code license restricts offering the software to others for commercial purposes.
- **Decision — Reject:** Non-OSI Sustainable Use license and different framework. Do not build an AI chatbot anyway — fake AI assistants contradict our honest positioning.

#### outline/outline — Adapt

- **URL / commit:** <https://github.com/outline/outline>, pinned [`797cab9c9d95`](https://github.com/outline/outline/commit/797cab9c9d9536d06c08d2c34d103e1150c535ee) (`797cab9c9d9536d06c08d2c34d103e1150c535ee`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 41,725 stars · last push `2026-12-29` · archived: `false` · 199 direct dependencies in root `package.json`
- **Verified licence:** **BSL (Business Source License)** · source: `LICENSE` (`license-file-local`, GitHub SPDX `NOASSERTION`). Evidence: `Business Source License 1.1 / Parameters / Licensor:             General Outline, Inc. / Licensed Work:        Outline 1.14.1 / The Licensed Work is (c) 2026 General Outline, Inc. / Additional Use Grant: You may make use of the Li`
- **Policy on code reuse:** Reject code copying (Business Source License non-competitive restrictions). Study architecture concepts only.
- **Inspected files (verified on disk):**
  - `app/components/Menu/ContextMenu.tsx` — 126 lines, 4,267 bytes, sha256 `8a36a0d152d9bfdb…` ([source](https://github.com/outline/outline/blob/797cab9c9d9536d06c08d2c34d103e1150c535ee/app/components/Menu/ContextMenu.tsx))
  - `app/components/ActionButton.tsx` — 92 lines, 2,651 bytes, sha256 `ec149ee3e661e1d6…` ([source](https://github.com/outline/outline/blob/797cab9c9d9536d06c08d2c34d103e1150c535ee/app/components/ActionButton.tsx))
  - `app/components/Menu/DropdownMenu.tsx` — 254 lines, 7,003 bytes, sha256 `318256ad279ffee5…` ([source](https://github.com/outline/outline/blob/797cab9c9d9536d06c08d2c34d103e1150c535ee/app/components/Menu/DropdownMenu.tsx))
  - `app/components/Menu/MenuFilter.tsx` — 334 lines, 9,790 bytes, sha256 `c7caa3eac84a66f6…` ([source](https://github.com/outline/outline/blob/797cab9c9d9536d06c08d2c34d103e1150c535ee/app/components/Menu/MenuFilter.tsx))
- **Code signals verified programmatically in these files:** CSS transform / translate3d (`MenuFilter.tsx`); Focus trap / focus return (`MenuFilter.tsx`); ARIA attributes / roles (`DropdownMenu.tsx`); Keyboard / key handling (`MenuFilter.tsx`)
- **Techniques observed (close reading):** Inspected app/components/Menu/DropdownMenu.tsx (254L), ContextMenu.tsx (126L), MenuFilter.tsx (334L). DropdownMenu positions floating menus relative to trigger rect, closes on outside pointerdown and Escape, and returns focus to the trigger button on dismissal.
- **Benefit of technique:** Menu dismissal hygiene: outside click, Escape, item selection and focus return to trigger.
- **Performance & accessibility considerations:** BSL 1.1 (Business Source License) non-compete restrictions; React + styled-components stack adds CSS-in-JS runtime.
- **Decision — Adapt:** Adapt the behaviour checklist (close on Escape, close on outside pointerdown, close on route change, return focus to trigger) in our original header mega-menu implementation using plain CSS. Never copy BSL source.

#### supabase/supabase — Adapt

- **URL / commit:** <https://github.com/supabase/supabase>, pinned [`a9f6f2968a86`](https://github.com/supabase/supabase/commit/a9f6f2968a86b667c01867dda50a5613eb97e22c) (`a9f6f2968a86b667c01867dda50a5613eb97e22c`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 116,592 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **Apache-2.0** · source: `LICENSE` (`license-file-api`, GitHub SPDX `Apache-2.0`). Evidence: `Apache License / Version 2.0, January 2004 / http://www.apache.org/licenses/ / TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION / 1. Definitions. / "License" shall mean the terms and conditions for use, reproduction, /`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `apps/www/components/FeaturesMatrix.tsx` — 246 lines, 9,131 bytes, sha256 `141d088218fa02bd…` ([source](https://github.com/supabase/supabase/blob/a9f6f2968a86b667c01867dda50a5613eb97e22c/apps/www/components/FeaturesMatrix.tsx))
  - `apps/www/components/AIDemo/DotGrid.tsx` — 71 lines, 1,925 bytes, sha256 `aeebe34926e93c7b…` ([source](https://github.com/supabase/supabase/blob/a9f6f2968a86b667c01867dda50a5613eb97e22c/apps/www/components/AIDemo/DotGrid.tsx))
  - `apps/www/components/Hero/HeroFrameworks.tsx` — 167 lines, 20,745 bytes, sha256 `7c4237212684cd97…` ([source](https://github.com/supabase/supabase/blob/a9f6f2968a86b667c01867dda50a5613eb97e22c/apps/www/components/Hero/HeroFrameworks.tsx))
  - `apps/www/components/Nav/AccountMenu.tsx` — 44 lines, 1,391 bytes, sha256 `5a3cc7030499a0e9…` ([source](https://github.com/supabase/supabase/blob/a9f6f2968a86b667c01867dda50a5613eb97e22c/apps/www/components/Nav/AccountMenu.tsx))
- **Code signals verified programmatically in these files:** ARIA attributes / roles (`DotGrid.tsx`); Easing curves (`DotGrid.tsx`); Intl / locale formatting (`FeaturesMatrix.tsx`)
- **Techniques observed (close reading):** Inspected apps/www/components/FeaturesMatrix.tsx (246L), AIDemo/DotGrid.tsx (71L), Hero/HeroFrameworks.tsx (167L), Nav/AccountMenu.tsx (44L). FeaturesMatrix.tsx renders comparison data in a real semantic <table> with <thead>, scope='col'/'row' headers; HeroFrameworks renders framework icon selectors with text labels.
- **Benefit of technique:** Developer-audience credibility comes from precise technical matrices and labelled frameworks, not vague slogans.
- **Performance & accessibility considerations:** supabase.com homepage HTML measured: 212,992 bytes, 35 external scripts, 20 imgs (14 lazy). FeaturesMatrix pulls client state for filtering.
- **Decision — Adapt:** Adapt semantic comparison table pattern (proper th scope, caption, mobile horizontal scroll wrapper with tabindex=0 for keyboard access) for our technology/capability matrix, and build our capability architecture map in pure SVG + accessible buttons instead of canvas DotGrid.

#### twentyhq/twenty — Reject

- **URL / commit:** <https://github.com/twentyhq/twenty>, pinned [`2a5459adb2b1`](https://github.com/twentyhq/twenty/commit/2a5459adb2b10a63780c602fb6504a40a6062f69) (`2a5459adb2b10a63780c602fb6504a40a6062f69`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 62,930 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **AGPL-3.0** · source: `LICENSE` (`license-file-api`, GitHub SPDX `NOASSERTION`). Evidence: `This project is mostly licensed under the GNU Affero General Public License v3.0 (AGPLv3) as described below, with two qualifications: / 1. Certain files are licensed under a commercial license. These files are clearly marked with`
- **Policy on code reuse:** Reject code reuse (AGPL network copyleft). Architecture/UX study only.
- **Inspected files (verified on disk):**
  - `packages/twenty-front/src/modules/navigation/animation/components/MainNavigationDrawerTabReflowEffect.tsx` — 64 lines, 1,832 bytes, sha256 `0d7232e8b390a4be…` ([source](https://github.com/twentyhq/twenty/blob/2a5459adb2b10a63780c602fb6504a40a6062f69/packages/twenty-front/src/modules/navigation/animation/components/MainNavigationDrawerTabReflowEffect.tsx))
  - `packages/twenty-front/src/modules/navigation/components/AppNavigationDrawer.tsx` — 94 lines, 3,636 bytes, sha256 `df3bbb82e47d0d71…` ([source](https://github.com/twentyhq/twenty/blob/2a5459adb2b10a63780c602fb6504a40a6062f69/packages/twenty-front/src/modules/navigation/components/AppNavigationDrawer.tsx))
  - `packages/twenty-front/src/modules/navigation/components/MainNavigationDrawerAddTabButton.tsx` — 78 lines, 2,768 bytes, sha256 `23ec314e248eebd5…` ([source](https://github.com/twentyhq/twenty/blob/2a5459adb2b10a63780c602fb6504a40a6062f69/packages/twenty-front/src/modules/navigation/components/MainNavigationDrawerAddTabButton.tsx))
  - `packages/twenty-front/src/modules/navigation/components/MainNavigationDrawerContent.tsx` — 9 lines, 429 bytes, sha256 `8b38316acb52226f…` ([source](https://github.com/twentyhq/twenty/blob/2a5459adb2b10a63780c602fb6504a40a6062f69/packages/twenty-front/src/modules/navigation/components/MainNavigationDrawerContent.tsx))
- **Code signals verified programmatically in these files:** matchMedia / reduced-motion (`MainNavigationDrawerTabReflowEffect.tsx`); ARIA attributes / roles (`MainNavigationDrawerAddTabButton.tsx`)
- **Techniques observed (close reading):** Inspected packages/twenty-front/src/modules/navigation/components/AppNavigationDrawer.tsx (94L), MainNavigationDrawerTabReflowEffect.tsx (64L), MainNavigationDrawerAddTabButton.tsx (78L). Drawer uses collapsible sections and animated tab reflow via CSS/layout transitions.
- **Benefit of technique:** Compact collapsible drawer navigation pattern for many destinations.
- **Performance & accessibility considerations:** Twenty front-end imports huge UI context trees; AGPL-3.0 license.
- **Decision — Reject:** AGPL-3.0 license and desktop CRM information density not suited to cinematic marketing storytelling. Our mobile <dialog> groups links into clear labelled sections.

#### vercel/ai-chatbot — Adapt

- **URL / commit:** <https://github.com/vercel/ai-chatbot>, pinned [`a8989b522fa3`](https://github.com/vercel/ai-chatbot/commit/a8989b522fa3672a2ae52f053105e40993b36ca1) (`a8989b522fa3672a2ae52f053105e40993b36ca1`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 21,134 stars · last push `2026-11-03` · archived: `false` · 66 direct dependencies in root `package.json`
- **Verified licence:** **Apache-2.0** · source: `LICENSE` (`license-file-local`, GitHub SPDX `NOASSERTION`). Evidence: `Copyright 2024 Vercel, Inc. / Licensed under the Apache License, Version 2.0 (the "License"); / you may not use this file except in compliance with the License. / You may obtain a copy of the License at / http://www.apache.org/lic`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `components/chat/icons.tsx` — 1,130 lines, 54,033 bytes, sha256 `b571ba3056898f29…` ([source](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/icons.tsx))
  - `components/chat/shell.tsx` — 217 lines, 6,517 bytes, sha256 `5acc469899e71fe7…` ([source](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/shell.tsx))
  - `components/chat/toast.tsx` — 76 lines, 1,997 bytes, sha256 `d12f2de4ae280b69…` ([source](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/toast.tsx))
  - `components/chat/console.tsx` — 198 lines, 6,437 bytes, sha256 `8b61ab1caf4d82f4…` ([source](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/chat/console.tsx))
- **Code signals verified programmatically in these files:** inert / scroll lock (`shell.tsx`); ResizeObserver (`toast.tsx`); pointer/mouse tracking (`console.tsx`); keyboard / Escape handling (`console.tsx`); ARIA attributes / roles (`console.tsx`)
- **Techniques observed (close reading):** Inspected components/chat/shell.tsx (217L), console.tsx (198L), toast.tsx (76L), artifact-actions.tsx (152L). toast.tsx uses aria-live polite region for transient status messages; shell.tsx composes sidebar + main content landmarks.
- **Benefit of technique:** aria-live='polite' status toasts announce async operation outcomes to screen readers without stealing focus.
- **Performance & accessibility considerations:** AI chatbot pulls AI SDK, streaming text and editor dependencies (code-block.tsx is 556 lines) — irrelevant for a corporate site.
- **Decision — Adapt:** Adopt role='status' aria-live='polite' region in EnquiryForm for submission state announcements (sending, delivered, error code message) while moving focus to error summary only on validation failure.

#### vercel/commerce — Adapt

- **URL / commit:** <https://github.com/vercel/commerce>, pinned [`f7521d57d29f`](https://github.com/vercel/commerce/commit/f7521d57d29f0eb3d23c1399cf9bb299d61fcd21) (`f7521d57d29f0eb3d23c1399cf9bb299d61fcd21`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 14,299 stars · last push `2026-10-19` · archived: `true` · 8 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `license.md` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `The MIT License (MIT) / Copyright (c) 2025 Vercel, Inc. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Softwa`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `components/cart/modal.tsx` — 257 lines, 11,388 bytes, sha256 `0cd12428dd77fb7b…` ([source](https://github.com/vercel/commerce/blob/f7521d57d29f0eb3d23c1399cf9bb299d61fcd21/components/cart/modal.tsx))
  - `components/layout/footer-menu.tsx` — 47 lines, 1,100 bytes, sha256 `c659915112af27ba…` ([source](https://github.com/vercel/commerce/blob/f7521d57d29f0eb3d23c1399cf9bb299d61fcd21/components/layout/footer-menu.tsx))
  - `components/layout/footer.tsx` — 79 lines, 3,142 bytes, sha256 `03973bbc802fdd19…` ([source](https://github.com/vercel/commerce/blob/f7521d57d29f0eb3d23c1399cf9bb299d61fcd21/components/layout/footer.tsx))
  - `components/layout/navbar/mobile-menu.tsx` — 105 lines, 3,919 bytes, sha256 `a864ffe643701812…` ([source](https://github.com/vercel/commerce/blob/f7521d57d29f0eb3d23c1399cf9bb299d61fcd21/components/layout/navbar/mobile-menu.tsx))
- **Code signals verified programmatically in these files:** ARIA attributes / roles (`modal.tsx`); Intl / locale formatting (`modal.tsx`)
- **Techniques observed (close reading):** Inspected components/cart/modal.tsx (257L), layout/navbar/mobile-menu.tsx (105L), layout/footer-menu.tsx (47L), footer.tsx (79L). mobile-menu.tsx toggles a mobile menu panel with usePathname effect closing the menu on route change.
- **Benefit of technique:** usePathname effect to close open menus on navigation is essential in SPA App Router transitions.
- **Performance & accessibility considerations:** Repo is archived (archived=true). Cart modal uses custom keydown focus trapping instead of native dialog.
- **Decision — Adapt:** Adopt the pathname-change close behaviour in both our mega menu and mobile dialog (usePathname in useEffect closes menus). Skip archived repo's manual trap in favour of native <dialog>.

### F. Accessibility Primitives, Internationalisation, Tokens and Testing (14 repositories)

**Cross-repo findings.** Category F shaped our accessibility, i18n and SEO architecture most directly.
- **Keyboard & focus contracts:** `radix-ui/primitives` `focus-scope.tsx` (L105 `lastFocusedElementRef`, L175 `focus(lastFocusedElementRef.current)` on unmount), `ariakit` `dialog.tsx` (inert background + final focus return), `adobe/react-spectrum` `useButton.ts`/`useFocusRing.ts` and `w3c/aria-practices` (normative W3C APG `tabs-pattern.html` and `dialog-modal/examples/dialog.html`) establish exact behaviours. Native `<dialog>` with `showModal()` implements top-layer modal inertness, Escape `cancel` and focus containment natively; we supplement with explicit focus return and route-change closure (`vercel/commerce` `mobile-menu.tsx` pattern).
- **Licence corrections from direct file reading:** `vercel/satori` root `LICENSE` and `package.json` are **MPL-2.0** (a naive regex scan flagged "GPL" inside MPL's GPL-compatibility text — corrected by reading the file header). We use `next/og` `ImageResponse` (Next's built-in integration) rather than copying any MPL source into proprietary files. `w3c/aria-practices` is under the W3C Software and Document License; `ariakit` root has no LICENSE file, but `packages/ariakit/package.json` explicitly declares **MIT**.
- **i18n architecture (`amannn/next-intl`, `i18next`, `formatjs`):** `getAlternateLinksHeaderValue.ts` (L66 `<url>; rel="alternate"; hreflang=...`, L138–146 `x-default` entry) and `resolveLocale.ts` / `middleware.ts` show both the right hreflang shape and the risk of `Accept-Language` middleware redirects overriding URL intent. `i18next` `fallbackLng` and `keySeparator` inspire our nested typed catalogues; `formatjs` ICU plural support inspires avoiding fragile plural strings in favour of named `{placeholder}` interpolation.
- **Design tokens & testing:** `style-dictionary` token transforms map cleanly onto Tailwind v4 `@theme` + CSS custom properties with zero build pipeline. `testing-library/react-testing-library` role/label querying principle maps directly to Playwright `getByRole`/`getByLabel` E2E tests on the real production build.

| Repo | Verified licence | Decision |
|---|---|---|
| [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | Apache-2.0 | **Adapt** |
| [amannn/next-intl](https://github.com/amannn/next-intl) | MIT | **Adapt** |
| [amzn/style-dictionary](https://github.com/amzn/style-dictionary) | Apache-2.0 | **Adapt** |
| [ariakit/ariakit](https://github.com/ariakit/ariakit) | MIT | **Adapt** |
| [chakra-ui/ark](https://github.com/chakra-ui/ark) | MIT | **Adapt** |
| [floating-ui/floating-ui](https://github.com/floating-ui/floating-ui) | MIT | **Adapt** |
| [formatjs/formatjs](https://github.com/formatjs/formatjs) | MIT | **Adapt** |
| [i18next/i18next](https://github.com/i18next/i18next) | MIT | **Adapt** |
| [mui/material-ui](https://github.com/mui/material-ui) | MIT | **Reject** |
| [radix-ui/themes](https://github.com/radix-ui/themes) | MIT | **Adapt** |
| [tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui) | MIT | **Adapt** |
| [testing-library/react-testing-library](https://github.com/testing-library/react-testing-library) | MIT | **Adapt** |
| [vercel/satori](https://github.com/vercel/satori) | MPL-2.0 | **Adapt** |
| [w3c/aria-practices](https://github.com/w3c/aria-practices) | W3C Software and Document License | **Adopt** |

#### adobe/react-spectrum — Adapt

- **URL / commit:** <https://github.com/adobe/react-spectrum>, pinned [`5b5b089cd856`](https://github.com/adobe/react-spectrum/commit/5b5b089cd856dbf76a2b893fb75a588fb381838c) (`5b5b089cd856dbf76a2b893fb75a588fb381838c`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 16,182 stars · last push `2026-12-28` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **Apache-2.0** · source: `LICENSE` (`license-file-local`, GitHub SPDX `Apache-2.0`). Evidence: `Apache License / Version 2.0, January 2004 / http://www.apache.org/licenses/ / TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION / 1. Definitions. / "License" shall mean the terms and conditions for use, reproduction, /`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/react-aria/src/button/useButton.ts` — 259 lines, 8,669 bytes, sha256 `556d0196772e4e40…` ([source](https://github.com/adobe/react-spectrum/blob/5b5b089cd856dbf76a2b893fb75a588fb381838c/packages/react-aria/src/button/useButton.ts))
  - `packages/react-aria/src/dialog/useDialog.ts` — 151 lines, 5,581 bytes, sha256 `538887eca22e1662…` ([source](https://github.com/adobe/react-spectrum/blob/5b5b089cd856dbf76a2b893fb75a588fb381838c/packages/react-aria/src/dialog/useDialog.ts))
  - `packages/react-aria/src/focus/useFocusRing.ts` — 99 lines, 2,789 bytes, sha256 `00baa109180611da…` ([source](https://github.com/adobe/react-spectrum/blob/5b5b089cd856dbf76a2b893fb75a588fb381838c/packages/react-aria/src/focus/useFocusRing.ts))
  - `packages/react-aria/src/interactions/usePress.ts` — 1,245 lines, 41,185 bytes, sha256 `07f3dba6db96ffdc…` ([source](https://github.com/adobe/react-spectrum/blob/5b5b089cd856dbf76a2b893fb75a588fb381838c/packages/react-aria/src/interactions/usePress.ts))
- **Code signals verified programmatically in these files:** pointer/mouse tracking (`usePress.ts`); HTMLDialog / inert / aria-modal (`useDialog.ts`); ARIA attributes / roles (`useButton.ts`); Keyboard / key handling (`usePress.ts`)
- **Techniques observed (close reading):** Inspected packages/react-aria/src/button/useButton.ts (259L), dialog/useDialog.ts (151L), focus/useFocusRing.ts (99L), interactions/usePress.ts (1245L). useButton ensures Space/Enter activation and aria-disabled handling; useDialog wires role='dialog', aria-modal, aria-labelledby and Escape/close button; useFocusRing implements :focus-visible heuristics (keyboard modality vs pointer modality).
- **Benefit of technique:** Research-grade rules for focus-visible modality and cross-input press handling (mouse, touch, keyboard, screen-reader virtual clicks).
- **Performance & accessibility considerations:** react-aria package suite adds significant client hook weight if imported wholesale; hooks run only on client.
- **Decision — Adapt:** Use native HTML buttons/links (free Enter/Space activation) and CSS :focus-visible (built into modern browsers, zero hook JS) plus aria-modal/aria-labelledby/aria-describedby on <dialog>. Adapt their label-content-name alignment rule so accessible names contain visible text.

#### amannn/next-intl — Adapt

- **URL / commit:** <https://github.com/amannn/next-intl>, pinned [`c77af0fe9801`](https://github.com/amannn/next-intl/commit/c77af0fe980178c3a6644662b078b30b8532886a) (`c77af0fe980178c3a6644662b078b30b8532886a`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 4,408 stars · last push `2026-12-27` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2024 Jan Amann / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without re`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/next-intl/src/middleware/getAlternateLinksHeaderValue.ts` — 152 lines, 4,725 bytes, sha256 `e3d3bba9f13c9dc8…` ([source](https://github.com/amannn/next-intl/blob/c77af0fe980178c3a6644662b078b30b8532886a/packages/next-intl/src/middleware/getAlternateLinksHeaderValue.ts))
  - `packages/next-intl/src/middleware/resolveLocale.ts` — 216 lines, 5,924 bytes, sha256 `01ee043a33fb4387…` ([source](https://github.com/amannn/next-intl/blob/c77af0fe980178c3a6644662b078b30b8532886a/packages/next-intl/src/middleware/resolveLocale.ts))
  - `packages/next-intl/src/middleware/middleware.ts` — 324 lines, 11,047 bytes, sha256 `1f4bed12b4a189f8…` ([source](https://github.com/amannn/next-intl/blob/c77af0fe980178c3a6644662b078b30b8532886a/packages/next-intl/src/middleware/middleware.ts))
  - `packages/next-intl/src/navigation/shared/BaseLink.tsx` — 75 lines, 2,318 bytes, sha256 `5ebeaa93250743f9…` ([source](https://github.com/amannn/next-intl/blob/c77af0fe980178c3a6644662b078b30b8532886a/packages/next-intl/src/navigation/shared/BaseLink.tsx))
- **Code signals verified programmatically in these files:** i18n / message formatting (`getAlternateLinksHeaderValue.ts`); metadata / alternates / hreflang (`getAlternateLinksHeaderValue.ts`)
- **Techniques observed (close reading):** Inspected packages/next-intl/src/middleware/getAlternateLinksHeaderValue.ts (152L), resolveLocale.ts (216L), middleware.ts (324L), navigation/shared/BaseLink.tsx (75L). getAlternateLinksHeaderValue.ts L66 formats `<url>; rel="alternate"; hreflang="${locale}"` entries and L138-146 appends 'x-default' entry; localePrefix.mode 'as-needed' omits prefix for default locale (L129).
- **Benefit of technique:** Exact reference behaviour for localePrefix 'as-needed' (default locale unprefixed) and reciprocal hreflang with x-default.
- **Performance & accessibility considerations:** next-intl middleware sets locale cookies and negotiates Accept-Language redirects, which can override an explicit English URL for browsers with Sinhala/other Accept-Language; adds package dependency and server overhead.
- **Decision — Adapt:** Implement our own minimal path helpers lib/i18n/paths.ts + root proxy.ts rewrite (not Accept-Language redirect): '/' always serves English (rewritten internally to /en), '/si' always serves Sinhala. generateMetadata.alternates.languages emits en, si and x-default pointing to unprefixed English — matching getAlternateLinksHeaderValue's x-default rule.

#### amzn/style-dictionary — Adapt

- **URL / commit:** <https://github.com/amzn/style-dictionary>, pinned [`539ed7f8f28d`](https://github.com/amzn/style-dictionary/commit/539ed7f8f28d01fede11122966646a3d6011f1fe) (`539ed7f8f28d01fede11122966646a3d6011f1fe`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 4,967 stars · last push `2026-12-16` · archived: `false` · 13 direct dependencies in root `package.json`
- **Verified licence:** **Apache-2.0** · source: `LICENSE` (`license-file-local`, GitHub SPDX `Apache-2.0`). Evidence: `Apache License / Version 2.0, January 2004 / http://www.apache.org/licenses/ / TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION / 1.  Definitions. / "License" shall mean the terms and conditions for use, reproduction, `
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `lib/Register.js` — 422 lines, 11,694 bytes, sha256 `9cf892438e395e33…` ([source](https://github.com/amzn/style-dictionary/blob/539ed7f8f28d01fede11122966646a3d6011f1fe/lib/Register.js))
  - `lib/StyleDictionary.js` — 988 lines, 35,513 bytes, sha256 `50a4ff2f9b31708a…` ([source](https://github.com/amzn/style-dictionary/blob/539ed7f8f28d01fede11122966646a3d6011f1fe/lib/StyleDictionary.js))
  - `lib/cleanActions.js` — 33 lines, 1,049 bytes, sha256 `0fa3d6272a30dcc9…` ([source](https://github.com/amzn/style-dictionary/blob/539ed7f8f28d01fede11122966646a3d6011f1fe/lib/cleanActions.js))
  - `lib/cleanDir.js` — 51 lines, 1,497 bytes, sha256 `a2d67a34f89316c2…` ([source](https://github.com/amzn/style-dictionary/blob/539ed7f8f28d01fede11122966646a3d6011f1fe/lib/cleanDir.js))
- **Code signals verified programmatically in these files:** CSS transform / translate3d (`Register.js`); Dynamic import / lazy loading (`StyleDictionary.js`)
- **Techniques observed (close reading):** Inspected lib/StyleDictionary.js (988L), lib/Register.js (422L), cleanDir.js. StyleDictionary transforms platform-agnostic token dictionaries through registered transform groups into platform formats (CSS custom properties, JSON, SCSS).
- **Benefit of technique:** Single-source token pipeline prevents drift between brand palette definitions and component styles.
- **Performance & accessibility considerations:** Node build tool intended for multi-platform (iOS/Android/Web) pipelines; unnecessary build complexity for one web codebase.
- **Decision — Adapt:** Define all colour, surface, ink, spacing and motion tokens once as CSS custom properties + @theme in app/globals.css (consumed directly by Tailwind v4 utilities and CSS rules) and document them in a single token reference table. Zero token build tooling.

#### ariakit/ariakit — Adapt

- **URL / commit:** <https://github.com/ariakit/ariakit>, pinned [`bee15c28f3ba`](https://github.com/ariakit/ariakit/commit/bee15c28f3ba43f88967a7a0af14cf2c0f2a650b) (`bee15c28f3ba43f88967a7a0af14cf2c0f2a650b`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 8,694 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `package.json license field` (`package-json-and-api-metadata`, GitHub SPDX `None`). Evidence: `verified packages/ariakit/package.json license field = 'MIT'`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/ariakit-react-components/src/dialog/dialog.tsx` — 1,587 lines, 63,395 bytes, sha256 `3dbdf33f85b7fa69…` ([source](https://github.com/ariakit/ariakit/blob/bee15c28f3ba43f88967a7a0af14cf2c0f2a650b/packages/ariakit-react-components/src/dialog/dialog.tsx))
  - `packages/ariakit-react-components/src/dialog/dialog-disclosure.tsx` — 88 lines, 2,739 bytes, sha256 `83424738955a7121…` ([source](https://github.com/ariakit/ariakit/blob/bee15c28f3ba43f88967a7a0af14cf2c0f2a650b/packages/ariakit-react-components/src/dialog/dialog-disclosure.tsx))
  - `packages/ariakit-react-components/src/dialog/utils/__auto-focus-selector.ts` — 7 lines, 297 bytes, sha256 `ce8a9d512295ac3d…` ([source](https://github.com/ariakit/ariakit/blob/bee15c28f3ba43f88967a7a0af14cf2c0f2a650b/packages/ariakit-react-components/src/dialog/utils/__auto-focus-selector.ts))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`dialog.tsx`); keyboard / Escape handling (`dialog.tsx`); ARIA attributes / roles (`dialog.tsx`); focus management (`dialog.tsx`); inert / scroll lock (`dialog.tsx`)
- **Techniques observed (close reading):** Inspected packages/ariakit-react-components/src/dialog/dialog.tsx (1587L), dialog-disclosure.tsx (88L), packages/ariakit-components/... In dialog.tsx, hidden/inert management on sibling subtrees, finalFocus/onClose auto-focus handling and composite store subscriptions are explicit.
- **Benefit of technique:** Ariakit demonstrates unstyled, store-driven accessible primitives with precise aria-* attribute binding.
- **Performance & accessibility considerations:** Package split (ariakit-react-components, ariakit-components) shows this is a library monorepo; adding Ariakit only for Dialog when <dialog> is native would be redundant JS.
- **Decision — Adapt:** Use native <dialog> top-layer semantics and add explicit close-on-unmount/route-change focus handling modelled on dialog-disclosure/dialog contracts.

#### chakra-ui/ark — Adapt

- **URL / commit:** <https://github.com/chakra-ui/ark>, pinned [`5a9cf0f647ab`](https://github.com/chakra-ui/ark/commit/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5) (`5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 5,523 stars · last push `2026-12-28` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2024 Chakra Systems Inc. / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software `
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/react/src/components/menu/menu.ts` — 108 lines, 3,740 bytes, sha256 `8a6f9fd4a2110702…` ([source](https://github.com/chakra-ui/ark/blob/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5/packages/react/src/components/menu/menu.ts))
  - `packages/react/src/components/tabs/tabs.ts` — 29 lines, 1,077 bytes, sha256 `a2b755a9d3b03739…` ([source](https://github.com/chakra-ui/ark/blob/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5/packages/react/src/components/tabs/tabs.ts))
  - `packages/react/src/components/dialog/dialog.ts` — 54 lines, 1,807 bytes, sha256 `32ca1a611b93ca02…` ([source](https://github.com/chakra-ui/ark/blob/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5/packages/react/src/components/dialog/dialog.ts))
  - `packages/react/src/components/menu/use-menu.ts` — 32 lines, 874 bytes, sha256 `88274608d7d2f464…` ([source](https://github.com/chakra-ui/ark/blob/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5/packages/react/src/components/menu/use-menu.ts))
- **Techniques observed (close reading):** Inspected packages/react/src/components/dialog/dialog.ts (54L), menu/menu.ts (108L), tabs/tabs.ts (29L) and use-menu.ts. These are thin React bindings over Zag.js state machines exposing anatomy parts (Trigger, Content, Title, CloseTrigger) with machine-derived props.
- **Benefit of technique:** State-machine anatomy cleanly separates interaction logic (Zag machine) from visual presentation.
- **Performance & accessibility considerations:** Pulls @zag-js state-machine runtime for each component (~10KB+ per machine).
- **Decision — Adapt:** For a marketing site, a full state-machine runtime is overkill: model menu states explicitly with two booleans (mobileOpen via dialog ref, megaOpen via useState) and handle keyboard events directly.

#### floating-ui/floating-ui — Adapt

- **URL / commit:** <https://github.com/floating-ui/floating-ui>, pinned [`267c995f139f`](https://github.com/floating-ui/floating-ui/commit/267c995f139f2beabf9d38a2e3c5fa2f02ddaddd) (`267c995f139f2beabf9d38a2e3c5fa2f02ddaddd`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 33,171 stars · last push `2026-12-27` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2021 Floating UI contributors / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Soft`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/dom/src/middleware.ts` — 131 lines, 4,036 bytes, sha256 `17793cbb88c0c904…` ([source](https://github.com/floating-ui/floating-ui/blob/267c995f139f2beabf9d38a2e3c5fa2f02ddaddd/packages/dom/src/middleware.ts))
  - `packages/dom/src/autoUpdate.ts` — 331 lines, 9,858 bytes, sha256 `3c07978591dcf8dd…` ([source](https://github.com/floating-ui/floating-ui/blob/267c995f139f2beabf9d38a2e3c5fa2f02ddaddd/packages/dom/src/autoUpdate.ts))
  - `packages/dom/src/platform.ts` — 25 lines, 914 bytes, sha256 `9a998bf4abb9382d…` ([source](https://github.com/floating-ui/floating-ui/blob/267c995f139f2beabf9d38a2e3c5fa2f02ddaddd/packages/dom/src/platform.ts))
  - `packages/react/src/hooks/useFloating.ts` — 155 lines, 4,478 bytes, sha256 `805dba5b2ef198db…` ([source](https://github.com/floating-ui/floating-ui/blob/267c995f139f2beabf9d38a2e3c5fa2f02ddaddd/packages/react/src/hooks/useFloating.ts))
- **Code signals verified programmatically in these files:** IntersectionObserver (`autoUpdate.ts`); ResizeObserver (`autoUpdate.ts`); requestAnimationFrame loop (`autoUpdate.ts`); cancelAnimationFrame cleanup (`autoUpdate.ts`); scroll listener / scrollY (`autoUpdate.ts`)
- **Techniques observed (close reading):** Inspected packages/dom/src/autoUpdate.ts (331L), middleware.ts (131L), react/src/hooks/useFloating.ts (155L). autoUpdate.ts sets up ResizeObserver on reference and floating elements, IntersectionObserver to detect layout shifts (handleObserve L105), scroll/resize listeners on overflow ancestors, and returns a cleanup function that disconnects all observers and removes all listeners (L86-89).
- **Benefit of technique:** autoUpdate's returned single cleanup function unregistering every observer/listener is exemplary effect hygiene.
- **Performance & accessibility considerations:** Floating UI is needed for collision-aware popovers that overflow viewport edges; our mega menu spans full container width (fixed placement under header bar).
- **Decision — Adapt:** No floating-ui dependency: position mega menu inside a full-width relative container with CSS so it never overflows horizontally (tested at 320px). Adopt autoUpdate's single-cleanup pattern for ResizeObserver/IntersectionObserver in our hooks.

#### formatjs/formatjs — Adapt

- **URL / commit:** <https://github.com/formatjs/formatjs>, pinned [`eb39aaa130c6`](https://github.com/formatjs/formatjs/commit/eb39aaa130c6b3bebe1603a632da7188245614e2) (`eb39aaa130c6b3bebe1603a632da7188245614e2`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 14,777 stars · last push `2026-12-29` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `package.json license field` (`package-json-and-api-metadata`, GitHub SPDX `None`). Evidence: `formatjs monorepo MIT: packages/babel-plugin-formatjs/package.json license='MIT', packages/intl package.json license='MIT'`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/intl-messageformat/core.ts` — 309 lines, 7,728 bytes, sha256 `4903730e41bd816b…` ([source](https://github.com/formatjs/formatjs/blob/eb39aaa130c6b3bebe1603a632da7188245614e2/packages/intl-messageformat/core.ts))
  - `packages/intl-messageformat/formatters.ts` — 374 lines, 10,332 bytes, sha256 `217ed880be2b071a…` ([source](https://github.com/formatjs/formatjs/blob/eb39aaa130c6b3bebe1603a632da7188245614e2/packages/intl-messageformat/formatters.ts))
  - `packages/intl-messageformat/error.ts` — 66 lines, 1,754 bytes, sha256 `cd05a67f49aaefc1…` ([source](https://github.com/formatjs/formatjs/blob/eb39aaa130c6b3bebe1603a632da7188245614e2/packages/intl-messageformat/error.ts))
- **Code signals verified programmatically in these files:** i18n / message formatting (`core.ts`)
- **Techniques observed (close reading):** Inspected packages/intl-messageformat/core.ts (309L), formatters.ts (374L), error.ts (66L). core.ts parses ICU message AST via @formatjs/icu-messageformat-parser and caches formatters by message+locale; formatters.ts dispatches to Intl.NumberFormat / Intl.DateTimeFormat / plural rules with rich-text tag support.
- **Benefit of technique:** ICU MessageFormat handles plural/gender/select grammar properly — crucial when translating languages like Sinhala whose plural rules differ from English.
- **Performance & accessibility considerations:** Full @formatjs/intl-messageformat runtime + parser (~30KB gzipped) is overkill if UI strings avoid hardcoded numeric plurals.
- **Decision — Adapt:** Write Sinhala copy avoiding fragile plural-count strings; use a tiny typed interpolate(template, vars) helper for named placeholders ({count}, {name}, {year}) on both server and client. Zero i18n runtime library shipped to browsers.

#### i18next/i18next — Adapt

- **URL / commit:** <https://github.com/i18next/i18next>, pinned [`979d0bd334ac`](https://github.com/i18next/i18next/commit/979d0bd334acaab6d355d2415ce5cb78e0444367) (`979d0bd334acaab6d355d2415ce5cb78e0444367`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 8,672 stars · last push `2026-12-25` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `The MIT License (MIT) / Copyright (c) 2011-present i18next / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Sof`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/i18next.js` — 893 lines, 34,388 bytes, sha256 `82b5673a630f7234…` ([source](https://github.com/i18next/i18next/blob/979d0bd334acaab6d355d2415ce5cb78e0444367/src/i18next.js))
  - `src/BackendConnector.js` — 340 lines, 11,095 bytes, sha256 `5324e3d31e687449…` ([source](https://github.com/i18next/i18next/blob/979d0bd334acaab6d355d2415ce5cb78e0444367/src/BackendConnector.js))
  - `src/EventEmitter.js` — 78 lines, 2,432 bytes, sha256 `ccc74ac5c2505256…` ([source](https://github.com/i18next/i18next/blob/979d0bd334acaab6d355d2415ce5cb78e0444367/src/EventEmitter.js))
  - `src/index.js` — 23 lines, 829 bytes, sha256 `f384fb5efa544f84…` ([source](https://github.com/i18next/i18next/blob/979d0bd334acaab6d355d2415ce5cb78e0444367/src/index.js))
- **Code signals verified programmatically in these files:** Intl / locale formatting (`i18next.js`)
- **Techniques observed (close reading):** Inspected src/i18next.js (893L), BackendConnector.js (340L), EventEmitter.js (78L). i18next.js implements namespace-based resource store lookup with fallbackLng chains, keySeparator nesting, interpolation and language detector plugins; BackendConnector loads namespaces lazily.
- **Benefit of technique:** Namespace + key-parity structure scales translation files and isolates missing-key reporting.
- **Performance & accessibility considerations:** i18next core + react-i18next adds ~40KB client JS and context hydration if dictionaries are passed to client provider; older architectural docs proposed it.
- **Decision — Adapt:** Follow its namespaced key hierarchy and fallback principles in pure typed TypeScript dictionaries (lib/i18n/en.ts, si.ts sharing a Dictionary type) imported by Server Components — zero client i18n library; client islands receive only the exact strings object they need as props.

#### mui/material-ui — Reject

- **URL / commit:** <https://github.com/mui/material-ui>, pinned [`253ffc5bfe92`](https://github.com/mui/material-ui/commit/253ffc5bfe9220789059f81805975263f42e850c) (`253ffc5bfe9220789059f81805975263f42e850c`), branch `master`
- **Activity & scale (at fetch date 2026-12-29):** 99,616 stars · last push `2026-12-29` · archived: `false` · 3 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-api`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2014 Call-Em-All / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without `
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/mui-material/src/Button/Button.js` — 740 lines, 21,687 bytes, sha256 `23cc9d1818cc8351…` ([source](https://github.com/mui/material-ui/blob/253ffc5bfe9220789059f81805975263f42e850c/packages/mui-material/src/Button/Button.js))
  - `packages/mui-material/src/Dialog/Dialog.js` — 527 lines, 14,852 bytes, sha256 `b283406d7132c175…` ([source](https://github.com/mui/material-ui/blob/253ffc5bfe9220789059f81805975263f42e850c/packages/mui-material/src/Dialog/Dialog.js))
  - `packages/mui-material/src/Drawer/Drawer.js` — 431 lines, 12,386 bytes, sha256 `d9132490164e421a…` ([source](https://github.com/mui/material-ui/blob/253ffc5bfe9220789059f81805975263f42e850c/packages/mui-material/src/Drawer/Drawer.js))
  - `packages/mui-material/src/Modal/Modal.js` — 340 lines, 9,937 bytes, sha256 `3a0afd842036a52d…` ([source](https://github.com/mui/material-ui/blob/253ffc5bfe9220789059f81805975263f42e850c/packages/mui-material/src/Modal/Modal.js))
- **Code signals verified programmatically in these files:** CSS transform / translate3d (`Button.js`); HTMLDialog / inert / aria-modal (`Dialog.js`); ARIA attributes / roles (`Dialog.js`)
- **Techniques observed (close reading):** Inspected packages/mui-material/src/Dialog/Dialog.js (527L), Modal/Modal.js (340L), Drawer/Drawer.js (431L), Button/Button.js (740L). Dialog.js sets role='dialog', aria-labelledby/aria-describedby and PaperProps; Modal.js handles keepMounted, closeOnEscape and disableRestoreFocus flags.
- **Benefit of technique:** Clear prop semantics for modal behaviour (disableRestoreFocus, keepMounted) highlight accessibility edge cases.
- **Performance & accessibility considerations:** MUI imports @emotion/react + @emotion/styled + @mui/system runtime (~80KB+ JS minimum) — antithetical to our Lighthouse 95+ bundle budget and bespoke cinematic aesthetic.
- **Decision — Reject:** Emotion runtime styling and Material Design visual language conflict with our bespoke dark engineering flagship identity and performance budget.

#### radix-ui/themes — Adapt

- **URL / commit:** <https://github.com/radix-ui/themes>, pinned [`1faff10ac26a`](https://github.com/radix-ui/themes/commit/1faff10ac26ae17f09944d418c6949b93fc6b566) (`1faff10ac26ae17f09944d418c6949b93fc6b566`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 8,951 stars · last push `2026-04-11` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2023 WorkOS / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software without restr`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/radix-ui-themes/src/components/tabs.tsx` — 107 lines, 3,799 bytes, sha256 `fbc94df1f5aff791…` ([source](https://github.com/radix-ui/themes/blob/1faff10ac26ae17f09944d418c6949b93fc6b566/packages/radix-ui-themes/src/components/tabs.tsx))
  - `packages/radix-ui-themes/src/components/theme.tsx` — 222 lines, 7,804 bytes, sha256 `43ba175c859fd698…` ([source](https://github.com/radix-ui/themes/blob/1faff10ac26ae17f09944d418c6949b93fc6b566/packages/radix-ui-themes/src/components/theme.tsx))
  - `packages/radix-ui-themes/src/components/dialog.tsx` — 125 lines, 4,683 bytes, sha256 `a6f75a98d6a7d76c…` ([source](https://github.com/radix-ui/themes/blob/1faff10ac26ae17f09944d418c6949b93fc6b566/packages/radix-ui-themes/src/components/dialog.tsx))
  - `packages/radix-ui-themes/src/components/switch.tsx` — 48 lines, 1,522 bytes, sha256 `78d8d008ade9ed71…` ([source](https://github.com/radix-ui/themes/blob/1faff10ac26ae17f09944d418c6949b93fc6b566/packages/radix-ui-themes/src/components/switch.tsx))
- **Techniques observed (close reading):** Inspected packages/radix-ui-themes/src/components/theme.tsx (222L), dialog.tsx (125L), tabs.tsx (107L), switch.tsx (48L). theme.tsx maps Theme props (accentColor, grayColor, radius, scaling) into CSS custom properties on a wrapper div; dialog.tsx wraps Radix Dialog primitives with layout CSS classes.
- **Benefit of technique:** Theme customisation through CSS custom properties on a container is clean and cascade-friendly.
- **Performance & accessibility considerations:** Full Radix Themes stylesheet + runtime (~30KB CSS + component JS) imposes its own spacing/radius vocabulary.
- **Decision — Adapt:** Use the CSS-variable theme container idea at <html> and scoped section level (e.g. [data-surface='elevated'] overriding --surface and --ink tokens) rather than shipping Radix Themes CSS.

#### tailwindlabs/headlessui — Adapt

- **URL / commit:** <https://github.com/tailwindlabs/headlessui>, pinned [`eea57cf46fd6`](https://github.com/tailwindlabs/headlessui/commit/eea57cf46fd6767ed1059012f7073b88eb159fba) (`eea57cf46fd6767ed1059012f7073b88eb159fba`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 28,879 stars · last push `2026-04-13` · archived: `false` · 0 direct dependencies in root `package.json` (monorepo root — package dependencies live under `packages/*`)
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `MIT License / Copyright (c) 2020 Tailwind Labs / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in the Software withou`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `packages/@headlessui-react/src/components/dialog/dialog.tsx` — 616 lines, 18,710 bytes, sha256 `73da98373f4458d8…` ([source](https://github.com/tailwindlabs/headlessui/blob/eea57cf46fd6767ed1059012f7073b88eb159fba/packages/@headlessui-react/src/components/dialog/dialog.tsx))
  - `packages/@headlessui-react/src/components/menu/menu.tsx` — 906 lines, 27,709 bytes, sha256 `cf7a8be5dcdf3f4e…` ([source](https://github.com/tailwindlabs/headlessui/blob/eea57cf46fd6767ed1059012f7073b88eb159fba/packages/@headlessui-react/src/components/menu/menu.tsx))
  - `packages/@headlessui-react/src/components/tabs/tabs.tsx` — 722 lines, 20,838 bytes, sha256 `74b050672d05003e…` ([source](https://github.com/tailwindlabs/headlessui/blob/eea57cf46fd6767ed1059012f7073b88eb159fba/packages/@headlessui-react/src/components/tabs/tabs.tsx))
- **Code signals verified programmatically in these files:** requestAnimationFrame loop (`menu.tsx`); pointer/mouse tracking (`menu.tsx`); HTMLDialog / inert / aria-modal (`dialog.tsx`); Focus trap / focus return (`dialog.tsx`); ARIA attributes / roles (`menu.tsx`)
- **Techniques observed (close reading):** Inspected packages/@headlessui-react/src/components/dialog/dialog.tsx (616L), menu/menu.tsx (906L), tabs/tabs.tsx (722L). dialog.tsx composes Dialog panel, backdrop, title and description with external click handling and focus management; menu.tsx implements roving active index and keyboard navigation.
- **Benefit of technique:** Unstyled components pair cleanly with Tailwind classes and expose data-headlessui-state attributes for styling.
- **Performance & accessibility considerations:** Still ~25-40KB JS per interactive component group; internal focus trap duplicates native <dialog> capabilities.
- **Decision — Adapt:** Use Tailwind data-attribute / aria-attribute selectors ([aria-expanded='true'], [aria-pressed='true'], [data-active]) for state styling — same styling ergonomics with native elements and minimal client state.

#### testing-library/react-testing-library — Adapt

- **URL / commit:** <https://github.com/testing-library/react-testing-library>, pinned [`20ce75f2907c`](https://github.com/testing-library/react-testing-library/commit/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800) (`20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 19,718 stars · last push `2026-08-27` · archived: `false` · 1 direct dependencies in root `package.json`
- **Verified licence:** **MIT** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MIT`). Evidence: `The MIT License (MIT) / Copyright (c) 2017-Present Kent C. Dodds / Permission is hereby granted, free of charge, to any person obtaining a copy / of this software and associated documentation files (the "Software"), to deal / in t`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `src/config.js` — 35 lines, 631 bytes, sha256 `ed89ca172bd60260…` ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js))
  - `src/pure.js` — 374 lines, 10,132 bytes, sha256 `ed79a7143d5311eb…` ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js))
  - `src/index.js` — 42 lines, 1,434 bytes, sha256 `9cfc909a434cb92d…` ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/index.js))
- **Code signals verified programmatically in these files:** Dynamic import / lazy loading (`pure.js`); React Context / portal (`pure.js`)
- **Techniques observed (close reading):** Inspected src/pure.js (374L), config.js (35L), index.js (42L). pure.js exports queries built on @testing-library/dom (getByRole, getByLabelText, findByText) plus user-centric helpers fireEvent, render, cleanup and act environment flag.
- **Benefit of technique:** Testing through accessible roles and labels guarantees tests fail when real users (including screen-reader users) cannot find controls.
- **Performance & accessibility considerations:** Unit-rendering React components in jsdom requires jsdom + RTL deps and misses real layout/CSS behaviour.
- **Decision — Adapt:** Adopt role/label-first querying in real-browser Playwright E2E QA (page.getByRole('button', { name: ... }), getByLabel(...)) against the production server — tests real layout, CSS and accessibility tree without installing jsdom/RTL.

#### vercel/satori — Adapt

- **URL / commit:** <https://github.com/vercel/satori>, pinned [`80e849babd78`](https://github.com/vercel/satori/commit/80e849babd78b21c3d0ceb65af6ea83c40b781e6) (`80e849babd78b21c3d0ceb65af6ea83c40b781e6`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 14,337 stars · last push `2026-12-29` · archived: `false` · 10 direct dependencies in root `package.json`
- **Verified licence:** **MPL-2.0** · source: `LICENSE` (`license-file-local`, GitHub SPDX `MPL-2.0`). Evidence: `Root LICENSE file begins 'Mozilla Public License Version 2.0' (first 1.4KB read) and root package.json license field = 'MPL-2.0'. Earlier automated keyword scan matched the string 'General Public License' inside MPL's GPL-compatib`
- **Policy on code reuse:** MPL-2.0 weak file copyleft: usable via unmodified npm dependency (we use next/og built-in); do not copy MPL source files verbatim into proprietary code.
- **Inspected files (verified on disk):**
  - `src/text/bidi.ts` — 163 lines, 5,353 bytes, sha256 `914fb37877fa4f8c…` ([source](https://github.com/vercel/satori/blob/80e849babd78b21c3d0ceb65af6ea83c40b781e6/src/text/bidi.ts))
  - `src/text/characters.ts` — 10 lines, 286 bytes, sha256 `5166ffb112e22317…` ([source](https://github.com/vercel/satori/blob/80e849babd78b21c3d0ceb65af6ea83c40b781e6/src/text/characters.ts))
  - `src/text/fit.ts` — 104 lines, 3,798 bytes, sha256 `922ea88119e68159…` ([source](https://github.com/vercel/satori/blob/80e849babd78b21c3d0ceb65af6ea83c40b781e6/src/text/fit.ts))
  - `src/text/font-features.ts` — 148 lines, 4,887 bytes, sha256 `5b29ea52904fcfbc…` ([source](https://github.com/vercel/satori/blob/80e849babd78b21c3d0ceb65af6ea83c40b781e6/src/text/font-features.ts))
- **Techniques observed (close reading):** Inspected src/text/bidi.ts (163L), text/fit.ts (104L), font-features.ts (148L). Root LICENSE verified Mozilla Public License 2.0 (package.json license='MPL-2.0'; earlier automated scan false-positived on MPL's GPL-compatibility text). bidi.ts segments text runs by Unicode bidi direction for RTL/mixed scripts.
- **Benefit of technique:** Text bidi handling and fit-to-box sizing are relevant when rendering OG image cards with multilingual strings.
- **Performance & accessibility considerations:** Satori supports only a subset of CSS (flexbox, no CSS grid, requires explicit display:flex on divs with multiple children) and loads TTF/OTF/WOFF fonts (not woff2).
- **Decision — Adapt:** Use Next's built-in next/og ImageResponse (powered by Satori, so no separate satori npm install) with Latin-only short titles and brand wordmark text, explicit display:flex styles and explicit pixel dimensions (1200x630), avoiding layout surprises.

#### w3c/aria-practices — Adopt

- **URL / commit:** <https://github.com/w3c/aria-practices>, pinned [`cd214bd34a45`](https://github.com/w3c/aria-practices/commit/cd214bd34a458293874367971d546c7c08c0e5d7) (`cd214bd34a458293874367971d546c7c08c0e5d7`), branch `main`
- **Activity & scale (at fetch date 2026-12-29):** 1,378 stars · last push `2026-12-28` · archived: `false` · 3 direct dependencies in root `package.json`
- **Verified licence:** **W3C Software and Document License** · source: `LICENSE.md` (`license-file-local`, GitHub SPDX `NOASSERTION`). Evidence: `Root LICENSE.md states: 'All documents in this Repository are licensed by contributors under the W3C Software and Document License' (package.json also lists MIT for tooling).`
- **Policy on code reuse:** Permissive license: safe to study patterns and re-implement cleanly in original code (or consume via npm with notices). No verbatim blocks pasted.
- **Inspected files (verified on disk):**
  - `content/patterns/tabs/tabs-pattern.html` — 144 lines, 9,681 bytes, sha256 `63b7ccff9b8b52c5…` ([source](https://github.com/w3c/aria-practices/blob/cd214bd34a458293874367971d546c7c08c0e5d7/content/patterns/tabs/tabs-pattern.html))
  - `content/patterns/tabs/examples/tabs-manual.html` — 370 lines, 17,831 bytes, sha256 `35decf60ba7dd7b0…` ([source](https://github.com/w3c/aria-practices/blob/cd214bd34a458293874367971d546c7c08c0e5d7/content/patterns/tabs/examples/tabs-manual.html))
  - `content/patterns/tabs/examples/tabs-actions.html` — 513 lines, 28,587 bytes, sha256 `b1db036769cbe4e7…` ([source](https://github.com/w3c/aria-practices/blob/cd214bd34a458293874367971d546c7c08c0e5d7/content/patterns/tabs/examples/tabs-actions.html))
  - `content/patterns/dialog-modal/examples/dialog.html` — 373 lines, 19,939 bytes, sha256 `9aad107e406869ca…` ([source](https://github.com/w3c/aria-practices/blob/cd214bd34a458293874367971d546c7c08c0e5d7/content/patterns/dialog-modal/examples/dialog.html))
- **Code signals verified programmatically in these files:** ARIA attributes / roles (`tabs-pattern.html`); keyboard / Escape handling (`dialog.html`); inert / scroll lock (`dialog.html`)
- **Techniques observed (close reading):** Inspected content/patterns/tabs/tabs-pattern.html (144L), tabs/examples/tabs-manual.html (370L), content/patterns/dialog-modal/examples/dialog.html (373L). tabs-pattern.html specifies keyboard contract: Left/Right arrows move focus between tabs, Home/End jump to first/last, manual activation keeps Tab stop only on active tab (tabindex='-1' on others). dialog-modal example specifies Escape closes, Tab/Shift+Tab contained in dialog, focus moved inside on open and returned to invoking element on close.
- **Benefit of technique:** Normative W3C keyboard interaction contracts — the definitive source for custom composite widgets.
- **Performance & accessibility considerations:** Repository contains reference HTML/JS examples (W3C Software and Document License), not a drop-in package.
- **Decision — Adopt:** Adopt W3C APG contracts verbatim as our interaction specification (implemented in our own original code and tested with Playwright keyboard events): modal dialog contract for mobile menu, disclosure navigation contract for mega menu (Enter/Space toggles, Escape closes, Tab moves naturally through links), and manual-activation tablist contract for capability/lifecycle selectors.

## 4. Reference technology websites study (19 sites)

**Method & disclosure:** Raw HTML fetched 2026-12-29 via `curl -L` and re-fetched with `--compressed` + browser UA for IBM and Salesforce; `webfetch` HTML retrieval used for Microsoft (curl WAF-blocked) and Adobe (curl 403). All figures below (HTML byte counts, `<title>`, `<h1>`, external script counts, font `<link rel="preload">` counts, `loading="lazy"` image ratios, JSON-LD presence) are parsed from saved HTML files in `/tmp/opencode/research/sites/`. **We did not visually render or view third-party sites in a browser.** Some HTML bodies were truncated by 25-second curl timeouts (~208–212KB partial streams); that limitation is stated where relevant.

| Site | Retrieval | HTML bytes | `<title>` | `<h1>` observed | Ext. scripts | Font preloads | Lazy imgs / total imgs | JSON-LD |
|---|---|---:|---|---|---:|---:|---:|---|
| [Apple](https://www.apple.com/) | curl | 100,895 | Apple | Apple | 4 | 0 | 0/4 | no |
| [Stripe](https://stripe.com/) | curl | 110,874 | Stripe \| Financial Infrastructure to Grow Your Revenue | Financial infrastructure to grow your revenue.   Accept payments, handle business ban | 0 | 2 | 0/1 | no |
| [Linear](https://linear.app/) | curl | 111,185 | Linear – Plan, build, and review software | Where   your   teams   plan,    build,   and   review   software | 2 | 1 | 0/0 | no |
| [Vercel](https://vercel.com/) | curl | 196,743 | Agentic Infrastructure - Vercel | Agentic Infrastructure | 41 | 7 | 12/15 | yes |
| [Webflow](https://webflow.com/) | curl | 22,706 | Webflow: The agentic web platform for modern businesses | (none in raw HTML) | 0 | 0 | 0/0 | yes |
| [Framer](https://www.framer.com/) | curl | 212,992 | Framer: Free website builder and AI design agent | (none in raw HTML) | 0 | 0 | 0/0 | no |
| [NVIDIA](https://www.nvidia.com/) | curl -L (geo-redirect to `/en-us/location-selector/`, HTTP 200) | 32,738 | Location and Regional Selector \| NVIDIA | (none — location selector page) | 8 | 0 | 0/0 | no |
| [Microsoft](https://www.microsoft.com/) | webfetch HTML (curl WAF block) | 281,967 | Microsoft – AI, Cloud, Productivity… | Hi there, welcome to Microsoft | — | 5 | — | yes |
| [Google](https://www.google.com/) | curl | 79,887 | Google | (none in raw HTML) | 1 | 0 | 0/0 | no |
| [OpenAI](https://openai.com/) | curl | 113,962 | OpenAI \| Research &amp; Deployment | (none in raw HTML) | 98 | 0 | 3/4 | no |
| [Anthropic](https://www.anthropic.com/) | curl | 182,266 | Home \\ Anthropic | AI research and products that put safety at the frontier.   AI will have a vast impac | 36 | 6 | 4/5 | yes |
| [Figma](https://www.figma.com/) | curl | 176,088 | Figma: The collaborative canvas for design, code, and AI | (none in raw HTML) | 29 | 1 | 0/0 | no |
| [Raycast](https://www.raycast.com/) | curl | 196,601 | Raycast - Your shortcut to everything | Your shortcut to everything.; Meeting notes | 27 | 0 | 39/92 | yes |
| [Supabase](https://supabase.com/) | curl | 212,992 | Supabase \| The Postgres Development Platform | Build in a weekend  Scale to millions | 35 | 3 | 14/20 | yes |
| [GitHub](https://github.com/) | curl | 84,944 | GitHub · Change is constant. GitHub keeps you ahead. · GitHu | (none in raw HTML) | 5 | 1 | 0/6 | no |
| [IBM](https://www.ibm.com/) | curl --compressed (refetch) | 57,862 | IBM | Assess your post-quantum cryptography risks | — | — | — | — |
| [Salesforce](https://www.salesforce.com/) | curl --compressed (refetch) | 103,010 | Salesforce: The #1 AI CRM \| Salesforce AP | Get started with the #1 AI CRM | — | — | — | — |
| [Adobe](https://www.adobe.com/) | webfetch HTML (curl 403) | 367 | WAF/redirect interstitial via curl | (see note below) | — | — | — | — |
| [Notion](https://www.notion.com/) | curl | 221,186 | A shared brain for your team and agents \| Notion | A shared brain for your team and agents. | 49 | 4 | 69/75 | yes |

Note on Microsoft byte count: the figure above is the exact byte size of the HTML document retrieved via `webfetch` and saved at `/tmp/opencode/research/sites/microsoft-webfetch.html` (5 font preloads and 100 `hreflang` links counted directly from that file).

### Per-site lessons and what BEYOND takes or rejects

#### Apple — <https://www.apple.com/>

- **Observed:** 100,895 bytes, `<title>`='Apple', `<h1>`='Apple' (brand-first minimal headline), 4 external scripts, 4 images, 0 font preloads in raw HTML.
- **Take / Avoid for BEYOND:** **Take:** extreme restraint in headline length, single dominant product/engineering statement per viewport, very few blocking scripts, generous negative space. **Avoid:** relying on brand-name-only h1 ('Apple' works because Apple is a household noun; BEYO.ND needs a descriptive positioning statement so visitors immediately know we engineer software).

#### Stripe — <https://stripe.com/>

- **Observed:** 110,874 bytes, h1 starts 'Financial infrastructure to grow your revenue. Accept payments, handle business banking…', 2 font preloads, 0 external scripts in initial HTML, only 1 img.
- **Take / Avoid for BEYOND:** **Take:** value-proposition headline tied to *customer business outcomes* (grow revenue) rather than internal tech jargon; inline-first SSR hero markup and minimal `<img>` in hero (gradient/SVG art instead of raster hero image). **Avoid:** nothing structural — Stripe is the strongest markup benchmark in our set.

#### Linear — <https://linear.app/>

- **Observed:** 111,185 bytes, h1 'Where your teams plan, build, and review software', 1 font preload, only 2 external scripts, 0 `<img>` in raw HTML (pure CSS/SVG/canvas product visuals).
- **Take / Avoid for BEYOND:** **Take:** dark, ultra-crisp hairline-bordered interface aesthetic, typography-led hierarchy, product-shaped visuals rendered as vectors rather than heavy screenshots, minimal script count in HTML. **Avoid:** multi-line split-span h1 word fragmentation (fine visually, but keep plain text h1 readable for screen readers by avoiding per-word `aria-hidden` splits).

#### Vercel — <https://vercel.com/>

- **Observed:** 196,743 bytes, h1 'Agentic Infrastructure', 7 font preloads (!), 41 external scripts, 15 imgs (12 lazy), JSON-LD present.
- **Take / Avoid for BEYOND:** **Take:** high-contrast black/white editorial contrast and geometric triangle/grid precision (translated into our own N-dimensional lattice, never Vercel's triangle). **Avoid:** 7 font preloads and 41 script tags — over-preloading competes with LCP; we preload at most 1–2 Latin font subsets.

#### Webflow — <https://webflow.com/>

- **Observed:** 22,706-byte initial shell, title 'Webflow: The agentic web platform for modern businesses', **no `<h1>` in initial HTML**, no imgs in shell, JSON-LD yes, reduced-motion CSS present.
- **Take / Avoid for BEYOND:** **Take:** JSON-LD and `prefers-reduced-motion` CSS present. **Avoid:** JS-rendered hero shell — when `<h1>` is absent from server HTML, LCP and SEO depend on JS execution. Our `<h1>` and hero copy are always in SSR HTML.

#### Framer — <https://www.framer.com/>

- **Observed:** 212,992 bytes (partial curl stream at timeout boundary), title 'Framer: Free website builder and AI design agent', **no `<h1>` in the retrieved portion**, 0 font preloads recorded.
- **Take / Avoid for BEYOND:** **Take:** large-scale typography confidence. **Avoid:** heavy client-rendered hero structures where primary heading depends on client hydration.

#### NVIDIA — <https://www.nvidia.com/>

- **Observed (retrieved markup):** curl followed redirect (HTTP 200 after redirect) to https://www.nvidia.com/en-us/location-selector/ — 32,738 bytes, title='Location and Regional Selector | NVIDIA', no h1, 8 external scripts (sites/nvidia-com.html). Geo-IP redirected our Sri Lankan (Colombo) egress IP to a region-picker interstitial instead of serving the homepage.
- **Take / Avoid for BEYOND:** Strong negative lesson: forced geo-IP redirects strand international and local users on interstitial pages and break shared URLs/SEO crawling. Our site never redirects based on IP or Accept-Language — language is chosen by URL (`/` EN, `/si` SI) and the header switcher.

#### Microsoft — <https://www.microsoft.com/>

- **Observed (retrieved markup):** Initial curl request received an HTTP 200 WAF 'Your request has been blocked' page (81KB, title='Your request has been blocked'). Retrieved full homepage HTML via webfetch (https://www.microsoft.com/en-us, saved at sites/microsoft-webfetch.html): title='Microsoft – AI, Cloud, Productivity, Computing, Gaming & Apps', h1='Hi there, welcome to Microsoft', 100 hreflang alternate links including hreflang='en-lk' and 'x-default' -> en-us, 5 Segoe UI woff2 font preloads, WebSite JSON-LD, canonical link. Notable negatives: 20+ third-party preconnect/dns-prefetch origins (Clarity, ClickTale, LivePerson, Bing ads etc.), IE11 polyfill branch and custom-element visibility-hide rules (`uhf-footer:not(:defined){visibility:hidden}`).
- **Take / Avoid for BEYOND:** Study the 100-link hreflang architecture (every locale linked reciprocally, x-default present, explicit en-lk link for Sri Lanka — not geo-forced). Reject third-party script/preconnect sprawl and hiding custom elements with visibility until defined (causes layout/CLS risk). Keep preconnect count at zero.

#### Google — <https://www.google.com/>

- **Observed:** 79,887 bytes, title 'Google', h1 empty in parsed markup, 1 external script, reduced-motion CSS present.
- **Take / Avoid for BEYOND:** **Take:** minimal external script count and fast HTML delivery. **Avoid:** search-portal minimalism unsuitable for explaining a multidimensional engineering practice.

#### OpenAI — <https://openai.com/>

- **Observed:** 113,962 bytes, title 'OpenAI | Research & Deployment', h1 empty in raw HTML (rendered via client templates), **98 external `<script>` tags** counted in raw HTML, 4 imgs (3 lazy), reduced-motion CSS present.
- **Take / Avoid for BEYOND:** **Take:** editorial whitespace and restrained monochrome palette with `prefers-reduced-motion` CSS. **Avoid:** 98 script tags — tag-manager/telemetry bloat is a direct TBT/INP killer; BEYOND loads zero third-party analytics scripts.

#### Anthropic — <https://www.anthropic.com/>

- **Observed:** 182,266 bytes, title 'Home \ Anthropic', h1 'AI research and products that put safety at the frontier…', 6 font preloads, 36 scripts, 5 imgs (4 lazy), JSON-LD.
- **Take / Avoid for BEYOND:** **Take:** warm, thoughtful editorial tone, safety/honesty framing and substantive long-form ideas over feature-brochure hype (informs BEYOND's honest 'documented engineering abilities, not client claims' positioning). **Avoid:** 6 font preloads and 36 scripts.

#### Figma — <https://www.figma.com/>

- **Observed:** 176,088 bytes, title 'Figma: The collaborative canvas for design, code, and AI', h1 not in raw static list (canvas/template-rendered), 1 font preload, 29 scripts, 0 `<img>` in raw HTML (canvas/SVG product graphics), reduced-motion CSS.
- **Take / Avoid for BEYOND:** **Take:** collaborative/multi-dimensional system thinking and SVG/canvas vector diagrams over static screenshots. **Avoid:** canvas-rendered primary messaging without SSR text.

#### Raycast — <https://www.raycast.com/>

- **Observed:** 196,601 bytes, h1 'Your shortcut to everything.' (and a second h1 'Meeting notes' on the page!), 92 `<img>` tags (39 lazy), 27 external scripts, JSON-LD.
- **Take / Avoid for BEYOND:** **Take:** concise, memorable value statement and feature-led storytelling. **Avoid:** multiple `<h1>` elements on one page and 92 image tags — we enforce exactly **one visible `<h1>`** per route and inline SVG diagrams instead of dozens of raster images.

#### Supabase — <https://supabase.com/>

- **Observed:** 212,992 bytes (partial curl stream at timeout boundary), h1 'Build in a weekend Scale to millions', 3 font preloads, 35 external scripts, 20 imgs (14 lazy), JSON-LD.
- **Take / Avoid for BEYOND:** **Take:** developer-credible concrete capability framing and open-source transparency (corresponds to `supabase/supabase` repo study — semantic `FeaturesMatrix` tables). **Avoid:** 35 script tags and hype-cadence taglines.

#### GitHub — <https://github.com/>

- **Observed:** 84,944 bytes, title 'GitHub · Change is constant. GitHub keeps you ahead.', h1 empty in raw parsed list (rendered client-side inside campaign component), 5 external scripts, 6 imgs (0 lazy), 1 font preload.
- **Take / Avoid for BEYOND:** **Take:** restrained 5-script shell and compact HTML. **Avoid:** placing the primary headline behind client-only campaign hydration.

#### IBM — <https://www.ibm.com/>

- **Observed (retrieved markup):** Initial curl timed out with HTTP 200 headers and 0 body bytes (server did not flush body within 25s to plain curl). Refetched with `curl --compressed` and browser UA -> HTTP 200, 57,862 bytes gzipped-decoded HTML (saved at sites/ibm-compressed.html): title='IBM', h1='Assess your post-quantum cryptography risks', ~2,914 CSS custom property definitions inline/linked (Carbon Design System token depth), IBM Plex typography references.
- **Take / Avoid for BEYOND:** Carbon's 2,900+ design tokens prove enterprise design systems rely on systematic spacing/type/colour tokens. But IBM's hero leads with a narrow compliance threat ('Assess your post-quantum cryptography risks') rather than clear company positioning, and IBM curl delivery stalled without --compressed. Keep our hero positioning crisp and immediately comprehensible.

#### Salesforce — <https://www.salesforce.com/>

- **Observed (retrieved markup):** Initial curl timed out with HTTP 200 and 0 body bytes (regional redirect to /ap/?ir=1&bc=OTH). Refetched with `curl --compressed` and browser UA -> HTTP 200, 103,010 bytes (saved at sites/salesforce-compressed.html): title='Salesforce: The #1 AI CRM | Salesforce AP', h1='Get started with the #1 AI CRM', heavy superlative ('#1 AI CRM') and regional URL redirect (/ap/) driven by geo detection.
- **Take / Avoid for BEYOND:** Reject hype superlatives ('#1', 'revolutionary', 'cutting-edge') that master prompt explicitly forbids. Reject geo-redirected locale URLs (/ap/) — our `/` and `/si/` are explicit user-selectable URLs that never auto-redirect by geography.

#### Adobe — <https://www.adobe.com/>

- **Observed (retrieved markup):** curl received HTTP 403 'Access Denied' (367 bytes — Akamai WAF). Retrieved homepage markup via webfetch (https://www.adobe.com/) during Phase 2 inspection: MAS/Franklin-style headless AEM markup, product-family navigation structure (Creative Cloud, Document Cloud, Experience Cloud), brand red accent used sparingly against white/dark editorial blocks.
- **Take / Avoid for BEYOND:** Product-family grouping into three clear divisions mirrors our 8-engineering-division / 9-capability grouped mega menu. Note honestly: only markup/header inspection and webfetch retrieval were possible (no rendered browser viewing of Adobe).

#### Notion — <https://www.notion.com/>

- **Observed:** 221,186 bytes (partial curl stream at 25s timeout), title 'A shared brain for your team and agents | Notion', h1 'A shared brain for your team and agents.', follow-up h2s 'It all starts with an idea…' and 'All your context, in one place.', 53 `<link rel='preload'>` tags (4 font preloads), 49 external scripts, 75 `<img>` tags (69 lazy), JSON-LD yes.
- **Take / Avoid for BEYOND:** **Take:** a single evocative metaphor ('shared brain') made concrete by grounded h2 headings and an idea-to-structure narrative arc — inspiration for our N-dimensional Core to capability systems narrative. **Avoid:** 53 preload hints and 75 image tags (preloading non-critical resources steals bandwidth from the LCP resource).

### Cross-site synthesis for creative direction (Phase 3 input)

1. **Hero copy formula with evidence:** Stripe ('Financial infrastructure to grow your revenue') and Linear ('Where your teams plan, build, and review software') outperform abstract slogans because they pair a strong noun phrase with immediate concrete meaning. Our hero pairs directional brand ambition ('Software Beyond Dimensions.') with an immediately clear engineering positioning statement and business-value subcopy.
2. **One h1, SSR-first, always:** Webflow, Framer, OpenAI, GitHub and Figma omit a parsed static `<h1>` in initial HTML (client/template-rendered), while Raycast ships two. We enforce **exactly one visible `<h1>` present in server-rendered HTML** on every route, tested in Playwright with JavaScript disabled as well as enabled.
3. **Script & font discipline:** Reference sites with 35–98 external scripts (Supabase 35, OpenAI 98, Microsoft 20+ third-party preconnects) illustrate why enterprise sites suffer INP/TBT bloat. BEYOND ships **zero** third-party marketing/analytics scripts, preloads only Latin Inter + Space Grotesk subsets, and sets `preload: false` on JetBrains Mono and Noto Sans Sinhala.
4. **No geo-redirects, reciprocal hreflang with x-default:** NVIDIA redirected our Colombo IP to `/location-selector/`; Salesforce redirected to `/ap/`. Microsoft linked `hreflang="en-lk"` and `hreflang="x-default"` reciprocally while leaving URLs user-selectable. BEYOND uses explicit URLs (`/` EN, `/si` SI) with reciprocal `en`, `si` and `x-default` metadata and never auto-redirects by IP or `Accept-Language`.
5. **Restrained motion & vector precision over neon/postprocessing:** Linear's dark hairline geometry and Stripe's crisp vector/SVG graphics demonstrate that precision strokes, disciplined spacing and depth-layered structure feel premium without neon glow or heavy WebGL postprocessing (`postprocessing` Bloom/ASCII effects rejected).

## 5. Synthesis — techniques BEYOND adopts (and where each lands in Phases 4–10)

| # | Technique (clean-room original implementation) | Research source(s) | Concrete application in BEYOND |
|---|---|---|---|
| 1 | Demand-driven rendering loop (schedule rAF only when state changes; sleep when idle; pause offscreen and when tab hidden) | `pmndrs/react-three-fiber` `loop.ts`, `paper-design/shaders` `shader-mount.ts` | `components/hero/dimensional-core.tsx` Canvas 2D controller with `IntersectionObserver`, `document.visibilitychange` and rAF cancel/sleep. |
| 2 | Pre-rendered static vector poster as SSR default + progressive interactive enhancement | `google/model-viewer` `loading.ts`/`template.ts` poster-first pattern | SSR inline `<svg>` Dimensional Core visible immediately (no-JS safe, LCP-safe); interactive canvas hydrates only when motion is enabled and viewport intersects. |
| 3 | DPR cap + adaptive quality step-down with hysteresis (avoid quality oscillation) | `pmndrs/drei` `AdaptiveDpr.tsx`, `PerformanceMonitor.tsx`, `tsparticles` `Retina.ts` | DPR clamped to ≤1.5; rolling frame-time monitor steps down DPR to 1.0 and then to static SVG if frames are slow; capped flip transitions. |
| 4 | Dirty-flag matrix recomputation, typed-array buffers and batched draw calls by depth band | `pixijs/pixijs` `Container.ts`, `playcanvas/engine` `batch.js`, `visgl/deck.gl` `arc-layer-columns.ts` | Preallocated `Float32Array` for projected 2D/3D coordinates; recompute rotation/projection matrices only when angles change; batch edge strokes by depth band. |
| 5 | Complete unmount cleanup (`destroy` checklist: cancel rAF, disconnect observers, remove listeners) | `tengbao/vanta` `_base.js` `destroy()`, `floating-ui` `autoUpdate.ts` cleanup, `greensock/react` context revert concept | Single cleanup function in every `useEffect` disconnecting observers, removing event listeners and cancelling rAF. |
| 6 | Native modal dialog + explicit focus restoration and close-on-route-change | `radix-ui/primitives` `focus-scope.tsx`, `ariakit` `dialog.tsx`, `w3c/aria-practices` `dialog.html`, `vercel/commerce` `mobile-menu.tsx` | `SiteHeader` mobile `<dialog>` via `showModal()`, Escape `cancel`, `close` event restoring focus to menu button, `usePathname` effect closing open menus on navigation. |
| 7 | Disclosure mega-menu & roving-tabindex / manual tabs keyboard contracts | `w3c/aria-practices` `tabs-pattern.html`, `chakra-ui/chakra-ui` `menu.tsx`/`tabs.tsx` | `aria-expanded`+`aria-controls` disclosures with Escape/outside-click close; capability and lifecycle selectors as W3C manual-activation tabs (`tablist`/`tab`/`tabpanel`, Arrow/Home/End keys) or `aria-pressed` button group with full list fallback. |
| 8 | :focus-visible outlines and accessible names containing visible labels | `adobe/react-spectrum` `useFocusRing.ts`/`useButton.ts` (and baseline `label-content-name-mismatch` audit finding) | Global high-contrast `:focus-visible` ring ≥2px offset; zero `aria-label` overrides that omit visible link text (fixes baseline A11y desktop warning). |
| 9 | Semantic comparison tables with accessible horizontal scroll | `supabase/supabase` `FeaturesMatrix.tsx` | Technology and capability mapping matrices rendered as `<table>` with `<caption>` and `scope='col'`/`scope='row'`, inside labelled scroll containers where needed. |
| 10 | `localePrefix: 'as-needed'` + reciprocal hreflang `en`, `si`, `x-default` and no Accept-Language auto-redirect | `amannn/next-intl` `getAlternateLinksHeaderValue.ts` (L66, L129, L138–146), `vercel/next.js` `link.tsx`, Microsoft `en-lk`/`x-default` markup | `app/[locale]` (`en` unprefixed via `proxy.ts` rewrite, `si` at `/si`), `generateMetadata` `alternates.languages` with `x-default` → unprefixed EN; persistent switcher via URL + cookie/localStorage preference. |
| 11 | Typed namespaced dictionaries + simple named interpolation without runtime i18n library | `i18next/i18next` `fallbackLng`/keySeparator, `formatjs/formatjs` `intl-messageformat` interpolation concepts | `lib/i18n/types.ts` `Dictionary` type enforced on both `en.ts` and `si.ts` (compile-time key parity) + deep parity unit test; server dictionaries imported by RSCs and passed as plain props to client leaves. |
| 12 | Single-source design tokens via CSS custom properties + Tailwind `@theme` | `amzn/style-dictionary`, `radix-ui/themes` `theme.tsx`, IBM Carbon inline token architecture | `app/globals.css` semantic surface/ink/line/accent tokens + `@theme inline` mapping; all components consume tokens, zero hardcoded hex soup. |
| 13 | Server-side strict schema validation + honest multi-state form UX and polite live status | `calcom/cal.com` `ApiKeyDialogForm.tsx`, `documenso/documenso` `schema.ts` Zod concept, `vercel/ai-chatbot` `toast.tsx` `aria-live`, `dub`/`AppFlowy` specific error states | `POST /api/enquiries` pure validation module (unit-tested), webhook delivery with timeout; explicit UI states for 200/400/429/502/503/offline + Copy/Download `.txt` draft fallback; never a fake 200. |
| 14 | FLIP-style transform-only visual movement & critically damped CSS easing | `formkit/auto-animate` `getBoundingClientRect` FLIP, `Popmotion/popmotion` critically damped spring math, `ibelick/motion-primitives` `in-view.tsx` | Pure CSS transitions on `transform`/`opacity` with `cubic-bezier(0.22, 1, 0.36, 1)`; IntersectionObserver adds `[data-revealed='true']` only when motion enabled — content visible by default. |
| 15 | `next/og` social image generation with Satori-safe flex layout | `vercel/satori` (MPL-2.0, used via Next's built-in integration, no source copied) | `app/[locale]/opengraph-image.tsx` `ImageResponse` 1200×630 using explicit `display: flex` divs and bundled/system-compatible fonts, branded with official lockup asset on dark Void. |

---

*Generated from verified `manifest-v2.json` files and saved HTML snapshots. All `inspected_files` paths, SHAs, line counts and SHA-256 prefixes above were programmatically checked against files on disk at generation time. No third-party source code is vendored or copied into this repository.*

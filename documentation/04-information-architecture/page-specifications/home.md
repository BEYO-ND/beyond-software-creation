# Home Page Specification

**Status:** Proposed
**Owner:** Product lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, analytics, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-002, REQ-UX-001, REQ-UX-003, REQ-3D-001, REQ-3D-005, REQ-CHR-007, REQ-PERF-005

---

## 1. Purpose

Specifies the entry page of beyond.lk: the first-minute message, how the three
identities are expressed, and how the immersive and conventional paths coexist
without one blocking the other.

## 2. Scope

Covers the English home page (`/`) and its Sinhala equivalent (`/si/`): content
hierarchy, sections, interactions, 3D and Character entry points, SEO, analytics
and acceptance. Global navigation internals are in
[navigation-system.md](../navigation-system.md); Universe scene design belongs to
the 3D experience documentation.

## 3. Page identity

| Field | Value |
| --- | --- |
| Page ID | PG-001 |
| URLs | `/` (EN) · `/si/` (SI) |
| Type / mode | Static hub · Standard by default, Immersive entry optional |
| Priority / phase | Must · Phase 1 (3D entry Phase 2, Character entry Phase 3) |
| Indexability / control | Index · Hybrid (code shell, CMS editorial blocks) |

## 4. Purpose

Give every audience one clear answer to "is this for me?" and one obvious next
step, while demonstrating engineering depth rather than claiming it.

## 5. Target audience

Business owners and managing directors · CTOs and technical evaluators ·
operations and enterprise decision-makers · industry seekers · Sinhala-speaking
visitors · researchers and potential partners. All are served by one page without
a separate "technical mode".

## 6. User intent

"Is this a serious engineering company?" · "Do they understand my problem?" ·
"Can they do what they claim?" · "How do I start?" · "Can I read this in Sinhala?"

## 7. Main message

**Advanced engineering, beyond dimensions.** BEYO.ND connects enterprise
software, AI, automation, cloud, data, cybersecurity, research and emerging
technology to solve complex business problems. The page must show the
connection, not only state it.

## 8. Content hierarchy

| Priority | Content | Must survive without JS/3D |
| --- | --- | --- |
| P0 | H1, one-sentence proposition, primary CTA | Yes |
| P0 | Three identities (technology company, innovation studio, enterprise partner) | Yes |
| P1 | Engineering capability summary and division links | Yes |
| P1 | Industries entry | Yes |
| P1 | Products and research teaser with honest statuses | Yes |
| P1 | Closing CTA | Yes |
| P2 | Interactive Ecosystem teaser | Yes (text link) |
| P2 | Trust signals: bilingual, accessibility target, privacy-first, security practice, transparent statuses | Yes |
| P2 | Character entry ("Ask ORIN", text-first) | Yes (absent is acceptable) |
| P3 | Insights teaser | Yes |

## 9. Page sections

| # | Section | Content | Component | Control |
| --- | --- | --- | --- | --- |
| 1 | Hero | H1 "Advanced engineering, beyond dimensions." Subline naming the disciplines and complex business problems. Primary CTA, secondary "Explore engineering", tertiary "Enter the Universe" (3D, opt-in). | Hero with optional 3D poster | CMS copy / code layout |
| 2 | Identity strip | Three short cards: established technology company · engineering innovation and research studio · trusted enterprise partner. Each links to About, Research, Solutions. | 3-card row | CMS |
| 3 | Engineering teaser | 8 proposed division cards with one-line outcomes plus "View all engineering". | Card grid | CMS references |
| 4 | Ecosystem teaser | "See how the pieces connect" with HTML mini-map or labelled diagram and a link to `/ecosystem/`. 3D entry only if the scene is available. | Diagram + CTA | Code + CMS copy |
| 5 | Industries teaser | Six featured industries plus "All industries"; industry order owner-controlled. | Chips/cards | CMS |
| 6 | Products & research | Published products (status badge) and latest research/publication; honest empty states: "No released products yet – explore what is in research." | Mixed card rail | CMS |
| 7 | Trust signals | Bilingual EN/SI, WCAG 2.2 AA target (not a certification claim), privacy-first analytics, security disclosure, transparent portfolio statuses. No logos or counters. | Icon + text list | CMS |
| 8 | Character entry | "Ask ORIN" card: text-first, explains it is a digital assistant, never auto-opens. | Dismissible card | CMS + code |
| 9 | Insights teaser | Two or three latest articles. | Card rail | CMS |
| 10 | Closing CTA | "Have a complex problem? Start with a conversation." Primary CTA + non-AI form path. | CTA band | CMS |

## 10. Navigation

- Global header with primary nav, language, mode, search, Character launcher and CTA.
- No breadcrumbs on Home.
- Hero links act as in-page entry points to sections 3, 4 and 6; they are real anchors with focus handling.
- Footer carries the full site map. Home never duplicates the whole navigation as a link farm.

## 11. Interactions

- Primary CTA navigates; no modal on the critical path.
- Cards have a single clear target; hover and focus states are equivalent.
- "Enter the Universe" is click-to-load with an honest size/time hint and a visible exit.
- Language switch preserves the page; mode switch preserves scroll and content.
- Character entry opens a paused, muted, text-first panel; closing restores focus.
- Any motion respects `prefers-reduced-motion`; no autoplay video or audio.

## 12. 3D experiences

**Present in the Universe teaser (Phase 2), optional.** A static labelled poster renders first; the visitor chooses to load the interactive scene. Quality follows the low–ultra tiers in the responsive behaviour document. The no-3D fallback, no WebGL, save-data or reduced motion receive the poster plus a DOM node list linking to Engineering, Ecosystem and Industries. The canvas is one tab stop, has an accessible name and instructions, and never contains information absent from the DOM. "Exit to standard view" is always visible; loading never blocks the H1 or CTA.

## 13. Character interactions

**Optional (Phase 3, or Phase 1 only if performance and accessibility gates pass).** The launcher is an explicit button, not an auto-opening overlay. ORIN is paused and muted by default, discloses that it is a digital being and an AI assistant, offers text output with a transcript for any voice, supports English and Sinhala, and can be closed with Escape at any time. It never covers the H1, CTA, consent controls or form fields, and never speaks without consent. With no Character, the page is complete.

## 14. Calls to action

| CTA | Placement | Destination | Style |
| --- | --- | --- | --- |
| Start a conversation | Hero, closing band | `/contact/` | Primary |
| Explore engineering | Hero | `/engineering/` | Secondary |
| Enter the Universe | Hero / ecosystem teaser | Immersive mode | Tertiary, opt-in |
| View all industries | Industries teaser | `/industries/` | Inline |
| Ask ORIN | Character card | Character panel | Optional |
| Read latest insight | Insights teaser | Article | Inline |

## 15. Responsive behaviour

Mobile-first. At `xs`–`sm`: single column, hero text before any 3D poster, cards stacked, CTA full-width but not sticky over content, Character launcher in the header (not floating over the CTA). `md`: two-column card grids. `lg`+: 12-column editorial layout with asymmetric hero. No horizontal scroll at 320 px or 400% zoom. Sinhala uses the tested Sinhala stack with line height 1.7–1.9.

## 16. Accessibility

One H1; logical heading order; landmarks; skip link first; the canvas is hidden from assistive technology while the DOM list mirrors it; focus moves to the new H1 on route change; all controls ≥ 44 × 44 px; text and non-text contrast meet WCAG 2.2 AA; no colour-only status; reduced motion gives a still scene; the page is fully usable at 200% zoom and with JS disabled.

## 17. SEO

| Item | Specification |
| --- | --- |
| Title pattern | `BEYO.ND – N-DIMENSIONAL \| Advanced Engineering Company` (≤ 60 characters) |
| Meta description | 140–160 characters: what BEYO.ND engineers, for whom, and the next step. No superlatives, no client claims. |
| Schema | `Organization` (name, url, logo when supplied, sameAs when supplied) + `WebSite` (with `SearchAction` only if site search is live) |
| Canonical | `https://beyond.lk/` self-referencing |
| hreflang | `en` → `/`, `si` → `/si/`, `x-default` → `/` (only when `/si/` is published and approved) |
| Open Graph | `og:locale en_LK`, alternate `si_LK`, default brand card `[OWNER INPUT REQUIRED: OG image asset]` |

## 18. Analytics events

`page_view` {path, locale, device_class} · `cta_click` {cta_id, location, destination} ·
`card_click` {card_type, id, section} · `universe_enter` {entry_point, quality_tier} ·
`universe_exit` {entry_point, duration_bucket} · `character_open` {entry_point, mode} ·
`language_switch` {from, to, path} · `mode_switch` {from, to}. No personal data.

## 19. Dependencies

Official logo and OG asset · brand tokens · CMS content for divisions, industries,
products and research · 3D Universe scene and fallback poster · Character
implementation and privacy controls · Sinhala translation with native review ·
analytics taxonomy · consent configuration.

## 20. Acceptance criteria

- [ ] A first-time visitor can state what BEYO.ND does after two minutes (testable).
- [ ] All three identities are present in text, not only in imagery.
- [ ] The page is complete and attractive with JS disabled, without WebGL and with reduced motion.
- [ ] No customer, award, certification, statistic or client logo is implied or invented.
- [ ] Every teaser has an honest empty state when no content is published.
- [ ] Primary CTA is reachable within the first viewport in every breakpoint.
- [ ] Sinhala page has parity of intent and structure.
- [ ] Lighthouse budgets pass on representative mid-tier mobile.

## Open questions

- Which industries appear first on Home? `[OWNER INPUT REQUIRED: priority order]`
- Should the Character card ship in Phase 1 if its gates pass, or wait for Phase 3?
- Is a short brand film planned? If so, it is opt-in with captions and a transcript.

## Related documentation

- [Sitemap](../sitemap.md) · [Navigation system](../navigation-system.md)
- [Philosophy page](philosophy.md) · [About page](about.md) · [Contact page](contact.md)
- [UX strategy](../../05-user-experience/ux-strategy.md) · [User journeys](../../05-user-experience/user-journeys.md)
- [Accessibility experience](../../05-user-experience/accessibility-experience.md)
- [Master requirements](../../MASTER_REQUIREMENTS.md)

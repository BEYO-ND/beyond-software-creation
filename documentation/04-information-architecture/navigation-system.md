# Navigation System

**Status:** Proposed
**Owner:** Information architecture lead · design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-003, REQ-UX-002, REQ-UX-005, REQ-A11Y-002, REQ-CHR-006, REQ-3D-005

---

## 1. Purpose

Specifies how visitors move through BEYO.ND: primary and secondary navigation,
mega-menus, mobile drawer, breadcrumbs, footer, in-page navigation, search,
language switching, immersive entry points and the keyboard rules that keep it
usable without 3D, AI or a mouse.

## 2. Scope

Covers global and contextual wayfinding across the public site; not the 3D scene's
spatial controls (documented with the 3D experience) or the future portal's navigation.

## 3. Principles

1. **Seven or fewer primary items.** The interaction design already limits the
   primary bar; overflow goes to a "More" group, never to an unlabelled icon.
2. **Click, not hover.** Mega-menus open on click, Enter or Space; hover only
   previews a visual state.
3. **Always an exit.** Escape closes any overlay; "Exit to standard view" is
   always visible in Immersive.
4. **Language is never buried.** The switcher is visible in the header and at the
   top of the mobile drawer.
5. **You are here.** Breadcrumbs, `aria-current` and headings show location; immersion stays optional, since 3D and the Character are entry points, not gates.

## 4. Global elements

| Element | Order in DOM | Behaviour |
| --- | --- | --- |
| Skip links | 1 | "Skip to main content" (visible on focus); optional "Skip to footer navigation" |
| Logo (Home link) | 2.1 | Accessible name "BEYO.ND home"; official logo `[OWNER INPUT REQUIRED: logo file]` |
| Mode switch | 2.3 | Standard / Guided / Immersive; state announced |
| Language switcher | 2.4 | EN ↔ SI, preserves path |
| Search trigger | 2.5 | Opens `/search/` or inline field |
| Character launcher | 2.6 | Optional; hidden until enabled; never auto-opens |
| Utility links | 2.8 | Portal entry; only where space allows on desktop |

`main` and `footer` landmarks follow the header; breadcrumbs sit below it on
every non-home page. On mobile the header holds four targets (logo, menu,
language, CTA); search and portal move into the drawer.

## 5. Primary navigation

| Order | Label | Destination | Type |
| --- | --- | --- | --- |
| 1 | Engineering | `/engineering/` | Mega-menu |
| 2 | Solutions | `/solutions/` | Mega-menu |
| 3 | Intelligence | `/ai/` | Mega-menu |
| 4 | Research | `/research/` | Direct link |
| 5 | Insights | `/insights/` | Direct link |
| 6 | About | `/about/` | Mega-menu |
| 7 | Start a conversation | `/contact/` | CTA button (not part of the tab sequence of the menu bar) |

The CTA is visually distinct but not forced: pages keep their own primary action.

## 6. Mega-menu structure

Each panel has three columns: a section index, a curated link set and a featured
slot. Featured slots are CMS-controlled and fall back to a static capability
link when empty.

| Menu | Column 1 – Section | Column 2 – Explore | Column 3 – Featured |
| --- | --- | --- | --- |
| Engineering | Engineering overview · 8 proposed divisions | Capability Universe (3D, opt-in) · Interactive Ecosystem · Technology Laboratory | Latest research or insight; "Talk to an engineer" |
| Solutions | Solutions overview · Industries · Products · Projects · Case Studies | Six featured industries · All industries | Featured product or project **only if published**; otherwise a capability spotlight; "Start a project" |
| Intelligence | AI Experiences hub · Business Intelligence | Business Assessment · Solution Concept Generator · Project Estimator · Project Discovery | "What this AI does and does not do" · "Prefer a person?" → Contact · "Ask ORIN" (text-first) |
| About | About BEYO.ND · Philosophy | Consultation · Contact · Client Portal entry | Latest publication; language note |

Menu rules: one panel open at a time; focus moves to the first item on open;
Escape closes and returns focus to the trigger; arrow keys move within a column,
Tab leaves at the end; no auto-open on hover; max two levels.

## 7. Secondary and contextual navigation

| Pattern | Where | Rule |
| --- | --- | --- |
| Section tabs | Industries, Products, Projects, Insights, Publications | Tabs filter or switch views; active tab is `aria-current`; URL reflects the view if it is canonical |
| Related links rail | Detail pages, articles | 3–5 genuinely related items by taxonomy, never random |
| Previous / next, back to hub | Article series, detail templates | Optional; label the target title; breadcrumbs remain |
| In-page table of contents | Long pages and articles | Generated from H2/H3; sticky on desktop, collapsible on mobile |
| Pagination | Listing pages | Numbered pages with accessible names; `rel=next/prev` hints; page 2+ self-canonical |
| AI tool step nav | AI flows | Progress, back, save and exit, non-AI alternative always visible |
| Enquiry step nav | Contact / consultation | Step number, title, progress, save and resume |

## 8. Breadcrumbs

- Format: `Home / Engineering / Enterprise Software`, current page as plain text with `aria-current="page"`; mirrors the **canonical URL hierarchy**, not the menu grouping (Industries sits under Solutions in the menu but breadcrumbs read Home / Industries / Healthcare).
- Hidden on Home; maximum four levels; on mobile the middle levels collapse to an ellipsis menu.
- Emitted as `BreadcrumbList` structured data; back links never replace breadcrumbs.

## 9. Footer

Five groups plus a bottom bar, collapsed into accordions on mobile.

| Group | Links |
| --- | --- |
| Explore | Engineering · Solutions · Industries · Products · Projects · Case Studies |
| Intelligence & research | AI Experiences · Business Intelligence · Interactive Ecosystem · Technology Laboratory · Research & Development |
| Company | About · Philosophy · Insights · Publications · Consultation · Contact |
| Trust | Privacy · Terms · Security · Accessibility · System status |
| Utility | Search · Language switch · Client Portal entry · Sinhala/English |

Bottom bar: `© {year} BEYOND Software Creation` with legal entity `[OWNER INPUT
REQUIRED]`, any confirmed "Built in Sri Lanka" wording, and the current locale.
Social profiles appear only when `[OWNER INPUT REQUIRED: official profiles]` exist.

## 10. Mobile navigation

1. Menu button with accessible name and `aria-expanded`.
2. Full-height drawer with focus trapped; Escape or close restores focus to the button.
3. Language switch at the top; search and portal entry follow.
4. Sections expand in place, maximum two levels; no third-level screen.
5. Primary CTA pinned at the bottom; the mode switch is explained; Character and 3D entries are labelled and optional.

## 11. Search

- Entry points: header trigger, `/search/` and footer. Scope: all published pages, divisions, industries, products, projects, articles and publications in the current locale, falling back to English with a notice.
- Filters: content type, locale; sort by relevance, then recency.
- Empty query shows popular sections; zero results explains what was searched and offers the enquiry path.
- Search pages are `noindex`; Postgres full-text search is used initially, with Meilisearch deferred. Full query strings are never sent to analytics, only length and result count.

## 12. Language switcher

- Always visible: the target language in its own script ("සිංහල" on English pages, "English" on Sinhala pages) plus the current language in short form.
- Preserves path, safe query state and form drafts; missing translations land on the labelled fallback, never a silent 404 or the home page.
- No automatic redirect from `Accept-Language`; a dismissible suggestion may appear once per session.
- The choice is kept in functional storage and never overrides an explicit URL.

## 13. Character and 3D entry points

| Entry point | Location | Behaviour |
| --- | --- | --- |
| Enter the Universe | Home hero (secondary), Engineering overview, Interactive Ecosystem | Opt-in; click-to-load; static poster + DOM node list first |
| Ask ORIN | Intelligence mega-menu, Home (optional), Ecosystem | Text-first launcher; paused and muted by default |
| Character dock / overlay | Global when enabled | Dismissible; text/voice toggle; transcript; close returns focus |
| Mode switch | Header on pages with immersive content | Standard → Guided → Immersive; context preserved |

3D and Character entries are hidden where they add nothing (forms, legal pages, error pages) and always have a non-3D, non-AI equivalent.

## 14. Skip links and landmarks

- First tab stop: "Skip to main content"; landmarks are `header`, labelled `nav`s, `main`, `footer` and `search` where present.
- One H1 per page; landmarks and headings form a complete outline without the canvas.
- No positive `tabindex`; focus is visible with a 3:1 contrast indicator.

## 15. Keyboard behaviour

| Key | Context | Behaviour |
| --- | --- | --- |
| Tab / Shift+Tab | Global | Logical order; skip link first; canvas is one stop |
| Enter / Space | Menus, buttons | Open the menu, activate the control |
| Arrow keys | Open mega-menu, tabs, 3D controls | Move within the menu; change tab; move in 3D |
| Escape | Any overlay, menu, immersive mode | Close topmost layer; restore focus |
| `/` | Not in an input | Focus the search field |
| `?` / `R` | 3D canvas focused | Toggle controls help / reset the camera |

Shortcuts never fire while typing in an input, text area or select.

## 16. Wayfinding rules

1. The browser-tab title matches the H1 intent; active nav items use `aria-current="page"`.
2. Multi-step flows show "Step n of m" and preserve data on back.
3. Immersive mode keeps a DOM menu and a visible exit.
4. Scroll position is restored on back; form drafts survive timeouts.
5. Error pages explain what happened, what to try and where to go; no page ends without a next step.

## 17. Analytics events

`nav_open` {menu, input_method} · `nav_link_click` {menu, destination} ·
`language_switch` {from, to, path, translation_available} · `mode_switch` {from, to, page} ·
`search_submit` {query_length, locale, results_count} · `search_result_click` {position, type} ·
`character_open` {entry_point, mode} · `character_close` {session_duration_bucket} ·
`universe_enter` {entry_point, quality_tier} · `universe_exit` {entry_point, duration_bucket} ·
`portal_link_click` {placement}. No event contains a full query, name, email or message text.

## 18. Acceptance criteria

- [ ] Every page is reachable in three clicks from Home or via search.
- [ ] Navigation works with JavaScript disabled for core links; primary nav has ≤ 7 items.
- [ ] All menus, drawers and overlays are keyboard operable with Escape to exit.
- [ ] Language switching preserves page context in both directions.
- [ ] Character and 3D entry points are optional with HTML equivalents.
- [ ] Breadcrumbs match canonical URLs and emit valid structured data; the mobile drawer keeps language and CTA visible.

## Related documentation

- [Sitemap](sitemap.md) · [Page inventory](page-inventory.md) · [Content hierarchy](content-hierarchy.md)
- [UX strategy](../05-user-experience/ux-strategy.md) · [Interaction design](../05-user-experience/interaction-design.md)
- [Responsive behaviour](../05-user-experience/responsive-behaviour.md) · [Accessibility experience](../05-user-experience/accessibility-experience.md)
- [User journeys](../05-user-experience/user-journeys.md)

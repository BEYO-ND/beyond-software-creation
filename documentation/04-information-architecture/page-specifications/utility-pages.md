# Utility Pages Specification

**Status:** Proposed
**Owner:** Front-end lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-UX-003, REQ-IA-003, REQ-SEO-001, REQ-I18N-001, REQ-A11Y-002

---

## 1. Purpose

Specifies the system pages reached by accident or doubt: 404 (`PG-032`), 500
(`PG-033`), Search (`/search/`, PG-030), System status (`/status/`, PG-031) and the
Language fallback state (`PG-034`). Bad utility pages end trust; these must recover it.

## 2. Scope

Covers English and Sinhala presentation and testable behaviour. Search indexing
and the status provider are implementation dependencies. No uptime number, stack
trace or internal identifier is ever published.

## 3. Page identities

| Field | 404 (PG-032) | 500 (PG-033) | Search (PG-030) | Status (PG-031) | Fallback (PG-034) |
| --- | --- | --- | --- | --- | --- |
| URLs | `/404` | error boundary | `/search/` · `/si/search/` | `/status/` · `/si/status/` | `/si/{path}` state |
| Type / mode | Utility · Standard | Utility · Standard | Utility · Standard | Utility · Standard | Utility · Standard |
| Priority / phase | Must · 1 | Must · 1 | Must · 1 | Should · 1 | Must · 1 |
| Indexability / control | Noindex · Code | Noindex · Code | Noindex · Hybrid | Noindex · Hybrid | Noindex · Hybrid |

## 4. 404 – Not found (PG-032, full specification)

### 4.1 Purpose · Target audience · User intent

Recover a visitor whose link is broken, without blame: business and technical visitors, including screen-reader and Sinhala users. Intent: "Where did the page go, and can I find it another way?"

### 4.2 Main message · Content hierarchy

The site is still here and can help; errors are ours to fix. P0: H1 "Page not found", plain explanation, HTTP 404, search field and links to Home, Engineering, Solutions, Industries and Contact. P1: popular sections and "report a broken link". P2: language switch and a note that no data was lost.

### 4.3 Page sections · Navigation

Sections: hero, accessible search form, five recovery links, broken-link report (path prefilled and sanitised), global footer. Header and footer remain; no breadcrumbs; no auto-redirect or countdown. Close URL matches appear as suggestions, never as a silent redirect.

### 4.4 Interactions · 3D experiences · Character interactions

Search submits to `/search/?q=…` and works as a GET form without JS; the requested path is shown sanitised; language switch goes to the equivalent page or explains the fallback; focus moves to the H1. **3D: none** – a "lost in space" scene would delay recovery and exclude users; a static illustration is optional with alt text. **Character: none** – an AI overlay would obscure recovery and raise trust questions.

### 4.5 Calls to action · Responsive behaviour

Search · Go to Home · Browse Engineering · Browse Industries · Contact a person · Report the broken link. Single column, large H1, full-width search on mobile, no illustration pushing content below the fold; Sinhala typography and 320 px support apply.

### 4.6 Accessibility · SEO

The status code appears in the H1/intro, not only the HTTP header; focus to H1; labelled search; descriptive links; 200% zoom; no motion. SEO: `Page Not Found | BEYO.ND`, no schema, no canonical to home, no hreflang, real `404` status – never `200`.

### 4.7 Analytics events · Dependencies

`error_view` {code, sanitised_path, referrer_type} · `error_search` {query_length} · `error_recovery_click` {destination} · `broken_link_report` {path, outcome}. Query values, personal data in paths and full referrers are excluded. Dependencies: routing/error handling, search service, Sinhala copy, analytics taxonomy.

### 4.8 Acceptance criteria

- [ ] Returns a real 404 status and never redirects automatically.
- [ ] Search and five recovery links are keyboard reachable.
- [ ] No 3D, Character or marketing modal appears.
- [ ] The requested path is sanitised before display.
- [ ] A Sinhala equivalent exists with a clear language switch.
- [ ] Broken-link reporting requires no personal data.

## 5. PG-033 Server error 500

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Recover from a failure without leaking internals · anyone affected · "What happened? Can I retry?" |
| Main message · Content hierarchy | Something failed on our side and the team is alerted · P0 apology and next step, retry; P1 status link; P1 contact with a short error reference. |
| Page sections · Navigation | Hero, retry, status, contact, footer · header and footer only, no breadcrumbs. |
| Interactions · 3D · Character | Safe retry; copyable reference; no retry loop · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Try again · Check status · Contact · single column above the fold · focus to H1, retry is a button, no blame · `Something Went Wrong \| BEYO.ND`, `noindex`, real 5xx, no schema or hreflang. |
| Analytics · Dependencies | `error_view` {code, sanitised_path}, `error_retry`, `status_view` · error boundary, monitoring/alerting, status page. |
| Acceptance criteria | No stack trace, internal ID, SQL or provider message shown; an alert is raised; retry is safe. |

## 6. PG-030 Search

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Find published content across the site · all visitors · "Where is the thing about X?" |
| Main message · Content hierarchy | One search covers pages, divisions, industries, products, projects, insights and publications in the current language · P0 query and results; P1 filters (type, locale) and count; P2 suggestions and no-result help. |
| Page sections · Navigation | Search form, filters, results list, empty states, help links · results link directly; accessible pagination; back preserves the query. |
| Interactions · 3D · Character | Debounced live search (optional), submit always works, clear, recent queries stored locally only, no autocomplete leaking other users · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Search · Clear filters · Contact if nothing helps · filters become a sheet, results single column · labelled input, live result count, results as links, no keyboard trap · `Search \| BEYO.ND`, `noindex, follow`, no hreflang. |
| Analytics · Dependencies | `search_submit` {query_length, locale, result_count}, `search_result_click` {position, type} · search index (Postgres first), publication states, locale fallback. |
| Acceptance criteria | No unpublished or private content appears; zero results offers a route; the full query is not logged in analytics. |

## 7. PG-031 System status

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Show whether public services operate and what happened · visitors, enquirers, clients, support · "Is it me or the site?" |
| Main message · Content hierarchy | Current state, affected components and latest incidents, timestamped · P0 overall status and last updated; P0 components; P1 incidents; P2 subscribe/history. |
| Page sections · Navigation | Status banner, components, incident timeline, maintenance, subscribe · links to Contact and portal entry; no login. |
| Interactions · 3D · Character | Refresh; subscribe where a provider exists `[OWNER INPUT REQUIRED]`; no fake percentages · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Refresh · Subscribe · Contact · components stack, vertical timeline · status not colour-only, UTC and local time, live region only on user refresh · `System Status \| BEYO.ND`, `noindex, follow` by default, revisit after launch. |
| Analytics · Dependencies | `status_view` {component_count}, `subscribe_click`, `contact_fallback_click` · status provider or internal monitor `[OWNER INPUT REQUIRED]`, incident process, timezone display. |
| Acceptance criteria | No uptime figure is invented; status reflects the real provider; every incident is dated and in plain language. |

## 8. PG-034 Language fallback

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Tell a Sinhala visitor honestly that this page is not translated · Sinhala readers on `/si/` paths · "Is this available in Sinhala?" |
| Main message · Content hierarchy | The Sinhala version is not ready; here is the English content and how to switch or ask · P0 Sinhala notice; P0 English content; P1 language switch; P1 Sinhala contact. |
| Page sections · Navigation | Notice banner, English page with `lang="en"`, related links, contact · switch preserves path; notice dismissible per page, not permanently. |
| Interactions · 3D · Character | "Continue in English" dismisses for the session; "Go to the English page" canonicalises; no auto-redirect · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Continue in English · Ask a question in Sinhala · banner above content, not a modal · banner announced once, English content `lang="en"`, notice `lang="si"`, no focus trap · `noindex, follow`, no hreflang, never canonicalised to English. |
| Analytics · Dependencies | `language_fallback_view` {path}, `language_switch` {to}, `fallback_continue` {path} · translation availability per record, language switch, Sinhala contact copy. |
| Acceptance criteria | No machine-translated final content; no silent 404; no redirect loop; English and Sinhala contact always reachable. |

## Open questions

- Which status provider, if any? `[OWNER INPUT REQUIRED]`
- Should `/status/` become indexable after launch?
- Who owns broken-link reports, and how long are search queries kept in logs? `[DECISION PENDING: privacy review]`

## Related documentation

- [Sitemap](../sitemap.md) · [Navigation system](../navigation-system.md) · [Legal pages](legal-pages.md) · [Contact page](contact.md)
- [Accessibility experience](../../05-user-experience/accessibility-experience.md) · [Interaction design](../../05-user-experience/interaction-design.md)
- [Master requirements](../../MASTER_REQUIREMENTS.md)

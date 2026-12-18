# Sitemap

**Status:** Proposed
**Owner:** Information architecture lead · content lead `[OWNER INPUT REQUIRED]`
**Audience:** product, design, engineering, content, SEO, analytics, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-001, REQ-IA-004, REQ-I18N-001, REQ-I18N-004, REQ-INF-004, REQ-SEO-001

---

## 1. Purpose

Defines the complete public URL structure of the BEYO.ND website: every section,
page pattern, locale rule, indexability default and the boundary between this
site and the future client portal. It is the canonical tree that
[navigation-system.md](navigation-system.md), [page-inventory.md](page-inventory.md)
and [content-hierarchy.md](content-hierarchy.md) refer to.

## 2. Scope

Covers public, crawlable and non-crawlable pages of `https://beyond.lk`, their
English and Sinhala addresses, page types and phases. It does not cover the
internal CMS admin (`/admin`), API routes, the future portal's own screens, or
the visual design of each page (see
[page-specifications/](page-specifications/home.md)).

## 3. URL principles

| Rule | Specification | Rationale |
| --- | --- | --- |
| Canonical host | `https://beyond.lk` (apex). `www.beyond.lk` 301s to apex. | One origin; REQ-INF-004. `[DECISION PENDING: apex vs www confirmation]` |
| Locale prefix | English at `/`, Sinhala at `/si/`. No `/en/` prefix. | REQ-I18N-001; English is the default. |
| Trailing slash / case | Content pages end with `/`; files do not. Lowercase only; uppercase requests 301 to lowercase. | One canonical form per resource. |
| Slug style | ASCII, kebab-case, English words in both locales (recommended); sections at one segment, details at two or three. | Stable IDs, shallow hierarchy. `[DECISION PENDING: localised Sinhala slugs]` |
| Query strings | Never canonical for content. Filters are `noindex, follow` or canonicalise to the unfiltered page. | Avoid crawl duplication. |
| Reserved top-level slugs | `si`, `api`, `admin`, `_next`, `search`, `status`, `portal`, `ai`, `contact`, `projects`, `insights`, `publications`. Detail slugs may not reuse them. | Prevents route collisions. |
| Stability | A published URL is permanent. Renaming requires a 301 entry. | Link equity and returning visitors. |

## 4. Locale rules

| Rule | English | Sinhala |
| --- | --- | --- |
| URL prefix | `/` | `/si/` |
| `lang` attribute | `lang="en"` | `lang="si"` (English terms wrapped in `lang="en"`) |
| `hreflang` / `x-default` | `en`; `x-default` = English URL | `si` |
| Canonical | Self-referencing absolute URL | Self-referencing absolute URL |
| Language switch | Preserves the equivalent path and page context | Same |
| Missing translation | – | English content + visible Sinhala notice; `noindex, follow`; excluded from `hreflang` |
| Automatic redirect | Never redirect from browser language alone | Same; a dismissible suggestion is shown instead |

Both locales are first-class. Sinhala is never a stub: a page is either
translated and published, or it shows the labelled fallback described in
[utility-pages.md](page-specifications/utility-pages.md#8-pg-034-language-fallback).

## 5. Complete sitemap

Type codes: **H** hub · **S** static · **D** detail template · **X** interactive
experience · **F** form/flow · **L** legal · **U** utility. The same tree exists
under `/si/` unless stated. Page IDs match [page-inventory.md](page-inventory.md).

| Section | English URL | Sinhala URL | Type | Index | Phase | Specification |
| --- | --- | --- | --- | --- | --- | --- |
| Home | `/` | `/si/` | H | Index | 1 | [home.md](page-specifications/home.md) |
| Philosophy | `/philosophy/` | `/si/philosophy/` | S | Index | 1 | [philosophy.md](page-specifications/philosophy.md) |
| About | `/about/` | `/si/about/` | S | Index | 1 | [about.md](page-specifications/about.md) |
| Engineering overview | `/engineering/` | `/si/engineering/` | H | Index | 1 | [engineering.md](page-specifications/engineering.md) |
| Engineering Division | `/engineering/{division}/` | `/si/engineering/{division}/` | D | Index | 1 | [engineering.md](page-specifications/engineering.md) |
| Solutions | `/solutions/` | `/si/solutions/` | H | Index | 1 | [solutions.md](page-specifications/solutions.md) |
| Industries hub | `/industries/` | `/si/industries/` | H | Index | 1 | [industries.md](page-specifications/industries.md) |
| Industry hub | `/industries/{industry}/` | `/si/industries/{industry}/` | D | Index | 1 | [industries.md](page-specifications/industries.md) |
| Products listing | `/products/` | `/si/products/` | H | Index | 1 | [products.md](page-specifications/products.md) |
| Product detail | `/products/{product}/` | `/si/products/{product}/` | D | Index when published | 1+ | [products.md](page-specifications/products.md) |
| Projects listing | `/projects/` | `/si/projects/` | H | Index | 1 | [projects.md](page-specifications/projects.md) |
| Case studies index | `/projects/case-studies/` | `/si/projects/case-studies/` | H | Index | 1 | [projects.md](page-specifications/projects.md) |
| Project detail | `/projects/{project}/` | `/si/projects/{project}/` | D | Index when published | 1 | [projects.md](page-specifications/projects.md) |
| Case study detail | `/projects/case-studies/{case-study}/` | `/si/projects/case-studies/{case-study}/` | D | Index when approved | 1 | [projects.md](page-specifications/projects.md) |
| Research & Development | `/research/` | `/si/research/` | H | Index | 1 | [research-and-development.md](page-specifications/research-and-development.md) |
| Technology Laboratory | `/laboratory/` | `/si/laboratory/` | X | Index | 2 | [research-and-development.md](page-specifications/research-and-development.md) |
| Interactive Ecosystem | `/ecosystem/` | `/si/ecosystem/` | X | Index | 2 | [interactive-ecosystem.md](page-specifications/interactive-ecosystem.md) |
| Business Intelligence | `/business-intelligence/` | `/si/business-intelligence/` | S | Index | 1 | [business-intelligence.md](page-specifications/business-intelligence.md) |
| Insights index | `/insights/` | `/si/insights/` | H | Index | 1 | [insights.md](page-specifications/insights.md) |
| Insight article | `/insights/{article}/` | `/si/insights/{article}/` | D | Index | 1 | [insights.md](page-specifications/insights.md) |
| Publications | `/publications/` | `/si/publications/` | H | Index | 1 | [insights.md](page-specifications/insights.md) |
| Publication detail | `/publications/{publication}/` | `/si/publications/{publication}/` | D | Index | 1 | [insights.md](page-specifications/insights.md) |
| AI Experiences hub | `/ai/` | `/si/ai/` | H | Index | 4 | [ai-experiences.md](page-specifications/ai-experiences.md) |
| Business Assessment | `/ai/business-assessment/` | `/si/ai/business-assessment/` | F | Index | 4 | [ai-experiences.md](page-specifications/ai-experiences.md) |
| Solution Concept Generator | `/ai/solution-concept-generator/` | `/si/ai/solution-concept-generator/` | F | Index | 4 | [ai-experiences.md](page-specifications/ai-experiences.md) |
| Project Estimator | `/ai/project-estimator/` | `/si/ai/project-estimator/` | F | Index | 4 | [ai-experiences.md](page-specifications/ai-experiences.md) |
| Project Discovery | `/ai/project-discovery/` | `/si/ai/project-discovery/` | F | Index | 4 | [ai-experiences.md](page-specifications/ai-experiences.md) |
| Consultation | `/consultation/` | `/si/consultation/` | F | Index | 1 | [consultation.md](page-specifications/consultation.md) |
| Contact | `/contact/` | `/si/contact/` | F | Index | 1 | [contact.md](page-specifications/contact.md) |
| Enquiry received | `/contact/received/` | `/si/contact/received/` | U | Noindex | 1 | [contact.md](page-specifications/contact.md) |
| Enquiry status | `/contact/status/` | `/si/contact/status/` | U | Noindex | 1 | [contact.md](page-specifications/contact.md) |
| Client Portal entry | `/portal/` | `/si/portal/` | S | Index | 1 | [client-portal-entry.md](page-specifications/client-portal-entry.md) |
| Privacy | `/privacy/` | `/si/privacy/` | L | Index | 1 | [legal-pages.md](page-specifications/legal-pages.md) |
| Terms | `/terms/` | `/si/terms/` | L | Index | 1 | [legal-pages.md](page-specifications/legal-pages.md) |
| Security | `/security/` | `/si/security/` | L | Index | 1 | [legal-pages.md](page-specifications/legal-pages.md) |
| Accessibility | `/accessibility/` | `/si/accessibility/` | L | Index | 1 | [legal-pages.md](page-specifications/legal-pages.md) |
| Search | `/search/` | `/si/search/` | U | Noindex | 1 | [utility-pages.md](page-specifications/utility-pages.md) |
| System status | `/status/` | `/si/status/` | U | Noindex | 1 | [utility-pages.md](page-specifications/utility-pages.md) |
| Not found | `/404` (framework route) | – | U | Noindex | 1 | [utility-pages.md](page-specifications/utility-pages.md) |
| Server error | error boundary (no public URL) | – | U | Noindex | 1 | [utility-pages.md](page-specifications/utility-pages.md) |
| Language fallback | `/si/{path}` fallback state | – | U | Noindex | 1 | [utility-pages.md](page-specifications/utility-pages.md) |

Instances: 8 proposed Engineering Divisions (`{division}`), 12 named industries
(`{industry}`), and a CMS-sized set of products, projects, case studies, articles
and publications. Actual instance counts change without changing the sitemap.

## 6. Structure diagram

```mermaid
graph TD
  HOME["/ Home"]
  subgraph Company
    PHIL["/philosophy/"]
    ABOUT["/about/"]
    CONTENT["/insights/ · /publications/"]
    TALK["/contact/ · /consultation/"]
  end
  subgraph Engineering_Work
    ENG["/engineering/"]
    DIV["/engineering/{division}/"]
    SOL["/solutions/"]
    IND["/industries/"]
    INDD["/industries/{industry}/"]
    PROD["/products/"]
    PRODD["/products/{product}/"]
    PROJ["/projects/"]
    CS["/projects/case-studies/"]
    PROJD["/projects/{project}/"]
    CSD["/projects/case-studies/{case-study}/"]
    RD["/research/"]
    LABECO["/laboratory/ · /ecosystem/"]
  end
  subgraph Intelligence
    AIH["/ai/"]
    TOOLS["/ai/business-assessment/ · concept generator · estimator · discovery"]
    BIZINT["/business-intelligence/"]
  end
  subgraph Trust_and_Utility
    PORTAL["/portal/"]
    LEGAL["/privacy/ · /terms/ · /security/ · /accessibility/"]
    SYSTEM["/search/ · /status/ · /404 · /500 · language fallback"]
  end
  HOME --> PHIL & ABOUT & ENG & SOL & IND & PROD & PROJ & RD & AIH & CONTENT & TALK
  ENG --> DIV
  IND --> INDD
  PROD --> PRODD
  PROJ --> CS & PROJD
  CS --> CSD
  SOL --> AIH & BIZINT
  AIH --> TOOLS
  RD --> LABECO
  HOME --> PORTAL & LEGAL & SYSTEM
```

## 7. Index and non-index pages

Indexed by default: Home, Philosophy, About, Engineering and Division pages,
Solutions, Industries and Industry hubs, Products and published Product details,
Projects, Case Studies index and approved Case Studies, Research, Laboratory,
Ecosystem, Business Intelligence, Insights, Publications, AI hub and tool
entries, Consultation, Contact, Portal entry and the four legal pages.
`noindex` by default: Search, System status, Enquiry received, Enquiry status,
404, 500, language fallback, AI result/session views, preview and draft states,
and non-canonical filter views. Per-page rules are in
[page-specifications/](page-specifications/home.md).

## 8. Future client portal boundary

`/portal/` is an **entry point only**: it explains what exists today and, when
the portal launches, links to the separate portal application. The portal is a
separate deployment and domain `[OWNER INPUT REQUIRED: portal domain]`. No portal
screens are in this sitemap and no credentials are collected on `beyond.lk`.

## 9. Redirect, legacy and XML sitemap policy

1. No legacy BEYO.ND site is known. `[OWNER INPUT REQUIRED: existing domains, URLs and backlink inventory]`
2. Permanent moves use `301` (or `308` where the request method must be preserved); `302` only for genuinely temporary campaigns.
3. Remove a page with `410` only when it is intentionally withdrawn; otherwise redirect to the closest relevant page.
4. Never redirect broken deep links to the home page. Serve the 404 with suggestions and monitor 404 hits for missing content and attack noise separately.
5. Redirect chains are limited to one hop; loops are release blockers. Redirects preserve locale: `/si/old/` → `/si/new/`, never to the English page.
6. `/en/{path}` → `/{path}`; `/{path}/index.html` → `/{path}/`; missing trailing slash → 301 to slash form.
7. Every rename updates internal links, the XML sitemap and the versioned redirect map in the same change; the map is audited quarterly and after every migration.

XML sitemaps: `/sitemap.xml` is an index of per-section sitemaps (English pages, Sinhala pages, insights, publications, products, projects). Only canonical, indexable, `200 OK` URLs are listed, with `xhtml:link` alternates for complete translation pairs and a real `lastmod`. `robots.txt` references the index; `noindex`, redirected, filtered and error URLs are excluded.

## 10. Open questions

- Host and locale policy: apex versus `www`, and localised Sinhala slugs (`[DECISION PENDING]`).
- Whether `/industries/` stays top-level or nests under `/solutions/`; top-level is recommended.
- Whether `/status/` is indexed after launch.
- Final product, project and publication names; portal domain and launch date (owner input).

## Related documentation

- [Navigation system](navigation-system.md) · [Page inventory](page-inventory.md) · [Content hierarchy](content-hierarchy.md)
- [Home page specification](page-specifications/home.md) · [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md) · [Decision register](../00-project-governance/decision-register.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)

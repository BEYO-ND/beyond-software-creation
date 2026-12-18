# Technical SEO

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** SEO specialists, engineers
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEO-001, REQ-SEO-002, REQ-INF-004

## 1. Purpose

This document defines the technical SEO baseline for the BEYO.ND website: meta tags, canonical, hreflang, robots, sitemap, structured data, crawl budget and indexing behaviour.

## 2. Scope

Covers technical SEO for all public pages in English and Sinhala. Multilingual hreflang policy is in `17-internationalization/multilingual-seo.md`.

## 3. Meta tags

- Every page provides unique `title` and `meta description` in each locale.
- Meta robots: index and follow for public pages; noindex only for explicitly excluded content.
- Canonical URL per page and per locale.
- Open Graph and Twitter cards where content is shared; values localised.

## 4. Canonical

- Canonical points to the page's own locale URL; never a cross-locale URL.
- Canonical must match the resolved locale.

## 5. hreflang

- hreflang values `en`, `si`, `x-default` per `17-internationalization/multilingual-seo.md`.
- hreflang link tags emitted for pages with alternates.

## 6. Robots

- Allow crawling of public pages; disallow is not used for public content.
- Sitemap references included.

## 7. Sitemap

- XML sitemap per language: English at the site root, Sinhala under `/si/`.
- Sitemap lists only published, indexable URLs.

## 8. Structured data

- JSON-LD only (no RDFa, no microdata); vocabulary and usage in `18-seo-and-discoverability/structured-data.md`.
- Required vocabulary: WebPage, Organization, Article, Product, FAQ, BreadcrumbList, TechApplication (see `18-seo-and-discoverability/structured-data.md`).

## 9. Crawl budget

- Crawl budget is sized from the content inventory (see `04-information-architecture/sitemap.md`).
- No excessive parameter handling; canonical prevents duplication.

## 10. Indexing

- Indexable pages are indexable in every locale where a version exists.
- AMP is not used; AMP is not assumed.

## 11. Risks

- Duplicate or missing canonicals; mitigated by automated SEO tests.
- Sitemap bloat; mitigated by publish gating.

## 12. Acceptance criteria

- [ ] Every page has meta, canonical and hreflang where applicable.
- [ ] Sitemap per language lists published URLs only.

## 13. Related documentation

- `18-seo-and-discoverability/seo-strategy.md`
- `17-internationalization/multilingual-seo.md`
- `18-seo-and-discoverability/structured-data.md`
- [Search monitoring](search-monitoring.md)

# SEO strategy

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** SEO specialists, content authors, product owners
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEO-001, REQ-SEO-002, REQ-SEO-004, REQ-I18N-001

## 1. Purpose

This document defines the SEO strategy for the BEYO.ND website: bilingual SEO policy, intent per audience, topic clusters, measurement plan and baseline process.

## 2. Scope

Covers strategy and measurement for public pages in English and Sinhala. Technical SEO mechanics (meta, canonical, robots, sitemap) are in `18-seo-and-discoverability/technical-seo.md`; structured data in `18-seo-and-discoverability/structured-data.md`; answer-engine optimisation in `18-seo-and-discoverability/answer-engine-optimization.md`.

## 3. Bilingual SEO policy

- English and Sinhala are designed together: correct hreflang, canonical per locale, localised metadata.
- Content equivalence is tracked between languages (see `17-internationalization/translation-workflows.md`).
- Neither locale is noindexed merely because the other exists (see `17-internationalization/multilingual-seo.md`).

## 4. Intent per audience

| Audience | Intent focus |
| --- | --- |
| Business owners, CEOs, managing directors | Outcomes, value, trust, process |
| CTOs, technical evaluators, architects | Capability, architecture, standards |
| Operations managers | Practical applicability, integration |
| Researchers | R&D, publications, evidence |

Content must serve both audience types without compromising either (see `01-business-strategy/target-audiences.md`).

## 5. Topic clusters

- Engineering publications: engineering capability, systems, architectures.
- Research: R&D, experiments, insights.
- Industry: industry-specific pages extensible via the CMS.
- Product: products, portfolio items with lifecycle status.
- Experience pages: original interactive experiences.

Cluster rules: each cluster has a hub page and supporting detail pages; internal linking connects them (see `18-seo-and-discoverability/content-strategy.md`).

## 6. Measurement plan

- Baseline: Search Console data for the existing public pages (none yet; this is a documentation-only phase).
- Metrics: impressions, clicks, average position, queries, conversions where available.
- Track content equivalence between languages for SEO (see `17-internationalization/multilingual-seo.md`).

## 7. Baseline process

- Baseline is established after Phase 1 content exists; no metrics are invented.
- Reports compare English and Sinhala performance separately.

## 8. Risks

- Keyword cannibalisation across locales; mitigated by canonical per locale and cluster internal linking.
- Invented baseline metrics; mitigated by marking all pre-launch numbers as pending.

## 9. Acceptance criteria

- [ ] Bilingual SEO metadata rules are applied to every page.
- [ ] Topic clusters are mapped before content volume grows.

## 10. Related documentation

- `18-seo-and-discoverability/technical-seo.md`
- `18-seo-and-discoverability/international-seo.md`
- `18-seo-and-discoverability/structured-data.md`
- `18-seo-and-discoverability/answer-engine-optimization.md`
- [Search monitoring](search-monitoring.md)

# Search monitoring

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** SEO specialists, operations, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEO-001, REQ-PERF-001, REQ-QA-002

## 1. Purpose

This document defines search monitoring: Search Console / Bing Webmaster checks, hreflang health, Core Web Vitals in search, traffic quality, alerts and reporting cadence, plus research sources.

## 2. Scope

Covers monitoring of public pages in English and Sinhala. Research sources are listed here; no source URL is asserted.

## 3. Search Console and Bing Webmaster

- Search Console (or the equivalent) and Bing Webmaster are the monitoring tools.
- Data is aggregated; no personal data collection beyond the configured tool.

## 4. hreflang health

- Regularly check hreflang tags for `en`, `si` and `x-default`.
- Check canonicals per locale; mismatch is an alert.
- Check that locale pages are not noindexed while the other exists.

## 5. Core Web Vitals in search

- Core Web Vitals (see `19-performance-and-accessibility/core-web-vitals.md`) affect rankings; monitor field and lab data for both languages.
- Treat performance regressions as search-relevant alerts.

## 6. Traffic quality

- Track impressions, clicks, average position and query-level data.
- Track organic traffic per locale; treat drops as alerts.

## 7. Alerts

- Define alert rules: hreflang mismatch, canonical error, indexation loss, large Core Web Vitals regression.

## 8. Reporting cadence

- Weekly operational check; monthly report; quarterly review with content owners.

## 9. Research sources

- Documented publicly available search engine documentation and credible web performance research; no specific URLs are asserted here.

## 10. Additional requirements

- [ ] hreflang and canonical health checks run on the reporting cadence.
- [ ] Traffic quality is reported per locale.
- [ ] Alerts are defined for hreflang mismatch, canonical error and indexation loss.

## 11. Risks

- Monitoring without baselines; mitigated by recording baselines after Phase 1 content exists.

## 12. Acceptance criteria

- [ ] hreflang and canonical health is checked on a fixed cadence.
- [ ] Traffic quality is reported per locale.

## 13. Related documentation

- `18-seo-and-discoverability/seo-strategy.md`
- `17-internationalization/multilingual-seo.md`
- `19-performance-and-accessibility/performance-budgets.md`
- [ ] Traffic quality is reported per locale.

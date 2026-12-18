# Multilingual SEO

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** SEO specialists, content authors
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEO-001, REQ-I18N-001, REQ-INF-004

## 1. Purpose

This document defines multilingual SEO for the BEYO.ND website: hreflang values, canonical per locale, noindex rules, XML sitemap per language and hreflang link tags for detail pages.

## 2. Scope

Covers SEO metadata for public pages in English and Sinhala. Technical SEO (meta, robots, crawl budget) lives in `18-seo-and-discoverability/technical-seo.md`; hreflang and alternates detail in `18-seo-and-discoverability/international-seo.md`.

## 3. hreflang values

- `en` for English pages at `/`.
- `si` for Sinhala pages at `/si/`.
- `x-default` for the English locale (or the default language).

## 4. Canonical

- Each locale page has a canonical pointing to its own locale URL.
- Never use a self-referencing canonical that hides the locale.

## 5. hreflang link tags

- Every page emits hreflang alternates for `en`, `si` and `x-default` where translations exist.
- Detail pages (long-form articles, research, case studies) emit alternates for all language versions of the same content.
- The language switcher must preserve the canonical URL of the current locale.

## 6. Sitemap and indexing

- One XML sitemap per language: English at the site root, Sinhala under `/si/`.
- The Sinhala sitemap lists only Sinhala URLs.
- Noindex rules: never noindex a locale version solely because another locale exists; noindex only explicitly excluded or draft/unpublished content.
- AMP is not used; AMP is not assumed.

## 7. Risks

- Duplicate content risk from wrong hreflang or canonical; mitigated by SEO tests.
- Sinhala draft pages appearing in sitemap; mitigated by publish gating.

## 8. Acceptance criteria

- [ ] hreflang values `en`, `si`, `x-default` are emitted correctly.
- [ ] Canonical per locale is correct.
- [ ] No locale is noindexed merely because the other exists.

## 9. Related documentation

- `17-internationalization/language-strategy.md`
- `18-seo-and-discoverability/technical-seo.md`
- [ADR-011: Internationalization](../15-technical-architecture/architecture-decision-records/ADR-011-i18n.md)

## 10. Additional hreflang rules

Rules added after the initial hreflang design; all are testable.

1. Every pair is reciprocal: if an English page points to its Sinhala version, the Sinhala page points back to the English one.
2. `hreflang="si"` is used for Sinhala (not `si-LK`) unless a region-specific variant exists; `x-default` points to English.
3. Region codes are added only when content actually differs by region.
4. hreflang applies only to indexable pages; drafts and noindex pages are excluded.
5. An automatic hreflang generator is tested against the sitemap to prevent orphan alternates.
6. hreflang is never used as a substitute for translated content.

- [ ] Detail pages emit alternates for all language versions of the same content.
- [ ] The language switcher preserves the canonical URL of the current locale.
- [ ] Draft or unpublished Sinhala URLs are excluded from the Sinhala sitemap.
- [ ] hreflang link tags are emitted for detail pages that have alternates in more than one language.
- [ ] Canonical per locale is correct for every page pair.
- [ ] No locale is noindexed merely because the other exists.
- [ ] AMP is not used.
- [ ] Missing Sinhala falls back to English with a notice.
- [ ] No invented region or country hreflang values are emitted.
- [ ] The domain remains `beyond.lk`; no subdomain is assumed for any language.
- [ ] Compliance status for legal obligations is to be assessed.

## 11. Transliterated (Singlish) search

Sri Lankan users commonly search in English, Sinhala Unicode, Tamil or
"Singlish" (Sinhala words typed in Latin script). Practitioner sources agree on
this behaviour and its SEO implication: a complete English/Sinhala strategy
should also capture transliterated intent.

Approach:

- Include transliteration variants in keyword research (for example a Sinhala
  phrase plus its common Latin-script form).
- Address them naturally in English content or FAQ answers, not by creating
  thin duplicate pages per spelling.
- Keep hreflang by language; do not treat Singlish as a locale.
- Monitor Search Console queries and add variants only when data supports them.
- Avoid cultural stereotyping or low-quality doorway pages.

Sources: `https://engagelanka.com/blog/seo-sri-lanka-guide`,
`https://unid.lk/blog/how-to-rank-sinhala-website-google`,
`https://seospecialistlk.com/seo-strategies-improve-google-rankings-sri-lanka`.

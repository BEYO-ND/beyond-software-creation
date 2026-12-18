# Localization architecture

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, architects, content editors
**Last updated:** 2026-12-18
**Related requirements:** REQ-I18N-001, REQ-I18N-002, REQ-CMS-002

## 1. Purpose

This document defines the localization architecture: next-intl direction, localized fields in the CMS, typed messages, locale routing, formatting, plural rules, language metadata and fallback policy.

## 2. Scope

Covers the public website runtime and CMS content model. SEO per language is specified in `18-seo-and-discoverability/multilingual-seo.md`; text rules are in `17-internationalization/sinhala-content-guidelines.md`.

## 3. Routing and library

- Direction: `next-intl` with Next.js App Router segments and middleware.
- English: unprefixed routes; Sinhala: `/si/...` prefix.
- Locale is resolved from the prefix; unknown or missing locale falls back to `en`.
- Locale input is validated against an allowlist; no open redirects.

## 4. CMS localized fields

- Every editorial content type carries localized fields for each supported locale.
- Translation status is tracked per field and per document.
- Source language is English; Sinhala fields are optional drafts until reviewed.

## 5. Typed messages

- UI strings are defined as message catalogs with typed keys (TypeScript types generated from the catalog).
- Interpolation and rich-text tags must be supported; no string concatenation for values.
- Message catalogs are JSON and versioned with the code.

## 6. Formatting

- Dates, numbers and currency are formatted per locale using locale-aware formatters.
- Sinhala uses its own locale conventions; the default locale formatters must not leak into Sinhala pages.

## 7. Plural rules

- English uses standard plural rules.
- Sinhala is `other`-only in CLDR plural rules, so ICU messages need a single plural form. Sinhala nouns can still express plurality (for example through suffixes or quantifiers), so translators should phrase counts naturally rather than copy English plural logic. See the wording guidance in [Sinhala content guidelines](sinhala-content-guidelines.md).

## 8. Language metadata

- Pages carry `lang` attributes for their resolved locale (`en` or `si`).
- Language metadata is exposed in HTML and in structured data where applicable.
- Fallback: when a Sinhala string is missing, render the English source with a visible notice; never publish machine translation as final.

## 9. Risks

- Locale leaks (wrong `lang` or formatter on a page); mitigated by tests per page.
- Hard-coded English strings bypassing catalogs; mitigated by lint and review.

## 10. Acceptance criteria

- [ ] Sinhala routes under `/si/`.
- [ ] Typed message keys exist for all UI strings.
- [ ] Missing Sinhala shows English with a notice.
- [ ] Locale pages are cached at the edge.

## 11. Related documentation

- [Language strategy](language-strategy.md)
- [Translation workflows](translation-workflows.md)
- [ADR-011: Internationalization](../15-technical-architecture/architecture-decision-records/ADR-011-i18n.md)
- [Content models](../12-cms-and-administration/content-models.md)
- [Typography](../02-brand-identity/typography.md)

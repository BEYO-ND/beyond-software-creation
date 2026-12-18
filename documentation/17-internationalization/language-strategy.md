# Language strategy

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** content authors, engineers, translators, QA, product owners
**Last updated:** 2026-12-18
**Related requirements:** REQ-I18N-001, REQ-I18N-002, REQ-A11Y-005, REQ-SEO-001

## 1. Purpose

This document defines the language policy for the BEYO.ND public website: English is the default language at `/`, and Sinhala is a complete, first-class language experience at `/si/`. The policy governs routing, language switching, content equality, the digital character, and accessibility per language.

## 2. Scope

This document covers language policy for the public website only. It does not define translation tooling, message catalogs, or SEO per-language behaviour; those live in `17-internationalization/localization-architecture.md` and `18-seo-and-discoverability/multilingual-seo.md`. No legal jurisdiction is claimed here; compliance status is to be assessed (see `16-security-and-privacy/compliance-assessment.md`).

## 3. Language policy

| Language | Default? | Base path | Locale code | Notes |
| --- | --- | --- | --- | --- |
| English | Yes | `/` | `en` | Source language for all editorial content and UI strings |
| Sinhala | No (complete second language) | `/si/` | `si` | Full experience; missing strings fall back to English with a notice |

- English is the source language for all content and messages; Sinhala is published only from reviewed translations.
- Both languages are first-class: neither language is treated as a secondary variant.
- The domain is `beyond.lk`; no subdomain is assumed for any language.

## 4. Routing

- English routes without a prefix (`/...`); Sinhala is prefixed (`/si/...`) per ADR-011.
- Locale resolution is deterministic: prefix match wins; otherwise the default locale `en` applies.
- Locale input is validated against an allowlist; no open redirects.

## 5. Language switching

- A language switcher is available on every page and preserves the current path where a translation exists.
- Switching languages must not change the page identity; canonical URLs remain per locale.
- The switch state is announced to assistive technology.

## 6. Content equality

- Every public page has an English source and a Sinhala translation; translations are reviewed, never machine-published.
- Content equivalence is tracked in the CMS translation status (see `12-cms-and-administration/content-models.md`).
- Missing Sinhala falls back to English source with a visible notice; the English content is never hidden.

## 7. Voice and accessibility per language

- The Character's language setting is independent of the site language (see `08-digital-character/voice-architecture.md`).
- Sinhala accessibility is covered by WCAG 2.2 AA (see `19-performance-and-accessibility/wcag-requirements.md`) and by the Sinhala typography and font rules (see `02-brand-identity/typography.md`).
- All interactive and non-interactive equivalents exist in both languages.

## 8. Risks

- Duplicate content risk if canonical or hreflang is wrong; mitigated by SEO tests.
- Sinhala quality risk if machine translation is used as final; mitigated by the translation workflow.
- Locale detection complexity in routing; mitigated by prefix-first routing.

## 9. Acceptance criteria

- [ ] English serves `/`; Sinhala serves `/si/`.
- [ ] Every public page has a hreflang entry for `en`, `si` and `x-default`.
- [ ] Language switching preserves the current path where a translation exists.
- [ ] Missing Sinhala shows the English source with a notice.

## 10. Related documentation

- `17-internationalization/localization-architecture.md`
- `17-internationalization/english-content-guidelines.md`
- `17-internationalization/sinhala-content-guidelines.md`
- `17-internationalization/translation-workflows.md`
- [ADR-011: Internationalization](../15-technical-architecture/architecture-decision-records/ADR-011-i18n.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)

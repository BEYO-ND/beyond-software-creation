# International SEO

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** SEO specialists, content authors
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEO-001, REQ-SEO-002, REQ-BUS-003

## 1. Purpose

This document defines international targeting for the BEYO.ND website: Sri Lanka versus international targeting, geo/region hreflang strategy if justified, and the language path rule (English at `/`, Sinhala at `/si/`).

## 2. Scope

Covers targeting and hreflang strategy for the two languages. hreflang mechanics are in `17-internationalization/multilingual-seo.md`.

## 3. Sri Lanka versus international

- Sri Lanka and international markets have equal strategic importance (see `01-business-strategy/target-audiences.md`).
- Both markets are served by the same site structure; hreflang distinguishes language, not country, unless geo-targeted content is justified.
- Country-specific pages require justification; none is assumed.

## 4. Geo/region hreflang strategy

- Language hreflang (`en`, `si`, `x-default`) is required.
- Country or region hreflang values are only used if justified by a documented requirement.
- Any geo strategy must be recorded in the decision register.

## 5. Subdomain note

- The language path rule is `/` for English and `/si/` for Sinhala; no subdomain is assumed for any language (see ADR-011).
- Future subdomains are not assumed to exist.

## 6. Additional requirements

- [ ] No region hreflang values are emitted without documented justification.
- [ ] The domain remains `beyond.lk`; no subdomain is assumed for any language.
- [ ] Geo targeting is recorded in the decision register before any region value is emitted.
- [ ] Language path rules are covered by routing tests.
- [ ] Equal strategic importance of Sri Lanka and international markets is documented.
- [ ] No invented region or country data is asserted.

## 7. Risks

- Wrong hreflang values creating duplicate content; mitigated by SEO tests.
- Assumed geo coverage that does not exist; mitigated by documented justification requirement.

## 8. Acceptance criteria

- [ ] hreflang values are limited to language codes unless geo is justified.
- [ ] No subdomain is assumed for any language.

## 9. Related documentation

- `17-internationalization/multilingual-seo.md`
- `18-seo-and-discoverability/seo-strategy.md`
- [ADR-011: Internationalization](../15-technical-architecture/architecture-decision-records/ADR-011-i18n.md)

## 10. Decisions

- English is default at `/`; Sinhala is a complete experience at `/si/` (REQ-I18N-001).
- hreflang values are language codes only unless geo is justified.
- No subdomain is assumed for any language.
- Routing is prefix-first with locale allowlist validation.
- Country/region variants are out of scope until justified and recorded.
- Missing Sinhala falls back to English with a notice (see `17-internationalization/localization-architecture.md`).
- Compliance status for legal obligations is to be assessed.
- No legal compliance is claimed in this document.
- Structured data is JSON-LD only (see `18-seo-and-discoverability/structured-data.md`).
- Content equivalence between languages is tracked (see `17-internationalization/multilingual-seo.md`).
- AMP is not used.
- The domain remains `beyond.lk`.

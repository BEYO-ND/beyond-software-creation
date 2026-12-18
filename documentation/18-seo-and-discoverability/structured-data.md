# Structured data

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** SEO specialists, developers
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEO-002, REQ-SEO-001

## 1. Purpose

This document defines the structured data vocabulary for the BEYO.ND website: which types to use, when, and how to validate. JSON-LD only; no RDFa or microdata.

## 2. Scope

Covers the vocabulary listed here and validation. Technical SEO mechanics are in `18-seo-and-discoverability/technical-seo.md`; answer-engine structured data usage is in `18-seo-and-discoverability/answer-engine-optimization.md`.

## 3. Vocabulary and usage

| Type | Use when |
| --- | --- |
| Organization | Site or business entity is described |
| WebSite | Site as a whole, with potential action |
| WebPage | A page or view |
| Article | An article, blog post or report with headline, author, date |
| Product | A product with offers, price or availability |
| BreadcrumbList | Navigational trail for a page |
| FAQPage | A page whose main content is frequently asked questions (only when the questions are visible) |
| WebApplication | A web-based software application |
| SoftwareApplication | A software application with offers or download |
| Dataset | A dataset with schema and value |

## 4. Examples

Example JSON-LD for a WebPage:

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Engineering",
  "url": "https://beyond.lk/engineering"
}
```

Example BreadcrumbList:

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://beyond.lk/"}
  ]
}
```

## 5. Rules

- Emit JSON-LD; do not mix RDFa or microdata.
- Never emit a structured data type with false claims (no invented results, certifications or statistics).
- Product, Article and Dataset types must reflect reviewed, phase-statused content.
- Product structured data must never invent offers, prices or availability; if none exist, describe the product without an `offers` block.
- FAQPage is emitted only when the questions and answers are visible on the page.
- All values must match the actual page content.

## 6. Validation

- Validate with the Rich Results Test for each locale and each page.
- Record validation status per page in the QA process.

## 7. Risks

- Invalid or misleading structured data; mitigated by validation and claims audit.

## 8. Acceptance criteria

- [ ] Structured data is JSON-LD only.
- [ ] Every emitted type matches its usage rule.

## 9. Related documentation

- `18-seo-and-discoverability/seo-strategy.md`
- `18-seo-and-discoverability/technical-seo.md`
- `17-internationalization/multilingual-seo.md`

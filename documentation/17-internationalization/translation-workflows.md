# Translation workflows

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** content authors, translators, reviewers, release managers
**Last updated:** 2026-12-18
**Related requirements:** REQ-I18N-002, REQ-I18N-003, REQ-CMS-002

## 1. Purpose

This document defines the translation workflow: source English, draft translation, native review, publish, track. Machine translation is only a draft tool; it is never the final published content.

## 2. Scope

Covers editorial content, UI strings and CMS-managed copy. Tooling, message catalogs and typed messages live in `17-internationalization/localization-architecture.md`.

## 3. Workflow

1. **Source:** English source content is authored and reviewed.
2. **Draft:** a qualified translator produces the draft, optionally assisted by machine translation; the draft is stored with status `Draft`.
3. **Native review:** a qualified Sinhala reviewer checks meaning, script, terminology and tone.
4. **Publish:** only reviewed Sinhala is published; the English source is unchanged.
5. **Track:** translation status is recorded per document in the CMS.

Mermaid flow:

```mermaid
flowchart LR
    A[English source] --> B[MT draft]
    B --> C[Native review]
    C --> D[Reviewed Sinhala]
    D --> E[Publish]
    E --> F[Track status]
```

## 4. Tools

- Machine translation may be used as a draft generator only; quality gates require human review.
- Translation memory may be used to keep terminology consistent, subject to review.
- Editor roles: content author, translator (draft), Sinhala reviewer (required), release manager (publish).

## 5. Per-type checklists

| Content type | Checklist |
| --- | --- |
| Landing and marketing pages | Tone, claims audit, hreflang/canonical, link text |
| Editorial articles | Terminology, script, sentence length, quote handling |
| Product and capability pages | Feature parity with English, measurement, phase status |
| Research and insights | Citations preserved, simulation labels kept |
| UI strings | Typed keys, interpolation, plural rules, fallback notice |
| Forms | Labels, placeholders, validation messages, error text |

## 6. Quality metrics

- Translation completeness: percentage of pages with a reviewed Sinhala version.
- Terminology consistency: no unapproved Sinhala equivalents.
- Readability parity: Sinhala text within the agreed readability target.
- Review turnaround time per locale.

## 7. Editor roles

| Role | Responsibility |
| --- | --- |
| Content author | Creates and reviews English source |
| Translator | Produces draft using MT or vendor tool |
| Sinhala reviewer | Required for every Sinhala publication |
| Release manager | Approves publish and records status |

## 8. Risks

- Machine translation published as final; mitigated by review gate.
- Inconsistent terminology; mitigated by terminology list and review.

## 9. Acceptance criteria

- [ ] No Sinhala page is published without native review.
- [ ] Machine translation is recorded as draft only.

## 10. Related documentation

- [Language strategy](language-strategy.md)
- [Sinhala content guidelines](sinhala-content-guidelines.md)
- [Localization architecture](localization-architecture.md)
- [Content models](../12-cms-and-administration/content-models.md)
- [ADR-011: Internationalization](../15-technical-architecture/architecture-decision-records/ADR-011-i18n.md)

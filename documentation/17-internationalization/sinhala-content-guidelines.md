# Sinhala content guidelines

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** content authors, translators, Sinhala reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-I18N-001, REQ-I18N-004, REQ-A11Y-005, REQ-BRD-005

## 1. Purpose

These guidelines define the rules for Sinhala-language content: script use, font pairing with Latin, line height, no faux styles, no mixed scripts in a word, transliteration policy and the review requirement. Sinhala examples in this document are drafts that require native review.

## 2. Scope

Covers Sinhala editorial content and Sinhala UI strings. English rules live in `17-internationalization/english-content-guidelines.md`. Translation workflow rules live in `17-internationalization/translation-workflows.md`.

## 3. Sinhala script rules

- Sinhala is written in the Sinhala script only; Latin letters are never used inside Sinhala words.
- Latin and Sinhala never mix inside a single word; use Latin only for product names, file names, code and technical identifiers.
- Sinhala is never set in all-caps; never letter-spaced.
- Numbers may use Latin digits unless a native convention is agreed; the decision is pending owner input.

## 4. Font pairing with Latin

- Sinhala text uses a dedicated Sinhala font family; see `02-brand-identity/typography.md` for the proposed families and fallback stacks.
- When a sentence contains both scripts (for example a product name), the Sinhala run is marked with `lang="si"` spans.
- Font licences must be verified before shipping; owner font preferences take precedence.

## 5. Line height

- Sinhala body line height: 1.75–1.9.
- Apply the same type scale as Latin; increase line height by approximately 0.1–0.2 at each level for Sinhala.
- Test conjuncts, ligatures and punctuation with real Sinhala content to check clipping.

## 6. No faux styles

- Sinhala has no italics or faux bold; do not apply `font-style: italic` or fake weight through styling for Sinhala text.
- Use bold or weight changes that the font supports natively for emphasis.

## 7. Transliteration policy

- Sinhala content is translated into the Sinhala script; machine translation is never final published content.
- Transliteration is not used as the published form for Sinhala audiences.
- English terms may remain in Latin when no Sinhala equivalent exists, but the term must then be explained in Sinhala.

## 8. Review requirement

- Every Sinhala translation requires qualified human review before publication.
- Review covers meaning, script correctness, terminology consistency and grammar.
- Translation status is tracked per document in the CMS (see `12-cms-and-administration/content-models.md`).

## 9. Risks

- Wrong conjunct or clipping from bad line height; mitigated by font rendering tests.
- Mixed-script words from careless copy; mitigated by editorial review.

## 10. Acceptance criteria

- [ ] Sinhala copy uses the Sinhala script and the paired fonts.
- [ ] Line height is 1.75–1.9 for body.
- [ ] No faux styles and no mixed scripts in a word.
- [ ] Every Sinhala page has a native review record.

## 11. Related documentation

- [Language strategy](language-strategy.md)
- [English content guidelines](english-content-guidelines.md)
- [Translation workflows](translation-workflows.md)
- [Content models](../12-cms-and-administration/content-models.md)
- [Typography](../02-brand-identity/typography.md)
- [Colour system](../02-brand-identity/colour-system.md)

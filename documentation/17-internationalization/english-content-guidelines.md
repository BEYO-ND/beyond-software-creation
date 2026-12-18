# English content guidelines

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** content authors, editors, copywriters
**Last updated:** 2026-12-18
**Related requirements:** REQ-I18N-001, REQ-SEO-001, REQ-PRV-008

## 1. Purpose

These guidelines define the rules for all English-language content: tone, plain language, banned hype, measurement, forms, headings and link text. They apply to every English source string, including UI strings, editorial copy and page content.

## 2. Scope

Covers English content only. Sinhala-specific rules live in `17-internationalization/sinhala-content-guidelines.md`; translation workflow rules live in `17-internationalization/translation-workflows.md`.

## 3. Tone

- Tone: professional, clear, confident, plain; avoid hype words such as "cutting-edge", "revolutionary", "best-in-class", "unprecedented", "world-class".
- Never claim unverified company facts, customers, awards, certifications or statistics.
- British English in narrative prose: colour, organisation, optimise, centre, behaviour.
- The Character and other product copy must not force an experience on the visitor; alternatives must always be available.

## 4. Plain language

- Prefer short sentences and active voice.
- Define or avoid jargon in public copy; explain technical terms on first use.
- Aim for a reading ease appropriate to the target audiences (business decision-makers and technical evaluators) without dumbing down technical content.
- Forms must explain why each field is requested and what happens to the data (see `13-enquiry-and-crm/contact-system.md`).

## 5. Measurement

- Every content claim must be either true for the current phase status (Concept, Research, Prototype, In Development, Released) or marked with the phase status.
- Preliminary or simulation outputs must be labelled as such.
- Factual statements about company facts require owner input; use `[OWNER INPUT REQUIRED: ...]` rather than inventing values.

## 6. Forms

- Progressive forms: step-by-step where useful, with a way to save progress.
- Explain data purpose, retention and right to request deletion.
- Validation messages must be plain and specific; errors must not depend on colour alone.

## 7. Headings

- One H1 per page; no skipped heading levels.
- Headings describe the topic, not the keyword.

## 8. Link text

- Link text must make sense out of context: describe the destination.
- Avoid links that say "click here", "here" or brand names only.

## 9. English-only rules

- English is the source language; Sinhala is added only through reviewed translation.
- English UI strings are typed and localizable; they must not embed untranslated copy that blocks translation.
- Machine translation is never the final published English or Sinhala content.

## 10. Risks

- Tone drift across teams; mitigated by editorial review checklist.
- Over-promising in marketing copy; mitigated by claims audit against phase status.

## 11. Acceptance criteria

- [ ] All English copy passes the tone and plain-language checklist.
- [ ] No hype words and no invented facts.
- [ ] Headings and link text follow the rules above.

## 12. Related documentation

- `17-internationalization/language-strategy.md`
- `17-internationalization/sinhala-content-guidelines.md`
- `17-internationalization/translation-workflows.md`
- [Typography](../02-brand-identity/typography.md)
- [Colour system](../02-brand-identity/colour-system.md)

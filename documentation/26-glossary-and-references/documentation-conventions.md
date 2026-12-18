# Documentation Conventions

**Status:** Confirmed (documentation standard)
**Applies to:** every document under `/documentation`
**Last updated:** 2026-12-18

---

## 1. Purpose

This document defines how BEYO.ND documentation is written, labelled and
cross-referenced so that dozens of documents remain consistent and trustworthy.

## 2. Standard document shape

Every substantive document opens with metadata:

```markdown
# Document title

**Status:** Confirmed | Proposed | Assumption | Pending
**Owner:** role or [OWNER INPUT REQUIRED]
**Audience:** who should read it
**Last updated:** YYYY-MM-DD
**Related requirements:** REQ-...
```

Then, where applicable:

1. **Purpose** – why the document exists.
2. **Scope** – what it covers and what it does not.
3. **Context** – inputs, constraints, prior decisions.
4. **Requirements** – numbered, testable requirements.
5. **Detailed specification** – the substance.
6. **Decisions** – what was chosen and why.
7. **Dependencies** – other documents, systems or owner inputs.
8. **Risks** – what could go wrong and mitigation.
9. **Acceptance criteria** – how completeness is judged.
10. **Related documentation** – relative links.

Short reference documents (glossary, ADRs, checklists) may use a lighter shape,
but must still state status and purpose.

## 3. Status vocabulary

| Label | Meaning | Colour in governance views |
| --- | --- | --- |
| `Confirmed` | Approved by the owner or already true | Green |
| `Proposed` | A recommendation awaiting owner approval | Blue |
| `Assumption` | Believed true; must be validated | Amber |
| `Pending` | Deliberately undecided; tracked | Grey |
| `Owner Input Required` | Cannot proceed without the owner | Red |
| `Research Required` | Evidence is insufficient; a study is planned | Purple |

Inline markers use square brackets:

- `[OWNER INPUT REQUIRED: official logo file]`
- `[DECISION PENDING: primary cloud provider final commitment]`
- `[RESEARCH REQUIRED: Sinhala speech-to-text provider quality]`
- `[ASSUMPTION: majority of visitors use mobile]`

Never replace a marker with invented information.

## 4. Requirement identifiers

Requirements use `REQ-<DOMAIN>-<NNN>`:

| Domain | Area |
| --- | --- |
| GOV | Governance and process |
| BUS | Business strategy |
| BRD | Brand and identity |
| IA | Information architecture |
| UX | User experience |
| DS | Design system |
| 3D | Three-dimensional experience |
| CHR | Digital character |
| EXP | Original experiences |
| AI | AI ecosystem |
| PRT | Portfolio and products |
| CMS | Content management and administration |
| CRM | Enquiry and CRM |
| INT | Integrations and communications |
| ARC | Technical architecture |
| SEC | Security |
| PRV | Privacy |
| I18N | Internationalization |
| SEO | SEO and discoverability |
| A11Y | Accessibility |
| PERF | Performance |
| ANL | Analytics |
| INF | Infrastructure and DevOps |
| QA | Testing and quality |
| OPS | Operations |
| RM | Roadmap and delivery |

IDs are permanent. If a requirement is withdrawn, mark it `Withdrawn` rather than
reusing the number. Priorities use MoSCoW: **Must**, **Should**, **Could**,
**Won't (this release)**.

## 5. Fact discipline

The following are **owner facts** and may only be stated when supplied:
registered company details, founding date, offices, headcount, leadership,
contact details, customers, testimonials, client logos, partners, awards,
certifications, case-study results, statistics, pricing.

Rules:

1. No placeholder that reads like a fact (for example "Founded in 2019").
2. Use `[OWNER INPUT REQUIRED]` instead.
3. Clearly separate **concept** from **reality**: a conceptual product feature
   is never described as a shipped product.
4. Portfolio items always carry a status: `Concept`, `Research`, `Prototype`,
   `In Development`, `Released`.
5. Simulations and generated estimates are labelled **simulation** or
   **preliminary** and never presented as verified outcomes.
6. Existing personal or business projects (for example, work in the sibling
   `Hospitality Plus` folder) are **not** BEYO.ND products or client case
   studies unless the owner explicitly approves their inclusion.

## 6. Terminology

- Use British English spelling in narrative documentation
  (`colour`, `organisation`, `optimise`, `centre`), because the domain is
  `.lk` and international audiences accept it. Code identifiers and API
  fields use `camelCase` with US English where libraries require it.
- Product and experience names are capitalised once defined:
  the **Character**, the **Universe**, **Engineering Divisions**,
  **Capabilities**, **Enquiries**, **Visitor**.
- "Visitor" is a person using the public website; "Client" has an active
  commercial relationship; "Lead" is a prospective client in the CRM.
- "BEYO.ND" is written exactly as `BEYO.ND` (with the dot) in prose;
  "BEYOND Software Creation" is the legal/company name as supplied.
- Do not use "we" to imply unverified company capabilities. "BEYO.ND" may be
  used as the subject in product descriptions.

## 7. Language rules

- English is the documentation language. Sinhala appears in specifications,
  examples and content guidelines.
- Sinhala copy is **not** machine translated as final content. Drafts may use
  MT, but publication requires qualified human review
  (see [`17-internationalization/translation-workflows.md`](../17-internationalization/translation-workflows.md)).
- Accessibility: descriptive link text, heading hierarchy without skipped
  levels, meaningful tables with headers, no colour-only meaning.

## 8. Markdown style

- File names: `kebab-case.md`.
- One `#` H1 per document; heading levels are not skipped.
- Tables for structured comparisons; fenced code blocks with a language tag.
- Relative links between documents (never absolute filesystem paths).
- Diagrams are Mermaid blocks or ASCII, versioned with the text.
- No trailing whitespace; final newline at end of file.
- Long documents include a table of contents only if they exceed ~400 lines.

## 9. Cross-reference rules

Every architecture document links to its ADRs; every ADR links back to affected
documents. A page specification links to its UX, design, 3D, i18n, SEO and
analytics counterparts. The final link audit is recorded in
[`DOCUMENTATION_COMPLETION_REPORT.md`](../DOCUMENTATION_COMPLETION_REPORT.md).

## 10. Review and change control

- Documentation changes follow the same review principle as code: a pull
  request with a clear rationale.
- Decisions that affect architecture are recorded in
  [`00-project-governance/decision-register.md`](../00-project-governance/decision-register.md)
  and, where technical, as an ADR.
- When a document contradicts an ADR, the ADR wins until the conflict is
  resolved; the conflict must be logged in the decision register.
- "Last updated" is refreshed on every substantive edit.

## 11. Acceptance criteria

- [ ] Every document has a status and a purpose.
- [ ] No invented company facts.
- [ ] Owners-input markers are used instead of silent gaps.
- [ ] Requirement IDs are unique and referenced by the documents that fulfil them.
- [ ] Internal links resolve.

## Related documents

- [Glossary](glossary.md)
- [Technical references](technical-references.md)
- [Research sources](research-sources.md)
- [Decision register](../00-project-governance/decision-register.md)

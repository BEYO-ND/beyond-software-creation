# Project Presentation

**Status:** Proposed
**Owner:** Portfolio lead `[OWNER INPUT REQUIRED]`
**Audience:** content, design, engineering, legal review, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-002, REQ-PRT-003, REQ-PRT-004, REQ-EXP-005, REQ-A11Y-003

---

## 1. Purpose

Specifies how a Project detail page is assembled so every project is readable,
honest and safe to publish. The template must work for a concept, an internal
platform, a research prototype and a permissioned client solution alike.

## 2. Scope

Covers the project detail template (TPL-004 in the page inventory) in English
and Sinhala. It does not cover the listing page, product pages or case studies;
those are specified in [portfolio strategy](portfolio-strategy.md),
[product presentation](product-presentation.md) and
[case study framework](case-study-framework.md).

## 3. Detail template

| # | Section | Required | Source | Notes |
| --- | --- | --- | --- | --- |
| 1 | Breadcrumb, title, lifecycle badge | Yes | CMS | Status visible without scrolling |
| 2 | One-line problem statement | Yes | CMS | Plain language |
| 3 | At-a-glance facts | Yes | CMS | Type, stream, status date, domains |
| 4 | Context and constraints | Yes | CMS | Business setting, anonymised if needed |
| 5 | Approach | Yes | CMS | Method and decisions, not just stack |
| 6 | What was built | Yes | CMS | Distinguishes shipped from prototyped |
| 7 | What was not built | Yes | CMS | Limits and exclusions |
| 8 | Architecture overview | Optional | Code + CMS | Generic diagrams unless approved |
| 9 | Demonstration | Optional | Code + CMS | Labelled, with fallback |
| 10 | Confidentiality note | Conditional | CMS | Explains what is withheld and why |
| 11 | Call to action | Yes | CMS | Discuss a similar problem, non-AI path |

## 4. Narrative structure

The page follows a problem-first arc rather than a technology showcase:

1. **Problem** – who faced what difficulty, in concrete terms.
2. **Constraints** – time, regulation, legacy systems, budget, team, unknowns.
   Constraints are described generically when they could identify a client.
3. **Approach** – the reasoning, alternatives considered and trade-offs made.
4. **What was built** – the artefact and its current state.
5. **Evidence** – what is actually known, with basis and source.
6. **Limits** – what was not done, not measured or not claimed.
7. **Lessons** – what would change next time, including negative results.

Never write a result paragraph before an evidence paragraph. Never imply
production use from a prototype.

## 5. Confidentiality redaction

| Level | What is shown | Approval needed |
| --- | --- | --- |
| Named | Client name, sector, quote, logo | Written client permission plus owner sign-off |
| Anonymised | Sector and generic problem, no identifying detail | Owner sign-off; client permission if NDA requires |
| Capability-only | Method and capability, no engagement reference | Portfolio lead sign-off |
| Withheld | Nothing public | Default when uncertain |

Redaction applies to text, slugs, file names, image metadata, diagram labels,
alt text and captions. A project must not become identifiable through the
combination of industry, timeline and technology. See
[confidentiality rules](confidentiality-rules.md).

## 6. Architecture visualisation rules

- Prefer a semantic HTML or Mermaid diagram with a text description.
- Generic diagrams must be labelled "Illustrative architecture".
- Never reproduce a client's real topology, hostnames, IP ranges, internal
  service names or vendor contracts.
- Node labels use capability language ("event queue", "identity provider"),
  not client-specific product names unless public.
- Any 3D architecture explorer is opt-in, developer-controlled, keyboard
  operable, reduced-motion aware and never the only representation.
- Every diagram has alt text that conveys its meaning, not just its shape.

## 7. Status badges

| Status | Badge wording | Style rule |
| --- | --- | --- |
| Concept | "Concept – not built" | Text plus neutral outline icon |
| Research | "Research – exploring" | Text plus magnifier icon |
| Prototype | "Prototype – demonstrator only" | Text plus flask icon |
| In Development | "In development – not yet released" | Text plus progress icon |
| Released | "Released – available" | Text plus check icon, availability link |

Badges use text first; colour and icon are redundant cues only. A badge links to
the status legend. Status is never abbreviated to a colour dot.

## 8. Standard disclaimers

- Concept: "This is a concept. It is not available and its capabilities are not
  yet implemented."
- Prototype: "This is a prototype for demonstration. It is not production
  software and may change or be withdrawn."
- Simulation: "This is a simulation with stated assumptions, not a customer result."
- Preliminary: "Figures are preliminary and have not been reviewed by an engineer."
- Confidentiality: "Some details are withheld to respect client confidentiality."

Disclaimers are localised and reviewed with the page, not injected by script.

## 9. Media consent

Images, video, audio, names, quotes and logos require documented consent from
the owner of that material. Consent records state the purpose, channels,
duration and withdrawal route. People appearing in media need release records;
`[OWNER INPUT REQUIRED: consent record format]`. Media without a record is not
published.

## 10. No fabricated screenshots

Screenshots must come from a real build. If the real interface cannot be shown,
use an explicitly labelled wireframe or abstract diagram instead. Never mock up
a product interface and present it as a screenshot. Never edit a screenshot to
add features that do not exist. Image captions state what is shown and its status.

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Over-claiming maturity | Trust damage | Status validation and mandatory limits section |
| Re-identification after anonymisation | NDA breach | Multi-field redaction review |
| Stale or leaked media | Misrepresentation or security risk | Review dates, version labels, generic diagram labels |

## 12. Acceptance criteria

- [ ] Every project page shows a lifecycle badge and a status date.
- [ ] "What was not built" is present on every published project.
- [ ] No client identifier appears without a permission record.
- [ ] Diagrams are generic or approved, described in text and accessible.
- [ ] Every screenshot is from a real build, captioned and dated.
- [ ] Media has documented consent and alt text.
- [ ] The English and Sinhala pages share a translation group.

## 13. Related documentation

- [Portfolio strategy](portfolio-strategy.md)
- [Portfolio content model](portfolio-content-model.md)
- [Case study framework](case-study-framework.md)
- [Confidentiality rules](confidentiality-rules.md)
- [Projects page specification](../04-information-architecture/page-specifications/projects.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)

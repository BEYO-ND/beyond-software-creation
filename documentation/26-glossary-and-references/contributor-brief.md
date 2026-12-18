# Contributor Brief for Documentation Writers

**Status:** Internal working brief
**Last updated:** 2026-12-18

---

## 1. Purpose

A shared brief for any person or AI agent contributing documents to this
documentation set. It exists so that many writers produce one coherent system.

## 2. Read first

1. [`../PROJECT_OVERVIEW.md`](../PROJECT_OVERVIEW.md)
2. [`../MASTER_REQUIREMENTS.md`](../MASTER_REQUIREMENTS.md)
3. [`../26-glossary-and-references/documentation-conventions.md`](../26-glossary-and-references/documentation-conventions.md)
4. [`../15-technical-architecture/architecture-overview.md`](../15-technical-architecture/architecture-overview.md)
5. The [decision register](../00-project-governance/decision-register.md)

## 3. Non-negotiable facts

- Company: **BEYOND Software Creation**; brand **BEYO.ND – N-DIMENSIONAL**;
  domain `beyond.lk`.
- The official logo is **not available**; mark it `[OWNER INPUT REQUIRED]`.
  Never invent a logo, colour value as "official", customer, office, employee,
  award, certification, partner or statistic.
- No website implementation exists. Documents describe what will be built.
- English at `/`, Sinhala at `/si/`.
- WCAG 2.2 AA, privacy-first, performance budgets, no forced 3D or AI.

## 4. Terminology (use exactly)

| Term | Meaning |
| --- | --- |
| Visitor | A person using the public site |
| Enquiry | A submitted contact/project request |
| Capability | A documented engineering ability |
| Engineering Division | A coherent group of capabilities |
| Experience | An original interactive concept (e.g. Systems Thinking) |
| Universe | The connected 3D environment |
| Character | ORIN, the digital being (working name) |
| AI Laboratory | The bounded agent/AI feature set |
| L1 / L2 / L3 / L4 | Scope levels in the scope document |
| Preliminary | AI/estimate output not yet reviewed by an engineer |
| Simulation | Clearly hypothetical modelling, never a customer result |

## 5. Technology direction (already decided in ADRs)

Next.js + TypeScript; Tailwind + Radix + Motion; R3F + Three.js (WebGL2
baseline, WebGPU progressive); Payload CMS; PostgreSQL + pgvector + Redis + S3;
Vercel AI SDK + Langfuse; AWS + Cloudflare + Terraform; GitHub Actions;
Plausible; Vitest + Playwright + axe + Lighthouse CI.

If a document needs a different technology, propose it in an ADR rather than
contradicting the set.

## 6. Document quality bar

Every substantive document must:

- Open with status, owner, audience, last updated, related requirements.
- Explain purpose and scope before detail.
- Be implementation-oriented: concrete rules, tables, acceptance criteria.
- Include risks and dependencies where relevant.
- Link related documents with relative paths.
- Avoid filler ("In today's digital world…").
- Avoid unsupported claims.
- Use Markdown tables and Mermaid diagrams where they add clarity.
- Be at least ~40 meaningful lines unless it is a reference stub that is
  justified by the index.

## 7. Fact-label vocabulary

`Confirmed` · `Proposed` · `Assumption` · `Pending` ·
`[OWNER INPUT REQUIRED: …]` · `[DECISION PENDING: …]` ·
`[RESEARCH REQUIRED: …]`

## 8. Language

British English in narrative prose. Sinhala examples only with correct script
and a note that native review is required.

## 9. File hygiene

- kebab-case filenames, final newline, no trailing spaces.
- Relative links only.
- Do not modify documents outside your assignment.
- Do not delete or rewrite existing foundation documents.

## 10. Anti-patterns

- Invented metrics or client names.
- Declaring AI "will never hallucinate".
- Claiming legal compliance without validation.
- 3D without fallback.
- Voice without consent.
- Technology chosen "because it is popular".
- Duplicating another document instead of linking to it.

## Related documents

- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
- [Glossary](../26-glossary-and-references/glossary.md)

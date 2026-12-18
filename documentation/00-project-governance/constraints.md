# Constraints

**Status:** Confirmed where supplied by the owner brief; others proposed
**Last updated:** 2026-12-18

---

## 1. Purpose

Constraints limit the solution space. They are separated into fixed
(owner-given) and self-imposed (quality, architecture) constraints.

## 2. Fixed constraints from the owner

| ID | Constraint | Implication |
| --- | --- | --- |
| C-01 | Official domain is `https://beyond.lk`. | All canonical URLs, email, SEO use this domain. |
| C-02 | English is default at `/`; Sinhala at `/si/`. | Locale routing and `hreflang` are mandatory. |
| C-03 | Brand is BEYO.ND – N-DIMENSIONAL; philosophy is BEYOND DIMENSIONS. | Identity and copy must align. |
| C-04 | The official logo must never be distorted, replaced or redesigned. | No logo recreation; usage rules only. |
| C-05 | No invented company facts, customers, awards or metrics. | Placeholders and owner approvals govern all claims. |
| C-06 | Documentation only in this phase; no website implementation. | This repository contains no application code. |
| C-07 | 3D must be meaningful, not decorative. | Scene concepts must map to real information or interaction. |
| C-08 | The character must never be forced on visitors. | Controls, fallbacks and consent are mandatory. |
| C-09 | Privacy-first architecture. | Data minimisation, consent, retention and deletion. |
| C-10 | WCAG 2.2 AA target. | Accessible alternatives for all essential content. |

## 3. Brand constraints

- The logo has not been supplied; the palette must remain provisional until it
  is. Do not assume previously seen BEYO.ND colours are official.
- The identity must balance futuristic, scientific, minimal, premium,
  experimental and friendly attributes without becoming cold or gimmicky.
- Typography must support Sinhala script, which rules out Latin-only fonts for
  bilingual display.

## 4. Technical constraints

| ID | Constraint | Implication |
| --- | --- | --- |
| T-01 | 3D on mobile requires strict GPU/memory budgets. | Adaptive quality, LOD, instancing, lazy scene loading. |
| T-02 | WebGPU availability is uneven. | WebGL2 fallback; feature detection. |
| T-03 | Sinhala speech provider support is uncertain. | Evaluation-first approach; text fallback. |
| T-04 | Accessibility must hold inside canvas-based experiences. | Parallel DOM representation; no canvas-only content. |
| T-08 | SEO requires server-rendered or statically rendered content. | SSR/SSG-first architecture. |
| T-05 | AI outputs are probabilistic and can hallucinate. | Retrieval grounding, evaluation, disclaimers, human review. |
| T-06 | The future portal must remain separable. | Modular boundaries; no public-site coupling. |
| T-07 | Cloud costs must be controllable at low traffic. | Serverless/container choices with scale-to-low options; budgets. |

## 5. Legal, privacy and security constraints

- Privacy notices must be bilingual and plain language; legal review is an
  owner dependency.
- No confidential client data may be sent to AI providers without a documented
  basis and consent.
- Personal data retention must be finite and documented.
- Security gate: no critical/high vulnerability at release.
- Cookie usage should be avoided where possible; if used, consent is required
  for non-essential cookies.

## 6. Delivery constraints

- No delivery dates or budget are currently supplied.
- Owner approval is required for scope, brand, architecture and any public
  claim about the company.
- Documentation must be usable by both human teams and AI development agents.

## 7. Constraint conflicts

When constraints conflict (for example, immersive 3D versus low-end
performance), accessibility and content availability take precedence, then
performance, then visual ambition. The resolution is recorded in an ADR.

## Related documents

- [Assumptions](assumptions.md)
- [Open questions](open-questions.md)
- [Performance budgets](../19-performance-and-accessibility/performance-budgets.md)
- [Accessibility standards](../19-performance-and-accessibility/accessibility-standards.md)

# Assumptions

**Status:** Assumption (each must be validated)
**Last updated:** 2026-12-18

---

## 1. Purpose

Assumptions are beliefs taken as true for planning. Each has an ID, an impact
if wrong, and a validation route. Unvalidated assumptions must not silently
become facts.

## 2. Business assumptions

| ID | Assumption | Impact if wrong | Validation |
| --- | --- | --- | --- |
| A-B01 | The owner can supply the official logo and brand assets before design begins. | Brand and colour system blocked; provisional palette remains | Owner confirmation |
| A-B02 | The owner can supply verified company facts (offices, contacts, team) before launch. | Pages must ship with owner-input placeholders or be held back | Owner checklist |
| A-B03 | Sri Lanka and international markets are equally important. | SEO, language and content prioritisation change | Owner confirmation (stated in brief) |
| A-B04 | Enterprise clients will evaluate both business outcomes and technical depth. | Content balance changes | Prospect interviews |
| A-B05 | Bilingual English/Sinhala is required at launch. | Phase 1 scope and translation budget change | Owner confirmation |
| A-B06 | No customer case studies may be published yet. | Portfolio and credibility sections rely on concepts and research | Owner content audit |

## 3. Technical assumptions

| ID | Assumption | Impact if wrong | Validation |
| --- | --- | --- | --- |
| A-T01 | A modern JS framework with SSR/SSG is acceptable for the public site. | Architecture re-evaluation | Owner/tech approval of ADR-001 |
| A-T02 | WebGL2 is available on the majority of target devices; WebGPU is progressive enhancement. | 3D strategy and fallbacks change | Device analytics after launch; testing |
| A-T03 | A managed PostgreSQL database is sufficient for public-site content and enquiry data. | Sharding/alternative store needed | Load estimates |
| A-T04 | Most visitors are mobile-first. | Layout and 3D device budget priorities change | Analytics after launch |
| A-T05 | Sinhala TTS/STT quality varies by provider and must be tested. | Character voice may launch English-first with Sinhala text fallback | Provider evaluation |
| A-T06 | A single AWS-primary + Cloudflare-edge deployment meets needs at launch. | Hosting strategy changes | Cost/scale review |
| A-T07 | AI-generated content can be constrained by retrieval + evaluation to avoid fabricated facts. | AI features delayed or narrowed | Evaluation suite |
| A-T08 | A headless/embedded CMS can cover editorial needs without custom CMS build. | More engineering effort | CMS prototype in Phase 1 |
| A-T09 | 3D scenes can meet performance budgets with compressed glTF assets and adaptive quality. | Fewer scenes or lower fidelity | 3D spike in Phase 2 |
| A-T10 | Payments are not required on the public site. | Payment integration scope added | Owner confirmation |

## 4. Delivery assumptions

| ID | Assumption | Impact if wrong | Validation |
| --- | --- | --- | --- |
| A-D01 | A small senior team (2–6 engineers plus design/content) builds the initial release. | Schedule/complexity changes | Owner resourcing |
| A-D02 | Delivery is phased, with owner gates between phases. | Governance changes | Owner approval |
| A-D03 | No hard launch date exists yet. | Estimation pressure | Owner input |
| A-D04 | Budget figures are not yet known; cost estimates remain relative. | Prioritisation changes | Owner input |
| A-D05 | External legal review is available for privacy and terms. | Legal pages cannot be finalised | Owner confirms counsel |

## 5. UX assumptions

| ID | Assumption | Impact if wrong | Validation |
| --- | --- | --- | --- |
| A-U01 | Visitors value immersive exploration but will abandon friction. | 3D depth/pacing changes | Usability tests |
| A-U02 | Non-technical visitors prefer plain language and visible next steps. | Content tone changes | Comprehension tests |
| A-U03 | Technical visitors want drill-down detail, not marketing claims. | Engineering page depth changes | Interviews |
| A-U04 | The character adds value when optional and controllable. | Character role reduced | Prototype test in Phase 3 |
| A-U05 | Reduced-motion and low-power users are a meaningful segment. | Accessibility priorities unchanged (still required) | Analytics after launch |

## 6. Assumption log rules

- An assumption is promoted to `Confirmed` only with owner or evidence.
- When disproven, the assumption is marked `Invalidated`, and affected
  documents and decisions are updated.
- New assumptions are added with an ID; IDs are never reused.

## Related documents

- [Constraints](constraints.md)
- [Open questions](open-questions.md)
- [Risks and dependencies](risks-and-dependencies.md)
- [Decision register](decision-register.md)

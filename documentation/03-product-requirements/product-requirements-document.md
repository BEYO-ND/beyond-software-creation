# Product Requirements Document
**Status:** Proposed (derived from the owner brief; priorities pending owner approval)
**Owner:** Product lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, product, design, engineering, content, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-001 … REQ-BUS-006, REQ-UX-001 … REQ-UX-006, REQ-RM-001

---

## 1. Purpose
States why the BEYO.ND public website exists, who it serves, what the initial release must achieve and how success is judged. **Scope.** It is the product-level parent of [functional requirements](functional-requirements.md), [non-functional requirements](non-functional-requirements.md), [user stories](user-stories.md) and [acceptance criteria](acceptance-criteria.md). Detailed page behaviour belongs to the information architecture set; visual specifics to the [design system](../06-design-system/design-system-overview.md).

## 2. Vision
> BEYO.ND turns complex business problems into intelligent technological systems. The website makes that tangible as an intelligent, immersive, multilingual engineering universe — equally credible to a managing director in Colombo, a CTO in London and a screen-reader user on a mid-tier phone.

Three identities coexist: **established technology company**, **engineering innovation and research studio**, and **trusted enterprise software engineering partner**. Sri Lanka and international markets are equally important.

## 3. Product goals
| ID | Goal | Success signal |
| --- | --- | --- |
| PG-1 | Explain what BEYO.ND does within two minutes | PO-1 comprehension ≥ 80% |
| PG-2 | Prove engineering depth without exposing confidential detail | Technical evaluators find architecture and research paths |
| PG-3 | Serve English and Sinhala equally well | PO-6 equivalence ≥ 95% at launch |
| PG-4 | Convert interest into qualified enquiries | BO-1 `[OWNER INPUT REQUIRED: target]` |
| PG-5 | Offer immersion without making it mandatory | PO-2 fallback completion 100% |
| PG-6 | Stay extensible for products, industries and later phases | New industry page needs no core rewrite |

## 4. Personas summary
| Persona | Core need | Product response |
| --- | --- | --- |
| P1 Owner / MD | Fast value, local relevance | Plain summary, Sinhala option, short enquiry |
| P2 CEO / sponsor | Strategic clarity and governance | Outcome framing, visible governance |
| P3 CTO / technical director | Interrogate depth | Architecture detail, explicit trade-offs |
| P4 Operations manager | Daily-work fit | Process language, practical examples |
| P5 Transformation lead | Coherent programme story | Connected IA, AI boundaries, assessment |
| P6 Researcher / partner | Technical honesty | Labelled concepts, publications, collaboration route |

Accessibility personas AP-1 … AP-5 (screen reader, keyboard, reduced motion, low bandwidth, Sinhala) add one non-negotiable rule: every experience has an equivalent path that does not depend on 3D, AI, voice or a pointer. Personas are hypotheses; see [user personas](../05-user-experience/user-personas.md).

## 5. Problem statements
| ID | Problem | Evidence status |
| --- | --- | --- |
| PS-1 | Complex engineering capability is hard to explain without hype or jargon. | Assumption |
| PS-2 | Enterprise buyers cannot easily judge whether a smaller-market engineering firm is credible. | Assumption |
| PS-3 | Sinhala-speaking decision-makers are often served English-only content. | Assumption |
| PS-4 | Immersive sites routinely exclude low-end devices, keyboard users and reduced-motion users. | Research-backed pattern |
| PS-5 | AI features in agency sites often overclaim and damage trust. | Assumption |

## 6. Solution overview
1. **Content-first hybrid experience.** Server-rendered HTML carries every essential message; 3D, Character and AI enhance with documented fallbacks.
2. **Three interface modes.** Standard, Guided and Immersive, switchable at any time and remembered per session.
3. **Engineering narrative.** Divisions, capabilities, industries and research connect through one IA, not isolated landing pages.
4. **Bounded intelligence.** AI output is labelled *preliminary* until an engineer reviews it, cites BEYO.ND content and never invents company facts.
5. **Optional Character.** ORIN (working name) is dismissible, starts muted and never blocks content.
6. **Bilingual and editorial by architecture.** English at `/`, Sinhala at `/si/`; Payload CMS owns editorial content while advanced experiences stay code-controlled.

## 7. In-scope L1 (initial public release)
- Home, Philosophy, About, Engineering overview and division pages, Solutions, Industries, Products (honest states), Research, Insights, Contact, Privacy, Terms, Security, Accessibility, 404 and utility pages.
- English and Sinhala experiences, design system and responsive layouts.
- CMS for editorial content; enquiry system with secure uploads, reference numbers and a non-AI option.
- Privacy-first analytics, consent where required, SEO foundations, WCAG 2.2 AA for released templates and performance budgets.
- Client Portal entry point only.
- Character and 3D only if they pass the Phase 1 performance and accessibility gates; otherwise deferred.

Authoritative split: [scope and boundaries](../00-project-governance/scope-and-boundaries.md).

## 8. Out of scope
- Full client portal, native mobile apps, e-commerce or payments on the public site.
- Any claimed customer, award, certification or result not supplied in writing by the owner, and any unrelated project used as portfolio material without approval.
- Physical offices, events or services not supplied by the owner.

## 9. Success metrics
| Metric | Source | Target |
| --- | --- | --- |
| Qualified enquiries per month | CRM / server events | `[OWNER INPUT REQUIRED]` |
| Enquiry start-to-submit completion | Funnel events | Baseline then improve |
| Comprehension task success | Usability test | ≥ 80% (PO-1) |
| Fallback task completion | Accessibility test | 100% (PO-2) |
| Sinhala content equivalence | CMS report | ≥ 95% at launch (PO-6) |
| Core Web Vitals | Lighthouse CI + field data | "Good" at p75 mobile |
| WCAG 2.2 AA conformance | Audit | No open A/AA failures in released templates |
| AI helpfulness and preliminary-label comprehension | Survey + eval | Baseline then improve (PO-4) |

Anti-metrics: time-on-site, scroll depth, raw enquiry volume, AI usage volume and Character engagement at the cost of visitor control.

## 10. Assumptions
- `[ASSUMPTION: most visitors arrive from search and mobile links]`
- `[ASSUMPTION: a small team builds and operates the first release]`
- `[ASSUMPTION: the owner supplies logo, company facts, contact details, brand fonts and reviewed Sinhala translation before launch]`

## 11. Dependencies
| Dependency | Impact if missing | Status |
| --- | --- | --- |
| Official logo and colour values | Brand tokens stay provisional | Pending |
| Company facts, contact details, legal copy | Footer, legal pages and enquiry emails blocked | Pending |
| Sinhala translation and native review | `/si/` cannot ship as complete | Pending |
| Stack sign-off (D-013 … D-024) | Implementation cannot begin | Pending |
| CMS content, domain, hosting and provider accounts | Empty pages; no deployment | Pending |
| Privacy and legal review | Consent and notices unverified | Pending |

## 12. Release criteria (L1)
- [ ] All L1 pages implemented in English and Sinhala with CMS content.
- [ ] WCAG 2.2 AA audit complete for released templates; no open A/AA issues.
- [ ] Performance budgets met on the reference mid-tier device.
- [ ] Enquiry flow creates a reference, stores uploads privately and sends a bilingual acknowledgement.
- [ ] Privacy notice, consent, retention and deletion workflow reviewed.
- [ ] SEO metadata, `hreflang`, canonicals and sitemaps validated; analytics events contain no personal data.
- [ ] Security review has no open critical or high findings; owner signs off content, claims and launch.

## 13. Risks and open questions
| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| 3D competes with the performance budget | Medium | High | Defer behind gate; quality tiers; static fallback |
| Sinhala translation lag blocks parity | High | Medium | Start early; track equivalence; ship honest coverage |
| Scope creep from demo features | Medium | High | L1/L2 gate in [prioritisation](prioritization.md); owner approval |
| Owner facts arrive late | High | Medium | Owner-input markers; launch checklist blocks on them |
| AI output erodes trust | Medium | High | Grounding, preliminary labels, human review, evals |

Open questions: which industries launch first; whether the Character enters Phase 1; `[OWNER INPUT REQUIRED: launch timing and budget]`.

## 14. Acceptance criteria
- [ ] Owner approves vision, goals, L1 scope and the personas approach.
- [ ] Every goal has a metric or an explicit owner-input marker, and every L1 item traces to at least one functional requirement.
- [ ] No invented company fact appears anywhere in the product documents.

## Related documentation
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Project overview](../PROJECT_OVERVIEW.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
- [Objectives and success metrics](../00-project-governance/objectives-and-success-metrics.md)
- [Functional requirements](functional-requirements.md)
- [Non-functional requirements](non-functional-requirements.md)
- [Feature inventory](feature-inventory.md)
- [User stories](user-stories.md)
- [Acceptance criteria](acceptance-criteria.md)
- [Prioritisation](prioritization.md)
- [Design system overview](../06-design-system/design-system-overview.md)

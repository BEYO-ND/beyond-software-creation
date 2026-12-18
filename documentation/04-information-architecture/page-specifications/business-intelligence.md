# Business Intelligence Page Specification

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-004, REQ-IA-002, REQ-AI-001, REQ-AI-003, REQ-PRV-001

---

## 1. Purpose

Defines `/business-intelligence/` (PG-013): how BEYO.ND frames a business problem
before proposing technology. It is the conceptual companion to the AI-assisted
assessment and to the enquiry flow.

## 2. Scope

Covers the public explanation, structure, interactions, SEO and analytics in
English and Sinhala. It does not describe internal CRM operations, proprietary
methods or client data. Any framework presented is an editorial proposal, not a
certified methodology.

## 3. Page identity

| Field | Value |
| --- | --- |
| Page ID | PG-013 |
| URLs | `/business-intelligence/` (EN) · `/si/business-intelligence/` (SI) |
| Type / mode | Static editorial · Standard |
| Priority / phase | Must · Phase 1 |
| Indexability / control | Index · Hybrid |

## 4. Purpose

Show that BEYO.ND begins with the system around the problem – constraints,
people, data and incentives – rather than with a technology choice.

## 5. Target audience

Business owners and executives · operations leaders · CTOs evaluating how BEYO.ND thinks · industry seekers · Sinhala readers.

## 6. User intent

"How will they understand my business?" · "What happens in a discovery?" ·
"Is this just a dashboard pitch?" · "What do they need from me?"

## 7. Main message

Intelligence here means understanding the system before building: observe, frame, model, test assumptions, then decide what to engineer.

## 8. Content hierarchy

| Priority | Content |
| --- | --- |
| P0 | H1 + plain definition + CTA |
| P0 | Five-step approach (observe, frame, model, test, decide) |
| P1 | What a discovery produces (problem statement, constraints, options, open questions) |
| P1 | What it is not (not a data-mining service, not financial advice) |
| P1 | The role of data: minimum data, consent, quality before dashboards |
| P1 | AI-assisted assessment: what it does, preliminary label, human review, non-AI route |
| P2 | Industry examples without client claims |
| P2 | Related research and insights |
| P1 | CTA band |

## 9. Page sections

| # | Section | Content | Control |
| --- | --- | --- | --- |
| 1 | Hero | H1, definition, CTA | CMS |
| 2 | Why system thinking | Symptoms versus constraints | CMS |
| 3 | Five-step approach | Each step: activity, output, honest limit | CMS |
| 4 | What discovery produces | Deliverables and non-deliverables | CMS |
| 5 | Data principles | Minimum, consented, sourced, quality first | CMS |
| 6 | AI-assisted assessment | Boundary card linking to the tool + alternative | CMS |
| 7 | Industry examples | Problem framing only | CMS refs |
| 8 | Research and insights | Related content | CMS |
| 9 | CTA band | Contact / consultation | CMS |

## 10. Navigation

Breadcrumb Home / Business Intelligence. Contextual links to AI Experiences,
Assessment, Engineering, Industries and Contact. In-page TOC on desktop for the five steps. Footer global.

## 11. Interactions

- The five steps are an ordered list; on mobile each step can expand.
- The AI boundary card has two equally visible buttons: "Try the AI-assisted assessment" and "Use the standard enquiry".
- No interactive dashboard is implied; any visual is a static, labelled diagram.
- Definitions use glossary tooltips with keyboard-accessible text.

## 12. 3D experiences

**None.** The subject is analytical clarity; a 3D metaphor would add noise. Diagrams are SVG/DOM with text equivalents.

## 13. Character interactions

**None in Phase 1.** If ORIN is later allowed to explain the five steps, it is text-first, disclosed, dismissible and never collects business data outside the consented AI flow.

## 14. Calls to action

"Start a conversation" → `/contact/` (primary) · "Try the business assessment"
→ `/ai/business-assessment/` (preliminary) · "Prefer no AI? Send a standard enquiry" ·
"Book a consultation" → `/consultation/`.

## 15. Responsive behaviour

Five steps stack vertically with numbered markers. The AI boundary card becomes two full-width buttons. Tables of deliverables become definition lists. Sinhala line height and 320 px support apply.

## 16. Accessibility

Ordered-list semantics, no carousel, visible focus, no colour-only step states, tooltips via disclosure rather than hover, 200% zoom, language attributes in mixed text, diagrams with long descriptions.

## 17. SEO

| Item | Specification |
| --- | --- |
| Title pattern | `Business Intelligence & Discovery \| BEYO.ND` |
| Meta description | 140–160 characters: how problems are framed before technology is chosen |
| Schema | `WebPage` + `BreadcrumbList`; `FAQPage` only if a visible FAQ exists |
| Canonical / hreflang | Self-canonical; `en`, `si`, `x-default` |
| Notes | Avoid implying a BI software product or a certified methodology |

## 18. Analytics events

`page_view` · `step_open` {step_id} · `ai_boundary_choice` {choice} ·
`cta_click` {cta_id, location} · `glossary_open` {term} · `insight_click` {article_id} ·
`language_switch`.

## 19. Dependencies

Approved framing copy · glossary terms · AI assessment page (Phase 4) · consultation scheduling (Phase 6) · Sinhala translation.

## 20. Acceptance criteria

- [ ] The page distinguishes framing from data mining, dashboards and financial advice.
- [ ] AI is labelled preliminary with a human review path and a non-AI alternative.
- [ ] No client, metric or proprietary framework is claimed.
- [ ] Each of the five steps names an output and a limit.
- [ ] The page links to real, published destinations only.
- [ ] Both locales carry the same intent.

## Open questions

- Is there an owner-defined intelligence methodology to name? `[OWNER INPUT REQUIRED]`
- Should this page live under Solutions instead of top level? Top level is recommended for the Intelligence menu.
- Which industries illustrate framing best without implying work?

## Related documentation

- [Solutions page](solutions.md) · [AI Experiences](ai-experiences.md) · [Consultation page](consultation.md)
- [Engineering pages](engineering.md) · [Industries pages](industries.md)
- [Decision register](../../00-project-governance/decision-register.md)
- [Master requirements](../../MASTER_REQUIREMENTS.md)

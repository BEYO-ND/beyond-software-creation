# Research & Development and Technology Laboratory Specification

**Status:** Proposed
**Owner:** Research lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, researchers, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-001, REQ-EXP-001, REQ-EXP-003, REQ-EXP-005, REQ-AI-005

---

## 1. Purpose

Specifies the Research & Development hub (`/research/`, PG-010) and the Technology
Laboratory (`/laboratory/`, PG-011). R&D explains what BEYO.ND is investigating
and why; the Laboratory shows bounded experiments without presenting them as
products.

## 2. Scope

Covers research themes, experiments, publications and the Laboratory's safety
boundaries for English and Sinhala. Research topics are proposals until the owner
confirms them. The Character and 3D experience specifications are separate; this
file only defines their presence on these pages.

## 3. Page identities

| Field | PG-010 R&D | PG-011 Technology Laboratory |
| --- | --- | --- |
| URLs | `/research/` · `/si/research/` | `/laboratory/` · `/si/laboratory/` |
| Type / mode | Hub · Standard | Experience hub · Standard (Immersive optional) |
| Priority / phase | Must · Phase 1 | Should · Phase 2 |
| Indexability / control | Index · Hybrid | Index · Hybrid |

## 4. Purpose

**R&D:** show a research practice with questions, method, ethics and outputs, not a list of buzzwords.
**Laboratory:** let visitors see and, where safe, try prototypes that are explicitly experimental.

## 5. Target audience

Technical evaluators and architects · researchers and partners · business buyers testing depth · students and curious visitors · Sinhala readers.

## 6. User intent

"What are they researching?" · "Is this serious or a marketing section?" ·
"Can I read a paper?" · "Is the lab safe to try?" · "How do I collaborate?"

## 7. Main message

BEYO.ND treats research as engineering: a stated question, a method, an honest
result and a publication path. The Laboratory is where unfinished ideas are allowed to be unfinished.

## 8. Content hierarchy

| Priority | R&D | Laboratory |
| --- | --- | --- |
| P0 | H1 + research statement | H1 + "experimental, not a product" statement |
| P0 | Active research themes | Experiment cards with status |
| P1 | Open questions | What each experiment tests |
| P1 | Publications and outputs | Safety, data and consent notes |
| P1 | Ethics and review | Feedback and report-an-issue route |
| P2 | Laboratory teaser | Related research and publications |
| P2 | Collaboration / academic enquiry | CTA to R&D and contact |
| P1 | CTA | CTA |

## 9. Page sections

| # | R&D section | Control | # | Laboratory section | Control |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero + CTA | CMS | 1 | Breadcrumb + hero + boundary notice | CMS |
| 2 | Research themes (6–8) | CMS | 2 | Experiment grid | CMS + flags |
| 3 | Open questions | CMS | 3 | Experiment detail (expandable) | CMS |
| 4 | Publications rail | CMS refs | 4 | Consent and data notes per experiment | CMS |
| 5 | Methods and ethics | CMS | 5 | Technical notes / limitations | CMS |
| 6 | Experiments and prototypes | CMS refs | 6 | Feedback / report issue | Code |
| 7 | Laboratory teaser | CMS | 7 | Related research | CMS refs |
| 8 | Collaborate / contact | CMS | 8 | CTA band | CMS |

## 10. Navigation

Breadcrumb Home / Research; Home / Laboratory. R&D links to Publications,
Laboratory, divisions and AI Experiences. Laboratory links back to research
themes and to the publication behind an experiment when one exists. Footer global.

## 11. Interactions

- Experiments carry a status (Concept, Research, Prototype, In Development) and a "what this tests" line.
- Interactive demos are feature-flagged, labelled, rate-limited and accompanied by a text explanation. Any demo with AI needs consent and a non-AI alternative.
- "Report an issue" opens an accessible form with the experiment pre-filled; no personal data required to report.
- Publications open in a reading view first, with PDF optional.
- No experiment auto-runs on page load.

## 12. 3D experiences

**R&D: none.** **Laboratory: optional per experiment.** Each 3D experiment is click-to-load, has a static poster and DOM description, keyboard controls, reduced-motion still, quality tiers and a visible exit. No experiment may contain its only result inside the canvas. If an experiment fails, the page stays complete.

## 13. Character interactions

**R&D: none.** **Laboratory: only as a labelled experiment** (for example a voice prototype). It must disclose AI nature, require explicit consent for microphone or voice, offer text-only, be dismissible, and never be the only way to complete a task. No character auto-starts on entry.

## 14. Calls to action

R&D: "Read publications" → `/publications/` · "Enter the Laboratory" → `/laboratory/` ·
"Propose a research collaboration" → `/contact/?topic=research` (primary).
Laboratory: "Try an experiment" · "Send feedback" · "Discuss this research" → `/contact/`.

## 15. Responsive behaviour

Theme cards 1 / 2 / 3 columns. Laboratory experiment cards stack with status first. Interactive demos are capped to the viewport and never trap scroll; on mobile they require a tap to start. Tables scroll. Sinhala and 320 px support apply.

## 16. Accessibility

Experimental status is text, not colour; demos have instructions, keyboard paths and text alternatives; consent is a real dialog with focus management; results are announced; animations are opt-in; 200% zoom; Sinhala language metadata.

## 17. SEO

| Item | R&D | Laboratory |
| --- | --- | --- |
| Title pattern | `Research & Development \| BEYO.ND` | `Technology Laboratory – Experiments \| BEYO.ND` |
| Meta description | Research questions, method and outputs | What the lab is and is not, with experimental framing |
| Schema | `CollectionPage` + `BreadcrumbList`; `ScholarlyArticle` only for real publications | `WebPage` + `BreadcrumbList` |
| Canonical / hreflang | Self-canonical; `en`, `si`, `x-default` | Self-canonical; `en`, `si`, `x-default` |
| Notes | No "breakthrough" or "world-first" language | Demos with no indexable content stay behind the hub |

## 18. Analytics events

`page_view` · `theme_open` {theme_id} · `publication_click` {publication, position} ·
`lab_experiment_view` {experiment} · `experiment_start` {experiment, mode, quality_tier} ·
`experiment_complete` {experiment, outcome} · `experiment_exit` {experiment, duration_bucket} ·
`feedback_submit` {experiment, outcome} · `consent_decision` {experiment, decision} ·
`cta_click` {cta_id, location} · `language_switch`.

## 19. Dependencies

Owner-confirmed research themes · experiment list and flags · consent copy ·
publication records · safety review of demos · 3D/Character assets for experiments ·
feedback routing · Sinhala translation.

## 20. Acceptance criteria

- [ ] Every experiment is labelled experimental with a lifecycle status.
- [ ] No experiment is presented as a product or client result.
- [ ] Every interactive demo has a text explanation and a non-AI, non-3D path.
- [ ] Consent is explicit before microphone, camera or personal data use.
- [ ] Research themes link to at least one output or open question.
- [ ] Publications are readable without downloading a PDF.
- [ ] Neither page claims an academic affiliation, partner or accreditation that is not supplied.

## 21. Open questions

- Which research themes can be public now? `[OWNER INPUT REQUIRED]`
- Will the Laboratory accept external experiment proposals? If so, what review?
- What is the retention policy for feedback and experiment logs?
- Should experiments have individual URLs? Currently expandable sections on the hub; individual URLs only for substantial demos.

## Related documentation

- [Insights and Publications](insights.md) · [AI Experiences](ai-experiences.md) · [Interactive Ecosystem](interactive-ecosystem.md)
- [Engineering pages](engineering.md) · [Products pages](products.md)
- [Content hierarchy](../content-hierarchy.md)
- [Accessibility experience](../../05-user-experience/accessibility-experience.md)

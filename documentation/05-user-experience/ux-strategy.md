# UX Strategy

**Status:** Proposed
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, product, engineering, content, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-UX-001 … REQ-UX-006, REQ-3D-007, REQ-A11Y-003

---

## 1. Purpose

Sets the experience direction for the BEYO.ND website: the principles that govern every screen, the three interaction modes, the journey model and how success is judged. It is the parent document for the UX set.

## 2. Scope

Covers principles, modes, journey stages and experience metrics. Visual tokens are in [`../06-design-system/design-system-overview.md`](../06-design-system/design-system-overview.md); 3D scene detail is in [`../07-three-dimensional-experience/3d-vision.md`](../07-three-dimensional-experience/3d-vision.md).

## 3. Experience principles

| ID | Principle | In practice | Test |
| --- | --- | --- | --- |
| UX-01 | Content first, immersion second | Essential HTML renders before any canvas | Disable JS: can the page be read? |
| UX-02 | The visitor is always in control | Mode switch, exit, mute, pause, close | Can I leave in one action? |
| UX-03 | Immersion must earn its place | 3D explains structure or enables exploration | Does the 3D add meaning? |
| UX-04 | One idea per viewport | Hierarchy, pacing, negative space | Can I state the point of this screen? |
| UX-05 | No dead ends | Every page offers a purposeful next step | Is there a relevant action? |
| UX-06 | Bilingual parity | Same intent and structure in English and Sinhala | Does `/si/` have the same page? |
| UX-07 | Accessible by default | Keyboard, screen reader, motion, contrast from the start | Does it work at 200% zoom? |
| UX-08 | Calm confidence | Restrained motion, precise language | Premium without shouting? |
| UX-09 | Honesty in intelligence | AI output labelled, bounded, reviewable | Is the limit visible? |
| UX-10 | Fast is part of the brand | Performance budgets are UX requirements | Instant on mid-tier mobile? |

## 4. Three interaction modes

Modes share content and state; only the interaction layer changes.

| Property | Immersive | Guided | Standard |
| --- | --- | --- | --- |
| Purpose | Explore the Universe spatially | Structured discovery, assessment, AI-assisted briefs | Read, evaluate, submit, return |
| Entry | "Enter the Universe" on a relevant page | "Start assessment" / guided CTA | Default page load |
| Navigation | Spatial nodes plus persistent DOM menu | Step-by-step with progress and back | Header, breadcrumbs, inline links |
| Content source | Same CMS content as Standard | CMS content plus AI prompts | CMS content |
| Exit | Always visible "Exit to standard view" | "Save and exit" on every step | Not applicable |
| Fallback | Static scene or labelled image + DOM list | Form-only path | Always available |
| Performance | Adaptive quality tiers | Lightweight | Budget-enforced |
| Never | Trap focus or block content | Force AI or require login | Hide the immersive option |

Mode rules:

1. Standard is the baseline; Immersive and Guided are enhancements.
2. Switching modes preserves context (page, enquiry draft, language).
3. Mode choice is remembered per session, not permanently imposed.
4. `prefers-reduced-motion`, save-data and low-power signals change defaults.
5. The Character is optional in every mode.

## 5. Journey model

| Stage | Visitor question | Primary experience | Success signal |
| --- | --- | --- | --- |
| Arrive | "Is this for me?" | Home, industry landing | Understands the company |
| Orient | "Where am I?" | Navigation, breadcrumbs | Finds a relevant section |
| Explore | "What can they do?" | Divisions, products, 3D hub | Opens depth content |
| Evaluate | "Can I trust this?" | Research, publications, security | Reaches proof or asks a question |
| Trust | "Will they handle my data?" | Privacy, accessibility, contact | Reads trust content |
| Act | "How do I start?" | Enquiry, consultation, assessment | Starts or submits |
| Follow-up | "What happens now?" | Acknowledgement, status | Receives clarity |
| Return | "I'm back." | Saved context, `/si/` | Completes a next step |

Detailed journeys: [`user-journeys.md`](user-journeys.md).

## 6. Experience qualities

- **Depth without maze:** layers are named and reversible.
- **Cinematic pacing, not cinematic delay:** transitions are short and skippable.
- **Legible intelligence:** the Character explains what it is and what it can do.
- **Quiet premium:** motion and sound are restrained; sound is opt-in.
- **Bilingual rhythm:** Sinhala typography has its own spacing and line-height.

## 7. Success metrics

| ID | Metric | Method | Target |
| --- | --- | --- | --- |
| UX-M1 | Two-minute comprehension | Usability test | ≥ 80% can explain BEYO.ND |
| UX-M2 | Task completion (find capability) | Usability test | ≥ 85% |
| UX-M3 | Mode switch success | Test + analytics | ≥ 95% can return to Standard |
| UX-M4 | Fallback parity | Accessibility audit | 100% of essential content |
| UX-M5 | Enquiry completion | Funnel events | Baseline then improve |
| UX-M6 | Time to first meaningful content | RUM / Lighthouse | Within budget |
| UX-M7 | Satisfaction (post-task) | Short survey | Baseline then improve |
| UX-M8 | 3D abandonment | Analytics | Below `[OWNER INPUT REQUIRED]` |
| UX-M9 | Sinhala task parity | Bilingual test | Equal success to English |
| UX-M10 | Accessibility defects | axe + manual | Zero critical at release |

Targets are validated after the 90-day baseline; none are presented as achieved results.

## 8. Content-first rule

1. Server-rendered HTML contains the heading, summary and key content.
2. The 3D canvas is an enhancement loaded after content and only when capable.
3. Every immersive interaction has a text or form equivalent.
4. Media has captions/transcripts before publication.
5. If the enhancement fails, the page remains complete and attractive.

## 9. Risks and open questions

- Immersion can slow task completion; pacing needs usability tests.
- Three modes may confuse users if the switch is not obvious.
- Mobile 3D performance is uncertain. `[RESEARCH REQUIRED: device distribution]`
- Sinhala typography and screen-reader behaviour need specialist testing.
- Character value is unproven and must be validated before Phase 3.
- Content parity across locales depends on editorial capacity.

## 10. Acceptance criteria

- [ ] Every page identifies a primary mode and a Standard equivalent.
- [ ] The three modes preserve context and language.
- [ ] Journey stages map to analytics events.
- [ ] Success metrics have a measurement method.
- [ ] No experience requires 3D, AI or voice to complete a core task.

## Related documentation

- [User personas](user-personas.md)
- [User journeys](user-journeys.md)
- [Interaction design](interaction-design.md)
- [Responsive behaviour](responsive-behaviour.md)
- [Accessibility experience](accessibility-experience.md)
- [Wireframe specifications](wireframe-specifications.md)
- [Decision register](../00-project-governance/decision-register.md)

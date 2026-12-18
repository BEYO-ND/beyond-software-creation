# User Personas

**Status:** Assumption – hypotheses to validate through usability and accessibility testing
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-UX-006, REQ-A11Y-001 … REQ-A11Y-005, REQ-I18N-001

---

## 1. Purpose

Translates buyer archetypes into UX priorities and defines the accessibility personas the experience must serve. Each accessibility persona has a realistic scenario and concrete design implications.

## 2. Scope

Covers UX summaries of the six buyer personas plus five accessibility personas. Detailed buyer context is in [`../01-business-strategy/buyer-personas.md`](../01-business-strategy/buyer-personas.md). No persona represents a real person.

## 3. UX persona summaries

| Persona | UX priority | Primary risk | Key design response |
| --- | --- | --- | --- |
| P1 Owner / MD | Understand value fast, act locally | Intimidated by enterprise tone | Plain summary, Sinhala option, short enquiry |
| P2 CEO / sponsor | Strategic clarity and governance | Hype fatigue | Outcome framing, governance visible |
| P3 CTO / technical director | Interrogate depth | Marketing veneer | Architecture detail, explicit trade-offs |
| P4 Operations manager | See daily-work fit | Abstraction | Process language, practical examples |
| P5 Transformation lead | Coherent programme story | Fragmentation | Connected IA, AI boundaries, assessment |
| P6 Researcher / partner | Technical honesty | Unverifiable originality | Labelled concepts, publications, collaboration route |

Common UX need: summary first, depth second, always a next step.

## 4. Accessibility personas

Role-based archetypes, not diagnoses or real individuals.

### AP-1 – Screen-reader user

**Context and scenario:** blind or low-vision visitor using NVDA/JAWS on desktop or VoiceOver/TalkBack on mobile; opens an Engineering page, browses divisions, enters a 3D hub and submits an enquiry.

**Design implications:**

- DOM-first content; the canvas is `aria-hidden` with a linked accessible list.
- One H1, a non-skipping heading outline, landmarks and meaningful link text.
- The 3D hub exposes the same nodes as an ordered list with links.
- Dynamic updates use polite live regions; errors use alert patterns.
- Failure mode to test: entering a 3D scene and losing all page content.

### AP-2 – Keyboard-only user

**Context and scenario:** motor disability, switch access or a power user avoiding the pointer; opens the mobile menu, switches to Sinhala, starts an assessment and uploads a file.

**Design implications:**

- Visible focus ring meeting contrast requirements on every surface.
- Tab order follows visual order; menus support arrow keys and Escape.
- 3D controls have keyboard equivalents (arrows, Enter, Escape).
- Character overlay traps focus only while open and restores it on close.
- Failure mode to test: a canvas that captures Tab forever.

### AP-3 – Reduced-motion user

**Context and scenario:** visitor with a vestibular disorder, migraine sensitivity or a preference for stillness; lands on Home with cinematic transitions, browses 3D and opens the Character.

**Design implications:**

- Respect `prefers-reduced-motion` by default; offer an in-page toggle.
- Replace camera movement with cross-fades or static states.
- Provide a static 3D illustration carrying the same information.
- Failure mode to test: motion that continues after the setting changes.

### AP-4 – Low-bandwidth user

**Context and scenario:** slow or metered connection, older device or save-data mode; opens an industry page on 3G with images disabled.

**Design implications:**

- Detect `save-data` and effective connection type; default to Standard.
- Serve text and essential images first; 3D is click-to-load, never automatic.
- The form works with minimal JS and retries gracefully.
- Failure mode to test: a blank hero waiting for a 3D bundle.

### AP-5 – Sinhala speaker

**Context and scenario:** prefers Sinhala, possibly with a screen reader, magnifier or low-end phone; visits `/si/`, reads an industry page and switches to the enquiry form.

**Design implications:**

- `lang="si"` on Sinhala content and `lang="en"` on untranslated terms.
- Forms, validation, emails and AI disclaimers translated and reviewed.
- Screen-reader support for Sinhala is tested and honestly reported.
- Failure mode to test: English validation messages inside the Sinhala form.

## 5. Additional users to research

Low-vision magnifier users, people with cognitive load conditions, older users, touch-only users and voice-control users are not yet full personas; research will decide. `[RESEARCH REQUIRED: cognitive and low-vision sessions]`

## 6. Persona–journey coverage

| Journey | Covered personas |
| --- | --- |
| First-time business owner | P1, AP-5, AP-4 |
| Technical evaluator | P3, P6, AP-1, AP-2 |
| Industry seeker | P1, P4, P5 |
| AI assessment user | P5, P2, AP-1, AP-3 |
| Enquiry submitter / Sinhala visitor / returning client | All, AP-5, P2/P5 |

## 7. Risks and open questions

- Personas are unvalidated and may encode the brief's assumptions.
- Accessibility personas must not replace testing with disabled participants.
- Sinhala screen-reader support varies by platform and needs research.
- Low-bandwidth detection is heuristic; users must be able to override it.
- The Character may add accessibility complexity without proven value.

## 8. Acceptance criteria

- [ ] Every primary journey is tested with at least one accessibility scenario.
- [ ] 3D, character, form and language experiences have documented fallbacks.
- [ ] No persona is described with invented personal details.
- [ ] Testing findings update this document and the affected specs.
- [ ] Accessibility personas remain separate from buyer personas.

## Related documentation

- [Buyer personas](../01-business-strategy/buyer-personas.md)
- [UX strategy](ux-strategy.md)
- [User journeys](user-journeys.md)
- [Accessibility experience](accessibility-experience.md)
- [Interaction design](interaction-design.md)

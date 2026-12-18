# User Stories

**Status:** Proposed (priorities inherited from functional requirements)
**Owner:** Product lead `[OWNER INPUT REQUIRED]`
**Audience:** product, design, engineering, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-004, REQ-UX-001 … REQ-UX-006, REQ-A11Y-001

---

## 1. Purpose

Expresses requirements from the visitor's and operator's point of view, so that delivery can be sliced into valuable increments and testing can be framed around real goals. Each story links to a persona hypothesis and an acceptance note.

## 2. Scope

Covers public visitor journeys and the editorial/administrative roles that operate the site. Stories are product-level; detailed criteria live in [acceptance criteria](acceptance-criteria.md).

## 3. Persona key

P1 Owner/MD · P2 CEO/sponsor · P3 CTO/technical director · P4 Operations manager · P5 Transformation lead · P6 Researcher/partner · AP-1 screen reader · AP-2 keyboard · AP-3 reduced motion · AP-4 low bandwidth · AP-5 Sinhala speaker. Operational roles (Content editor, Administrator) are job roles, not personas. See [user personas](../05-user-experience/user-personas.md).

## 4. Epics and stories

### EP-01 Orientation and navigation

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-001 | As a first-time visitor, I want to understand what BEYO.ND does from the home page, so that I can decide whether to explore further. | P1, P2 | Clear value statement within the first viewport; next steps visible. |
| US-002 | As any visitor, I want to reach any top-level section in at most two navigation steps, so that I do not get lost. | All | Nav structure audit; AC-01. |
| US-003 | As a keyboard-only user, I want a skip link, logical tab order and Escape-closing menus, so that I can navigate without a pointer. | AP-2 | AC-01 keyboard scenario. |
| US-004 | As a returning visitor, I want my language and interface mode remembered in the session, so that I do not repeat the choice. | All | Session state test. |

### EP-02 Engineering depth

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-005 | As a CTO, I want to see divisions, capabilities and how they connect, so that I can judge engineering depth. | P3, P6 | FR-008, FR-009. |
| US-006 | As an operations manager, I want capability descriptions in practical language, so that I can see daily-work relevance. | P4 | Content review with plain-language criteria. |
| US-007 | As a screen-reader user, I want the engineering structure as headings and lists, so that 3D is never required. | AP-1 | AC-07 fallback scenario. |
| US-008 | As a researcher, I want to know which claims are concepts versus delivered work, so that I can trust the site. | P6 | Lifecycle status visible; no invented results. |

### EP-03 Industry relevance

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-009 | As an owner in a specific sector, I want an industry page that names my challenges, so that I feel understood. | P1, P4 | FR-012. |
| US-010 | As a transformation lead, I want industry content linked to capabilities and research, so that I can build a coherent case. | P5 | Cross-links validated. |
| US-011 | As a Sinhala speaker, I want to know when an industry page is not yet translated, so that I am not left with a blank page. | AP-5 | AC-06 untranslated scenario. |
| US-012 | As a content editor, I want to add a new industry without developer involvement, so that coverage can grow. | Content editor | FR-011; CMS template test. |

### EP-04 Products and research credibility

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-013 | As a buyer, I want to distinguish products, engineered solutions and experiments, so that I understand what is available. | P2, P3 | FR-014. |
| US-014 | As a sceptical evaluator, I want every portfolio item labelled with its lifecycle status, so that nothing looks shipped when it is not. | P3, P6 | FR-015. |
| US-015 | As a researcher, I want publications with honest metadata and citations, so that I can verify sources. | P6 | FR-019. |
| US-016 | As a reader, I want long-form insights that work on mobile and in Sinhala, so that depth is not desktop-only. | P5, AP-5 | Reading measure and i18n checks. |

### EP-05 Enquiry and client engagement

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-017 | As a prospective client, I want a short, clear enquiry path, so that I can start a conversation without friction. | P1, P2 | AC-02 happy path. |
| US-018 | As a visitor with a confidential brief, I want to upload a document securely, so that I can share it without exposing it publicly. | P3 | AC-03. |
| US-019 | As a visitor who does not want AI involvement, I want a plain contact option, so that my choice is respected. | P1, AP-5 | FR-029. |
| US-020 | As a submitter, I want a reference number and acknowledgement, so that I know the enquiry was received. | All | AC-02 confirmation. |

### EP-06 Immersive exploration

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-021 | As a curious visitor, I want to explore the engineering universe in 3D, so that connections feel tangible. | P3, P5 | Phase 2 gate; AC-07. |
| US-022 | As a reduced-motion user, I want a static scene with the same information, so that immersion does not make me ill. | AP-3 | AC-07 reduced-motion scenario. |
| US-023 | As a low-bandwidth visitor, I want 3D to be click-to-load with a size hint, so that I control the cost. | AP-4 | AC-07 save-data scenario. |
| US-024 | As a mobile visitor, I want an explicit interaction state before the canvas captures gestures, so that scrolling still works. | All | Touch test. |

### EP-07 Character and AI assistance

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-025 | As a visitor, I want the Character to stay off until I invite it, so that it never interrupts me. | All | AC-05 default state. |
| US-026 | As a visitor, I want to mute, pause, disable animation, close, switch text/voice and change language at any time, so that I stay in control. | AP-3, AP-5 | AC-05 controls scenario. |
| US-027 | As a screen-reader user, I want every spoken answer as a transcript, so that voice adds no inaccessible content. | AP-1 | FR-026. |
| US-028 | As a business owner, I want AI assistance that labels its output preliminary and cites BEYO.ND content, so that I know what to trust. | P1, P2 | AC-04. |

### EP-08 Language and accessibility

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-029 | As a Sinhala speaker, I want the whole site at `/si/` with translated forms and notices, so that English is not required. | AP-5 | AC-06. |
| US-030 | As a visitor, I want the language switch to keep me on the same page, so that I do not lose context. | All | AC-06 switch scenario. |
| US-031 | As a user with 200% zoom, I want content to reflow without loss, so that magnification works. | AP-1, AP-2 | NFR-014. |
| US-032 | As a visitor who prefers less motion, I want an in-site toggle that works without changing my OS, so that preferences are portable. | AP-3 | NFR-012. |

### EP-09 Administration and operations

| ID | Story | Personas | Acceptance note |
| --- | --- | --- | --- |
| US-033 | As a content editor, I want draft, review, schedule and publish with revisions, so that I can work safely. | Content editor | AC-08. |
| US-034 | As an administrator, I want granular roles and MFA, so that access is least-privilege. | Administrator | AC-09. |
| US-035 | As an operations user, I want enquiries assigned and status-tracked, so that none are lost. | Administrator | FR-047. |
| US-036 | As a compliance owner, I want an audit trail of content and permission changes, so that actions are accountable. | Administrator | FR-037. |

## 5. Story rules

1. A story is "ready" when it has a persona, a value, an acceptance note and no unresolved dependency.
2. Stories do not prescribe technology; implementation detail belongs to architecture documents.
3. Splitting a story must preserve a demonstrable outcome.
4. Stories for 3D, Character or AI always include their fallback in the same epic.

## 6. Risks and open questions

- Personas are unvalidated; story value may need revision after research.
- Stories for Character and voice depend on provider research that is not complete.
- Operational roles need owner confirmation of who actually holds them.

## 7. Acceptance criteria

- [ ] Every Must FR is represented by at least one story.
- [ ] Every story names a persona or role and an acceptance note.
- [ ] No story implies a delivered capability where none exists.
- [ ] Stories for immersive features include fallback stories.

## Related documentation

- [Functional requirements](functional-requirements.md)
- [Acceptance criteria](acceptance-criteria.md)
- [Feature inventory](feature-inventory.md)
- [Prioritisation](prioritization.md)
- [User personas](../05-user-experience/user-personas.md)
- [User journeys](../05-user-experience/user-journeys.md)
- [Interaction design](../05-user-experience/interaction-design.md)

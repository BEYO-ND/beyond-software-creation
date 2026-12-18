# Feature Inventory

**Status:** Proposed (scope levels and phases pending owner approval)
**Owner:** Product lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, product, delivery, engineering, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-RM-001, REQ-IA-001, REQ-CMS-002, REQ-3D-003

---

## 1. Purpose

A single register of every planned product feature with its scope level, phase, priority, dependencies and documentation. It answers "what is being built, when, and where is it specified?" without duplicating the specifications themselves.

## 2. Scope

Includes visitor-facing features, platform capabilities and administration features. Excludes infrastructure components (CDN, database, queues) that are not visitor-visible features; those live in [architecture overview](../15-technical-architecture/architecture-overview.md).

## 3. Scope levels and phases

| Level | Meaning | Delivery |
| --- | --- | --- |
| L1 | Initial public release | Phase 1 |
| L2 | Signature experiences: 3D, Character, AI Laboratory, interactive portfolio | Phases 2–5 |
| L3 | Business operations: CRM, scheduling, communications | Phase 6 |
| L4 | Future: client portal, product and market expansion | Phase 7+ |

All statuses are **Planned** because no implementation exists. Portfolio items are conceptual and carry an item-level lifecycle status from the content model.

## 4. Inventory

| ID | Feature | Description | Scope | Phase | Priority | Depends on | Status | Doc ref |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-001 | Bilingual site shell | Header, footer, navigation, mode and language switches. | L1 | 1 | Must | FEAT-026 | Planned | UX |
| FEAT-002 | Home | Positioning, engineering entry points, proof and primary CTA. | L1 | 1 | Must | FEAT-001, FEAT-018 | Planned | PRD |
| FEAT-003 | Philosophy | BEYOND DIMENSIONS narrative and brand philosophy. | L1 | 1 | Must | FEAT-018 | Planned | PRD |
| FEAT-004 | About | Company narrative using only owner-supplied facts. | L1 | 1 | Must | FEAT-018 | Planned | PRD |
| FEAT-005 | Engineering index | Divisions and capabilities overview. | L1 | 1 | Must | FEAT-018 | Planned | FR-008 |
| FEAT-006 | Engineering division detail | Capabilities, related industries, solutions and research. | L1 | 1 | Must | FEAT-005 | Planned | FR-009 |
| FEAT-007 | Solutions | Outcome-oriented solution pages linked to capabilities. | L1 | 1 | Must | FEAT-018 | Planned | FR-012 |
| FEAT-008 | Industries hub and detail | Extensible industry pages with challenges and relevant work. | L1 | 1 | Must | FEAT-018 | Planned | FR-011 |
| FEAT-009 | Products and portfolio | Engineered Solutions, Products and Research & Experiments with lifecycle status. | L1 | 1 | Must | FEAT-018, FEAT-019 | Planned | FR-014 |
| FEAT-010 | Research and publications | Research index, detail and publication metadata. | L1 | 1 | Must | FEAT-018 | Planned | FR-017 |
| FEAT-011 | Insights | Long-form articles and announcements. | L1 | 1 | Must | FEAT-018 | Planned | FR-018 |
| FEAT-012 | Contact | Contact details and routes, including a plain form. | L1 | 1 | Must | FEAT-001 | Planned | FR-029 |
| FEAT-013 | Structured enquiry | Progressive project enquiry with consent and summary. | L1 | 1 | Must | FEAT-001, FEAT-020 | Planned | FR-028 |
| FEAT-014 | Secure upload | Private upload of briefs and documents via signed URLs. | L1 | 1 | Must | FEAT-013 | Planned | FR-030 |
| FEAT-015 | Enquiry reference and acknowledgement | Reference number, bilingual email and status explanation. | L1 | 1 | Must | FEAT-013 | Planned | FR-031 |
| FEAT-016 | Trust and legal pages | Privacy, Terms, Security and Accessibility. | L1 | 1 | Must | FEAT-018 | Planned | NFR |
| FEAT-017 | Utility pages | 404, error, offline and rate-limit states. | L1 | 1 | Must | FEAT-001 | Planned | FR-007 |
| FEAT-018 | CMS editorial platform | Payload content types, media, SEO metadata and redirects. | L1 | 1 | Must | FEAT-019 | Planned | ARCH |
| FEAT-019 | RBAC and audit | Roles, permissions and append-only audit logging. | L1 | 1 | Must | FEAT-018 | Planned | FR-036 |
| FEAT-020 | English/Sinhala localisation | Locale routing, messages, CMS localisation and equivalence tracking. | L1 | 1 | Must | FEAT-018 | Planned | FR-038 |
| FEAT-021 | Search | Language-aware search across pages, industries, products and research. | L1 | 1 | Should | FEAT-018 | Planned | FR-041 |
| FEAT-022 | SEO and structured data | Metadata, canonicals, `hreflang`, sitemaps and schema. | L1 | 1 | Must | FEAT-020 | Planned | NFR |
| FEAT-023 | Privacy-first analytics | Aggregate, cookieless traffic and journey events. | L1 | 1 | Must | FEAT-024 | Planned | NFR |
| FEAT-024 | Consent management | Granular consent for AI, voice and any non-essential processing. | L1 | 1 | Must | FEAT-001 | Planned | FR-020 |
| FEAT-025 | Portal entry point | Sign-in link and explanation; no portal functionality. | L1 | 1 | Should | FEAT-001 | Planned | PRD |
| FEAT-026 | Design system and tokens | Token library, components, layouts and environments. | L1 | 1 | Must | Owner logo | Planned | DS |
| FEAT-027 | Performance and a11y gates | Budgets, audits and release checks in CI. | L1 | 1 | Must | FEAT-026 | Planned | NFR |
| FEAT-028 | 3D Universe | Engineering Capability Universe and spatial navigation. | L2 | 2 | Should | FEAT-026, FEAT-027 | Planned | FR-008 |
| FEAT-029 | Systems Thinking experience | Interactive concept showing connected systems. | L2 | 2 | Should | FEAT-028 | Planned | PRD |
| FEAT-030 | Business Transformation Simulator | Labelled simulation of transformation scenarios. | L2 | 3 | Could | FEAT-028 | Planned | PRD |
| FEAT-031 | Digital Character ORIN | Optional guiding character with bounded behaviour. | L2 | 3 | Should | FEAT-026, name clearance | Planned | FR-024 |
| FEAT-032 | Character voice interaction | STT/TTS conversation with transcripts and interruption. | L2 | 3 | Could | FEAT-031, Sinhala voice research | Planned | FR-026 |
| FEAT-033 | AI business assessment | Structured assessment producing a preliminary brief. | L2 | 4 | Should | FEAT-013, consent | Planned | FR-021 |
| FEAT-034 | AI solution concept generator | Draft concepts grounded in approved content. | L2 | 4 | Should | FEAT-033 | Planned | FR-021 |
| FEAT-035 | AI preliminary estimator | Effort ranges with assumptions, labelled preliminary. | L2 | 4 | Could | FEAT-033 | Planned | FR-022 |
| FEAT-036 | AI discovery assistant | Guided discovery that can end in a reviewed enquiry. | L2 | 4 | Should | FEAT-033 | Planned | FR-023 |
| FEAT-037 | Interactive portfolio | Living demos, architecture explorer and research lab. | L2 | 5 | Could | FEAT-009, FEAT-028 | Planned | PRD |
| FEAT-038 | CRM pipeline | Leads, stages, assignment, follow-ups and activity history. | L3 | 6 | Should | FEAT-013, FEAT-019 | Planned | FR-047 |
| FEAT-039 | Consultation scheduling | Book, reschedule and cancel consultations. | L3 | 6 | Should | FEAT-038 | Planned | PRD |
| FEAT-040 | Multi-channel notifications | Email, WhatsApp and SMS via provider adapters. | L3 | 6 | Should | FEAT-015 | Planned | NFR |
| FEAT-041 | Client portal | Project tracking, documents, approvals and invoices. | L4 | 7+ | Won't (this release) | FEAT-025, identity | Planned | PRD |
| FEAT-042 | Market and language expansion | Additional languages and international growth. | L4 | 7+ | Won't (this release) | FEAT-020 | Planned | PRD |

## 5. Doc reference legend

- **PRD** – [Product requirements document](product-requirements-document.md)
- **FR** – [Functional requirements](functional-requirements.md)
- **NFR** – [Non-functional requirements](non-functional-requirements.md)
- **UX** – [Interaction design](../05-user-experience/interaction-design.md)
- **DS** – [Design system overview](../06-design-system/design-system-overview.md)
- **ARCH** – [Architecture overview](../15-technical-architecture/architecture-overview.md)

## 6. Rules

1. A feature may enter L1 only through an owner-approved scope change in the [decision register](../00-project-governance/decision-register.md).
2. Feature IDs are permanent; withdrawn features stay in the table marked `Withdrawn`.
3. Every feature links to the document that specifies it; a feature without a specification cannot enter a release.
4. Dependencies are directional; a feature is not scheduled before its dependencies are scheduled or externally satisfied.

## 7. Risks and open questions

- Phase assignments assume the scope split is approved; the roadmap is not yet baselined.
- Character and 3D features may move earlier or later after the Phase 1 performance gate.
- Sinhala voice quality is unresolved and could remove FEAT-032 from L2.
- Owner decisions on CRM vendors and portal identity affect FEAT-038 and FEAT-041.

## 8. Acceptance criteria

- [ ] Every L1 feature maps to at least one FR and one acceptance criterion.
- [ ] No feature is listed as delivered while the project is in the documentation phase.
- [ ] Scope changes are reflected here and in the decision register in the same change.
- [ ] Dependencies form no cycles.

## Related documentation

- [Product requirements document](product-requirements-document.md)
- [Functional requirements](functional-requirements.md)
- [Non-functional requirements](non-functional-requirements.md)
- [Prioritisation](prioritization.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
- [Design system overview](../06-design-system/design-system-overview.md)

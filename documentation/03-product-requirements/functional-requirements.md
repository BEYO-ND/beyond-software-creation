# Functional Requirements

**Status:** Proposed (priorities pending owner approval)
**Owner:** Product lead `[OWNER INPUT REQUIRED]`
**Audience:** product, engineering, design, QA, content
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-001, REQ-UX-001 … REQ-UX-006, REQ-CMS-001, REQ-CRM-001, REQ-I18N-001

---

## 1. Purpose

Defines the numbered, testable behaviour of the public website and its administration. Each FR states one verifiable capability so that design, build and test can trace the same requirement.

## 2. Scope

Covers visitor-facing behaviour and the CMS/admin functions the public site depends on. It does not cover internal implementation detail (see [architecture overview](../15-technical-architecture/architecture-overview.md)), visual specification (see [design system](../06-design-system/design-system-overview.md)) or service-provider internals.

## 3. How to read this document

- IDs are permanent. Withdraw an FR by marking it `Withdrawn`; never reuse the number.
- Priority uses MoSCoW: **Must**, **Should**, **Could**, **Won't (this release)**.
- **Acceptance ref** points to a scenario in [acceptance criteria](acceptance-criteria.md) (`AC-01` … `AC-09`). Every Must FR is also checked at the release gates in [prioritisation](prioritization.md).
- FRs are the product-level decomposition of the `REQ-*` baseline in [MASTER_REQUIREMENTS.md](../MASTER_REQUIREMENTS.md); the domain column maps each FR to its `REQ` family.

## 4. Requirements

| Domain | ID | Requirement | Priority | Acceptance ref |
| --- | --- | --- | --- | --- |
| Navigation | FR-001 | A persistent header provides logo link, primary navigation (maximum seven items plus "More"), language switch and the primary call to action. | Must | AC-01 |
| Navigation | FR-002 | Mobile navigation opens a full-height drawer with trapped focus, Escape to close and focus restored to the trigger. | Must | AC-01 |
| Navigation | FR-003 | Breadcrumbs appear on hierarchical pages and reflect the visible hierarchy. | Should | AC-01 |
| Navigation | FR-004 | Standard, Guided and Immersive modes are switchable from every page, with state announced and preserved per session. | Must | AC-01, AC-07 |
| Content | FR-005 | Editorial pages render from CMS content with title, description, canonical and social metadata. | Must | AC-08 |
| Content | FR-006 | Every page has one H1, no skipped heading levels and a main landmark. | Must | AC-01 |
| Content | FR-007 | Every page offers a purposeful next step (related content, CTA or onward link) and a useful 404 alternative. | Must | AC-01 |
| Engineering | FR-008 | An Engineering index lists divisions and capabilities and remains fully usable without 3D. | Must | AC-07 |
| Engineering | FR-009 | Division pages describe capabilities, connect them to industries and solutions, and state what is conceptual. | Must | AC-01 |
| Engineering | FR-010 | Capability entries are CMS-editable and link bidirectionally to related industries, products and research. | Should | AC-08 |
| Industries | FR-011 | Industry pages are CMS-driven so a new industry requires no core code change. | Must | AC-08 |
| Industries | FR-012 | Each industry page shows challenges, relevant capabilities, related products/research and a contact route. | Must | AC-01 |
| Industries | FR-013 | When an industry page is untranslated, the Sinhala experience shows an availability notice and a link to English rather than empty content. | Must | AC-06 |
| Products | FR-014 | The portfolio separates Engineered Solutions, BEYO.ND Products and Research & Experiments. | Must | AC-01 |
| Products | FR-015 | Every portfolio item displays a lifecycle status: Concept, Research, Prototype, In Development or Released. | Must | AC-08 |
| Products | FR-016 | Confidential or unpublished items are excluded by CMS access rules, never merely hidden in the interface. | Must | AC-09 |
| Research | FR-017 | Research index and detail pages are available in both languages with publication metadata where supplied. | Must | AC-06 |
| Research | FR-018 | Insights articles support long-form reading, figures with captions and related-topic links. | Must | AC-01 |
| Research | FR-019 | Publications list citations and link to a lawful source; missing identifiers are marked rather than invented. | Should | AC-08 |
| AI experiences | FR-020 | AI experiences require explicit consent before any visitor text is processed and explain what is sent, where and for how long. | Must | AC-04 |
| AI experiences | FR-021 | AI answers are grounded in approved BEYO.ND content and cite the pages used; unknown answers are refused or marked uncertain. | Must | AC-04 |
| AI experiences | FR-022 | Generated assessments, concepts and estimates are labelled **Preliminary** until an authorised engineer reviews them. | Must | AC-04 |
| AI experiences | FR-023 | Every AI experience has a non-AI equivalent path and a visible stop/cancel control. | Must | AC-04 |
| Character | FR-024 | The Character is never loaded or started automatically; a labelled launcher is the only entry. | Must | AC-05 |
| Character | FR-025 | Controls expose start/pause, mute, disable animation, text/voice, language, close and disclosure at all times while active. | Must | AC-05 |
| Character | FR-026 | Every spoken answer has an on-screen transcript, and microphone use requires separate consent. | Must | AC-05 |
| Character | FR-027 | The Character discloses that it is an AI and never impersonates a human; animation can be disabled independently of voice. | Must | AC-05 |
| Enquiry | FR-028 | A progressive multi-step enquiry captures contact details, need, context and consent, with progress shown. | Must | AC-02 |
| Enquiry | FR-029 | A plain contact form and direct contact details exist for visitors who decline AI assistance. | Must | AC-02 |
| Enquiry | FR-030 | File uploads use private storage and signed URLs, with visible type, size and retention rules. | Must | AC-03 |
| Enquiry | FR-031 | Submission returns a reference number, a bilingual acknowledgement email and a status explanation. | Must | AC-02 |
| Enquiry | FR-032 | Drafts can be saved and resumed by reference code and expire with a visible notice. | Should | AC-02 |
| CMS | FR-033 | Payload CMS manages products, projects, case studies, research, articles, publications, announcements, industries, media, SEO metadata and redirects. | Must | AC-08 |
| CMS | FR-034 | Bilingual fields track equivalence so untranslated pages are reportable. | Must | AC-06, AC-08 |
| CMS | FR-035 | Editorial workflow supports draft, review, publish, schedule, unpublish and revision history. | Must | AC-08 |
| CMS | FR-036 | Granular RBAC supports predefined and custom roles for content, media, enquiries and settings. | Must | AC-09 |
| CMS | FR-037 | Every content and permission change is written to an append-only audit log. | Must | AC-09 |
| i18n | FR-038 | English is served at `/` and Sinhala at `/si/` with reciprocal `hreflang` and correct `lang` attributes. | Must | AC-06 |
| i18n | FR-039 | The language switch preserves the current page where a translation exists and explains when it does not. | Must | AC-06 |
| i18n | FR-040 | Machine-translated text is never published as final; a human review step is enforced in the CMS. | Must | AC-06 |
| Search | FR-041 | Site search covers pages, industries, products and research and respects the active language. | Should | AC-01 |
| Search | FR-042 | Search has designed empty, loading and error states with suggested content. | Should | AC-01 |
| Analytics | FR-043 | Analytics is aggregate and cookieless by default; no cross-site profiles are created. | Must | AC-02 |
| Analytics | FR-044 | Funnel and journey events follow the event taxonomy and never contain personal data. | Must | AC-02 |
| Admin | FR-045 | Admin access requires MFA for privileged roles, least-privilege permissions and session timeout. | Must | AC-09 |
| Admin | FR-046 | Media assets require alt text (or a decorative flag), licence and provenance metadata. | Must | AC-08 |
| Admin | FR-047 | Enquiries are listable, assignable, status-tracked and exportable by authorised staff. | Must | AC-09 |

## 5. Requirement rules

1. An FR is satisfied only when its acceptance scenario passes in English and Sinhala, except where language is explicitly out of scope.
2. An FR that depends on 3D or AI must still pass with that enhancement unavailable.
3. New FRs are added in a pull request with a domain, priority and acceptance reference; superseded text is not silently deleted.

## 6. Risks and open questions

- Several FRs depend on owner decisions (character name, AI providers, CRM integration) that are still pending.
- Sinhala equivalents for validation, legal and AI disclaimer copy require native review.
- Search relevance may outgrow PostgreSQL FTS; a later Meilisearch decision is tracked as D-028.
- The boundary between CMS-controlled content and code-controlled experiences needs enforcement during build.

## 7. Acceptance criteria

- [ ] Every Must FR has an AC reference and a planned test at the appropriate level.
- [ ] No FR depends on 3D, AI or the Character for core content.
- [ ] FR IDs are unique and referenced by feature inventory and user stories.
- [ ] Priority changes are recorded with rationale.

## Related documentation

- [Product requirements document](product-requirements-document.md)
- [Non-functional requirements](non-functional-requirements.md)
- [Feature inventory](feature-inventory.md)
- [User stories](user-stories.md)
- [Acceptance criteria](acceptance-criteria.md)
- [Prioritisation](prioritization.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Interaction design](../05-user-experience/interaction-design.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)

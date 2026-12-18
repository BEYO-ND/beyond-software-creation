# Scope and Boundaries

**Status:** Proposed (requires owner approval)
**Owner:** BEYOND Software Creation
**Last updated:** 2026-12-18
**Related requirements:** REQ-GOV-004, REQ-IA-001, REQ-RM-001

---

## 1. Purpose

To state unambiguously what this project covers now, what the first public
release covers, what comes later, and what is explicitly excluded. Scope
discipline protects the documentation, the budget and the architecture.

## 2. Scope levels

| Level | Meaning | Delivery |
| --- | --- | --- |
| **L0 – This phase** | Documentation foundation only | Current phase |
| **L1 – Initial public release** | Core bilingual website with CMS and enquiry | Phase 1 |
| **L2 – Signature experiences** | 3D universe, Character, AI Laboratory, interactive portfolio | Phases 2–5 |
| **L3 – Business operations** | CRM workflows, scheduling, communications, admin expansion | Phase 6 |
| **L4 – Future** | Client portal, product expansion, international growth | Phase 7+ |
| **X – Out of scope** | Explicit exclusions | Not planned in this project |

## 3. L0 – Documentation phase (current)

In scope:

- Environment inspection and brand-asset inventory.
- Business, brand, UX, IA, 3D, character, AI, security, privacy, i18n, SEO,
  performance, analytics, infrastructure, testing and roadmap documentation.
- Architecture evaluation with ADRs.
- Owner-decision register and completion report.

Explicitly not in scope now:

- Building pages, components, APIs, databases, 3D assets, character assets,
  AI agents or infrastructure.
- Registering domains, purchasing services, connecting live integrations.
- Creating a logo or any brand asset.
- Publishing anything to the live internet.

## 4. L1 – Initial public release

- Home, Philosophy, About, Engineering overview and division pages, Solutions,
  Industries, Products (honest states), Research, Insights, Contact,
  Privacy, Terms, Security, Accessibility, 404 and necessary utility pages.
- English at `/`, Sinhala at `/si/`.
- Design system, responsive layouts, CMS for editorial content, enquiry system
  with secure uploads, reference numbers and non-AI contact option.
- Privacy-first analytics, consent where required, SEO foundations,
  WCAG 2.2 AA conformance for released templates, performance budgets.
- Client Portal **entry point** only (sign-in link / explanation), not the portal.
- Character: optional lightweight entry point may appear only if it meets
  performance and accessibility gates; otherwise deferred to Phase 3.
- 3D: deferred unless a scene passes the Phase 1 performance budget; the
  architecture and fallbacks are documented now.

The authoritative Phase 1 scope is in
[`../25-roadmap-and-delivery/release-phases.md`](../25-roadmap-and-delivery/release-phases.md).

## 5. L2 – Signature experiences (later phases)

- 3D Universe: Engineering Capability Universe, Systems Thinking environment,
  spatial transitions and 3D portfolio moments.
- Digital Character: design, animation, voice, lip-sync, English/Sinhala
  conversations and website guidance.
- AI Laboratory: business assessment, solution concept generation,
  estimation, discovery agents and experimental experiences.
- Interactive portfolio: living product demos, architecture explorer,
  research laboratory.

## 6. L3 – Business operations

- Enquiry CRM hardening, lead pipelines, consultation scheduling,
  notification workflows and administration expansion.

## 7. L4 – Future

- Full client portal (authentication, project tracking, documents, approvals,
  invoices, support, AI collaboration) – architecturally separable.
- Product expansion, new immersive experiences, international market growth.
- Additional languages beyond English/Sinhala are not planned but are not
  architecturally blocked.

## 8. X – Out of scope for this project

- Replacing the owner's legal, accounting or HR systems.
- A full client portal in the initial website project.
- Native mobile applications (responsive web is in scope; native apps are not).
- E-commerce transactions, payments or invoicing on the public site
  (the portal may handle invoices later).
- Any public claim about customers, awards, certifications or results that the
  owner has not approved in writing.
- Any use of unrelated projects (such as the sibling `Hospitality Plus`
  workspace) as BEYO.ND portfolio material without explicit owner approval.
- Physical offices, events or services that are not supplied by the owner.

## 9. Boundary interfaces

| System | Relationship | Boundary |
| --- | --- | --- |
| Future Client Portal | Shares brand, identity and some services | Separate deployment/domain boundary; public site only links to it |
| CRM | Receives enquiries | Website owns the enquiry abstraction; CRM is replaceable |
| AI providers | Used by AI experiences | Provider abstraction; no training on visitor data |
| Communication providers | Email/WhatsApp/SMS | Adapter interfaces; replaceable |
| CMS | Editorial source of truth | Advanced experiences remain code-controlled |

## 10. Owner approvals required for scope changes

Any movement between levels requires an owner decision recorded in the
[decision register](decision-register.md). Features cannot silently enter the
initial release to satisfy a demo.

## 11. Acceptance criteria

- [ ] The owner has approved the L1–L4 split.
- [ ] Every page listed in L1 has a specification.
- [ ] Out-of-scope items have a clear reason.
- [ ] No implementation has begun before owner sign-off.

## Related documents

- [Project charter](project-charter.md)
- [Master roadmap](../25-roadmap-and-delivery/master-roadmap.md)
- [Release phases](../25-roadmap-and-delivery/release-phases.md)
- [Future portal vision](../23-client-portal-future/future-portal-vision.md)

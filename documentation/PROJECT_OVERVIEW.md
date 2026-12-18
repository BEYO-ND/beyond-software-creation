# Project Overview

**Project:** BEYO.ND – N-DIMENSIONAL public website
**Owner:** BEYOND Software Creation
**Domain:** `https://beyond.lk`
**Status:** Documentation foundation · implementation not started
**Last updated:** 2026-12-18

---

## 1. Executive summary

BEYOND Software Creation is an advanced software engineering company that solves
complex business problems through technology. Its brand, **BEYO.ND –
N-DIMENSIONAL**, expresses a philosophy of **BEYOND DIMENSIONS**: thinking past
conventional boundaries, connecting engineering disciplines, and turning complex
business challenges into intelligent technological systems.

The public website is not a conventional corporate brochure. It is documented as
an **intelligent, immersive, multilingual engineering universe** that combines:

1. **A living engineering ecosystem** – visitors explore how disciplines,
   systems, data and automation connect to solve real business problems.
2. **Cinematic storytelling** – spatial transitions, restrained motion,
   typographic hierarchy and deliberate pacing.
3. **A hybrid 3D universe** – immersive 3D environments woven into conventional,
   accessible content pages rather than a decorative homepage animation.
4. **A digital character** – an original, stylized BEYO.ND being that can guide,
   explain, converse and demonstrate in English and Sinhala, without ever being
   forced on the visitor.
5. **An experimental AI laboratory** – carefully bounded agents for business
   assessment, solution concepts, estimation and discovery, with human review
   and explicit "preliminary" labelling.

The documentation must simultaneously serve business owners and non-technical
decision-makers (clarity, outcomes, trust) and technical audiences (architecture,
security, engineering rigour).

## 2. Business context

| Item | Value | Status |
| --- | --- | --- |
| Company name | BEYOND Software Creation | Confirmed (owner brief) |
| Official brand | BEYO.ND – N-DIMENSIONAL | Confirmed (owner brief) |
| Domain | `beyond.lk` | Confirmed (owner brief) |
| Primary markets | Sri Lanka and international businesses, of equal strategic importance | Confirmed (owner brief) |
| Offices | Not supplied | `[OWNER INPUT REQUIRED]` |
| Founding date / registration | Not supplied | `[OWNER INPUT REQUIRED]` |
| Team size and leadership | Not supplied | `[OWNER INPUT REQUIRED]` |
| Contact details | Not supplied | `[OWNER INPUT REQUIRED]` |
| Official logo | Not present in workspace | `[OWNER INPUT REQUIRED]` |

No company fact has been invented anywhere in this documentation set.

### Three complementary identities

1. **An established technology company** – credible, stable, enterprise-ready.
2. **An engineering innovation and research studio** – curious, experimental,
   research-driven.
3. **A trusted enterprise software engineering partner** – accountable,
   secure, pragmatic, outcome-focused.

### Target audiences

- Business owners, CEOs, managing directors.
- CTOs, technical directors, architects.
- Operations managers and enterprise decision-makers.
- Organisations pursuing digital transformation or facing complex operational
  problems.
- Technical evaluators, researchers and potential partners.

### Industries

Industry experiences are designed for hospitality & tourism, healthcare,
manufacturing, logistics & supply chain, retail & e-commerce, finance,
professional services, education & research, agriculture & agritech,
construction & real estate, industrial operations, and technology-intensive
sectors. The architecture must remain industry-extensible rather than locking
BEYO.ND into a fixed list. See
[`01-business-strategy/industry-strategy.md`](01-business-strategy/industry-strategy.md).

## 3. Experience pillars

| Pillar | What it means on the website | Primary documentation |
| --- | --- | --- |
| Philosophy | "Beyond dimensions" is demonstrated, not merely stated | [Brand philosophy](02-brand-identity/brand-philosophy.md) |
| Engineering depth | Divisions, systems, architectures, research | [Engineering divisions](04-information-architecture/page-inventory.md) |
| Intelligence | Character, AI laboratory, assessments | [AI ecosystem](10-ai-ecosystem/ai-strategy.md) |
| Immersion | 3D universe, spatial navigation, cinematic transitions | [3D experience](07-three-dimensional-experience/3d-vision.md) |
| Trust | Privacy, security, accessibility, performance, honest claims | [Security](16-security-and-privacy/security-strategy.md) |
| Inclusivity | English + Sinhala, WCAG 2.2 AA, non-3D fallbacks | [i18n](17-internationalization/language-strategy.md) |

## 4. What is being delivered in the first public release

The documentation distinguishes **initial release scope** from the **full
vision**. The recommended first release is the foundation plus the core public
website, with 3D and AI experiences introduced in phases behind feature flags.
The authoritative split lives in
[`25-roadmap-and-delivery/master-roadmap.md`](25-roadmap-and-delivery/master-roadmap.md)
and [`00-project-governance/scope-and-boundaries.md`](00-project-governance/scope-and-boundaries.md).

Summary:

- **Initial release (Phase 1):** core bilingual public website, CMS, brand
  system, contact and project enquiry, privacy and legal pages, analytics,
  SEO, accessibility, performance budgets.
- **Subsequent phases:** 3D universe, digital character, AI laboratory,
  interactive portfolio, CRM operations, continuous innovation.
- **Out of scope for this project:** a full client portal (only an entry point
  is in scope; the future portal is documented in
  [`23-client-portal-future/`](23-client-portal-future/)).

## 5. Documentation system

```
documentation/
├── README.md                     How to use this documentation
├── PROJECT_OVERVIEW.md           This document
├── MASTER_REQUIREMENTS.md        Consolidated requirement baseline
├── DOCUMENTATION_INDEX.md        Topic index
├── DOCUMENTATION_COMPLETION_REPORT.md
├── 00-project-governance/        Charter, scope, assumptions, risks, decisions
├── 01-business-strategy/         Positioning, audiences, industries, differentiation
├── 02-brand-identity/            Philosophy, logo rules, colour, type, motion
├── 03-product-requirements/      PRD, functional / non-functional requirements
├── 04-information-architecture/  Sitemap, navigation, page inventory, page specs
├── 05-user-experience/           UX strategy, journeys, interaction, wireframes
├── 06-design-system/             Tokens, components, layouts, environments
├── 07-three-dimensional-experience/  3D universe, rendering, assets, performance
├── 08-digital-character/         Character design, animation, voice, privacy
├── 09-original-experiences/      Signature interactive concepts
├── 10-ai-ecosystem/              Agents, orchestration, AI safety, evaluation
├── 11-portfolio-and-products/    Portfolio, products, confidentiality
├── 12-cms-and-administration/    Content models, RBAC, workflows, audit
├── 13-enquiry-and-crm/           Contact, discovery, leads, scheduling
├── 14-integrations-and-communications/  Providers, webhooks, notifications
├── 15-technical-architecture/    Stack evaluation, systems, ADRs
├── 16-security-and-privacy/      Threat model, controls, retention, compliance
├── 17-internationalization/      English/Sinhala architecture and guidelines
├── 18-seo-and-discoverability/   Technical SEO, international SEO, AEO
├── 19-performance-and-accessibility/  Budgets, WCAG 2.2 AA, testing
├── 20-analytics/                Privacy-first measurement and events
├── 21-infrastructure-and-devops/ IaC, CI/CD, environments, DR
├── 22-testing-and-quality/       QA strategy, test levels, release gates
├── 23-client-portal-future/      Future portal vision and boundaries
├── 24-operations-and-maintenance/ Operating model, content ops, incidents
├── 25-roadmap-and-delivery/      Phases, priorities, dependencies, checklists
└── 26-glossary-and-references/   Glossary, references, conventions
```

## 6. Current state and next action

- [x] Environment inspected (empty repository, no brand assets).
- [x] Documentation system created and validated.
- [ ] Owner supplies official logo and brand assets.
- [ ] Owner confirms company facts, legal details and contact information.
- [ ] Owner reviews architecture and roadmap decisions.
- [ ] Implementation phase begins only after owner sign-off.

The recommended next phase is **Phase 0/1 preparation**: owner inputs, final
stack sign-off, design tokens from the official logo, and the core public
website build. See the
[completion report](DOCUMENTATION_COMPLETION_REPORT.md).

## Related documents

- [Master requirements](MASTER_REQUIREMENTS.md)
- [Project charter](00-project-governance/project-charter.md)
- [Scope and boundaries](00-project-governance/scope-and-boundaries.md)
- [Master roadmap](25-roadmap-and-delivery/master-roadmap.md)

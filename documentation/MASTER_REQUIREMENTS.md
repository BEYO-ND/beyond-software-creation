# Master Requirements

**Status:** Confirmed (derived from the owner brief) · priorities Proposed
**Owner:** BEYOND Software Creation
**Audience:** architects, engineers, designers, content leads, QA, owner
**Last updated:** 2026-12-18

---

## 1. Purpose

This document is the single consolidated requirement baseline for the BEYO.ND
public website. It distils the owner's master brief into numbered, testable
requirements with MoSCoW priorities. Detailed specifications live in the
domain documents referenced from each section.

Priority key: **M** = Must (initial scope or contractual quality bar),
**S** = Should (planned, may follow shortly), **C** = Could (opportunistic),
**W** = Won't in the initial release (documented for the future).

The split between "initial release" and "full vision" is governed by
[`00-project-governance/scope-and-boundaries.md`](00-project-governance/scope-and-boundaries.md).

## 2. Governance (REQ-GOV)

| ID | Requirement | Priority | Verification | Owner input |
| --- | --- | --- | --- | --- |
| REQ-GOV-001 | The project delivers documentation only; no website implementation occurs in this phase. | M | Repository inspection | No |
| REQ-GOV-002 | Every unverified company fact is marked, never invented. | M | Documentation audit | No |
| REQ-GOV-003 | Architecture decisions are recorded as ADRs with alternatives and trade-offs. | M | ADR set | No |
| REQ-GOV-004 | Scope is separated into initial release, later phases and out-of-scope. | M | Scope document | Yes (approve) |
| REQ-GOV-005 | Owner decisions pending are tracked in one register. | M | Decision register | Yes |

## 3. Business and positioning (REQ-BUS)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-BUS-001 | Present BEYO.ND as an advanced engineering company, not an ordinary software agency. | M | Content review, brand audit |
| REQ-BUS-002 | Communicate the three identities: technology company, innovation/research studio, trusted enterprise partner. | M | Message testing |
| REQ-BUS-003 | Treat Sri Lanka and international markets with equal strategic importance. | M | IA and SEO review |
| REQ-BUS-004 | Serve both non-technical decision-makers and technical evaluators without compromising either. | M | Usability testing |
| REQ-BUS-005 | Keep industry coverage extensible, not limited to a fixed list. | M | CMS content-model review |
| REQ-BUS-006 | Never present conceptual capabilities as commercial achievements. | M | Claims checklist |

## 4. Brand and identity (REQ-BRD)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-BRD-001 | The official logo is used unmodified and never recreated. | M | Asset audit |
| REQ-BRD-002 | Logo usage rules cover clear space, minimum size, backgrounds, responsive behaviour and misuse. | M | Brand guidelines |
| REQ-BRD-003 | Visual identity expresses visionary, intelligent, confident, minimal, scientific, premium, experimental and friendly traits. | M | Design critique |
| REQ-BRD-004 | Colour values are derived from the official logo once supplied. | M | Token review with owner |
| REQ-BRD-005 | Typography supports English and Sinhala with accessible fallbacks. | M | Font review, a11y test |
| REQ-BRD-006 | Brand assets are centrally inventoried and versioned. | M | Asset inventory |

## 5. Information architecture (REQ-IA)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-IA-001 | A complete sitemap covers all public sections including Home, Philosophy, About, Engineering, Solutions, Industries, Products, Projects, Case Studies, R&D, Laboratory, Ecosystem, Insights, Publications, AI Experiences, Assessment, Concept Generator, Estimator, Discovery, Consultation, Contact, Portal entry, Privacy, Terms, Security and Accessibility. | M | Sitemap audit |
| REQ-IA-002 | Every page has a purpose, audience, intent, hierarchy, interactions, CTAs, responsive behaviour, accessibility, SEO, analytics and acceptance criteria. | M | Page specifications |
| REQ-IA-003 | Navigation remains usable without 3D or JavaScript-heavy experiences. | M | Keyboard/no-3D test |
| REQ-IA-004 | Page relationships and journeys are diagrammed. | M | Sitemap and journey docs |

## 6. User experience (REQ-UX)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-UX-001 | The experience is cinematic yet fast, and never blocks content behind an intro. | M | Performance and usability tests |
| REQ-UX-002 | Visitors can always switch between immersive and conventional interfaces. | M | Interaction test |
| REQ-UX-003 | No dead ends: every page offers a purposeful next step. | M | Heuristic review |
| REQ-UX-004 | Forms are progressive, explain why data is requested, and save/resume where valuable. | M | Form review, usability test |
| REQ-UX-005 | Mobile-first layouts are fully featured, not degraded. | M | Responsive test matrix |
| REQ-UX-006 | All interactive experiences have a non-AI, non-3D equivalent path. | M | Accessibility audit |

## 7. Design system (REQ-DS)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-DS-001 | Tokens cover colour, type, spacing, radii, borders, shadows, z-index, motion and breakpoints. | M | Token inventory |
| REQ-DS-002 | Components define states, behaviour, accessibility and content rules. | M | Component catalogue |
| REQ-DS-003 | Dark cinematic and light architectural environments are both specified. | M | Visual QA |
| REQ-DS-004 | Motion respects `prefers-reduced-motion` and never compromises comprehension. | M | A11y test |
| REQ-DS-005 | Iconography is original or properly licensed and consistent. | M | Asset audit |

## 8. 3D universe (REQ-3D)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-3D-001 | 3D is a meaningful part of the architecture, not a decorative homepage animation. | M | Concept review |
| REQ-3D-002 | A justified rendering architecture is documented (WebGL/WebGPU, Three.js/R3F, fallbacks). | M | ADR-003, rendering strategy |
| REQ-3D-003 | 3D environments include the engineering capability universe and the living ecosystem. | S (Phase 2) | Environment specs |
| REQ-3D-004 | Spatial interaction is documented: navigation, selection, focus, camera, transitions. | M | Interaction spec |
| REQ-3D-005 | Every 3D experience has an accessible HTML fallback carrying the same information. | M | A11y test |
| REQ-3D-006 | Asset pipeline, budgets, LOD, compression, texture strategy and device adaptation are specified. | M | 3D docs |
| REQ-3D-007 | Low-end devices and reduced-motion users get a usable, attractive experience. | M | Device matrix |

## 9. Digital character (REQ-CHR)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-CHR-001 | The Character is an original BEYO.ND digital being, not a generic robot or chatbot icon. | M | Character specification |
| REQ-CHR-002 | Identity, shape language, materials, colours, proportions, expressions, animation, voice and behavioural rules are documented. | M | Character docs |
| REQ-CHR-003 | It can welcome, guide, explain, demonstrate, answer and assist with discovery. | S (Phase 3) | Functional test |
| REQ-CHR-004 | It supports English and Sinhala, with honest quality reporting per language. | M | Language test |
| REQ-CHR-005 | Voice pipeline covers STT, TTS, streaming, VAD, interruption, noise handling, lip-sync and text fallback. | M | Voice architecture |
| REQ-CHR-006 | Visitors can start, pause, mute, disable animation, close, switch text/voice and change language at any time. | M | Interaction test |
| REQ-CHR-007 | Character interaction is never mandatory; consent, retention and privacy are explicit. | M | Privacy review |
| REQ-CHR-008 | Providers are evaluated, not assumed; Sinhala speech quality is tested before selection. | M | Provider evaluation |

## 10. Original experiences (REQ-EXP)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-EXP-001 | Document the Systems Thinking experience, Business Transformation Simulator and Engineering Capability Universe. | M | Experience specs |
| REQ-EXP-002 | Research and propose at least ten additional original experiences. | M | Experience catalogue |
| REQ-EXP-003 | Each concept documents problem, value, originality, journey, interaction, visuals, 3D, feasibility, AI, performance, privacy, complexity and phase. | M | Catalogue audit |
| REQ-EXP-004 | No claim of being "unprecedented" without credible research; originality assessments state uncertainty. | M | Research review |
| REQ-EXP-005 | Simulations and generated outputs are clearly labelled, with assumptions visible. | M | Content audit |

## 11. AI ecosystem (REQ-AI)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-AI-001 | Agent catalogue covers business analysis, discovery, solution architecture, technology recommendation, estimation, knowledge, product discovery, website guide and research. | M | Agent catalogue |
| REQ-AI-002 | Orchestration, context, tool permissions, knowledge sources, provider abstraction and prompt management are documented. | M | AI architecture |
| REQ-AI-003 | AI never fabricates company facts or presents unvalidated architectures as validated. | M | Evaluation suite, red team |
| REQ-AI-004 | Estimates are labelled preliminary until reviewed by an authorised engineer. | M | Product copy + tests |
| REQ-AI-005 | Evaluation, monitoring, cost controls, failure handling and human review are defined. | M | AI operations |
| REQ-AI-006 | Prompt-injection and data-exfiltration defences are specified. | M | Threat model, AI security |
| REQ-AI-007 | No visitor data is used for model training without explicit consent. | M | Privacy review |

## 12. Privacy and data protection (REQ-PRV)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-PRV-001 | Collect the minimum data required; every field has a documented purpose. | M | Data inventory |
| REQ-PRV-002 | Consent is explicit, granular and revocable where consent is the basis. | M | Consent flow test |
| REQ-PRV-003 | Analytics is privacy-friendly and avoids unnecessary personal profiling. | M | Tooling review |
| REQ-PRV-004 | Submitted requirements, documents and conversations have retention, access and deletion rules. | M | Data-retention doc |
| REQ-PRV-005 | AI provider data handling is documented; confidential data is not sent to providers without consent. | M | AI privacy review |
| REQ-PRV-006 | Privacy notices are transparent, bilingual and written in plain language. | M | Legal and content review |
| REQ-PRV-007 | Data export and deletion procedures exist where applicable. | M | DSAR runbook |
| REQ-PRV-008 | Sri Lankan and international privacy obligations are researched; legal compliance is not claimed without validation. | M | Compliance assessment |

## 13. Portfolio and products (REQ-PRT)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-PRT-001 | Portfolio separates Engineered Solutions, BEYO.ND Products and Research & Experiments. | M | IA review |
| REQ-PRT-002 | Every item has a transparent lifecycle status. | M | Content model |
| REQ-PRT-003 | No customer, testimonial, logo, partner, certification, award, result or statistic is invented. | M | Claims audit |
| REQ-PRT-004 | Publication permission and confidentiality are enforced in the content model. | M | CMS review |

## 14. CMS and administration (REQ-CMS)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-CMS-001 | Hybrid content management: editorial content through CMS; advanced 3D/code components developer-controlled. | M | Architecture review |
| REQ-CMS-002 | Support products, projects, case studies, research, articles, publications, announcements, industries, media, bilingual content, SEO metadata, workflows, scheduling and revisions. | M | Content model audit |
| REQ-CMS-003 | RBAC is granular and includes predefined roles plus custom roles. | M | Access test |
| REQ-CMS-004 | Audit logging, MFA for privileged access and least privilege are enforced. | M | Security test |

## 15. Enquiry and CRM (REQ-CRM)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-CRM-001 | Contact, structured project enquiry, AI-assisted discovery and a non-AI alternative are all available. | M | Journey test |
| REQ-CRM-002 | Enquiries generate reference numbers and status tracking; secure document submission is supported. | M | Functional test |
| REQ-CRM-003 | CRM-ready architecture covers leads, pipelines, assignment, follow-ups, activity history, notifications and automation. | M | CRM architecture |
| REQ-CRM-004 | Consultation scheduling is supported. | S | Scheduling flow |
| REQ-CRM-005 | External CRM integration is possible without coupling the website to one vendor. | M | Integration abstraction |

## 16. Communications (REQ-INT)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-INT-001 | Communication is provider-independent: email, WhatsApp Business, SMS, web notifications, scheduling. | M | Provider abstraction |
| REQ-INT-002 | Templates exist in English and Sinhala with consent handling. | M | Template review |
| REQ-INT-003 | Delivery tracking, retries, event-driven notifications and administrative alerts are documented. | M | Notification workflows |
| REQ-INT-004 | Any provider can be replaced without rewriting business logic. | M | Interface review |

## 17. Technical architecture (REQ-ARC)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-ARC-001 | Technology is evaluated against requirements, not popularity. | M | Technology evaluation |
| REQ-ARC-002 | Frontend, backend, database, CMS, auth, AI orchestration, voice, real-time, 3D, storage, search, analytics, monitoring, deployment, testing and integration are all addressed. | M | Architecture coverage |
| REQ-ARC-003 | Each major decision records alternatives, advantages, disadvantages, cost, scaling, security, maintenance and lock-in. | M | ADR audit |
| REQ-ARC-004 | Architecture is modular: the public site, AI services and future portal are separable. | M | System diagram |
| REQ-ARC-005 | TypeScript is the default application language; Python is isolated to ML research where justified. | M | ADR-002 |

## 18. Security (REQ-SEC)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-SEC-001 | Secure SDLC, threat modelling and OWASP practices are applied. | M | Security strategy |
| REQ-SEC-002 | Authentication, authorization, RBAC, MFA, encryption and secrets management are designed. | M | Access-control doc |
| REQ-SEC-003 | API security, secure uploads, dependency/supply-chain security are addressed. | M | Security requirements |
| REQ-SEC-004 | AI-specific threats (prompt injection, data leakage, insecure tools) are mitigated. | M | AI security |
| REQ-SEC-005 | Vulnerability management, penetration testing, audit logging, incident response and DR are documented with release gates. | M | Security testing + release acceptance |

## 19. Accessibility (REQ-A11Y)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-A11Y-001 | Target WCAG 2.2 AA for the entire experience. | M | Automated + manual audit |
| REQ-A11Y-002 | Keyboard navigation, screen readers, contrast, typography, forms and mobile accessibility are covered. | M | A11y test plan |
| REQ-A11Y-003 | 3D is never the only way to access essential information. | M | Fallback audit |
| REQ-A11Y-004 | Reduced motion, captions, transcripts and voice alternatives are provided. | M | Media audit |
| REQ-A11Y-005 | Sinhala content is accessible, with correct language metadata and fonts. | M | Sinhala a11y test |

## 20. Performance (REQ-PERF)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-PERF-001 | Core Web Vitals budgets are defined and enforced in CI. | M | Lighthouse CI, RUM |
| REQ-PERF-002 | 3D assets are optimised, lazy-loaded and adaptively rendered. | M | 3D performance test |
| REQ-PERF-003 | Images, video, fonts and code are optimised; caching and CDN are used. | M | Performance audit |
| REQ-PERF-004 | Low-bandwidth and lower-end device experiences are specified and tested. | M | Device/browser matrix |
| REQ-PERF-005 | The premium experience does not block first content or core reading. | M | Field + lab data |

## 21. SEO and content (REQ-SEO)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-SEO-001 | English and Sinhala SEO are designed with correct `hreflang`, canonicals, metadata and sitemaps. | M | SEO audit |
| REQ-SEO-002 | Structured data, technical SEO and international targeting are specified. | M | Rich-results test |
| REQ-SEO-003 | Answer-engine / AI-search discoverability is addressed without sacrificing human readability. | S | AEO review |
| REQ-SEO-004 | Topic clusters connect engineering publications, research, industry and product pages. | S | Content map |
| REQ-SEO-005 | Content serves both business decision-makers and technical audiences. | M | Editorial review |

## 22. Internationalization (REQ-I18N)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-I18N-001 | English is the default at `/`; Sinhala is a complete experience at `/si/`. | M | Routing test |
| REQ-I18N-002 | Translation architecture, workflows, metadata, typography, fonts, forms, voice and SEO are documented. | M | i18n docs |
| REQ-I18N-003 | Machine translation is never the final published content. | M | Editorial process |
| REQ-I18N-004 | Content equivalence is tracked between languages. | M | CMS workflow |

## 23. Analytics (REQ-ANL)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-ANL-001 | Analytics is privacy-first: anonymous traffic, no invasive tracking. | M | Tooling + privacy review |
| REQ-ANL-002 | Events measure journeys, funnels, product/capability interest, consultations and AI effectiveness. | M | Event taxonomy |
| REQ-ANL-003 | Consent and privacy controls govern any non-essential measurement. | M | Consent test |

## 24. Infrastructure and operations (REQ-INF)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-INF-001 | Cloud-agnostic, hybrid-capable infrastructure strategy is documented, evaluating AWS and alternatives. | M | Hosting evaluation |
| REQ-INF-002 | Dev, staging and production are separated; IaC and CI/CD are specified. | M | Environment strategy |
| REQ-INF-003 | DNS, CDN, storage, databases, backups, DR, monitoring, logging, secrets, scaling and cost are covered. | M | Infrastructure architecture |
| REQ-INF-004 | `beyond.lk` is the official domain; English at `/`, Sinhala at `/si/`; future subdomains are not assumed to exist. | M | DNS and i18n docs |
| REQ-INF-005 | A migration strategy avoids provider lock-in. | M | ADR + hosting doc |

## 25. Testing and quality (REQ-QA)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-QA-001 | Unit, integration, E2E, API, database, a11y, performance, cross-browser, responsive, 3D, AI, voice, Sinhala, security, privacy, CMS and RBAC testing are planned. | M | Test plan |
| REQ-QA-002 | Measurable acceptance criteria exist for critical features. | M | Release acceptance |

## 26. Operations (REQ-OPS)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-OPS-001 | An operational model defines roles, environments, access management, vendor management and operating cadence. | M | Operations review |
| REQ-OPS-002 | Incident management covers severity levels, roles, response, communication, evidence and blameless postmortems. | M | Tabletop exercise |
| REQ-OPS-003 | Maintenance covers patching, upgrades, renewals, technical debt, backups and accessibility/performance upkeep. | M | Maintenance calendar |
| REQ-OPS-004 | Support procedures cover channels, tiers, triage, accessibility support and escalation without inventing contact details. | M | Support runbook review |

## 27. Roadmap (REQ-RM)

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| REQ-RM-001 | Phases 0–7 are defined with scope, deliverables, dependencies, priority, risks, complexity, acceptance and release conditions. | M | Roadmap review |
| REQ-RM-002 | Delivery dates and costs are not fabricated; estimates state assumptions. | M | Roadmap audit |

## 28. Non-functional quality bar (summary)

| Attribute | Target |
| --- | --- |
| Accessibility | WCAG 2.2 AA, verified by automated and manual testing |
| Performance | Core Web Vitals "good" on representative mid-tier mobile; documented budgets |
| Availability | Target defined in [monitoring](21-infrastructure-and-devops/monitoring.md) · `[OWNER INPUT REQUIRED: SLA ambition]` |
| Security | OWASP ASVS Level 2 as the design target for the public site |
| Privacy | Privacy-by-design and by-default; data minimisation |
| Maintainability | TypeScript strict mode, documented conventions, ADRs, automated tests |
| Scalability | Stateless web tier, managed data services, CDN-first delivery |
| Internationalization | English + Sinhala content parity tracked |
| Honesty | No unverified company claims anywhere |

## 29. Requirement governance

- New requirements enter through the decision register with an ID and owner.
- Priority changes are recorded; the rationale is kept, never overwritten.
- Requirements marked `W` are revisited at each phase gate.
- Traceability: page specifications and test plans reference requirement IDs.

## Related documents

- [Project overview](PROJECT_OVERVIEW.md)
- [Functional requirements](03-product-requirements/functional-requirements.md)
- [Non-functional requirements](03-product-requirements/non-functional-requirements.md)
- [Feature inventory](03-product-requirements/feature-inventory.md)
- [Prioritization](03-product-requirements/prioritization.md)
- [Decision register](00-project-governance/decision-register.md)

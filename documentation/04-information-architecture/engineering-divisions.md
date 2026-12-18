# Engineering Divisions

**Status:** Proposed (division names and final set require owner confirmation)
**Owner:** Engineering leadership `[OWNER INPUT REQUIRED]`
**Audience:** engineering, design, content, sales, AI development agents
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-001, REQ-BUS-005, REQ-IA-002, REQ-EXP-001, REQ-PRT-002

---

## 1. Purpose

Organises BEYO.ND's engineering capability framework into coherent **Engineering
Divisions**, and defines, for every division, the full specification required by
the owner brief: purpose, business problems, technical capabilities, potential
solutions, relevant technologies, integration opportunities, example workflows,
interactive demonstration opportunities and future research opportunities.

## 2. Scope

Covers the capability framework and division content model. It does not claim
that any solution has been delivered: capabilities are documented abilities, not
commercial achievements. Portfolio evidence is governed separately by
[portfolio strategy](../11-portfolio-and-products/portfolio-strategy.md).

## 3. Honesty rules

1. A capability describes what BEYO.ND can engineer, never a client result.
2. Technologies are a **relevant landscape**, not a claim that BEYO.ND uses every
   one of them. Actual stack choices live in the
   [ADRs](../15-technical-architecture/architecture-decision-records/).
3. Potential solutions are illustrative patterns, not products.
4. Demonstration concepts are labelled as concepts.
5. No customer, certification, award, partner or metric appears without owner
   approval.
6. Lifecycle statuses (Concept, Research, Prototype, In Development, Released)
   apply to every portfolio item.

## 4. Division model

- A **Division** is a durable family of capabilities with a shared engineering
  worldview.
- A **Capability** belongs to exactly one primary division (cross-links are
  allowed).
- A **Solution pattern** may draw on several divisions.
- Divisions are content-managed but their slugs are permanent.
- The set may grow; the initial framework maps every capability in the brief.

## 5. Capability-to-division map

All 22 capabilities from the owner brief, mapped exactly once:

| # | Capability | Division |
| --- | --- | --- |
| 1 | Custom enterprise software | Enterprise Platforms |
| 2 | Business management systems | Enterprise Platforms |
| 3 | Web application engineering | Digital Products & Experience |
| 4 | Mobile application development | Digital Products & Experience |
| 5 | Artificial intelligence | Intelligence & Automation |
| 6 | Intelligent automation | Intelligence & Automation |
| 7 | Cloud architecture | Cloud & Infrastructure |
| 8 | Infrastructure engineering | Cloud & Infrastructure |
| 9 | API engineering | Integration Engineering |
| 10 | System integration | Integration Engineering |
| 11 | Data engineering | Data & Connected Systems |
| 12 | Analytics and business intelligence | Data & Connected Systems |
| 13 | Cybersecurity | Cybersecurity & Secure Engineering |
| 14 | Secure software engineering | Cybersecurity & Secure Engineering |
| 15 | IoT and connected systems | Data & Connected Systems |
| 16 | SaaS development | Enterprise Platforms |
| 17 | Proprietary software products | Enterprise Platforms |
| 18 | Legacy system modernization | Enterprise Platforms |
| 19 | UI/UX engineering | Digital Products & Experience |
| 20 | Digital product engineering | Digital Products & Experience |
| 21 | Research and development | Research & Emerging Technology |
| 22 | Emerging technologies | Research & Emerging Technology |

## 6. Divisions

### 6.1 Enterprise Platforms

**Slug:** `enterprise-platforms` · **Mandate:** systems of record and durable business software.

| Field | Specification |
| --- | --- |
| Purpose | Build and modernise the software that runs an organisation: operations, finance, HR, inventory, workflow and industry-specific platforms. |
| Business problems addressed | Spreadsheet-run operations; disconnected departments; ageing monoliths; vendor lock-in; manual approvals; compliance evidence gaps; brittle customisations. |
| Technical capabilities | Domain modelling; multi-role back offices; workflow engines; reporting; permissions; data migration; legacy modernisation; SaaS multi-tenancy. |
| Potential solutions | Operations management platforms; ERP-adjacent systems; industry back offices; workflow and approval systems; multi-tenant SaaS products; phased legacy replacement. |
| Relevant technologies | TypeScript, SQL/PostgreSQL, queue systems, workflow engines, identity providers, reporting layers, message brokers, container platforms. |
| Integration opportunities | ERP, accounting, HR, CRM, payment, identity, government/industry APIs; data warehouse exports. |
| Example workflows | Order intake → approval → fulfilment → invoice; employee onboarding → role provisioning → audit; legacy migration → parallel run → cutover. |
| Interactive demonstration opportunities | A sandbox "operations cockpit" with synthetic data; a before/after modernisation walkthrough; a permissions explorer. |
| Future research opportunities | Composable enterprise architecture; domain-specific languages for workflow; offline-first enterprise apps; migration assurance. |

### 6.2 Digital Products & Experience

**Slug:** `digital-products` · **Mandate:** customer-facing and product-grade digital experiences.

| Field | Specification |
| --- | --- |
| Purpose | Engineer web and mobile products where experience quality, accessibility and performance are part of the product. |
| Business problems addressed | Outdated digital front doors; poor mobile experience; low conversion; inaccessible interfaces; design-engineering handoff gaps; product ideas without engineering depth. |
| Technical capabilities | Web application engineering; mobile applications; design systems; frontend performance; accessibility engineering; product discovery; prototyping. |
| Potential solutions | Customer portals; e-commerce; booking systems; dashboards; progressive web apps; cross-platform mobile apps; interactive product demos. |
| Relevant technologies | React/Next.js, TypeScript, React Native/Expo, PWA, design tokens, accessibility tooling, analytics, headless commerce. |
| Integration opportunities | Payments, CMS, identity, CRM, analytics, logistics, POS, marketing tools. |
| Example workflows | Discovery → prototype → usability test → design system → build → accessibility audit → launch → measure. |
| Interactive demonstration opportunities | Live component playground; accessibility checker demo; product configurator; before/after performance lab. |
| Future research opportunities | Adaptive interfaces; inclusive interaction for Sinhala; spatial UI on the web; privacy-preserving personalisation. |

### 6.3 Intelligence & Automation

**Slug:** `intelligence-automation` · **Mandate:** applied AI and intelligent process automation.

| Field | Specification |
| --- | --- |
| Purpose | Apply AI and automation where they reduce real work, improve decisions and remain explainable, bounded and reviewable. |
| Business problems addressed | Repetitive manual tasks; document-heavy processes; slow support; inconsistent decisions; knowledge trapped in people; operations that do not scale. |
| Technical capabilities | Retrieval-augmented generation; agentic workflows with guardrails; document understanding; classification; extraction; evaluation; human-in-the-loop automation; integrations with business systems. |
| Potential solutions | Knowledge assistants; document intake; AI-assisted customer support; workflow automation; business assessment tools; anomaly detection; content operations. |
| Relevant technologies | LLM providers, embeddings/pgvector, workflow queues, OCR/document parsers, evaluation platforms (Langfuse), vector databases, policy engines. |
| Integration opportunities | Identity and permissions, business systems, document storage, communication channels, human review queues, audit logging. |
| Example workflows | Upload document → extract → validate → human review → post to system; question → retrieve approved knowledge → answer with citation → escalate if uncertain. |
| Interactive demonstration opportunities | The [AI Laboratory](../10-ai-ecosystem/ai-strategy.md); a grounded Q&A demo; a document-triage simulation with synthetic files. |
| Future research opportunities | Sinhala-language NLP; on-device inference; agent evaluation; uncertainty communication; human-AI collaboration patterns. |

### 6.4 Cloud & Infrastructure

**Slug:** `cloud-infrastructure` · **Mandate:** resilient, secure, cost-aware platforms.

| Field | Specification |
| --- | --- |
| Purpose | Design and operate the cloud platforms, networks, environments and delivery pipelines software runs on. |
| Business problems addressed | Fragile hosting; unpredictable cost; poor recovery; manual deployments; scattered environments; weak observability; compliance evidence. |
| Technical capabilities | Cloud architecture; infrastructure as code; containers; networking; CI/CD; observability; backup/DR; cost optimisation; secrets management. |
| Potential solutions | Landing zones; scalable web platforms; data services; hybrid/edge delivery; disaster recovery; developer platforms. |
| Relevant technologies | AWS, Cloudflare, Terraform/OpenTofu, Docker, ECS/Kubernetes, PostgreSQL, Redis, S3, GitHub Actions, OpenTelemetry, Grafana. |
| Integration opportunities | DNS, CDN, WAF, monitoring, identity, payment, communication, AI providers. |
| Example workflows | Pull request → CI → image → staging → approval → production → observe; backup → restore drill; cost alert → rightsize. |
| Interactive demonstration opportunities | An architecture explorer; a "chaos toggle" sandbox showing failover (simulated); cost-versus-resilience trade-off explorer. |
| Future research opportunities | Edge computing; sovereign/residency-aware deployment; carbon-aware scheduling; platform engineering. |

### 6.5 Data & Connected Systems

**Slug:** `data-connected-systems` · **Mandate:** trustworthy data and physical-digital systems.

| Field | Specification |
| --- | --- |
| Purpose | Turn operational data into reliable information, and connect software to the physical world through IoT and edge systems. |
| Business problems addressed | Siloed data; untrusted reports; no single view of operations; manual data entry; delayed decisions; unmonitored equipment. |
| Technical capabilities | Data modelling; pipelines/ETL; warehouses; analytics; dashboards; IoT integration; time-series data; data quality; governance. |
| Potential solutions | Management dashboards; operational intelligence; sensor monitoring; predictive maintenance foundations; data platforms; automated reporting. |
| Relevant technologies | PostgreSQL, ClickHouse (where justified), Python, dbt-style transforms, BI tooling, MQTT, time-series stores, edge gateways. |
| Integration opportunities | Sensors, PLCs/industrial systems, ERP, CRM, spreadsheets, cloud storage, alerting. |
| Example workflows | Sensor → gateway → ingest → validate → store → dashboard → alert; source export → transform → quality checks → executive report. |
| Interactive demonstration opportunities | A live telemetry wall with simulated data; a data-lineage explorer; an anomaly investigation mini-game. |
| Future research opportunities | Edge analytics; digital twins; Sinhala-language data interfaces; privacy-preserving analytics. |

### 6.6 Integration Engineering

**Slug:** `integration-engineering` · **Mandate:** reliable connections between systems.

| Field | Specification |
| --- | --- |
| Purpose | Make heterogeneous systems work as one dependable ecosystem through APIs, events and controlled synchronisation. |
| Business problems addressed | Duplicated data; broken handoffs; vendor sprawl; manual reconciliation; brittle point-to-point integrations; missing audit trails. |
| Technical capabilities | API design; adapters; webhooks; event-driven integration; idempotency; retries; schema validation; observability; legacy connectors. |
| Potential solutions | Integration layers; API gateways; event buses; CRM/ERP sync; payment connectors; communication adapters. |
| Relevant technologies | REST/OpenAPI, webhooks, message queues, Redis, Postgres, Zod, OAuth2, signature verification, Cloudflare/AWS networking. |
| Integration opportunities | Every division; external SaaS; partner systems; government/industry APIs where authorised. |
| Example workflows | Payment webhook → verify signature → idempotent update → notify; CRM update → outbox → retry → audit. |
| Interactive demonstration opportunities | A live integration map; a webhook inspector; a replay/retry simulator. |
| Future research opportunities | Event mesh architecture; zero-trust service communication; standardised Sri Lankan business APIs. |

### 6.7 Cybersecurity & Secure Engineering

**Slug:** `cybersecurity` · **Mandate:** security by design and defence in depth.

| Field | Specification |
| --- | --- |
| Purpose | Protect visitors, data and business systems through secure architecture, engineering practice, testing and response. |
| Business problems addressed | Credential theft; injection and access flaws; insecure uploads; third-party risk; non-compliance evidence; incident blind spots; insecure AI features. |
| Technical capabilities | Threat modelling; secure SDLC; authentication/authorisation; RBAC/MFA; secure code review; vulnerability management; pen testing; incident response; AI security. |
| Potential solutions | Security assessments; secure architecture reviews; hardening; monitoring; identity design; response playbooks; security training. |
| Relevant technologies | OWASP ASVS, ZAP, Burp, Semgrep, Trivy, Dependabot, Cloudflare WAF, IAM, secrets managers, SIEM/observability. |
| Integration opportunities | All divisions; legal/privacy; cloud; CI/CD; incident communications. |
| Example workflows | Threat model → abuse cases → controls → tests → pen test → remediation → release gate; alert → triage → contain → recover → postmortem. |
| Interactive demonstration opportunities | A safe "spot the vulnerability" lab; a threat-model builder; an AI prompt-injection awareness demo. |
| Future research opportunities | AI agent security; supply-chain provenance; Sinhala social-engineering awareness; privacy-enhancing technologies. |

### 6.8 Research & Emerging Technology

**Slug:** `research-emerging-technology` · **Mandate:** deliberate exploration of what comes next.

| Field | Specification |
| --- | --- |
| Purpose | Explore emerging technology with rigour, publish findings, and feed proven ideas into engineering. |
| Business problems addressed | Deciding where to invest; avoiding hype; understanding impact before adoption; building differentiation. |
| Technical capabilities | Technology scouting; prototypes; evaluation; benchmarking; research writing; standards participation; PoCs. |
| Potential solutions | Research notes; prototypes; feasibility studies; technology recommendations; open experiments; design research. |
| Relevant technologies | WebGPU, spatial computing, local AI models, Sinhala language technology, edge computing, privacy tech, digital twins, human-computer interaction. |
| Integration opportunities | AI Laboratory, 3D Universe, publications, academic collaboration `[OWNER INPUT REQUIRED]`. |
| Example workflows | Question → literature scan → prototype → evaluate → write → peer review (internal) → publish or archive. |
| Interactive demonstration opportunities | Research Laboratory scenes; prototype embeds; evaluation dashboards. |
| Future research opportunities | Sinhala computing; spatial interfaces; trustworthy AI; sustainable computing; accessibility innovations. |

## 7. Division governance

- **Owner confirmation required** for names, count and mandate.
- A capability moves division only through the
  [decision register](../00-project-governance/decision-register.md).
- Slugs are permanent; display names may be translated.
- Each division has a page generated from CMS content
  (see [engineering page specification](page-specifications/engineering.md)).
- No division page may imply services the owner has not approved.

## 8. CMS representation

Division records contain: `name`, `slug`, `summary`, `outcomeStatement`,
`problemPatterns[]`, `capabilities[]`, `method[]`, `relatedIndustries[]`,
`relatedExperiences[]`, `relatedResearch[]`, `faqs[]`, SEO fields, locale and
`translationGroupId`. Details: [content models](../12-cms-and-administration/content-models.md).

## 9. Relationship to experiences

| Division | Candidate experiences |
| --- | --- |
| Enterprise Platforms | Systems Thinking; Architecture Explorer |
| Digital Products | Product Gallery; Design System playground |
| Intelligence & Automation | AI Laboratory; Business Assessment; Solution Concept Generator |
| Cloud & Infrastructure | Architecture Explorer; Infrastructure failover simulation |
| Data & Connected Systems | Signal Garden; Data lineage explorer |
| Integration Engineering | Integration Gravity Map |
| Cybersecurity & Secure Engineering | Security Exposure Mirror |
| Research & Emerging Technology | Research Constellation; Sinhala Type Lab |

Experiences are catalogued in
[experience catalogue](../09-original-experiences/experience-catalogue.md).

## 10. Owner inputs

- [ ] Confirm division names and count.
- [ ] Confirm which capabilities are currently offered commercially.
- [ ] Provide approved service descriptions and any real portfolio evidence.
- [ ] Name division leads, if they exist.

## 11. Acceptance criteria

- [ ] All 22 capabilities map to exactly one division.
- [ ] Every division documents all nine required fields.
- [ ] No division implies a client, product or certification that does not exist.
- [ ] Owner approves the set.
- [ ] Engineering pages and navigation reference the same set.

## Related documentation

- [Engineering page specification](page-specifications/engineering.md)
- [Sitemap](sitemap.md) · [Navigation system](navigation-system.md)
- [Experience catalogue](../09-original-experiences/experience-catalogue.md)
- [Content models](../12-cms-and-administration/content-models.md)
- [Company positioning](../01-business-strategy/company-positioning.md)

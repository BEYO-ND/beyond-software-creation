# Non-Functional Requirements

**Status:** Proposed · targets marked Proposed require owner or technical sign-off
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineering, architecture, security, privacy, QA, operations
**Last updated:** 2026-12-18
**Related requirements:** REQ-A11Y-001 … REQ-A11Y-005, REQ-PERF-001 … REQ-PERF-005, REQ-SEC-001 … REQ-SEC-005, REQ-PRV-001 … REQ-PRV-008

---

## 1. Purpose

States the quality attributes the website must meet regardless of feature set: how fast, accessible, secure, private, available, observable and portable it has to be. Each NFR is measurable or explicitly marked as awaiting an owner decision.

## 2. Scope

Covers the public site, the CMS admin surface and the supporting runtimes. It excludes internal coding style (see maintainability requirements below) and detailed infrastructure design, which belongs to [architecture overview](../15-technical-architecture/architecture-overview.md) and the ADRs.

## 3. Status vocabulary

- **Target** – a concrete, testable value; may be marked *Proposed*.
- `[OWNER INPUT REQUIRED: …]` – a business decision (SLA, retention, budget) not yet supplied.
- Verification names the evidence expected: test type, audit or review.

## 4. Requirements

| Category | ID | Requirement and target | Verification |
| --- | --- | --- | --- |
| Performance | NFR-001 | Largest Contentful Paint ≤ 2.5 s at p75 on a representative mid-tier mobile device. | Lighthouse CI + field data |
| Performance | NFR-002 | Interaction to Next Paint ≤ 200 ms at p75. | Lighthouse CI + field data |
| Performance | NFR-003 | Cumulative Layout Shift ≤ 0.1. | Lighthouse CI + field data |
| Performance | NFR-004 | Time to First Byte ≤ 800 ms at p75 for cached pages. | Synthetic monitoring (Proposed) |
| Performance | NFR-005 | Initial route JavaScript ≤ 200 kB gzipped, excluding lazily loaded 3D and AI chunks. | Bundle analysis (Proposed) |
| Performance | NFR-006 | Total font payload ≤ 150 kB compressed for the initial page. | Font audit |
| Performance | NFR-007 | 3D and Character bundles load only after an explicit visitor action; content is never blocked by them. | E2E test + network trace |
| Performance | NFR-008 | 3D scenes meet the tier targets in the 3D performance strategy: ≥ 30 fps on low/medium (24 fps floor), 60 fps on high/ultra; quality degrades before content does. | Device matrix test |
| Accessibility | NFR-009 | WCAG 2.2 AA conformance across all released templates and both languages. | axe + manual NVDA/VoiceOver audit |
| Accessibility | NFR-010 | Every function is operable by keyboard alone, with visible focus and no focus traps outside modals. | Keyboard test plan |
| Accessibility | NFR-011 | Text contrast ≥ 4.5:1; large text and UI indicators ≥ 3:1. | Token contrast audit |
| Accessibility | NFR-012 | `prefers-reduced-motion` and an in-site motion preference disable non-essential motion. | A11y test |
| Accessibility | NFR-013 | Sinhala content has correct language metadata, readable fonts and no clipped conjuncts at 200% zoom. | Sinhala a11y test |
| Accessibility | NFR-014 | Content is reflowable at 320 px width and 400% zoom without loss (except intentional table scrolling). | Reflow test |
| Security | NFR-015 | TLS 1.3 preferred (1.2 minimum), HSTS enabled, secure headers set on every response. | ZAP + configuration review |
| Security | NFR-016 | OWASP ASVS Level 2 is the design target for the public site. | Security review |
| Security | NFR-017 | Uploads are type/size validated, malware-scanned, stored privately and served only by short-lived signed URL. | Upload test + review |
| Security | NFR-018 | Secrets live in a managed secret store; no secret is committed to the repository. | Secret scanning |
| Security | NFR-019 | Vulnerabilities follow the security remediation SLA: critical 24 hours (or mitigated), high 7 days, medium 30 days, low 90 days (Proposed). | Dependabot + release gate |
| Security | NFR-020 | Admin accounts require MFA and enforce least privilege and session expiry. | Access-control test |
| Privacy | NFR-021 | Every collected field has a documented purpose, lawful basis and retention period. | Data inventory review |
| Privacy | NFR-022 | Retention follows the approved schedule: active enquiries 24 months after last contact, AI conversations 30 days by default (max 90 with consent), application logs 30 days (Proposed; legal review required). | Retention configuration audit |
| Privacy | NFR-023 | Visitor data is never used to train models without explicit consent. | AI privacy review |
| Privacy | NFR-024 | Consent is explicit, granular, revocable and never inferred from continued browsing. | Consent flow test |
| Privacy | NFR-025 | Verified export or deletion requests are completed within 30 days (Proposed; legal review required). | DSAR runbook test |
| Availability | NFR-026 | Availability target `[OWNER INPUT REQUIRED: SLA ambition]`; architecture must degrade gracefully below it. | Monitoring report |
| Availability | NFR-027 | Recovery point objective and recovery time objective `[OWNER INPUT REQUIRED]`; backups tested quarterly. | DR exercise |
| Availability | NFR-028 | AI, voice or 3D provider failure degrades only the dependent feature; content and enquiry remain usable. | Chaos/failure test |
| Scalability | NFR-029 | Stateless web tier scales horizontally without code change. | Load test |
| Scalability | NFR-030 | Static assets and HTML are CDN-first; origin load grows sub-linearly with traffic. | Load test + CDN metrics |
| Scalability | NFR-031 | A tenfold traffic spike on launch content is survivable by scaling instances and database pooling (Proposed). | k6 load test |
| Maintainability | NFR-032 | TypeScript strict mode; no untyped public module boundaries. | CI type check |
| Maintainability | NFR-033 | Critical domain modules have automated tests with a coverage threshold of ≥ 80% (Proposed). | CI coverage |
| Maintainability | NFR-034 | Architecture decisions are recorded as ADRs and reflected in the decision register. | ADR audit |
| Maintainability | NFR-035 | Migrations are versioned, reversible where feasible and tested against a production-like dataset. | Migration test |
| i18n | NFR-036 | No user-facing string is hard-coded; all copy comes from CMS or locale message files. | String audit |
| i18n | NFR-037 | `hreflang` is reciprocal and canonical URLs are locale-correct. | SEO/i18n audit |
| i18n | NFR-038 | Dates, numbers and currency use locale-aware formatting. | Component test |
| i18n | NFR-039 | Sinhala line height is ≥ 1.7 for body copy and fonts are tested for conjunct rendering. | Visual regression |
| SEO | NFR-040 | Every indexable page has a unique title, description, canonical and Open Graph metadata. | SEO audit |
| SEO | NFR-041 | Structured data validates without errors for the schema types used. | Rich-results test |
| SEO | NFR-042 | XML sitemaps, `robots.txt` and redirect maps are generated and correct per locale. | Crawl test |
| SEO | NFR-043 | Primary content is server-rendered HTML, not injected only by client JavaScript. | Rendering test |
| Observability | NFR-044 | Structured logs include request ID and release tag and exclude personal data. | Log review |
| Observability | NFR-045 | Traces and metrics cover web requests, AI calls and 3D performance; errors are grouped in Sentry. | Monitoring drill |
| Observability | NFR-046 | AI evaluations and cost per interaction are recorded in Langfuse with retention rules. | AI ops review |
| Portability | NFR-047 | Content and assets are held in open formats (Markdown export, glTF, WebP/AVIF, PostgreSQL dumps). | Export drill |
| Portability | NFR-048 | The application runs as a container image with infrastructure as code; no manual production setup. | Deployment test |
| Portability | NFR-049 | AI, voice, email, WhatsApp, SMS, scheduling, analytics and storage sit behind provider interfaces. | Interface review |

## 5. Verification rules

1. An NFR with a numeric target is checked in CI or a scheduled audit; exceptions need an owner-approved waiver with an expiry date.
2. Accessibility and performance budgets are release gates, not aspirations: a failed gate blocks release of the affected template.
3. `[OWNER INPUT REQUIRED]` markers block production launch only where the requirement is launch-dependent (availability commitment, retention, legal review).

## 6. Risks and open questions

- Availability, retention and recovery targets are business decisions still pending.
- Field data does not exist yet; Core Web Vitals are lab-estimated until the first release.
- Sinhala screen-reader support varies by platform; NFR-013 may need honest limitation notes.
- Performance budgets may conflict with 3D ambitions; the Phase 1 gate in [scope and boundaries](../00-project-governance/scope-and-boundaries.md) resolves the conflict.

## 7. Acceptance criteria

- [ ] Every NFR has a target or an owner-input marker.
- [ ] Each target maps to a test or audit in the QA plan.
- [ ] Owner approves the SLA, retention and recovery markers before launch.
- [ ] No release proceeds with an open critical security or accessibility finding.

## Related documentation

- [Functional requirements](functional-requirements.md)
- [Product requirements document](product-requirements-document.md)
- [Acceptance criteria](acceptance-criteria.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
- [Colour system](../02-brand-identity/colour-system.md)
- [Typography](../02-brand-identity/typography.md)
- [Responsive behaviour](../05-user-experience/responsive-behaviour.md)
- [Decision register](../00-project-governance/decision-register.md)

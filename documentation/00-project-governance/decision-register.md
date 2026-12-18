# Decision Register

**Status:** Living record
**Last updated:** 2026-12-18

---

## 1. Purpose

One place to see every significant decision, its status and where it is
documented. Technical decisions also have Architecture Decision Records (ADRs)
in [`../15-technical-architecture/architecture-decision-records/`](../15-technical-architecture/architecture-decision-records/).

Status: `Proposed` · `Accepted` · `Rejected` · `Superseded` · `Pending owner`.

## 2. Decisions

| ID | Decision | Status | Rationale (short) | Document |
| --- | --- | --- | --- | --- |
| D-001 | Document the site as a hybrid 3D + conventional web experience | Accepted (owner brief) | Immersion with accessibility | [3D vision](../07-three-dimensional-experience/3d-vision.md) |
| D-002 | English default `/`, Sinhala `/si/` | Accepted (owner brief) | Market reach | [Language strategy](../17-internationalization/language-strategy.md) |
| D-003 | Documentation-only phase; no implementation | Accepted (owner brief) | Establish foundation first | [Scope](scope-and-boundaries.md) |
| D-004 | Use requirement IDs and a status vocabulary across docs | Accepted | Traceability | [Conventions](../26-glossary-and-references/documentation-conventions.md) |
| D-005 | No invented company facts; use owner-input markers | Accepted | Integrity | [Conventions](../26-glossary-and-references/documentation-conventions.md) |
| D-006 | Official logo is a protected, owner-supplied asset | Accepted | Brand integrity | [Logo usage](../02-brand-identity/logo-usage.md) |
| D-007 | Palette remains provisional until the logo is supplied | Accepted | No unverified brand colours | [Colour system](../02-brand-identity/colour-system.md) |
| D-008 | Client portal is out of scope; entry point only | Accepted (owner brief) | Focus and separability | [Future portal](../23-client-portal-future/future-portal-vision.md) |
| D-009 | Every immersive experience needs an HTML equivalent | Accepted | WCAG 2.2 AA | [Accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md) |
| D-010 | Character is optional, dismissible and never auto-starts voice | Accepted | Consent and usability | [Privacy controls](../08-digital-character/privacy-and-controls.md) |
| D-011 | AI estimates are preliminary until engineer-approved | Accepted | Honesty | [Project estimation](../10-ai-ecosystem/project-estimation.md) |
| D-012 | No visitor data used for model training without explicit consent | Accepted | Privacy | [AI privacy](../16-security-and-privacy/ai-security.md) |
| D-013 | Use Next.js (App Router) + TypeScript for the web application | Proposed (ADR-001) | SSR/SEO, ecosystem, team velocity | [ADR-001](../15-technical-architecture/architecture-decision-records/ADR-001-frontend-framework.md) |
| D-014 | TypeScript-first; Python isolated to ML research | Proposed (ADR-002) | One primary language, fewer ops surfaces | [ADR-002](../15-technical-architecture/architecture-decision-records/ADR-002-programming-languages.md) |
| D-015 | React Three Fiber + Three.js; WebGPU progressive, WebGL2 baseline | Proposed (ADR-003) | Declarative 3D, broad fallback | [ADR-003](../15-technical-architecture/architecture-decision-records/ADR-003-3d-rendering.md) |
| D-016 | Payload CMS embedded with Next.js | Proposed (ADR-004) | Ownership, TypeScript, RBAC, localization | [ADR-004](../15-technical-architecture/architecture-decision-records/ADR-004-cms.md) |
| D-017 | PostgreSQL as primary datastore; pgvector for embeddings | Proposed (ADR-005) | Reliability, one data platform | [ADR-005](../15-technical-architecture/architecture-decision-records/ADR-005-database.md) |
| D-018 | AWS primary + Cloudflare edge; Terraform/OpenTofu IaC | Proposed (ADR-006) | Cloud-agnostic containers, strong edge | [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md) |
| D-019 | GitHub + GitHub Actions CI/CD | Proposed (ADR-007) | Ubiquity, integration, cost | [ADR-007](../15-technical-architecture/architecture-decision-records/ADR-007-source-control-cicd.md) |
| D-020 | Plausible for privacy-first analytics | Proposed (ADR-009) | Cookie-free, simple, GDPR-friendly | [ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md) |
| D-021 | Auth.js + passkeys/TOTP for future portal; CMS native auth for admin | Proposed (ADR-008) | Owned identity, MFA | [ADR-008](../15-technical-architecture/architecture-decision-records/ADR-008-authentication.md) |
| D-022 | AI via provider abstraction (Vercel AI SDK + own orchestration), Langfuse observability | Proposed (ADR-010) | Avoid lock-in, measurable quality | [ADR-010](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md) |
| D-023 | next-intl for locale routing and messages | Proposed (ADR-011) | App Router integration, typed messages | [ADR-011](../15-technical-architecture/architecture-decision-records/ADR-011-i18n.md) |
| D-024 | Cloudflare Turnstile + rate limiting + honeypot for forms | Proposed (ADR-012) | Privacy-friendly abuse protection | [ADR-012](../15-technical-architecture/architecture-decision-records/ADR-012-form-abuse-protection.md) |
| D-025 | Character working name "ORIN" | Pending owner + trademark clearance | Memorable, neutral | [Character identity](../08-digital-character/character-identity.md) |
| D-026 | Initial release excludes 3D and Character unless gates pass | Proposed | Performance and focus | [Release phases](../25-roadmap-and-delivery/release-phases.md) |
| D-027 | Use provisioned palette families: Void, Lumen, Signal, Glass | Proposed | Supports dark cinematic + light architectural | [Colour system](../02-brand-identity/colour-system.md) |
| D-028 | Meilisearch added only when Postgres search is insufficient | Proposed | Avoid premature infrastructure | [Search architecture](../15-technical-architecture/search-architecture.md) |
| D-029 | Use S3-compatible object storage with private buckets and signed URLs | Proposed | Security, portability | [Storage architecture](../15-technical-architecture/storage-architecture.md) |
| D-030 | Reject any design that makes 3D or AI mandatory for core content | Accepted | Accessibility and trust | [UX strategy](../05-user-experience/ux-strategy.md) |

## 3. Decision process

1. Proposer writes the decision (problem, options, recommendation).
2. Technical lead reviews architecture; privacy/security review where relevant.
3. Owner approves business-impacting choices.
4. Status changes here and in the ADR; affected documents are updated in the
   same change.
5. Superseded decisions remain visible with a link to the replacement.

## 4. Pending owner approvals

- D-013 to D-024 (technical stack) – recommended, awaiting sign-off.
- D-025 (character name) – needs trademark screening.
- Brand palette finalisation once the official logo is available.
- Business facts, targets and budget (see
  [open questions](open-questions.md)).

## Related documents

- [Open questions](open-questions.md)
- [Architecture decision records](../15-technical-architecture/architecture-decision-records/)
- [Assumptions](assumptions.md)

# Development Standards

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, reviewers, AI development agents
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-005, REQ-QA-001, REQ-SEC-001, REQ-OPS-003

---

## 1. Purpose

One entry point for how BEYO.ND code is written, branched, reviewed, migrated and configured. It summarises rules and links to the owning document for detail; it does not duplicate them.

## 2. Scope

Application code, infrastructure code, database migrations and configuration for the public website and future portal. Content standards are separate ([content operations](../24-operations-and-maintenance/content-operations.md)).

## 3. Coding standards

### TypeScript

- `strict: true`; no `any` in public contracts (use `unknown` + narrowing).
- Prefer `type` for unions and `interface` for extendable object shapes.
- No non-null assertions unless proven and commented.
- Validate all external input with Zod at the boundary ([API architecture](api-architecture.md)).
- Handle errors explicitly; never swallow them silently.
- Domain logic lives in `modules/*`, not in components.

### Naming and structure

- Files `kebab-case.ts(x)`, components `PascalCase`, functions/variables `camelCase`, types `PascalCase`, constants `UPPER_SNAKE_CASE`.
- Feature-first folders; shared UI in `components/`.
- Imports use path aliases; no deep relative chains.

### React and Next.js

- Server Components by default; `"use client"` only at interactive leaves ([frontend architecture](frontend-architecture.md)).
- Never import server-only code into client components.
- Accessibility is not optional: semantic HTML, labelled controls, focus management.
- No layout shift from late-loading media; set dimensions.
- No animation without reduced-motion handling.

### Styling

- Design tokens only; no raw hex values in components.
- Utility classes composed through the design system; avoid one-off CSS unless documented.
- Mobile-first breakpoints from the responsive spec.

### SQL and data

- Parameterised queries only.
- Explicit column lists.
- Indexes justified by query patterns.
- Soft deletes only where the retention policy requires them.

## 4. Git workflow

- **Trunk-based development.** `main` is always deployable.
- Short-lived branches named `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `chore/<topic>`, `security/<topic>`.
- Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `security:`.
- Pull requests are small (guideline ≤ 400 changed lines), focused, and linked to requirements or issues.
- Rebase or squash to keep history readable; no merge commits unless required.
- Tags for releases: `vYYYY.MM.N` (proposed).
- No direct push to `main`; branch protection is mandatory.
- Never commit secrets, `.env` files, customer data or large binaries.

## 5. Branching strategy

```
main ──●──●──●──●──●──●──▶  always deployable
        \    /  \    /
         feat   fix          short-lived, reviewed
```

- No long-lived `develop` branch.
- Hotfix branches are cut from `main` and merged back immediately.
- Feature flags decouple release from deployment ([release phases](../25-roadmap-and-delivery/release-phases.md)).
- Releases are tags of `main`, not separate branches.

## 6. Component architecture

| Layer | Examples | Rules |
| --- | --- | --- |
| Primitives | Button, Input, Dialog | Design-system only; no business logic |
| Patterns | SearchPanel, EnquiryStepper | Compose primitives; accessible; documented |
| Features | DivisionGrid, CharacterLauncher | May use modules and data |
| Pages | Route segments | Compose features; own metadata and layout |

- Components have a single responsibility and typed props.
- No circular imports.
- Story/demo states are documented (Storybook optional, not required).
- Every interactive component ships with keyboard support and tests.

## 7. API conventions

- REST-style route handlers for external/async boundaries; server actions for simple form mutations.
- JSON error envelope: `{ error: { code, message, details? }, requestId }`.
- Use appropriate HTTP status codes (see [API architecture](api-architecture.md)).
- All inputs validated; all outputs typed.
- No secrets, stack traces or internal paths in client errors.
- Idempotency keys for retryable side effects.
- Rate limits on public endpoints.
- Webhooks are signature-verified and replay-protected.

## 8. Database migrations

1. Forward-only migrations in version control.
2. Expand → migrate → contract for breaking changes:
   - add nullable column/index,
   - backfill in batches,
   - switch reads/writes,
   - remove old structure in a later release.
3. Every migration is reviewed and tested on staging with production-like data volume.
4. Destructive migrations require a backup and an owner-approved plan.
5. Never edit an applied migration.
6. Seeds are separate from migrations.
7. Migration rollout is ordered relative to application deploys.

## 9. Environment configuration

- `.env.example` documents every variable, without values.
- Typed validation at startup; the app fails fast on missing configuration.
- Secrets come from the secrets manager in deployed environments.
- No environment-specific code branches unless documented.
- Local development uses Docker Compose for Postgres, Redis and object storage ([environment strategy](../21-infrastructure-and-devops/environment-strategy.md)).

## 10. Code review

Every pull request requires at least one reviewer (two for security-sensitive changes). Reviewers check:

- [ ] Correctness and edge cases.
- [ ] Tests meaningful, not just coverage.
- [ ] Accessibility of UI changes.
- [ ] Security: input validation, authz, output encoding, uploads, secrets.
- [ ] Privacy: new personal data has purpose, retention and notice.
- [ ] Performance: no obvious regressions, heavy imports, render loops.
- [ ] i18n: strings extracted, Sinhala reviewed when published.
- [ ] Docs: ADR/page spec/decision register updated if needed.
- [ ] No dead code or debug artefacts.

Review SLA: `[OWNER INPUT REQUIRED]` (proposed: one business day).

## 11. Security review triggers

A security review is required for:

- Authentication/authorization changes.
- File upload or parsing.
- New external integration or data flow.
- AI tools or prompt changes that can access data.
- Admin permission changes.
- Payment or invoice handling (future).
- Cryptography or secrets handling.
- Dependencies with native code or broad permissions.

Guidance: [security strategy](../16-security-and-privacy/security-strategy.md).

## 12. Definition of done (code)

- [ ] Requirement/acceptance criteria satisfied.
- [ ] Tests at the right level.
- [ ] Accessibility checked for UI.
- [ ] Security and privacy reviewed where triggered.
- [ ] English/Sinhala strings handled.
- [ ] Documentation updated.
- [ ] CI green.
- [ ] Reviewed and merged.
- [ ] Deployed and verified where applicable.

## 13. Tooling

| Concern | Direction |
| --- | --- |
| Package manager | pnpm (proposed) |
| Lint | ESLint + project rules |
| Format | Prettier |
| Types | TypeScript strict |
| Unit | Vitest |
| E2E | Playwright |
| Hooks | Husky + lint-staged (optional) |
| CI | GitHub Actions ([ADR-007](architecture-decision-records/ADR-007-source-control-cicd.md)) |

## 14. Acceptance criteria

- [ ] Owner/technical lead approve the standards.
- [ ] Branch protection and CI gates enforced.
- [ ] Reviewers trained on the checklist.
- [ ] Standards reviewed quarterly.

## Related documents

- [Frontend architecture](frontend-architecture.md) · [Backend architecture](backend-architecture.md)
- [API architecture](api-architecture.md) · [Database architecture](database-architecture.md)
- [CI/CD](../21-infrastructure-and-devops/ci-cd.md)
- [QA strategy](../22-testing-and-quality/qa-strategy.md)
- [Security strategy](../16-security-and-privacy/security-strategy.md)

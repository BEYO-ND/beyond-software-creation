# ADR-001: Frontend Framework

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, owner
**Related:** [Technology evaluation](../technology-evaluation.md), [Frontend architecture](../frontend-architecture.md)

---

## Context

The public website combines long-form, SEO-critical content, interactive
business tools, AI conversations and 3D scenes. It must be bilingual, highly
accessible and fast on mobile. The team's language is TypeScript.

## Decision

Use **Next.js (App Router) with React and TypeScript** as the application
framework, self-hosted in a container (with Vercel as a viable alternative).

## Alternatives considered

| Option | Why not chosen |
| --- | --- |
| Astro | Excellent for content, but app-like AI/3D/tooling flows and shared React component model make Next.js a better single framework |
| Remix / React Router | Strong web fundamentals; smaller ecosystem for the full scope |
| SvelteKit | Smaller talent pool and React 3D ecosystem |
| Nuxt | Team standard is React/TypeScript |
| Custom SSR | Unjustified cost and risk |

## Consequences

**Positive:** server-rendered HTML for SEO/AEO, React Server Components reduce
client JS, route-level code splitting, server actions for forms, mature image and
font optimisation, large ecosystem for R3F and AI SDK.

**Negative:** framework complexity and upgrade churn; RSC mental model; vendor
tooling gravity. Mitigation: strict conventions, limited feature adoption,
pinned versions, regression tests.

## Cost, scaling, security, maintenance

- No licence cost; hosting costs depend on deployment (ADR-006).
- Scales horizontally as a stateless container.
- Security depends on disciplined server-side validation and dependency
  patching; framework features are not a substitute for controls.
- Maintenance: quarterly upgrade review; LTS mindset over chasing releases.
- Lock-in: moderate. Components and domain logic remain framework-agnostic
  where practical; deployment is container-based.

## Validation

Build a Phase 1 spike covering: bilingual routing, CMS content fetch, one form,
one interactive island, one R3F scene placeholder. Measure Lighthouse and
developer velocity.

## Related documents

- [Frontend architecture](../frontend-architecture.md)
- [ADR-002](ADR-002-programming-languages.md)
- [ADR-003](ADR-003-3d-rendering.md)

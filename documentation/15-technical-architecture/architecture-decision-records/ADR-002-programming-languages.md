# ADR-002: Programming Languages

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, owner
**Related:** [Technology evaluation](../technology-evaluation.md), [Backend architecture](../backend-architecture.md)

---

## Context

BEYO.ND needs web application code, AI orchestration, data processing and ML
experimentation. Every additional runtime is an operational and security
surface, especially for a small team.

## Decision

1. **TypeScript** is the primary language for the website, CMS, APIs, AI
   orchestration and integration adapters.
2. **Python** is permitted only for isolated ML research, data science and
   experimental models, in a separate service or notebook environment, never
   in the critical path of the public website.
3. **SQL** is the data language; GLSL/WGSL for shaders as required.
4. Shell is limited to developer and deployment tooling.

## Alternatives considered

- **Python-first:** strong AI ecosystem but weaker for 3D/UI and would still
  require TS on the client.
- **Go/Rust services:** performance and safety, but slower iteration and less
  shared type safety for this scope.
- **Polyglot microservices at launch:** premature operational complexity.

## Consequences

**Positive:** one type system end-to-end, shared schema validation (Zod),
smaller ops surface, easier code review, reuse across CMS/frontend/workers.

**Negative:** Python ML experiments need a bridge; heavy numerical work may be
slower in TS. Mitigation: documented boundary (REST/gRPC or batch files) and
Python service only when justified.

## Cost, scaling, security, maintenance

- Lower operational cost from one runtime.
- Horizontal scaling of the Node web tier.
- Dependency hygiene is critical in the npm ecosystem; lockfiles, provenance
  and scanning required.
- Maintenance: strict TypeScript, lint rules, no `any` in public contracts.

## Validation

Phase 1 spike confirms the team can deliver CMS, forms and AI streaming in
TypeScript. ML research needs are reviewed when they arise.

## Related documents

- [ADR-001](ADR-001-frontend-framework.md)
- [ADR-010](ADR-010-ai-orchestration.md)
- [AI architecture](../../10-ai-ecosystem/ai-architecture.md)

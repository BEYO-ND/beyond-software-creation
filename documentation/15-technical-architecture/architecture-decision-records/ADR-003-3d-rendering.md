# ADR-003: 3D Rendering

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, design lead, owner
**Related:** [Rendering strategy](../../07-three-dimensional-experience/rendering-strategy.md), [Technology evaluation](../technology-evaluation.md)

---

## Context

The website needs meaningful 3D environments (engineering capability universe,
systems thinking, portfolio demonstrations, character stage) that run on desktop
and mobile, stay accessible, and integrate with React.

## Decision

Use **Three.js with React Three Fiber (R3F) and drei**:

- **WebGL2** is the baseline renderer.
- **WebGPU** is progressive enhancement through Three's WebGPU renderer where
  browser support and scene complexity justify it.
- Assets: **glTF/GLB** with Draco or Meshopt compression, **KTX2/Basis**
  textures, LOD, instancing.
- Quality tiers: `low`, `medium`, `high`, `ultra`, chosen by device
  capability, `prefers-reduced-motion`, `save-data` and measured FPS.
- Every scene has an HTML equivalent and a static poster fallback.

## Alternatives considered

| Option | Assessment |
| --- | --- |
| Babylon.js | Full engine, excellent tooling; heavier React integration |
| PlayCanvas | Strong editor, engine-centric, runtime lock-in |
| Unity/Unreal WebGL export | Large payloads, poor web accessibility |
| Raw WebGL/WebGPU | Maximum control, unjustified effort |
| Spline | Fast authoring, limited production control |
| CSS 3D only | Insufficient for the universe concept |

## Consequences

**Positive:** declarative scene composition, React state integration, broad
ecosystem, WebGPU path, huge community.

**Negative:** bundle size, React render-loop pitfalls, WebGPU API churn.
Mitigation: lazy-load 3D chunks, avoid state in the frame loop, profile
relentlessly, pin versions.

## Cost, scaling, security, maintenance

- No licence cost; GPU cost is on the visitor's device.
- Scaling: assets served from CDN; scenes code-split per route.
- Security: model/texture files are untrusted input – validate sizes and
  formats, no arbitrary shader compilation from user input.
- Maintenance: Three.js moves quickly; quarterly upgrade review with visual
  regression tests.
- Lock-in: low–medium; glTF assets are portable to other engines.

## Validation

Phase 2 spike: one capability-universe scene on a mid-tier Android device,
targeting ≥ 30 fps with adaptive quality, plus a complete HTML fallback and an
accessibility review.

## Related documents

- [3D universe architecture](../../07-three-dimensional-experience/3d-universe-architecture.md)
- [Asset pipeline](../../07-three-dimensional-experience/asset-pipeline.md)
- [Performance strategy](../../07-three-dimensional-experience/performance-strategy.md)

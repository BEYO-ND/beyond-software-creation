# Rendering Strategy

**Status:** Proposed
**Owner:** 3D Experience Lead (role) · Technical lead
**Audience:** 3D engineers, frontend engineers, design technologists
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-002, REQ-3D-006, REQ-PERF-002

---

## 1. Purpose

Defines how the Universe is rendered: the renderer baseline and progressive
path, material and shader policy, lighting, post-processing limits, shadows,
instancing, adaptive resolution and the fallback ladder. It implements ADR-003.

## 2. Scope

Covers the render pipeline from canvas creation to fallback. Scene content is in
[3D environments](3d-environments.md); budgets and measurement in
[performance strategy](performance-strategy.md); tier selection in
[device adaptation](device-adaptation.md).

## 3. Renderer Decision

| Path | Status | Use |
| --- | --- | --- |
| WebGL2 | Baseline (required) | Every supported device |
| WebGPU | Progressive enhancement | Only when detected, stable and measurably better |

WebGPU is enabled through Three's WebGPU renderer behind a capability and
feature check. If a scene, material or post-processing pass is not verified on
WebGPU, it stays on WebGL2. The Visitor never sees a broken WebGPU path: failure
falls back silently to WebGL2, then to the poster.

WebGL1 is not supported; devices without WebGL2 receive the poster and HTML
mirror. `[RESEARCH REQUIRED: real-world WebGL2 coverage on target markets]`

**WebGPU availability check (accessed 2026-12-18).** web.dev reports WebGPU is
now supported in Chrome, Edge, Firefox and Safari, while caniuse still records
uneven coverage (Firefox on Android, some Linux driver configurations and older
operating systems are not enabled by default); a 2026 analysis of caniuse data
put full support at roughly 84% of global page views. This confirms the
WebGPU-progressive / WebGL2-baseline decision. Capability detection and the
poster fallback remain mandatory. Sources: https://caniuse.com/webgpu ·
https://web.dev/blog/webgpu-supported-major-browsers

## 4. Canvas and Renderer Configuration

- One canvas per page; no nested canvases.
- `antialias` on only where DPR is capped low and measured cost allows.
- `powerPreference: "high-performance"` only for `high`/`ultra`; default
  otherwise to protect battery.
- Alpha off (opaque canvas) for predictable compositing.
- Colour management: linear workflow, sRGB output, ACES Filmic tone mapping at a
  single central configuration point.
- Shadow maps off at `low`; limited maps above.
- Renderer is created after capability checks, never during SSR.

## 5. Materials and Shaders

| Material class | Implementation | Tier |
| --- | --- | --- |
| Glass shells | `MeshPhysicalMaterial` with transmission, limited samples | medium+ |
| Frosted surfaces | Physical material with roughness map | all |
| Emissive core | `MeshBasicMaterial` or emissive standard | all |
| Node markers | Instanced standard material | all |
| Particles | Points or instanced quads with soft sprite | all |
| Special effects | Reviewed GLSL via drei `shaderMaterial` | high+ |

Rules:

- Prefer built-in materials; custom GLSL must be small, documented and tested.
- No shader compilation from CMS content or visitor input.
- Transmission is expensive: at most one transmissive layer per view; replace
  with pre-baked opacity at `low`.
- Materials share textures aggressively; each material has a documented owner.

## 6. Lighting

Following [visual language](../02-brand-identity/visual-language.md): ambient
plus at most two dynamic lights.

| Light | Purpose | Tier |
| --- | --- | --- |
| Ambient / hemisphere | Base legibility | all |
| Key directional | Main form definition | all |
| Rim / accent point | Brand glow, focus cue | medium+ |
| Environment map | Reflections | high+ (small HDRI or procedural) |

Lighting never carries text legibility; all labels are DOM or high-contrast
SDF text.

## 7. Post-processing Limits

| Effect | Low | Medium | High | Ultra |
| --- | --- | --- | --- | --- |
| Bloom | Off | Half-res, thresholded | On | On |
| Vignette | Off | Off | CSS overlay | In-scene |
| Grain | Off | Off | Off | Very subtle |
| DOF / motion blur | Off | Off | Off | Off |

No screen-space reflections, no heavy DOF, no motion blur in the default
experience. Post-processing must never be required to understand a scene, and
it is disabled entirely under reduced motion where it animates.

## 8. Shadows and Reflections

- Shadows: baked ambient occlusion in textures where possible; one shadow map
  at `high`+ if a scene needs grounding.
- Reflections: environment map at `high`+; otherwise emissive rim cues.
- No real-time planar reflections.

## 9. Instancing and Batching

- `InstancedMesh` for repeated nodes, particles and markers.
- Static geometry merged per material.
- Material count per scene kept small (target ≤ 12).
- Frustum culling left on; objects grouped so culling is effective.
- No per-frame allocation in the render loop.

## 10. LOD and Adaptive DPR

- Three LOD levels for hero objects, cross-faded to avoid popping.
- DPR is clamped per tier: `low` 1.0, `medium` 1.25, `high` 1.5, `ultra` 2.0.
- The renderer measures a rolling frame time; DPR steps down before geometric
  LOD is reduced, and content is never removed to save frames.

## 11. Frame Loop Policy

- `useFrame` work is bounded; heavy logic runs in effects or workers.
- React state is not updated per frame.
- Off-screen and background tabs pause rendering.
- The loop stops entirely in poster/static mode.

## 12. Fallback Ladder

1. WebGPU at the Visitor's tier.
2. WebGL2 at the Visitor's tier.
3. WebGL2 at `low`.
4. Static 3D frame (no animation).
5. Poster image plus HTML mirror.
6. HTML mirror only.

Each step is automatic, logged in aggregate, and available as a manual choice in
the experience settings.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| WebGPU API churn | Maintenance | Pin versions; keep WebGL2 as baseline |
| Overuse of transmission | Frame drops on mobile | One transmissive layer; baked alternatives |
| Post-processing creep | Slow scenes | Hard tier table, review gate |
| Silent fallback hides bugs | Quality erosion | Aggregate telemetry per fallback step |

## 14. Acceptance Criteria

- [ ] Every scene renders correctly on WebGL2 at `low`.
- [ ] WebGPU is opt-in by measurement and never required.
- [ ] Material and light counts stay within the documented limits.
- [ ] Post-processing matches the tier table.
- [ ] Fallback ladder is implemented centrally and tested.
- [ ] Reduced motion disables animated post-processing.

## Related documentation

- [3D universe architecture](3d-universe-architecture.md)
- [Asset pipeline](asset-pipeline.md)
- [Performance strategy](performance-strategy.md)
- [Device adaptation](device-adaptation.md)
- [Animation system](animation-system.md)
- [ADR-003: 3D rendering](../15-technical-architecture/architecture-decision-records/ADR-003-3d-rendering.md)
- [Colour system](../02-brand-identity/colour-system.md)

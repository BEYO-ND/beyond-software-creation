# 3D Universe Architecture

**Status:** Proposed
**Owner:** 3D Experience Lead (role) · Technical lead `[OWNER INPUT REQUIRED: named owner]`
**Audience:** 3D engineers, frontend architects, designers, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-002, REQ-3D-004, REQ-3D-006, REQ-PERF-002, REQ-A11Y-003

---

## 1. Purpose

Defines the technical architecture of the BEYO.ND 3D Universe: how scenes are
mapped, composed, loaded, routed, budgeted and connected to the DOM. The other
3D documents refine its parts.

## 2. Scope

Covers runtime composition, scene map, state, routing, loading, asset registry
and budget envelopes. Rendering is in [rendering strategy](rendering-strategy.md),
navigation in [spatial navigation](spatial-navigation.md), assets in
[asset pipeline](asset-pipeline.md).

## 3. Architectural Constraints

- Stack direction from ADR-003: Three.js + React Three Fiber (R3F) + drei.
- WebGL2 is the baseline; WebGPU is progressive enhancement through Three's
  WebGPU renderer where supported and justified.
- Assets are glTF/GLB (Draco or Meshopt) with KTX2/Basis textures.
- Quality tiers `low`, `medium`, `high`, `ultra` come from capability detection
  and adaptive measurement ([device adaptation](device-adaptation.md)).
- Reduced motion, `save-data` and low-power conditions override the tier.
- No implementation exists yet; component names below are proposed.

## 4. Scene Map

| Scene ID | DOM route (proposed) | Entry points | Primary content source |
| --- | --- | --- | --- |
| `hub` | `/universe` | Navigation, footer, poster CTA | Static scene config |
| `capability-universe` | `/universe/capabilities` | Hub, Engineering pages | Capability records |
| `systems-thinking` | `/universe/systems` | Hub, experience pages | Experience config |
| `research-lab` | `/universe/research` | Hub, R&D pages | Research records |
| `product-gallery` | `/universe/products` | Hub, Products/Projects | Product and project records |
| `character-stage` | `/universe/character` | Hub, Character launcher | Character + AI config |

The final URL shape must be reconciled with the page inventory
`[DECISION PENDING: URL structure with information architecture]`.

## 5. Runtime Composition

```mermaid
flowchart TB
    PAGE[Next.js page + HTML content] --> PROVIDER[UniverseProvider]
    PROVIDER --> CANVAS[R3F Canvas]
    CANVAS --> ROUTER[SceneRouter]
    ROUTER --> S1[Hub] & S2[Capability Universe] & S3[Systems Thinking]
    ROUTER --> S4[Research Lab] & S5[Product Gallery] & S6[Character Stage]
    CANVAS --> CAM[CameraRig] & QUAL[QualityManager] & REG[AssetRegistry]
    CANVAS --> BRIDGE[AccessibilityBridge]
    PROVIDER --> STORE[SceneStore]
    STORE <--> URL[URL + DOM chrome]
    REG --> CDN[(CDN: GLB / KTX2 / JSON)]
```

| Layer | Responsibility | Must not |
| --- | --- | --- |
| Page shell (DOM) | Title, content, controls, fallback link | Depend on canvas |
| UniverseProvider | Feature flags, tier, locale, preferences | Render geometry |
| SceneRouter | Mount one scene at a time | Own URL parsing |
| Scene components | Geometry, lights, local animation | Fetch content directly |
| QualityManager | Tier, DPR, LOD, degradation | Change content |
| AssetRegistry | Manifest, caching, progress | Decode on the main thread when avoidable |
| AccessibilityBridge | Focus events, announcements, mirror sync | Be the only content path |

## 6. Scene Graph Model

```text
<Scene>
├── <Environment>      fog, background, ambient light
├── <ContentRoot>      scene-specific nodes
│   ├── <InstancedNodes>   markers, particles
│   ├── <FocusObjects>     selectable structures
│   └── <Decorations>      low-cost ambience
├── <Rig>              camera + controls
├── <Effects>          post-processing (tier-gated)
└── <EventBridge>      pointer/keyboard/focus plumbing
```

Rules: maximum depth of eight transform levels; static geometry merged and
repeated geometry instanced; all transforms local; objects carry stable IDs
matching CMS records; every selectable object has a DOM-visible equivalent.

## 7. State Management

| Layer | Examples | Owner | Persistence |
| --- | --- | --- | --- |
| URL state | Active scene, focused node, mode | DOM router | Shareable, back-button friendly |
| Session state | Tier, quality override, dismissed hints | In-memory store | Cleared on reload |
| Preference state | Reduced motion, language, mute | Cookie/local storage per consent rules | Across visits where lawful |

Rules: the URL is the source of truth for location; no React state updates in
the frame loop (mutate refs, publish on transitions); external stores need an ADR.

## 8. Routing Between 3D and DOM

- Every scene has a server-rendered route; the canvas is an enhancement mounted
  into it.
- Deep links render HTML first, then optionally activate 3D after checks.
- `?mode=standard` forces HTML; `?mode=immersive` requests 3D and still degrades
  safely.
- Transitions use `replaceState` during camera flights and `pushState` at
  completion, so Back returns one meaningful step.
- Escape returns to the DOM view; "Open page" in the canvas is a real anchor.

## 9. Loading Sequence

1. Server-render HTML, title, summary and poster.
2. If 3D is enabled for the route and device, dynamically import the 3D chunk.
3. Create the renderer, measure, choose a tier, load the manifest entry and
   LOD 0 geometry for visible objects.
4. Render the first frame behind the poster; cross-fade when stable, then stream
   textures and higher LODs in idle time and announce readiness once.

Loading uses meaningful labels and skeleton shapes, never a spinner alone
([motion language](../02-brand-identity/motion-language.md)). The poster stays
until the first stable frame.

## 10. Asset Registry

A generated manifest, not hand-edited runtime code:

```json
{
  "schemaVersion": 1,
  "assets": [{
    "id": "env.capability-universe.core.lod0",
    "kind": "glb",
    "url": "/3d/env/capability-universe/core.lod0.v3.glb",
    "hash": "sha256-…",
    "bytes": 480000,
    "licence": "BEYO.ND original"
  }]
}
```

Immutable hashed URLs; versioned manifest; licence and provenance mandatory;
unknown assets never loaded; CI validation
([asset pipeline](asset-pipeline.md)).

## 11. LOD and Instancing

Hero objects have three LODs, repeated geometry is instanced, and switches use
hysteresis (1.2× distance). Full policy: [performance strategy](performance-strategy.md).

## 12. Rendering Envelope

Lighting, post-processing and shader rules are owned by
[rendering strategy](rendering-strategy.md). Here: no scene depends on
post-processing for comprehension; seeded layout only positions real records.

## 13. Budget Envelope

Tier envelopes (draw calls, triangles, texture memory, DPR) are defined once in
[performance strategy](performance-strategy.md) and applied here unchanged.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| URL and scene state diverge | Broken back button | URL-first state model |
| Scene code grows monolithically | Maintenance cost | Scene registry, shared primitives |
| Asset registry drifts from CDN | 404s | Generated manifest, CI hash check |

## 15. Acceptance Criteria

- [ ] Every scene has an ID, route, content source and HTML mirror.
- [ ] The scene graph stays within depth and instancing rules.
- [ ] URL state round-trips and the back button behaves.
- [ ] Asset registry schema is validated in CI; budgets match
  [performance strategy](performance-strategy.md).
- [ ] No scene requires WebGPU; every scene degrades to HTML.

## Related documentation

- [3D vision](3d-vision.md)
- [Spatial navigation](spatial-navigation.md)
- [3D environments](3d-environments.md)
- [Rendering strategy](rendering-strategy.md)
- [Performance strategy](performance-strategy.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
- [ADR-003: 3D rendering](../15-technical-architecture/architecture-decision-records/ADR-003-3d-rendering.md)

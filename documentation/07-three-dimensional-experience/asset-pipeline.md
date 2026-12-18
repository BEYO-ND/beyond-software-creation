# Asset Pipeline

**Status:** Proposed
**Owner:** 3D Experience Lead (role) · Creative engineering
**Audience:** 3D artists, technical artists, frontend engineers, DevOps
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-006, REQ-PERF-002, REQ-PERF-003, REQ-BRD-006

---

## 1. Purpose

Defines how 3D assets are authored, exported, compressed, named, versioned,
validated, published and cached so that scenes stay small, reproducible and
licensed. It is the contract between the art side and the runtime.

## 2. Scope

Covers geometry, textures, animation clips, environment maps and the manifest.
It does not cover the Character's design intent (see
[character design specification](../08-digital-character/character-design-specification.md))
or the render pipeline itself ([rendering strategy](rendering-strategy.md)).

## 3. Pipeline Overview

```mermaid
flowchart LR
    SRC[Source: Blender / design files] --> EXP[Export: glTF 2.0]
    EXP --> OPT[Optimise: Draco or Meshopt + KTX2]
    OPT --> VAL[Validate: schema, size, licence, tris]
    VAL --> MAN[Generate manifest + hashes]
    MAN --> PUB[Publish: S3 + Cloudflare CDN]
    PUB --> RUN[Runtime: AssetRegistry]
    VAL -->|fail| FIX[Fix in source]
    FIX --> SRC
```

Principles:

- Source files are the truth; exports are disposable artefacts.
- Every runtime asset is reproducible from a committed source reference and a
  documented export preset.
- No asset enters the CDN without passing validation.
- Provenance and licence metadata travel with every asset.

## 4. Authoring Standards

| Item | Rule |
| --- | --- |
| Sources | `.blend` (or equivalent) with named collections per asset |
| Units | 1 unit = 1 metre; Y-up export, Z-up authoring converted by exporter |
| Origin | At the object's logical pivot; no hidden offsets |
| Scale | Applied before export |
| Naming | `env.<scene>.<object>`, `chr.<part>.<variant>`, `tex.<scene>.<material>` |
| Materials | PBR metallic-roughness; no unsupported shader nodes |
| UVs | Non-overlapping for baked maps; documented texel density |
| Animation | Named clips, 30 fps source, no root motion unless specified |
| Licence | Recorded per asset; third-party assets require a licence file |

## 5. Export Settings

| Setting | Value |
| --- | --- |
| Format | glTF 2.0 binary (`.glb`) |
| Geometry compression | Meshopt (default) or Draco for static high-poly |
| Texture format | KTX2 with Basis Universal (UASTC for colour, ETC1S for masks) |
| Texture sizes | 512 / 1024 / 2048 px; 4096 only with approval |
| Normals / tangents | Export normals; tangents only when normal maps need them |
| Vertex colours | Allowed; document their meaning |
| Morph targets | Named and capped (see character facial rig) |
| Skinning | ≤ 4 influences per vertex |
| Lights / cameras | Not exported from source; defined in code |
| Animation | Sample at 30 fps; compress keyframes where lossless enough |

## 6. Naming and Versioning

Pattern: `<kind>.<scene>.<object>.<lod>.<version>.<ext>`

Examples:

```text
env.capability-universe.core.lod0.v3.glb
env.capability-universe.core.lod2.v3.glb
tex.capability-universe.glass-basecolor.1024.v3.ktx2
chr.orin.shell-outer.lod0.v7.glb
anim.orin.idle-calm.v2.glb
```

Rules:

- `kind` ∈ `env`, `chr`, `tex`, `anim`, `mat`, `hdri`.
- Version is a monotonically increasing integer in the filename; semantic
  versioning is recorded in the manifest.
- Published filenames are immutable. A change creates a new version.
- The manifest maps logical IDs to versions, enabling rollback.

## 7. LOD Generation

| Asset class | LODs | Ratio guidance |
| --- | --- | --- |
| Hero structures | 3 | LOD0 100%, LOD1 ~45%, LOD2 ~15% |
| Supporting objects | 2 | LOD0 100%, LOD1 ~35% |
| Character | 3 | LOD0 100%, LOD1 ~50%, LOD2 ~20% |
| Particles / decor | Billboard or points | Count per tier |

LODs are authored or decimated deliberately, then validated visually. Silhouette
is preserved at LOD2; labels never rely on tiny geometry.

## 8. Texture Strategy

- Base colour, normal, roughness/metallic packed where possible.
- KTX2/Basis for all runtime textures; PNG/JPEG only for posters.
- Texture atlases per material family to reduce draw calls.
- Mipmaps generated at build time.
- No AI-generated textures without a licence review and human art review.

## 9. Validation Gates (CI)

- glTF schema validation passes.
- Triangle, draw-call and texture-memory budgets per scene are respected.
- Every texture is KTX2 at an approved size.
- Every material has a documented name and owner.
- Licence and provenance fields are non-empty.
- Manifest hashes match the published files.
- No absolute paths, no missing dependencies, no external URLs.

A failed gate blocks the asset from merging and publishing.

## 10. Publishing and CDN Caching

| File type | Cache policy |
| --- | --- |
| Hashed `.glb`, `.ktx2` | `immutable`, max-age 1 year |
| Manifest JSON | `no-cache` or short max-age with ETag |
| Scene config JSON | Short max-age, revalidate |
| Poster images | Hashed, immutable, 1 year |

- Brotli compression for JSON and JavaScript; GLB/KTX2 are already compressed
  and are served without double compression.
- Cloudflare is the edge; origin is S3-compatible storage.
- CORS headers restrict to `beyond.lk` origins.
- Bandwidth cost is monitored; no asset above the agreed size cap ships
  without sign-off.

## 11. Posters and Fallbacks

Every scene exports a static poster (AVIF/WebP, ≤ 120 KB, 16:9 and 4:3 crops)
and a text fallback description. Posters are generated from the same source as
the scene and reviewed when the scene changes.

## 12. Provenance and Licensing

- Original assets: `BEYO.ND original`, author role recorded.
- Third-party: licence name, URL, attribution requirement and expiry recorded.
- Fonts and HDRIs follow the same rule.
- Unlicensed or unverifiable assets are rejected, never "temporary".

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Asset bloat over time | Slow scenes | Budget gates in CI |
| Version drift | Broken references | Manifest + immutable files |
| Licences forgotten | Legal exposure | Mandatory metadata validation |
| Loss of sources | Unmaintainable assets | Source repository with LFS policy |
| Texture colour errors | Visual inconsistency | Colour-managed export and review |

## 14. Acceptance Criteria

- [ ] A new asset can go from source to CDN using documented presets only.
- [ ] CI rejects oversized, unlicensed or malformed assets.
- [ ] Every runtime asset resolves through the manifest.
- [ ] LODs exist for every hero asset and pass visual review.
- [ ] Cache headers match the policy table.
- [ ] Posters exist for all six scenes.

## Related documentation

- [3D universe architecture](3d-universe-architecture.md)
- [Rendering strategy](rendering-strategy.md)
- [Performance strategy](performance-strategy.md)
- [Animation system](animation-system.md)
- [Character design specification](../08-digital-character/character-design-specification.md)
- [Brand asset inventory](../02-brand-identity/brand-asset-inventory.md)
- [ADR-003: 3D rendering](../15-technical-architecture/architecture-decision-records/ADR-003-3d-rendering.md)

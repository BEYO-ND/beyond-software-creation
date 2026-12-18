# Performance Strategy

**Status:** Proposed
**Owner:** 3D Experience Lead (role) · Performance lead
**Audience:** 3D engineers, frontend engineers, QA, DevOps
**Last updated:** 2026-12-18
**Related requirements:** REQ-PERF-001, REQ-PERF-002, REQ-PERF-004, REQ-PERF-005

---

## 1. Purpose

Defines the performance budgets, measurement method and adaptive behaviour of
the 3D Universe so that immersion never costs the Visitor the core reading
experience, battery life or accessibility.

## 2. Scope

Covers runtime budgets, FPS targets, adaptive quality, memory, loading, battery
and thermal awareness, save-data, profiling and CI checks. Asset-level
constraints are in [asset pipeline](asset-pipeline.md); renderer settings in
[rendering strategy](rendering-strategy.md).

## 3. Performance Principles

1. **HTML first.** Core content renders and reads before any 3D loads.
2. **Budget, then build.** A scene that exceeds its envelope is not shipped.
3. **Degrade gracefully.** Quality steps down; content never disappears.
4. **Measure on real mid-tier hardware.** Desktop developer machines are not
   evidence.
5. **Respect the device.** Battery, heat and data cost are part of UX.

## 4. Budget Envelopes

| Resource | `low` | `medium` | `high` | `ultra` |
| --- | --- | --- | --- | --- |
| Draw calls / frame | ≤ 60 | ≤ 100 | ≤ 160 | ≤ 240 |
| Triangles / frame | ≤ 150k | ≤ 400k | ≤ 900k | ≤ 1.5M |
| Texture memory | ≤ 64 MB | ≤ 128 MB | ≤ 256 MB | ≤ 512 MB |
| DPR cap | 1.0 | 1.25 | 1.5 | 2.0 |
| JS heap (3D chunk) | ≤ 120 MB | ≤ 180 MB | ≤ 250 MB | ≤ 320 MB |
| Post-processing | none | bloom (half-res) | bloom + vignette | full set |

Initial 3D payload:

| Item | Budget |
| --- | --- |
| 3D runtime JS (gzip) | ≤ 300 KB |
| First scene assets (compressed) | ≤ 2.5 MB |
| Poster | ≤ 120 KB |
| Total before first frame | ≤ 4 MB |
| Time to first 3D frame (mid-tier, 4G) | ≤ 2.5 s after activation |
| Time to interactive scene | ≤ 4 s after activation |

## 5. FPS Targets

| Tier | Target | Floor | Action below floor |
| --- | --- | --- | --- |
| `low` | 30 fps | 24 fps | Poster offer |
| `medium` | 30–60 fps | 24 fps | Step to `low` |
| `high` | 60 fps | 30 fps | Step to `medium` |
| `ultra` | 60 fps | 40 fps | Step to `high` |

Sustained means below the floor for three seconds after a two-second warm-up.
Response is hysteretic: upgrade only after thirty seconds of stable headroom.

## 6. Adaptive Quality Loop

```text
measure rolling frame time (200 frames)
if p95 frame time > floor for 3 s:
    step down one tier, reduce DPR first, then post-processing, then LOD
if p95 frame time < target for 30 s and tier < ceiling:
    step up cautiously (never during camera flight)
if already at low and still below floor:
    stop rendering, show static frame + "switch to standard view" notice
```

Rules: never change tier during a transition; announce degradation once in the
settings panel, not with a popup; prefer DPR reduction before visual content
reduction.

## 7. Loading Strategy

- Server HTML and poster first.
- 3D chunk loaded on route intent or explicit activation, not on every page.
- Scene manifest, then geometry LOD0, then textures.
- `requestIdleCallback` (or equivalent) for speculative preloading of the next
  likely scene, capped by save-data.
- Progress is real (bytes), labelled and cancellable.
- Failed loads fall back to the poster without blocking the page.

## 8. Memory Management

- Dispose of geometries, materials and textures on scene exit.
- Cap cached scenes at two; evict least recently used.
- KTX2 textures are transcoded once and cached.
- Context loss is handled by releasing and recreating cleanly.
- Memory is sampled in QA; leaks across five scene switches are a release
  blocker.

## 9. Battery, Thermal and Data Awareness

| Signal | Behaviour |
| --- | --- |
| `navigator.connection.saveData` | Poster by default; 3D requires explicit tap |
| `effectiveType` 2g/slow-3g | Poster; 3D offered but not auto-loaded |
| Battery level below 20% (where Battery Status API exists) | Cap at `low`, no ambient loops |
| Device is charging | Normal tier selection |
| Sustained frame drops with heat indicators | Step down; pause after inactivity |
| Page hidden | Stop rendering entirely |

Battery Status API availability is limited; it is an enhancement, never a
requirement. `[RESEARCH REQUIRED: thermal behaviour on target Android devices]`

## 10. Measurement and Tooling

- Lab: Playwright with a scripted scene walk, capturing frame times from a
  custom performance harness; Chrome DevTools performance traces for every
  release candidate.
- Device lab: at least one entry Android, one mid Android, one iPhone, one
  laptop iGPU, one discrete GPU machine.
- Field: aggregate, privacy-safe metrics (scene, tier, median FPS bucket,
  fallback step) via Plausible custom events; no device fingerprinting.
- Budgets are regression-tested in CI with thresholds and stored baselines.

## 11. Core Web Vitals Relationship

3D must not block LCP, INP or CLS of the host page. Rules: canvas mounts after
content, no layout shift when it appears, main-thread work chunks under 50 ms,
interaction handlers never wait for 3D.

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Mid-tier devices underperform | Poor experience | Conservative tiers, poster path |
| Memory leaks on scene switch | Crashes | Dispose rules, leak tests |
| Adaptive loop oscillates | Distracting | Hysteresis, no changes mid-flight |
| Field data too invasive | Privacy breach | Aggregate buckets only |
| Battery drain complaints | Trust | Low-power caps, pause on hidden |

## 13. Acceptance Criteria

- [ ] Every scene meets its envelope at the corresponding tier.
- [ ] Sustained FPS floors are met on the device matrix or fallback triggers.
- [ ] HTML and LCP are unaffected by 3D loading.
- [ ] Save-data and low-battery behaviour are verified.
- [ ] Five consecutive scene switches show no memory growth.
- [ ] CI stores and compares performance baselines.

## Related documentation

- [Rendering strategy](rendering-strategy.md)
- [Device adaptation](device-adaptation.md)
- [Asset pipeline](asset-pipeline.md)
- [3D universe architecture](3d-universe-architecture.md)
- [Performance requirements](../MASTER_REQUIREMENTS.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)

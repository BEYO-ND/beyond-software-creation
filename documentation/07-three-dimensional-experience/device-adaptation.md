# Device Adaptation

**Status:** Proposed
**Owner:** 3D Experience Lead (role) · Frontend lead
**Audience:** frontend engineers, QA, design technologists
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-007, REQ-PERF-004, REQ-UX-005

---

## 1. Purpose

Defines how the Universe detects device capabilities, chooses a quality tier,
adapts layout and input, and falls back safely, so that a £150 Android phone and
a workstation both get an intentional experience.

## 2. Scope

Covers capability detection, tier assignment, responsive behaviour, input
modalities, preference overrides and the testing matrix. Performance budgets are
in [performance strategy](performance-strategy.md); fallback content in
[accessibility fallbacks](accessibility-fallbacks.md).

## 3. Device Tiers

| Tier | Representative devices | Default quality |
| --- | --- | --- |
| A – constrained | Entry Android, older iPhones, low RAM | `low`, poster-first |
| B – mainstream | Mid-range Android/iPhone, typical laptop | `medium` |
| C – capable | Recent flagship phone, modern laptop | `high` |
| D – workstation | Discrete GPU, large display | `ultra` (after warm-up) |

Tiers are provisional device classes, not claims about specific models. Final
test devices are `[OWNER INPUT REQUIRED: device lab list and budget]`.

## 4. Capability Detection

Collected before creating a renderer:

| Signal | Method | Use |
| --- | --- | --- |
| WebGL2 | Context creation test | Required baseline |
| WebGPU | `navigator.gpu` + adapter request | Progressive only |
| Max texture size | `gl.getParameter` | Texture budget |
| Device memory | `navigator.deviceMemory` (where available) | Tier hint |
| CPU cores | `navigator.hardwareConcurrency` | Tier hint |
| Reduced motion | `matchMedia` | Motion override |
| Save data | `navigator.connection.saveData` | Poster default |
| Effective connection | `navigator.connection.effectiveType` | Loading policy |
| Screen size / DPR | `matchMedia`, `devicePixelRatio` | DPR cap, layout |
| Pointer type | `matchMedia("(pointer: coarse)")` | Touch UI |
| Battery | Battery Status API (optional) | Low-power cap |

Detection never uses user-agent sniffing as the primary signal. Feature tests
win; UA is only a last-resort hint and must be documented.

## 5. Tier Selection Algorithm

```text
if !webgl2: return POSTER
if prefersReducedMotion: tier = min(tier, MEDIUM); motion = STATIC
if saveData or effectiveType in (slow-2g, 2g): return POSTER_UNTIL_TAP
score = 0
score += webgpu ? 2 : 0
score += cores >= 8 ? 2 : cores >= 4 ? 1 : 0
score += deviceMemory >= 8 ? 2 : deviceMemory >= 4 ? 1 : 0
score += pointerCoarse ? 0 : 1
score += screenWidth >= 1440 ? 1 : 0
tier = score >= 6 ? ULTRA : score >= 4 ? HIGH : score >= 2 ? MEDIUM : LOW
tier = min(tier, scene.ceiling)
after 5 s of rendering: adaptive loop may step down (never up during a flight)
```

The Visitor can always override quality in settings (Low / Medium / High / Ultra
/ Automatic), and the override persists with the other preferences.

## 6. Responsive Behaviour

| Breakpoint | Canvas | DOM chrome | Notes |
| --- | --- | --- | --- |
| < 768 px | Full width, ~60vh | Bottom sheet controls | Touch-first; text panel full height |
| 768–1024 px | Full width, ~70vh | Side panel collapsible | Tablet |
| ≥ 1024 px | 16:9 stage | Persistent side rail | Desktop |
| Landscape phone | Full height | Minimal overlay | Safe-area insets respected |
| Ultra-wide | Max width container | Centred content | No stretched FOV |

The canvas resizes with a debounced observer; renderer size and camera aspect
update together. No layout shift when the canvas mounts or fails.

## 7. Input Adaptation

- Coarse pointer: larger targets, no hover-dependent information, tap-to-focus.
- Fine pointer: hover previews, keyboard shortcuts enabled.
- Touch + keyboard hybrid devices get both, with the last input method
  determining hints.
- Gamepad support is opt-in after detection.
- Screen-reader users are routed to the DOM mirror by default, with 3D available
  on request.

## 8. Preferences and Overrides

| Preference | Source | Persistence |
| --- | --- | --- |
| Reduced motion | OS + in-site toggle | Local storage |
| Quality tier | Automatic or explicit | Local storage |
| Language | URL and selector | URL + cookie rules |
| Mute / captions | In-site | Session and local where lawful |
| Standard / immersive mode | URL and toggle | URL |

OS preferences are read live and respected; the in-site toggle can only reduce
motion further, never force it against the OS when the OS asks for reduction.

## 9. Poster and Fallback Policy

Poster is the default until capability checks pass and the scene is activated.
Poster includes the scene name, a one-line description and links to the HTML
mirror. Posters are responsive (16:9 and 4:3 crops) and never contain text that
is essential and unavailable elsewhere.

## 10. Testing Matrix

| Dimension | Values |
| --- | --- |
| Devices | Tier A–D representatives (see above) |
| Browsers | Latest two versions of Chrome, Safari, Firefox, Edge |
| OS | Android, iOS, Windows, macOS, Linux |
| Input | Touch, mouse, keyboard, screen reader, gamepad |
| Preferences | Reduced motion on/off, save-data on/off, dark/light |
| Network | 4G, throttled 3G, offline |
| Language | English, Sinhala |

Safari/iOS specifics (memory, WebGL behaviour) are treated as first-class test
targets, not edge cases. `[RESEARCH REQUIRED: WebGL2 performance on target Sri Lankan Android devices]`

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Detection over-estimates a device | Jank | Adaptive step-down, conservative initial tier |
| Over-sniffing becomes brittle | Wrong fallback | Feature tests first |
| Tiny screens lose the scene | Poor UX | Poster plus DOM-first layout |
| Preference resets | Frustration | Persist in one preference store |

## 12. Acceptance Criteria

- [ ] Tier selection runs without a renderer crash on every matrix device.
- [ ] Save-data and reduced motion are honoured before any asset loads.
- [ ] The Visitor can override quality and the choice persists.
- [ ] Canvas mounting causes no layout shift.
- [ ] Poster and HTML mirror are available at every fallback step.
- [ ] Touch, keyboard and screen-reader paths are tested.

## Related documentation

- [Performance strategy](performance-strategy.md)
- [Rendering strategy](rendering-strategy.md)
- [Accessibility fallbacks](accessibility-fallbacks.md)
- [Spatial navigation](spatial-navigation.md)
- [Responsive behaviour](../05-user-experience/responsive-behaviour.md)

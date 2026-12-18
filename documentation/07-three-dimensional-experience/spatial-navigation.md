# Spatial Navigation

**Status:** Proposed
**Owner:** 3D Experience Lead (role) · UX lead
**Audience:** interaction designers, 3D engineers, accessibility reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-004, REQ-UX-002, REQ-UX-003, REQ-A11Y-002

---

## 1. Purpose

Defines how a Visitor moves through the 3D Universe, what can be focused or
selected, how the camera behaves, and how the same journey is possible with a
keyboard, a screen reader or no 3D at all.

## 2. Scope

Covers the navigation model, camera rig, input modalities, focus and selection,
transitions and deep links. Gesture-level interaction details are in
[interaction specifications](interaction-specifications.md); scene content is in
[3D environments](3d-environments.md).

## 3. Navigation Model

The Universe is a small graph, not an open world.

```mermaid
flowchart LR
    HUB[Entry / Hub] --> CAP[Capability Universe]
    HUB --> SYS[Systems Thinking]
    HUB --> LAB[Research Lab]
    HUB --> GAL[Product Gallery]
    HUB --> CHR[Character Stage]
    CAP -->|capability detail| PAGE1[HTML capability page]
    SYS -->|experience| PAGE2[HTML experience page]
    LAB -->|research item| PAGE3[HTML research page]
    GAL -->|product / project| PAGE4[HTML listing]
    CHR -->|conversation| PANEL[DOM conversation panel]
    CAP -.-> SYS
    SYS -.-> LAB
```

Rules:

- Every scene is at most two meaningful steps from the Hub.
- Lateral links (dotted) are optional discoveries, never the only path.
- A breadcrumb in the DOM chrome always shows: Universe / Scene / Focused item.
- "Back" is always available and matches browser history semantics.

## 4. Camera Rig

The rig is a constrained orbit-plus-focus system:

| Mode | Behaviour | Trigger |
| --- | --- | --- |
| Overview | Slow orbit around a scene anchor; no auto-rotation beyond ambient drift | Scene entry |
| Focus | Camera eases to frame a selected object | Selection |
| Orbit | Visitor-controlled rotation and limited zoom | Drag, keys |
| Return | Eased flight back to the previous framing | Escape, Back |

Rules:

- Default transition duration 1.2 s with `motion-cinematic` easing.
- Field of view is fixed per scene; no rapid FOV changes.
- Camera collision is simple bounds/raycast, never a full physics world.
- No forced camera motion after entry; ambient drift stops under reduced
  motion and while the Visitor is reading.
- Zoom limits prevent entering geometry or losing the scene entirely.

## 5. Input Modalities

| Input | Navigate | Focus | Select | Back |
| --- | --- | --- | --- | --- |
| Pointer | Drag to orbit, wheel to zoom | Hover | Click | Chrome back / Esc |
| Touch | One-finger orbit, pinch zoom | Tap | Tap | Chrome back / on-screen back |
| Keyboard | Arrow keys orbit, `+`/`-` zoom | `Tab`/`Shift+Tab` | `Enter`/`Space` | `Esc` |
| Gamepad (optional) | Left stick orbit, right stick zoom | D-pad | A / cross | B / circle |
| Screen reader | DOM mirror list | Virtual cursor | Link/button | Standard navigation |

Touch targets are at least 44 × 44 CSS px in the DOM chrome. In-canvas targets
have a larger invisible hit area than their visual size.

## 6. Focus and Selection

- Focus is a single logical cursor shared by 3D and the DOM mirror.
- Moving focus announces the item's name, type and short description.
- Focused objects brighten their rim light; non-focused objects dim slightly.
- Selection opens a DOM panel with details; it does not navigate immediately.
- "Open page" inside the panel is a real link to the HTML content.
- Focus order follows the DOM mirror order, not screen position, so keyboard and
  screen-reader order stay predictable.
- Focus is trapped only inside an explicitly modal dialog, never in the canvas.

## 7. Transitions Between Scenes

1. Outgoing scene dims and stops its ambient motion.
2. Camera moves to an aperture framing (≤ 1.2 s).
3. Aperture effect cross-fades while the new scene loads behind it.
4. New scene settles; UI chrome updates last.
5. URL updates at completion; the whole sequence is interruptible.

Under reduced motion: instant scene swap with a ≤ 150 ms fade.

## 8. Deep Links and Shareability

- Scene and focused item are encoded in the URL.
- Unknown IDs fall back to the scene overview with a non-blocking notice.
- Shared links always open the HTML view first on unsupported devices.
- No personal data or conversation content appears in URLs.

## 9. Guided Navigation

- A short, dismissible hint introduces controls once per session.
- A "Guide me" option offers a suggested path (Hub → one scene → exit).
- The Character may suggest paths, but never drives the camera without
  explicit consent.
- Hints never repeat after dismissal and are not shown under reduced motion as
  animated overlays.

## 10. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Spatial disorientation | Abandonment | Breadcrumbs, two-step depth, return flight |
| Motion sickness | Discomfort | Reduced motion, fixed FOV, eased moves |
| Keyboard order mismatch | Accessibility failure | DOM-order focus model |
| Hidden exits | Trap feeling | Persistent Back/Close/Escape |

## 11. Acceptance Criteria

- [ ] Every scene is reachable and exitable with keyboard only.
- [ ] Focus order matches the DOM mirror.
- [ ] Camera transitions are interruptible and respect reduced motion.
- [ ] Deep links restore scene and focus, or degrade with a notice.
- [ ] No scroll-jacking and no pointer capture without an explicit drag.
- [ ] Touch targets meet the 44 px minimum in DOM chrome.

## Related documentation

- [3D universe architecture](3d-universe-architecture.md)
- [Interaction specifications](interaction-specifications.md)
- [3D environments](3d-environments.md)
- [Accessibility fallbacks](accessibility-fallbacks.md)
- [Motion language](../02-brand-identity/motion-language.md)

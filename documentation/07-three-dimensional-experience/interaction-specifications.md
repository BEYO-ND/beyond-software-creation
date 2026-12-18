# Interaction Specifications

**Status:** Proposed
**Owner:** UX lead · 3D Experience Lead (role)
**Audience:** interaction designers, 3D engineers, QA, accessibility reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-004, REQ-UX-002, REQ-A11Y-002

---

## 1. Purpose

Defines the concrete interaction contract of the 3D Universe: input events,
gesture recognition, object states, feedback, keyboard and gamepad mappings,
error handling and interruption. It turns the navigation model into testable
behaviour.

## 2. Scope

Covers in-canvas and DOM-chrome interaction. Visual design of scenes is in
[3D environments](3d-environments.md); camera behaviour is in
[spatial navigation](spatial-navigation.md).

## 3. Interaction Principles

1. **Predictable over clever.** Standard gestures, visible affordances.
2. **Reversible.** Every action has Back, Undo or Close.
3. **Interruptible.** Any animation can be dismissed or superseded.
4. **No accidental capture.** Pointer lock and full-screen are explicit.
5. **Parity.** Any in-canvas action is possible via DOM controls.
6. **Immediate feedback.** ≤ 100 ms visual acknowledgement of input.

## 4. Event Taxonomy

| Event | Source | Payload | Consumer |
| --- | --- | --- | --- |
| `scene.enter` | Router | `sceneId`, `source` | Analytics (aggregate), a11y bridge |
| `node.focus` | Pointer, keyboard, mirror | `nodeId`, `input` | Detail panel, announcements |
| `node.select` | Click, Enter, tap | `nodeId` | Detail panel |
| `node.open` | "Open page" | `nodeId`, `href` | DOM navigation |
| `camera.intent` | Drag, keys, gamepad | `delta`, `zoom` | Camera rig |
| `quality.change` | Quality manager | `from`, `to`, `reason` | Telemetry (aggregate) |
| `scene.exit` | Back, Escape, close | `sceneId`, `destination` | Router, a11y bridge |
| `interaction.error` | Runtime | `code`, `message` | Non-blocking notice |

Events carry no personal data. Analytics is aggregate and privacy-first
([decision register](../00-project-governance/decision-register.md)).

## 5. Gesture Specification

| Gesture | Recognition | Action | Notes |
| --- | --- | --- | --- |
| Hover | 120 ms dwell | Highlight | Disabled on touch |
| Tap / click | Down + up < 300 ms, < 8 px | Select | 44 px hit area |
| Drag | Move > 8 px | Orbit camera | Pointer capture only during drag |
| Pinch | Two pointers, distance delta | Zoom | Clamped |
| Two-finger drag | Two pointers, same direction | Pan (limited) | `high` and above |
| Wheel | Delta with 150 ms debounce | Zoom | Never hijacks page scroll |
| Long press | 600 ms | Context hint | No destructive action |
| Double tap | Two taps < 300 ms | Focus and centre | Not used for zoom |

Gesture conflicts are resolved by priority: explicit DOM control > pinch >
drag > hover. A gesture never triggers navigation by itself except an explicit
"enter" control.

## 6. Object States

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Hovered: pointer over
    Hovered --> Focused: click / Tab
    Idle --> Focused: Tab
    Focused --> Selected: Enter / click
    Selected --> Focused: Escape
    Focused --> Idle: blur
    Selected --> Idle: scene exit
```

Visual states: `idle` (base), `hovered` (+10% rim light), `focused` (focus
ring plus label), `selected` (detail panel open), `disabled` (dimmed, labelled),
`loading` (pulse, not colour-only). Colour is never the only differentiator.

## 7. Keyboard Map

| Key | Action |
| --- | --- |
| `Tab` / `Shift+Tab` | Move focus through the DOM mirror |
| Arrow keys | Orbit camera when canvas has focus |
| `+` / `-` | Zoom |
| `Enter` / `Space` | Select focused item |
| `Esc` | Close panel, then exit scene |
| `Home` | Return camera to overview |
| `M` | Toggle mute (character stage) |
| `T` | Toggle text/voice (character stage) |
| `L` | Cycle language (where available) |

Shortcuts are disabled while typing in a field. A shortcut reference is
available in the help panel.

## 8. Gamepad (Optional)

Enabled only when a gamepad is detected and the Visitor opts in. Left stick
orbits, right stick zooms, D-pad moves focus, A/cross selects, B/circle goes
back. No rumble by default; rumble disabled under reduced motion. Gamepad is an
enhancement, never required.

## 9. Feedback and Micro-interactions

- Hover: 160 ms, scale ≤ 1.02, no layout shift.
- Focus: instant ring, optional 160 ms halo.
- Select: 240 ms panel reveal.
- Invalid action: short non-colour cue plus text explanation.
- Loading: labelled progress; cancel available after 2 s.

## 10. Error and Edge States

| Situation | Behaviour |
| --- | --- |
| WebGL context lost | Pause, show notice, offer reload or HTML fallback |
| Asset fails | Skip object, keep scene usable, log aggregate error |
| Low FPS sustained | Step down tier; if already `low`, show poster option |
| Tab hidden | Pause rendering and animation |
| Offline | Serve cached scene if available; otherwise HTML |
| Unsupported device | Poster plus HTML mirror, no error blame |
| Reduced motion | Static scene, no camera flights |

## 11. Interruption and Concurrency

- One camera transition at a time; a new intent cancels the previous one.
- Detail panels replace rather than stack.
- Character speech stops immediately when the Visitor interrupts
  ([character conversational behaviour](../08-digital-character/conversational-behaviour.md)).
- Scene exit cancels loading requests that are no longer needed.

## 12. Testing Notes

- Pointer, touch, keyboard and gamepad paths each have a checklist.
- Automated tests cover keyboard focus order and Escape behaviour.
- Manual tests cover touch gestures on at least two screen sizes.
- Reduced motion is tested as a first-class mode, not an afterthought.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Gesture ambiguity on touch | Frustration | Priority rules, DOM alternatives |
| Hidden keyboard shortcuts | Discoverability | Help panel, no essential-only shortcuts |
| Pointer capture bugs | Page feels stuck | Release on `pointerup`, `blur`, `Esc` |

## 14. Acceptance Criteria

- [ ] Every event in the taxonomy is emitted once with the documented payload.
- [ ] All gestures have a DOM equivalent.
- [ ] Keyboard-only completion of Hub → scene → item → exit is possible.
- [ ] Context loss and asset failure degrade gracefully.
- [ ] No interaction requires a gamepad or precise pointer.

## Related documentation

- [Spatial navigation](spatial-navigation.md)
- [3D environments](3d-environments.md)
- [Animation system](animation-system.md)
- [Accessibility fallbacks](accessibility-fallbacks.md)
- [Character conversational behaviour](../08-digital-character/conversational-behaviour.md)

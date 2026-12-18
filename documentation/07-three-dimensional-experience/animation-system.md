# Animation System

**Status:** Proposed
**Owner:** 3D Experience Lead (role) · Motion design
**Audience:** 3D engineers, motion designers, character animators, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-004, REQ-DS-004, REQ-A11Y-004

---

## 1. Purpose

Defines how motion is authored and executed in the 3D Universe: layers,
timing, easing, interruption, reduced-motion behaviour and performance rules.
It applies the brand [motion language](../02-brand-identity/motion-language.md)
to the render loop.

## 2. Scope

Covers environment and camera animation, object state transitions and the
hand-off to Character animation. Character-specific animation is specified in
[animation specification](../08-digital-character/animation-specification.md).

## 3. Motion Principles (Applied)

1. Reveal structure: layers separate, nodes connect.
2. Weight over speed: slow easing, no toy-like bounce.
3. One idea at a time: a single dominant motion per view.
4. Respond, don't perform: micro-interactions are immediate.
5. Respect agency: pause, skip and reduce are always available.
6. Performance is motion: drop frames, drop the effect.

## 4. Animation Layers

| Layer | Examples | Driver | Can be disabled |
| --- | --- | --- | --- |
| Ambient | Particle drift, shell breathing, light pulse | Time | Yes (reduced motion) |
| Camera | Entry flight, focus, return | User intent | Yes (static camera) |
| Object state | Hover, focus, select, loading | Interaction | Partly (state must remain visible) |
| Transition | Scene swap, aperture | Router | Yes (instant swap) |
| Character | Idle, gesture, speech | Character runtime | Yes (static state) |
| Feedback | Error shake (subtle), progress | System | Yes |

Layers compose; they do not fight. Only one camera animation and one transition
run at a time.

## 5. Timing Tokens

Reusing the brand tokens:

| Use | Token | Duration |
| --- | --- | --- |
| Hover / press | `motion-fast` | 160 ms |
| Panel reveal | `motion-base` | 240 ms |
| Focus reframe | `motion-slow` | 400 ms |
| Camera flight | `motion-cinematic` | 1.2 s default |
| Ambient drift | `motion-ambient` | 6–20 s |
| Scene exit fade | Reduced-motion fade | ≤ 150 ms |

Entrances never exceed 500 ms for content; interaction is never blocked during
animation.

## 6. Easing

- Standard: `cubic-bezier(0.2, 0, 0, 1)`.
- Cinematic: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Ambient: sinusoidal.
- No bounce, no elastic, no overshoot beyond 2%.

## 7. Implementation Model

- Declarative springs/tweens for camera and object transitions, driven by R3F
  frame updates.
- Animation clips (glTF) for authored object motion, played through Three's
  animation mixer.
- A small scene-level timeline for choreographed entrances (max 6 staggered
  items, 40–60 ms stagger).
- Interruptions cancel and retarget from the current value; they never snap.

## 8. Interruption Rules

| Event | Result |
| --- | --- |
| New camera intent during flight | Retarget smoothly |
| Escape during transition | Complete instantly, restore focus |
| Tab hidden | Pause all |
| Reduced motion toggled | Stop ambient and flights immediately |
| Scene exit | Cancel remaining animations |

## 9. Reduced Motion

When `prefers-reduced-motion: reduce` (or the in-site toggle is on):

- No ambient loops, no camera flights, no aperture animation.
- Scene changes are instant or ≤ 150 ms fades.
- Character is static (a resting pose) unless the Visitor explicitly enables
  animation.
- State changes remain visible through colour, outline and text, not motion.
- Voice, if used, still provides a transcript.

## 10. Performance Rules

- Animate transforms and shader uniforms, not geometry rebuilds.
- Reuse vectors and objects; zero allocation in the loop.
- Cap active animated objects per scene (target ≤ 40).
- Skip updates for off-screen or invisible objects.
- Use `frameloop="demand"` where a scene is static.
- Measure animation cost separately from rendering cost in profiling notes.

## 11. Character Hand-off

The Character Stage shares the same time source and reduced-motion state. When
the Character speaks, ambient stage motion drops to its lowest amplitude so the
figure remains the focus. When the conversation ends, ORIN returns to idle and
the stage resumes gentle ambience.

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Competing animations | Visual noise | Layer priority and single-dominant rule |
| Motion sickness | Abandonment | Reduced motion, fixed FOV, short flights |
| Animation cost hidden in JS | Jank | Profiling budget, ref-based updates |
| State snap on interruption | Jarring | Retarget from current value |

## 13. Acceptance Criteria

- [ ] Every layer can be disabled or reduced independently.
- [ ] Camera transitions are interruptible and retarget smoothly.
- [ ] Reduced motion removes all non-essential animation.
- [ ] The loop allocates no per-frame memory.
- [ ] Character hand-off follows the shared reduced-motion state.
- [ ] No animation blocks input.

## Related documentation

- [Spatial navigation](spatial-navigation.md)
- [Rendering strategy](rendering-strategy.md)
- [Performance strategy](performance-strategy.md)
- [Character animation specification](../08-digital-character/animation-specification.md)
- [Motion language](../02-brand-identity/motion-language.md)

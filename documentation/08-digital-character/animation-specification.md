# Animation Specification

**Status:** Proposed
**Owner:** Character Lead (role) · Animation direction
**Audience:** character animators, 3D engineers, motion designers, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CHR-002, REQ-CHR-005, REQ-DS-004

---

## 1. Purpose

Specifies ORIN's animation system: states, clips, transitions, procedural layers,
interruption and performance limits. It ensures the Character feels alive
without becoming restless, uncanny or expensive.

## 2. Scope

Covers body and shell animation, idle behaviour, gestures, floating locomotion,
the state machine, blinking, breathing and interruption. Facial rig detail is in
[facial animation](facial-animation.md); speech mouth/viseme behaviour in
[lip-synchronization](lip-synchronization.md).

## 3. Principles

1. Alive, not busy: small amplitudes, long periods.
2. Meaningful gestures tied to speech, never random flailing.
3. Interruptible: the Visitor's input always wins.
4. Stylised: no hyper-real micro-motion.
5. Cheap: animate transforms and uniforms, not geometry.

## 4. Animation Layers

| Layer | Content | Driver | Amplitude |
| --- | --- | --- | --- |
| Breathing | Shell scale + core pulse | Procedural sine | ≤ 1.5% scale |
| Blink | Aperture closure | Procedural, irregular | Full close |
| Drift | Slow float + slight yaw | Procedural noise | ≤ 2 cm, ≤ 3° |
| Gesture | Authored clips | Speech/state events | Medium |
| Speech emphasis | Core pulse, aperture widen | Audio envelope | Small |
| Head tracking | Damped look toward focus | Visitor focus | ≤ 12° |
| Shell unfold | Slow lattice rotation | Idle/state | ≤ 4°/s |

Layers are additive with clamped weights; authored gestures override drift on
their channels only.

## 5. State Machine

```mermaid
stateDiagram-v2
    [*] --> Dormant
    Dormant --> Idle: start
    Idle --> Listening: visitor engages
    Listening --> Thinking: input received
    Thinking --> Speaking: response ready
    Speaking --> Listening: turn ends
    Speaking --> Interrupted: visitor interrupts
    Interrupted --> Listening: stop confirmed
    Listening --> Guiding: navigation request
    Guiding --> Listening: scene reached
    Thinking --> Error: failure
    Error --> Idle: recover / fallback
    Idle --> Dormant: close
```

| State | Visual behaviour | Audio |
| --- | --- | --- |
| Dormant | Static rest, low core | None |
| Idle | Breathing, blink, drift | None |
| Listening | Attentive apertures, head tilt | Mic active only after consent |
| Thinking | Narrowed apertures, compressed shells, slow pulse | Optional soft cue |
| Speaking | Gesture + viseme + emphasis | TTS stream |
| Interrupted | Freeze → settle, apertures widen | Immediate stop |
| Guiding | Sweeping gesture, turn toward target | Optional narration |
| Error | Uneven dim, apologetic posture | Short text notice |

## 6. Transitions

| Transition | Duration | Easing |
| --- | --- | --- |
| Dormant → Idle | 400 ms | `motion-slow` |
| Idle → Listening | 240 ms | `motion-base` |
| Listening → Thinking | 200 ms | `motion-base` |
| Thinking → Speaking | 160 ms | `motion-fast` |
| Speaking → Interrupted | ≤ 80 ms stop, 240 ms settle | `motion-fast` |
| Any → Dormant | 400 ms | `motion-slow` |

Transitions never block input; a new state request during a transition retargets
from the current pose.

## 7. Idle

- Breathing cycle 4–6 s, irregular by ±10%.
- Blink every 2–6 s, with occasional double blink; pauses while speaking less
  than in silence.
- Drift amplitude small; no repeating loop that reads as mechanical.
- Idle intensity drops after 30 s without interaction (energy-aware).

## 8. Gestures

| Gesture | Meaning | Trigger | Length |
| --- | --- | --- | --- |
| Open palm | Offering, welcoming | Greeting | 1.2 s |
| Small circle | Connection, relationship | Explaining a link | 1.5 s |
| Slow sweep | Guiding attention | Navigation cue | 1.8 s |
| Still | Listening | Visitor speaking | Hold |
| Tilt-in | Curiosity | Clarifying question | 0.8 s |
| Soft close | Apology, uncertainty | Refusal or error | 1.0 s |

Gestures run once, return to rest, and never loop. At most one authored gesture
at a time.

## 9. Locomotion

ORIN does not walk. "Locomotion" means:

- Floating to a new position in the stage (≤ 1 m, 1.2 s, eased).
- Turning toward a focused target (≤ 90°, damped).
- Dissolving out of a scene (400 ms) rather than walking off.

In guided navigation, ORIN indicates direction; the camera moves, not the
Character across a world.

## 10. Blink and Breathing Details

- Blink is an aperture scale, not an eyelid mesh.
- Closing 120 ms, opening 160 ms, hold 40 ms.
- Suppressed during a strong emphasis gesture, restored after.
- Breathing modulates outer shell scale and core emissive intensity together.
- Under reduced motion both stop; a static attentive pose remains.

## 11. Speech Integration

- Lip-sync visemes drive aperture shape (see [lip-synchronization](lip-synchronization.md)).
- Core brightness follows a smoothed audio amplitude (fallback when no visemes).
- Gestures are scheduled at sentence boundaries, not mid-word, unless the
  speech engine provides emphasis events.
- The character stops within 100 ms of an interruption request.

## 12. Performance

- Animation update budget ≤ 1.5 ms CPU per frame at `medium`.
- Skinned shells ≤ 24 bones; blendshapes ≤ 16.
- No texture or geometry creation during animation.
- Idle animations pause when off-screen or the tab is hidden.
- LOD2 uses procedural-only animation (no authored clips) in the launcher.

## 13. Reduced Motion

Reduced motion keeps: state changes (pose shifts without interpolation), text,
caption and optional voice. It removes: breathing loop, blink loop, drift,
gesture sweeps and shell rotation. A "play motion once" control is offered for
Visitors who want a single demonstration.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Restless idle | Distraction | Low amplitudes, long periods |
| Gesture repetition | Uncanny | Cooldowns, context weighting |
| Interruption latency | Feels ignored | Stop audio and motion in ≤ 100 ms |
| Animation jank on low tier | Poor experience | Procedural-only LOD2, reduced layers |

## 15. Acceptance Criteria

- [ ] The state machine covers every documented state and transition.
- [ ] Interruption stops speech and speech-driven motion within 100 ms.
- [ ] Idle, blink and breathing are irregular enough not to read as loops.
- [ ] No gesture implies a capability ORIN lacks.
- [ ] Reduced motion leaves a meaningful static presence.
- [ ] CPU and LOD budgets are verified on the device matrix.

## Related documentation

- [Character design specification](character-design-specification.md)
- [Facial animation](facial-animation.md)
- [Lip-synchronization](lip-synchronization.md)
- [Conversational behaviour](conversational-behaviour.md)
- [Animation system (3D)](../07-three-dimensional-experience/animation-system.md)
- [Motion language](../02-brand-identity/motion-language.md)

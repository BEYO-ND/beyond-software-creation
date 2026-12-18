# Facial Animation

**Status:** Proposed
**Owner:** Character Lead (role) · Rigging
**Audience:** technical animators, 3D engineers, lip-sync engineers
**Last updated:** 2026-12-18
**Related requirements:** REQ-CHR-002, REQ-CHR-005

---

## 1. Purpose

Specifies ORIN's facial rig: the bones and blendshapes that produce aperture
expressions, the viseme set used for speech, gaze behaviour limits, and the
performance envelope.

## 2. Scope

Covers the aperture/eye system, expression shapes and gaze. Speech timing and
phoneme mapping are in [lip-synchronization](lip-synchronization.md); body motion
in [animation specification](animation-specification.md).

## 3. Rig Philosophy

ORIN has no human face. "Facial" animation means the aperture cluster, the
head shell and the core glow. The rig is a hybrid:

- **Bones** for gross placement: head base, two aperture rings, core anchor.
- **Blendshapes** for aperture shape, tilt and intensity.
- **Shader uniforms** for emissive intensity and edge softness.

This keeps the count low and the look stylised.

## 4. Bone Rig

| Bone | Purpose | Range |
| --- | --- | --- |
| `head.base` | Head orientation | ±20° yaw, ±15° pitch |
| `aperture.L`, `aperture.R` | Socket orientation | ±8° each |
| `core.anchor` | Core position and pulse | ±1 cm |
| `shell.outer` | Subtle facial shell response | ±3° |
| `filament.L/R` | Gesture filaments near the head | Limited |

Total facial bones ≤ 7; whole-character bones ≤ 24.

## 5. Blendshape Set

| # | Shape | Function | Range |
| --- | --- | --- | --- |
| 1 | `aperture_open` | Neutral openness | 0–1 |
| 2 | `aperture_wide` | Surprise, emphasis | 0–1 |
| 3 | `aperture_narrow` | Thinking, uncertainty | 0–1 |
| 4 | `aperture_blink` | Closure | 0–1 |
| 5 | `aperture_tilt_up` | Attention, question | −1–1 |
| 6 | `aperture_tilt_down` | Apology, reflection | −1–1 |
| 7 | `aperture_asym` | Curiosity, listening | −1–1 |
| 8 | `core_bright` | Warmth, emphasis | 0–1 |
| 9 | `core_dim` | Uncertainty, pause | 0–1 |
| 10 | `head_tilt` | Listening, curiosity | −1–1 |
| 11 | `shell_gather` | Thinking compression | 0–1 |
| 12 | `shell_open` | Welcome, warmth | 0–1 |
| 13–16 | Reserved | Viseme support / polish | 0–1 |

Shapes are combined with clamped weights; no shape may push the aperture into a
human-eye shape (no sclera, iris or lids).

## 6. Viseme Set (12)

| ID | Mouth/viseme analogue | Aperture expression |
| --- | --- | --- |
| `sil` | Rest/silence | Neutral, soft pulse |
| `PP` | p, b, m | Brief narrow |
| `FF` | f, v | Slight flatten |
| `TH` | th | Small wide |
| `DD` | t, d, n, l | Neutral short |
| `SS` | s, z, sh, ch | Narrow bright |
| `KK` | k, g, ng | Mid open |
| `AA` | a | Wide |
| `EH` | e | Mid |
| `II` | i | Wide flat |
| `OH` | o | Rounded narrow |
| `UU` | u | Small round |

Visemes scale aperture width and core brightness; there is no mouth geometry.
The mapping is intentionally subtle: ORIN is understood through the whole body
and captions, not through mouth reading.

## 7. Gaze

- Head and apertures follow the focused DOM element or the Speaker indicator,
  not the raw pointer.
- Horizontal limit ±15°, vertical ±10°, damped at 6–10 units/s.
- In video-call-like contexts, gaze returns to the camera every few seconds.
- Gaze tracking is disabled under reduced motion, when the Visitor is typing,
  and when the character is not in an active session.
- No gaze tracking of a Visitor's face is performed; "gaze" means ORIN's eyes,
  not the Visitor's.

## 8. Expression Presets

| Preset | Shapes | Use |
| --- | --- | --- |
| `neutral` | open 0.4, core 0.3 | Rest |
| `attentive` | open 0.6, wide 0.2, tilt 0.1 | Listening |
| `curious` | asym 0.4, tilt_up 0.3, head 0.2 | Question |
| `thinking` | narrow 0.5, gather 0.4, dim 0.2 | Processing |
| `warm` | open 0.7, bright 0.5, shell_open 0.3 | Welcome |
| `uncertain` | narrow 0.3, asym 0.2, dim 0.4 | Hedging |
| `apologetic` | tilt_down 0.4, dim 0.3, gather 0.2 | Refusal |

Presets blend; they are not exclusive states.

## 8a. Eyebrow Substitute

ORIN has no eyebrows. The equivalent signal is **aperture tilt plus core
intensity**: a rise of both apertures plus a brightness tick reads as inquiry;
a downward tilt plus dimming reads as apology. This is tested in isolation and
with motion off.

## 9. Performance Envelope

| Metric | Budget |
| --- | --- |
| Facial bones | ≤ 7 |
| Blendshapes | ≤ 16 |
| Facial update CPU | ≤ 0.5 ms per frame |
| Gaze solver | ≤ 0.1 ms per frame |
| Viseme interpolation | 60 Hz, 30 ms smoothing |

No per-frame allocations; shape weights are written directly to the mesh.

## 10. Authoring and Validation

- Blendshapes are authored symmetrically unless asymmetry is intentional.
- A shape is valid only if it does not self-intersect at weight 1.0.
- A contact sheet of all presets is rendered for review.
- Reduced-motion and `low` LOD variants are validated separately.
- Viseme shapes are reviewed against the sample sentences in
  [lip-synchronization](lip-synchronization.md).

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Aperture reads as a human eye | Uncanny | No sclera/lids, stylised lens shape |
| Too many blendshapes | Cost and complexity | Cap at 16, reserved slots reviewed |
| Gaze feels stalker-like | Discomfort | Focus-based, limited, disabled when idle |
| Visemes illegible | Lip-sync fails | Captions always; subtle is acceptable |

## 12. Acceptance Criteria

- [ ] Facial bones ≤ 7 and blendshapes ≤ 16.
- [ ] No blendshape produces a human eye or mouth.
- [ ] Gaze stays within documented limits and disables under reduced motion.
- [ ] Presets are distinguishable in a contact-sheet review.
- [ ] CPU budget is verified.
- [ ] Viseme shapes match the shared viseme set exactly.

## Related documentation

- [Character design specification](character-design-specification.md)
- [Animation specification](animation-specification.md)
- [Lip-synchronization](lip-synchronization.md)
- [Voice architecture](voice-architecture.md)

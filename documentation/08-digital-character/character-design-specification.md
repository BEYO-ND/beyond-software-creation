# Character Design Specification

**Status:** Proposed
**Owner:** Character Lead (role) · Art direction
**Audience:** character artists, 3D engineers, designers, animators, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CHR-001, REQ-CHR-002, REQ-BRD-003

---

## 1. Purpose

The complete visual and structural specification of ORIN: silhouette, shape
language, proportions, head and eyes, body, gestures, materials, colour,
lighting, scale, expressions, emotional range and technical construction.

## 2. Scope

Design specification only. Narrative identity is in
[character identity](character-identity.md); motion in
[animation specification](animation-specification.md); facial rig details in
[facial animation](facial-animation.md).

## 3. Design Intent

ORIN should read in one second as: **a calm, intelligent, luminous presence**.
In three seconds: **a layered structure with a warm centre**. In ten seconds:
**something that responds to me**. It is stylised and abstract, never
photoreal, never a mascot.

## 4. Silhouette

- Overall: a vertically balanced, humanoid-but-abstract form, wider at the
  shoulder region, tapering gently toward a floating base.
- Readability: recognisable at 64 px in a launcher and at full stage scale.
- Asymmetry: one outer shell offset by a few degrees, giving life without
  looking broken.
- Negative space: the lattice must let the background through; it is not a
  solid statue.
- No legs or feet; ORIN floats, with a soft light pool beneath at `high`+.

## 5. Shape Language

| Primitive | Meaning | Use |
| --- | --- | --- |
| Icosahedron / dodecahedron | Intelligence, structure | Shell bases |
| Rounded triangle | Direction, attention | Apertures, shoulder facets |
| Circle / ring | Continuity, connection | Core halo, orbit filaments |
| Thin line | Precision | Lattice edges, particle trails |
| Soft glow gradient | Warmth | Core, eye apertures |

No sharp spikes, no blades, no aggressive angles. Facets are softened by
bevels and translucent shading.

## 6. Proportions

| Region | Share of height | Notes |
| --- | --- | --- |
| Aperture/head cluster | ~18% | Upper fifth |
| Shoulder/torso shell | ~45% | Widest point at ~65% height |
| Lower lattice | ~25% | Tapering, open |
| Base glow | ~12% | Non-solid, light pool |

Total stage height ≈ 1.6 m in human-scale context; the character scales to the
stage and to launcher sizes. Proportions are symbolic, not anatomical.

## 7. Head and Face

- The "head" is an aperture cluster: a ring of light-forming eyes set in a
  frosted shell cap, not a face with skin.
- No mouth is drawn; speech is expressed through the core's pulse, aperture
  motion and gesture.
- The head tilts naturally (≤ 12°) when listening, faces the Visitor by default
  with restrained parallax, and never bobs mechanically.

## 8. Eyes

Two primary apertures, optionally a third smaller light point for emphasis:

- Formed by concentrated emissive light within a translucent socket ring.
- Shape: soft lens / rounded triangle, wider than tall.
- Blink: aperture narrows to a line over 120 ms, opens over 160 ms, irregular
  intervals 2–6 s; gaze limited to ±15° horizontal and ±10° vertical, damped.
- Under reduced motion: fixed gaze, no blink loop.
- No white sclera, no iris texture, no eyelashes.

## 9. Body and Hands

- Torso: three nested shells with visible edge lattice; the warm core sits
  behind the sternum region.
- "Hands" are filament clusters that condense into a loose gesture shape; they
  are not articulated fingers and never grasp physical objects.
- Gesture vocabulary: open palm (offering), small circle (connection), slow
  sweep (guiding), still (listening).
- Arms are suggested, not modelled as limbs; they extend as lattices when
  gesturing and dissolve back into the shell.

## 10. Materials

| Material | Properties | Use |
| --- | --- | --- |
| Prismatic glass | Transmission, low roughness, faint spectral shift | Outer shell |
| Frosted translucency | Higher roughness, soft edge glow | Inner shells, head cap |
| Emissive core | Warm white-cyan, bloom at `medium`+ | Core and eye apertures |
| Particle filament | Additive, soft sprite, low opacity | Detail and gestures |

Material rules: at most one transmissive layer per view at `medium`; pre-baked
opacity at `low`; the core is never fully occluded.

## 11. Colour

Provisional, pending the official logo: void near-black background, cool glass
shells with cyan edges (`signal-300/400`), a warm white-cyan core, and a violet
undertone in shadow (`orbit-400`). No colour value is official; final values
follow the logo ([colour system](../02-brand-identity/colour-system.md)).

## 12. Lighting

- Key: soft frontal light to reveal the lattice.
- Rim: cyan accent from behind-left, violet undertone behind-right.
- Core: self-emissive, the warmest element; maximum two dynamic lights plus
  ambient, consistent with the 3D environment rules.
- ORIN is never lit so brightly that the eye apertures lose contrast.

## 13. Scale and Placement

| Context | Height on screen | Detail |
| --- | --- | --- |
| Launcher | 40–64 px | LOD2, no particles |
| Inline card | 120–200 px | LOD1 |
| Character Stage | 40–70% viewport height | LOD0 |
| Mobile stage | 30–50% viewport height | LOD1 |

## 14. Expressions and Emotional Range

Expression channels: aperture width, aperture tilt, core brightness, shell
separation, head tilt, gesture. The range is intentionally bounded:

| Expression | Apertures | Core | Shells |
| --- | --- | --- | --- |
| Neutral | Relaxed lens | Steady | Resting |
| Attentive | Slightly wider, forward | Slightly brighter | Slight gather |
| Curious | One aperture wider, head tilt | Pulse | One shell rotates |
| Thinking | Narrowed, slow drift | Dimmer pulse | Compressed |
| Warm | Soft wide, lowered | Warm glow | Opened |
| Uncertain / apologetic | Narrow and uneven, or lowered | Flicker once, or soft dim | Held still |

Not supported: anger, contempt, fear displays, romantic affection, photoreal
micro-expressions.

## 15. Boundaries

- No weapon, no armour, no military cues.
- No gendered body markers, clothing or makeup.
- No childlike proportions, toys or cute animal features.
- No human face, skin, hair or hands with fingerprints; emotions are never
  asserted as certainties – the core is a metaphor, not a heart.

## 16. Technical Construction

| Aspect | Specification |
| --- | --- |
| Shells and lattice | 5 nested meshes (2 transmissive, 3 frosted); 3 orbital edge rings |
| Geometry | ≤ 60k triangles, ≤ 8 draw calls, ≤ 5 materials at LOD0 |
| Particles | 2k `low`, 6k `medium`, 12k `high`, 24k `ultra` |
| Rig | ≤ 24 bones; ≤ 16 blendshapes |
| Memory and CPU | ≤ 24 MB texture memory at `medium`; ≤ 1.5 ms animation update |

LODs: LOD0 full, LOD1 ~50%, LOD2 ~20% (launcher). Particle count and bloom are
the first things reduced on lower tiers.

## 17. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Lattice reads as noise at small sizes | Unrecognisable | LOD simplification, silhouette tests |
| Transmission cost on mobile | Jank | One transmissive layer, baked fallback |
| Expressions feel creepy | Trust loss | Bounded ranges, stylisation, user testing |
| Palette conflicts with final logo | Rework | Token-based colour, provisional values |

## 18. Acceptance Criteria

- [ ] Silhouette is recognisable at 64 px and at stage scale.
- [ ] No prohibited features appear in any render.
- [ ] Material and draw-call budgets are met at every LOD.
- [ ] Expressions stay within the documented range.
- [ ] Colours consume tokens; design review against brand attributes is recorded.

## Related documentation

- [Character concept](character-concept.md)
- [Character identity](character-identity.md)
- [Facial animation](facial-animation.md)
- [Animation specification](animation-specification.md)
- [Asset pipeline](../07-three-dimensional-experience/asset-pipeline.md)
- [Visual language](../02-brand-identity/visual-language.md)
- [Colour system](../02-brand-identity/colour-system.md)

# Motion Language

**Status:** Proposed
**Last updated:** 2026-12-18
**Related requirements:** REQ-DS-004, REQ-A11Y-004

---

## 1. Purpose

Motion is how BEYO.ND expresses dimension, intelligence and craft. This
document defines principles, tokens, choreography and accessibility limits for
UI, 3D and the Character.

## 2. Principles

1. **Reveal structure.** Motion should show how something is built or connected
   (layers separating, nodes linking), not merely decorate.
2. **Weight over speed.** Slow, confident easing; nothing bounces like a toy.
3. **One idea at a time.** Avoid competing animations.
4. **Respond, don't perform.** Micro-interactions are subtle and immediate.
5. **Respect agency.** Reduced motion, pause, skip and close are always
   available.
6. **Performance is motion.** If it drops frames, it is the wrong motion.

## 3. Motion tokens

| Token | Duration | Easing | Use |
| --- | --- | --- | --- |
| `motion-instant` | 80 ms | linear | State feedback |
| `motion-fast` | 160 ms | `cubic-bezier(0.2, 0, 0, 1)` | Hover, press |
| `motion-base` | 240 ms | `cubic-bezier(0.2, 0, 0, 1)` | Standard transitions |
| `motion-slow` | 400 ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Panels, reveals |
| `motion-cinematic` | 800–1200 ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Scene transitions |
| `motion-ambient` | 6–20 s | sinusoidal | Idle 3D drift |

Rules: entrance ≤ 500 ms for content; never block interaction during
animation; no infinite animation near reading text.

## 4. Choreography

- **Page transition:** content fades/rises 8 px; 3D canvas cross-fades; total ≤
  600 ms; scroll position restored.
- **Scene entry:** environment fades in, focal object settles, UI chrome last.
- **Stagger:** 40–60 ms between sibling elements, maximum 6 items.
- **Hover:** 160 ms; scale ≤ 1.02; no layout shift.
- **Focus:** instant ring, optional 160 ms halo.
- **Loading:** progress with a meaningful label; skeleton shapes match final
  layout; no spinner-only screens.
- **Scroll:** parallax ≤ 8% and disabled under reduced motion; no scroll-jacking.

## 5. 3D motion

- Camera moves are eased and interruptible; never induce motion sickness.
- Default camera transition 1.2 s; user-controlled orbit has no forced motion.
- Object idle motion amplitude is small (breathing, drift).
- Avoid rapid depth-of-field shifts and FOV changes.
- Provide a "static scene" option with reduced motion.

## 6. Character motion

- Idle: subtle breathing, blinking at human-like intervals (2–6 s, irregular).
- Gestures: purposeful, tied to speech meaning.
- Lip-sync: viseme-driven, with amplitude fallback.
- Turn-taking: character stops speaking immediately when the visitor interrupts.
- Emotional range is bounded (see [character specification](../08-digital-character/character-design-specification.md)).
- No uncanny hyper-realistic facial motion; stylization is the brand.

## 7. Reduced motion

When `prefers-reduced-motion: reduce`:

- Disable parallax, auto-playing ambient motion and camera flights.
- Replace transitions with instant or short fades (≤ 150 ms).
- 3D scenes render static or on-demand only.
- Character does not animate beyond a static state; voice still optionally
  available with text transcript.
- Provide an in-site preference toggle independent of OS settings.

## 8. Performance

- Animate `transform` and `opacity` where possible.
- 3D animations run in the render loop, not the DOM.
- Pause off-screen and background-tab animations.
- Target 60 fps, minimum 30 fps on low-tier devices; degrade motion before
  degrading content.

## 9. Acceptance criteria

- [ ] Motion tokens implemented in the design system.
- [ ] Reduced-motion mode passes an audit on every template.
- [ ] No animation blocks content or interaction.
- [ ] 3D transitions tested for motion sickness with users.

## Related documents

- [Animation guidelines](../06-design-system/animation-guidelines.md)
- [Animation system (3D)](../07-three-dimensional-experience/animation-system.md)
- [Character animation](../08-digital-character/animation-specification.md)
- [Accessibility standards](../19-performance-and-accessibility/accessibility-standards.md)

# Animation Guidelines
**Status:** Proposed
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, 3D, character, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-DS-004, REQ-A11Y-004, REQ-3D-004, REQ-CHR-006

---

## 1. Purpose
Turns the [motion language](../02-brand-identity/motion-language.md) into implementable rules for interface, 3D and Character motion: tokens, choreography, coordination, reduced-motion behaviour and performance limits.

## 2. Scope
Covers UI transitions, scene transitions and Character idle/gesture coordination. It does not specify 3D asset animation clips (see the 3D animation system) or voice timing (see the Character voice architecture).

## 3. Principles
1. **Reveal structure** – motion shows how something is built or connected.
2. **Weight over speed** – slow, confident easing; nothing bounces like a toy.
3. **One idea at a time** – no competing animations.
4. **Respond, don't perform** – micro-interactions are subtle and immediate.
5. **Respect agency** – pause, skip, close and reduced motion are always available.
6. **Performance is motion** – if it drops frames, it is the wrong motion.

## 4. Motion tokens
| Token | Duration | Easing | Use |
| --- | --- | --- | --- |
| `motion-instant` | 80 ms | linear | State feedback, reduced-motion replacement |
| `motion-fast` | 160 ms | `cubic-bezier(0.2, 0, 0, 1)` | Hover, press, focus halo |
| `motion-base` | 240 ms | `cubic-bezier(0.2, 0, 0, 1)` | Standard transitions, accordions |
| `motion-slow` | 400 ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Panels, reveals |
| `motion-cinematic` | 800–1200 ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Scene transitions only |
| `motion-ambient` | 6–20 s | sinusoidal | Idle 3D drift |

Entrance motion for content is ≤ 500 ms. Nothing blocks interaction while animating. Infinite animation is prohibited near reading text.

## 5. Choreography
| Moment | Rule |
| --- | --- |
| Page transition | Content fades and rises 8 px; canvas cross-fades; total ≤ 600 ms; scroll restored |
| Scene entry | Environment fades in, focal object settles, DOM chrome last |
| Stagger | 40–60 ms between siblings, maximum 6 items |
| Hover | 160 ms; scale ≤ 1.02; no layout shift |
| Focus | Ring appears instantly; optional 160 ms halo |
| Loading | Meaningful label and layout-matching skeleton; no spinner-only screen |
| Scroll reveal | Only when it explains structure; parallax ≤ 8%; no scroll-jacking |
| Exit | Faster than entry (≤ 200 ms) so dismissal feels immediate |

## 6. Component patterns
| Component | Enter | Exit | Notes |
| --- | --- | --- | --- |
| Button | Press scale 0.98, 80 ms | Release 160 ms | No ripple |
| Accordion | Height + opacity 240 ms | 160 ms | Content focusable only when open |
| Dialog | Scrim fade 160 ms, panel rise 240 ms | 160 ms | Focus moves after opening |
| Drawer | Slide 240 ms | 200 ms | Reduced motion: cross-fade |
| Toast | Rise 240 ms | Fade 160 ms | Pause timer on hover/focus |
| Mode switch | Cross-fade 300–500 ms | – | Context preserved; ≤ 100 ms reduced motion |
| Page section | Fade/rise 400 ms, once | – | Never re-trigger on scroll-up |

## 7. 3D coordination
- HTML content and fallback render before any scene animation begins.
- Camera moves are eased, interruptible and skippable with Escape; default transition 1.2 s.
- Avoid rapid depth-of-field or FOV changes; they cause motion sickness.
- Object idle motion is small (breathing, drift) and pauses off-screen and in background tabs.
- UI chrome is DOM and animates independently of the render loop.
- When frame rate drops below 30 fps, reduce effects and motion amplitude before reducing content.

## 8. Character coordination
- Idle: subtle breathing; blinking at irregular 2–6 s intervals.
- Gestures are purposeful and tied to speech meaning; no random gesturing.
- Lip-sync uses visemes when available, amplitude fallback otherwise; no lip-sync when muted.
- Speech stops immediately on interruption; the Character yields to the visitor.
- Emotional range is bounded; no hyper-realistic facial motion.
- Character motion never moves the page camera without a visitor action.

## 9. Reduced motion
When `prefers-reduced-motion: reduce` or the in-site toggle is on:

- Parallax, ambient drift, camera flights and auto-playing reveals are disabled.
- Transitions become instant or fades ≤ 150 ms.
- 3D renders a static scene or on-demand frames only.
- The Character stays static; voice and text remain optionally available with transcript.
- Loading indicators use text or a non-spinning progress pattern.
- The preference is honoured on first paint, not after hydration.

An in-site control must exist because OS settings are not always available or desired.

## 10. Performance
- Animate `transform` and `opacity`; never animate width, height, top or left for layout-critical motion.
- Use `will-change` only during the animation and remove it afterwards.
- Pause animations when off-screen (`IntersectionObserver`) or in a hidden tab.
- Budget: 60 fps target; 30 fps minimum on low tier; total blocking animation work must not delay INP beyond 200 ms.
- Test on the reference mid-tier mobile device, not only on developer hardware.
- Animation code is tree-shaken; Motion is imported per feature, not globally.

## 11. Do and don't
| Do | Don't |
| --- | --- |
| Use motion to explain a state change | Animate everything on scroll |
| Keep one focal animation per view | Layer camera, Character and page transitions at once |
| Offer skip and reduced motion | Force a cinematic intro before content |
| Match skeleton shape to final layout | Use fake progress bars for AI |
| Exit faster than you enter | Linger after the visitor dismisses |

## 12. Testing
- Visual review at 0.25× speed and in slow-motion capture for choreography.
- Automated checks: no animation under reduced motion beyond fades; no layout shift from animation.
- Manual device tests: iPhone Safari, mid-tier Android Chrome, desktop Firefox with keyboard.
- Motion-sickness review for 3D camera transitions with at least five testers before release.

## 13. Risks and open questions
- Long cinematic transitions may conflict with the performance budget; measure before approval.
- Character gesture quality depends on animation assets that do not exist yet.
- Reduced-motion detection is reliable in modern browsers but the in-site toggle is not yet designed in detail.
- `[OWNER INPUT REQUIRED: brand approval of the motion personality]`.

## 14. Acceptance criteria
- [ ] Motion tokens are implemented and used instead of ad-hoc durations.
- [ ] Reduced-motion mode passes on every template.
- [ ] No animation blocks content or interaction.
- [ ] 3D transitions are tested for motion sickness.
- [ ] No animation causes layout shift or drops below the frame budget on the reference device.

## Related documentation
- [Motion language](../02-brand-identity/motion-language.md)
- [Design tokens](design-tokens.md)
- [Components](components.md)
- [Design system overview](design-system-overview.md)
- [Dark environment](dark-environment.md)
- [Light environment](light-environment.md)
- [Responsive design](responsive-design.md)
- [Interaction design](../05-user-experience/interaction-design.md)
- [Accessibility experience](../05-user-experience/accessibility-experience.md)

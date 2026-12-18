# 3D Vision

**Status:** Proposed
**Owner:** 3D Experience Lead (role)
**Audience:** product, design, 3D engineering, content, accessibility review
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-001, REQ-3D-002, REQ-3D-003, REQ-UX-001, REQ-A11Y-003

---

## 1. Purpose

This document states why BEYO.ND invests in three-dimensional experiences at
all, what the 3D Universe is meant to make a Visitor feel and understand, and
which principles constrain every scene. It is the north star for the ten
sibling 3D specifications. No 3D implementation exists yet; this is a
specification for a future phase.

## 2. Scope

In scope: the vision, experience principles, scene inventory summary, fallback
philosophy and success signals for the 3D Universe.

Out of scope: rendering details ([rendering strategy](rendering-strategy.md)),
scene composition ([3D environments](3d-environments.md)), the Character's
appearance ([character concept](../08-digital-character/character-concept.md)),
and the AI laboratory logic.

## 3. The Idea: An Engineering Universe, Not a Homepage Animation

BEYO.ND's brand philosophy is "BEYOND DIMENSIONS": thinking past conventional
boundaries and connecting engineering disciplines. The Universe expresses that
idea literally but legibly. A Visitor enters a navigable space where
capabilities, systems, research and products are nodes in one connected
structure. Moving through it reveals how things relate, not merely that they
exist.

The Universe is therefore:

- **Meaningful** – every scene teaches something the HTML pages also state.
- **Optional** – the conventional site is complete without it.
- **Calm** – slow, weighty motion; no spectacle for its own sake.
- **Honest** – no fabricated products, clients or results appear in space.

## 4. Visitor Value

| Visitor need | How the Universe responds |
| --- | --- |
| Understand what BEYO.ND does | Capability Universe clusters divisions and capabilities |
| See how disciplines connect | Systems Thinking shows dependencies and flows |
| Judge credibility | Research Lab labels maturity honestly |
| Explore offerings | Product Gallery presents lifecycle status transparently |
| Meet the character | Character Stage offers an opt-in presence |
| Feel the brand | Consistent materials, light and motion across scenes |

## 5. Experience Principles

1. **Content first, immersion second.** Essential information is server-rendered
   HTML; 3D enhances it ([architecture overview](../15-technical-architecture/architecture-overview.md)).
2. **One idea per scene.** Each scene answers one visitor question.
3. **Never trap.** Escape, close, back and standard navigation always work.
4. **Never force.** No auto-start, no auto-voice, no scroll-jacking.
5. **Motion with meaning.** Motion reveals structure, following the
   [motion language](../02-brand-identity/motion-language.md).
6. **Performance is part of the design.** A scene that drops frames is a
   failed scene ([performance strategy](performance-strategy.md)).
7. **Equivalent information without 3D.** Every scene has an HTML mirror
   ([accessibility fallbacks](accessibility-fallbacks.md)).
8. **Same truth everywhere.** Scene content comes from the same CMS records as
   the HTML pages.

## 6. The Six Scenes

| # | Scene | ID | One-line purpose |
| --- | --- | --- | --- |
| 1 | Entry / Hub | `hub` | Orient the Visitor and offer paths |
| 2 | Capability Universe | `capability-universe` | Show divisions and capabilities as a connected field |
| 3 | Systems Thinking | `systems-thinking` | Demonstrate how system parts interact |
| 4 | Research Lab | `research-lab` | Present research with honest maturity labels |
| 5 | Product Gallery | `product-gallery` | Exhibit products and projects with status |
| 6 | Character Stage | `character-stage` | Host ORIN, opt-in only |

Detailed specifications live in [3D environments](3d-environments.md).

## 7. What 3D Is Not

- Not a replacement for navigation, text or SEO content.
- Not a game with scores, conflict or weapons.
- Not a metaverse, social space or virtual office.
- Not a photoreal simulation of people or premises BEYO.ND does not have.
- Not an AI-generated environment that changes unpredictably between visits.

## 8. Relationship to the Brand

The visual language is "Structured Light": luminous cores, precise geometry,
layered transparency and deep space ([visual language](../02-brand-identity/visual-language.md)).
The Universe uses the same three motifs: the **Node** (connection), the
**Lattice** (legible complexity) and the **Aperture** (transition between
dimensions). The provisional palette is void, luminous cyan/teal and a violet
undertone, pending the official logo
([colour system](../02-brand-identity/colour-system.md)).

## 9. Fallback Philosophy

Every scene degrades through the same ladder:

1. Full 3D at the Visitor's quality tier.
2. Reduced-motion or static 3D (no camera flights, no ambient motion).
3. Static poster image with the scene's key content.
4. Pure HTML mirror with the same information and links.

The Visitor never loses information when 3D is unavailable. The ladder is
implemented once, centrally, not per scene.

## 10. Success Signals

These are evaluation intentions, not measured results:

| Signal | How it would be judged |
| --- | --- |
| Comprehension | Visitors can explain a capability's context after exploring |
| Optionality | Most sessions still reach core content without entering 3D |
| Performance | Tier targets met on the documented device matrix |
| Accessibility | Zero information loss with 3D disabled |
| Restraint | No scene auto-plays audio or traps focus |

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| 3D distract from the message | Confusion | One idea per scene; HTML mirrors |
| Device fragmentation | Broken experiences | Capability detection and tiers ([device adaptation](device-adaptation.md)) |
| Asset weight | Slow loads | LOD, compression and budgets ([asset pipeline](asset-pipeline.md)) |
| Motion sickness | Abandonment | Reduced motion, short eased camera moves |
| Scope creep into a game | Cost | Explicit "what 3D is not" boundary |

## 12. Acceptance Criteria

- [ ] Each of the six scenes names the visitor question it answers.
- [ ] Every scene has a documented HTML mirror.
- [ ] No scene depends on audio, voice or AI to be understood.
- [ ] The vision is consistent with ADR-003 and the brand documents.
- [ ] Performance and accessibility owners approve the principles.

## Related documentation

- [3D universe architecture](3d-universe-architecture.md)
- [3D environments](3d-environments.md)
- [Accessibility fallbacks](accessibility-fallbacks.md)
- [Rendering strategy](rendering-strategy.md)
- [ADR-003: 3D rendering](../15-technical-architecture/architecture-decision-records/ADR-003-3d-rendering.md)
- [Visual language](../02-brand-identity/visual-language.md)
- [Motion language](../02-brand-identity/motion-language.md)

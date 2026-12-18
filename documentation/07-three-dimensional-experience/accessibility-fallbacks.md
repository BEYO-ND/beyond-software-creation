# Accessibility Fallbacks

**Status:** Proposed
**Owner:** Accessibility lead · 3D Experience Lead (role)
**Audience:** designers, 3D engineers, frontend engineers, QA, content
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-005, REQ-A11Y-001, REQ-A11Y-002, REQ-A11Y-003, REQ-A11Y-004

---

## 1. Purpose

Guarantees that the 3D Universe never becomes a barrier. Every scene has an
equivalent HTML experience, a screen-reader bridge, a keyboard path, reduced
motion support and a poster. This document defines those layers and how they
stay in sync with the 3D content.

## 2. Scope

Covers 3D-specific accessibility. General accessibility requirements are in
[MASTER_REQUIREMENTS](../MASTER_REQUIREMENTS.md) (REQ-A11Y) and the
[accessibility experience](../05-user-experience/accessibility-experience.md).

## 3. Position: Progressive Enhancement

The canvas is an enhancement layer over a complete document. The HTML version
is not a consolation prize: it contains the same information, the same links and
the same actions, in a well-structured reading order. Nothing is "3D only".

## 4. The Four Equivalent Paths

| Path | Who it serves | What it provides |
| --- | --- | --- |
| Immersive 3D | Pointer/touch visitors who opt in | Spatial exploration |
| Static 3D | Reduced-motion visitors | One stable frame, same labels |
| Poster | Unsupported or low-power devices | Image + scene summary |
| HTML mirror | Everyone, always | Full content, links and controls |

## 5. DOM Mirror

Each scene renders a hidden-until-needed semantic mirror:

- A heading for the scene, followed by a short description.
- A list of nodes with name, type, status and a link.
- The same filters and actions as the canvas, as native form controls.
- A "View in full 3D" button for visitors who want to opt in.

Rules: the mirror is server-rendered where possible, is not `display:none` for
screen readers (use visually-hidden or an explicit toggle pattern), and stays in
the accessibility tree when the canvas is present. Duplicate content is
prevented with `aria-hidden` on the canvas wrapper, not by hiding the mirror.

**Focus rule.** While the canvas wrapper is `aria-hidden="true"`, it contains no
focusable elements (`tabindex="-1"` or `inert`). The "View in full 3D" button is
the only entry point. After activation the canvas becomes an interactive region
with an accessible name and instructions; `Esc` exits and returns focus to the
button.

## 6. Screen-Reader Bridge

| Event | Announcement |
| --- | --- |
| Scene ready | "3D scene ready: Capability Universe. HTML version available." |
| Focus change | "Focused: [name], [type]. [Short description]." |
| Selection | "Opened details for [name]." |
| Quality fallback | "3D switched to static image to keep the page responsive." |
| Error | "3D unavailable. The HTML version is still available." |
| Character state | "ORIN is listening / speaking / paused." (polite) |

The bridge uses one polite live region per page and a single assertive region
only for errors. Announcements are debounced (≥ 500 ms) to avoid chatter.
Rapid camera movements announce nothing.

## 7. Keyboard Alternative

- By default `Tab` moves through the mirror controls; the canvas is not a tab
  stop while it is `aria-hidden`.
- The "View in full 3D" button enters the interactive canvas region with
  instructions; `Esc` exits and returns focus to the button.
- Arrow keys orbit only in interactive 3D mode; `Enter`/`Space` select; `Esc`
  closes panels then exits.
- A visible focus ring is always present.
- A "Skip 3D" link appears first in the canvas region.

## 8. Reduced Motion

- Follows `prefers-reduced-motion` and the in-site toggle.
- Disables ambient loops, camera flights, aperture transitions and character
  idle animation.
- Keeps state changes visible through outline, label and colour.
- Offers a "Play motion once" action for visitors who want a single transition.

## 9. Captions and Transcripts

- Any character or scene audio has synchronised captions.
- The conversation panel provides a full transcript, copyable and readable at
  the Visitor's pace.
- Captions are available in English and Sinhala when the content is bilingual,
  with honest labelling when one language is machine-drafted.

## 10. Colour, Contrast and Legibility

- In-scene labels are DOM text or high-contrast SDF text; never rely on glow.
- Focus and selection use shape plus text, not colour alone.
- 3D materials meet non-text contrast for interactive outlines (≥ 3:1 against
  adjacent tones) where they carry meaning.
- The poster includes a text alternative.

## 11. Audio

- No audio autoplays.
- Volume is controlled by the system and in-site mute.
- Sound cues are never the only signal; visual equivalents exist.

## 12. Testing

| Test | Method | Frequency |
| --- | --- | --- |
| Automated WCAG checks | axe (where available) | CI on every PR |
| Keyboard-only walkthrough | Manual | Each scene change |
| Screen reader | VoiceOver + one Windows reader | Each release |
| Reduced motion audit | Manual with OS setting | Each release |
| Contrast | Design tool + spot checks in scene | Each release |
| Low-vision zoom 200/400% | Manual | Each release |
| Sinhala screen-reader reading | Native reviewer | Before Sinhala launch |

`[RESEARCH REQUIRED: Sinhala screen-reader testing on mobile]`

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Mirror drifts from scene content | Wrong information | Generated from the same config |
| Announcement overload | Unusable with reader | Debounce, single polite region |
| Canvas swallows focus | Keyboard trap | Canvas not tabbable while `aria-hidden`; Esc exits 3D mode |
| Reduced motion forgotten in shaders | Discomfort | Central motion state, audit |

## 14. Acceptance Criteria

- [ ] All content and actions are available with 3D disabled.
- [ ] Canvas wrapper is not focusable while `aria-hidden`; 3D entry and exit are keyboard operable.
- [ ] Screen-reader announcements cover ready, focus, select, fallback, error.
- [ ] Reduced motion removes all non-essential animation.
- [ ] Every audio element has captions and a transcript.
- [ ] Keyboard-only walkthrough passes for all six scenes.
- [ ] Sinhala accessibility is reviewed by a native speaker before launch.

## Related documentation

- [3D vision](3d-vision.md)
- [Spatial navigation](spatial-navigation.md)
- [Interaction specifications](interaction-specifications.md)
- [Device adaptation](device-adaptation.md)
- [Character privacy and controls](../08-digital-character/privacy-and-controls.md)
- [Accessibility experience](../05-user-experience/accessibility-experience.md)
- [MASTER_REQUIREMENTS](../MASTER_REQUIREMENTS.md)

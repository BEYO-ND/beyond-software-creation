# Interaction Design

**Status:** Proposed
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, 3D, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-UX-002, REQ-UX-003, REQ-UX-004, REQ-3D-004, REQ-CHR-006

---

## 1. Purpose and scope

Defines how the interface behaves: navigation, transitions, 3D and Character controls, forms, feedback, states and interruption rules. Visual tokens belong to the design system; scene art direction belongs to the 3D documents.

## 2. Principles

1. **Predictable and reversible:** the same control behaves the same way, and every action can be undone, exited or dismissed.
2. **Legible and patient:** state changes are visible and announced, nothing moves without the visitor's action, and the system says what it is doing – including when AI is involved.

## 3. Navigation

| Element | Behaviour | Keyboard | Mobile |
| --- | --- | --- | --- |
| Header | Persistent, compact on scroll | Skip link → logo → nav → mode → language → CTA | Condensed with menu button |
| Primary nav | Max 7 items, overflow to "More" | Arrow keys, Escape closes | Full-screen drawer, focus trapped |
| Breadcrumbs / footer | Hierarchy; map, legal, language, contact | Standard links | Truncated; accordion groups |
| Mode switch | Standard / Guided / Immersive | State announced | Visible, never buried |

No hover-only navigation, no auto-opening menus, `aria-current` on the current page, and a visible skip-to-content link.

## 4. Transitions

| Transition | Duration (proposed) | Reduced motion | Rule |
| --- | --- | --- | --- |
| Page change | 200–350 ms fade | Instant | Content never waits |
| Mode switch | 300–500 ms | Cross-fade ≤ 100 ms | Context preserved |
| 3D camera move | 400–900 ms | Static jump | Skippable with Escape |
| Character / modal | 150–300 ms | Instant | Only after action; focus managed |

Transitions never delay first meaningful content and are always interruptible.

## 5. 3D controls

| Action | Pointer | Touch | Keyboard |
| --- | --- | --- | --- |
| Orbit / look | Drag | One-finger drag | Arrow keys |
| Zoom | Scroll / pinch | Pinch | `+` / `-` |
| Select / move node | Click node or minimap | Tap | Enter, Tab or arrows |
| Exit / reset / help | Buttons | Buttons | Escape, `R`, `?` |

The canvas never traps focus and Escape always exits. A visible controls help panel exists; motion-sensitive users get a static scene with the same nodes; selection is announced in the DOM, not by colour alone; touch targets are ≥ 44 × 44 px.

## 6. Character controls

The Character is ORIN (working name; pending clearance). Controls appear only when it is active.

| Control | Behaviour | Default |
| --- | --- | --- |
| Start / pause | Begins or pauses the conversation; speech stops immediately | Paused until started |
| Mute / unmute | Audio off; captions and transcript remain | Muted |
| Disable animation | Static pose; text and voice still available | Follows OS reduced-motion |
| Text / voice | Output mode | Text |
| Language | English or Sinhala | Current page language |
| Close / disclosure | Ends the session, restores focus, explains the AI nature | Always available |

It never auto-starts voice, covers critical content or impersonates a human; microphone access needs consent, and every spoken answer has a transcript.

## 7. Forms

1. Progressive disclosure: one topic per step with progress shown.
2. Every field explains why it is needed; required fields are marked in text, not colour alone.
3. Validate on blur; summarise errors at the top on submit, linked to fields.
4. Save and resume with a reference code; drafts expire visibly and data survives errors and timeouts.
5. File upload has a button alternative, type/size rules and a private-storage notice.
6. Success shows a reference number and what happens next.
7. A non-AI, non-JS-dependent path exists for the core enquiry.
8. Bilingual labels and validation preserve the chosen language across steps.

## 8. Feedback

| Type | Pattern | Timing |
| --- | --- | --- |
| Immediate action | Button pressed/busy state | < 100 ms |
| Background task | Inline progress with text | Immediately; cancellable |
| Success / validation | Inline confirmation + reference; field message + summary | On completion / blur |
| AI activity | "Working…" with what it is doing | No fake progress bar |

## 9. State patterns

| State | Example | Behaviour |
| --- | --- | --- |
| Loading | Page, 3D, AI draft | Skeleton or text; cancel after 5 s |
| Empty | No products, no saved enquiries | Explain why; offer a next action |
| Error / limited | Form, API or rate limit | Say what happened, the wait time and an alternative; keep data |
| Partial / offline | Untranslated industry; connection lost | Show language availability; preserve draft |
| Unsupported / degraded | No WebGL; low FPS; AI down | Static fallback; reduce quality; keep task possible |
| Rate-limited / denied | Too many submissions; upload or mic denied | Wait time and alternative; explain how to grant |

## 10. Interruption rules

| Event | May interrupt? | Rule |
| --- | --- | --- |
| Character speech | No | Yields to user input immediately |
| AI streaming | Yes, user-cancellable | Stop button always available |
| Autoplay media / marketing | Never | Explicit play only; no newsletter modal mid-form |
| Consent prompt | Yes, once | Blocks only the dependent feature |
| Session timeout | Yes | Warn 60 s before, allow extension |

## 11. Focus management

Route changes move focus to the H1 or main landmark. Modals and the Character overlay trap focus while open and restore it on close. The 3D canvas is not a tab stop while the DOM mirror is shown; "View in full 3D" enters it and Escape exits. Live regions announce mode, language and submission changes. No `tabindex` above 0.

## 12. Risks and open questions

- 3D keyboard patterns need prototyping and testing.
- Form length versus completion rate is unknown; Sinhala validation copy needs native review.

## 13. Acceptance criteria

- [ ] Every control is operable by keyboard, pointer and touch.
- [ ] Escape exits every overlay and immersive context.
- [ ] Forms preserve data on error and timeout.
- [ ] Every state in section 9 has a designed message.

## Related documentation

- [UX strategy](ux-strategy.md)
- [User journeys](user-journeys.md)
- [Responsive behaviour](responsive-behaviour.md)
- [Accessibility experience](accessibility-experience.md)
- [Wireframe specifications](wireframe-specifications.md)
- [Motion language](../02-brand-identity/motion-language.md)

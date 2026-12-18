# Accessibility Experience

**Status:** Proposed · WCAG 2.2 AA is the target, not a current certification
**Owner:** Design lead `[OWNER INPUT REQUIRED]` · accessibility reviewer `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, QA, product
**Last updated:** 2026-12-18
**Related requirements:** REQ-A11Y-001 … REQ-A11Y-005, REQ-UX-006, REQ-3D-005

---

## 1. Purpose

Defines the inclusive experience BEYO.ND intends to deliver: how assistive technology users encounter the site, how 3D and voice degrade, how Sinhala is made accessible and how accessibility is verified before release.

## 2. Scope

Covers the experience layer of accessibility. Technical standards and test processes are shared with [`../19-performance-and-accessibility/accessibility-standards.md`](../19-performance-and-accessibility/accessibility-standards.md). No legal compliance is claimed until an independent audit validates it.

## 3. Commitment

- WCAG 2.2 Level AA is the minimum quality bar for the entire experience, including 3D entry points, the Character and forms.
- Accessibility is part of the brand, not a separate mode.
- Disabled users are involved in testing, not only automated tools.
- Known limitations are published honestly on the Accessibility statement page.

## 4. Inclusive design principles

1. **Equivalent, not identical.** The fallback carries the same information.
2. **Preference over detection.** Detect, but always let the visitor override.
3. **No single sense required.** Content is not conveyed by sound, colour or motion alone.
4. **Bilingual and accessible together.** Sinhala accessibility is not deferred.
5. **Time is forgiving.** Timeouts warn and extend.
6. **Errors are helpful.** Say what happened, where, and how to fix it.

## 5. Assistive technology scenarios

| Scenario | User | Expected experience | Design implication |
| --- | --- | --- | --- |
| Browse with screen reader | Blind visitor | Landmarks, headings, lists, meaningful links | DOM-first; canvas hidden; 3D nodes as a list |
| Navigate by keyboard | Motor disability | Every action reachable with visible focus | No traps; Escape exits overlays |
| Reduced motion | Vestibular sensitivity | No camera sweeps or parallax | Static scene; cross-fade only |
| Read Sinhala with AT | Sinhala speaker | Correct language and pronunciation | `lang="si"`; tested fonts and SR support |
| Watch/listen to Character | Deaf or hard of hearing | Captions and transcript | Every spoken answer has text |
| Use forms with AT | Any | Labels, errors, references announced | Semantic fields, live regions |

## 6. 3D fallback UX

1. The HTML fallback renders first and stays in the document.
2. The visitor chooses 3D, or is shown a static labelled scene when incapable
   or unwilling.
3. The canvas has an accessible name, description and instructions; 3D nodes
   are mirrored in a navigable list with the same links.
4. A visible "3D controls" help and "Exit to standard view" button exist.
5. Loading shows progress; on error the fallback returns with a message. No
   information exists only inside the canvas; reduced motion shows a still.

## 7. Voice alternatives

- Text input and output are always available.
- Voice is opt-in, never auto-starts and can be muted mid-sentence.
- Every spoken answer has a visible transcript.
- No visitor audio is retained by default. `[OWNER INPUT REQUIRED: voice retention policy]`

## 8. Captions and transcripts

| Media | Requirement |
| --- | --- |
| Character speech | Synchronised text + full transcript |
| Video | Human-reviewed captions, transcript, no auto-caption as final |
| Audio-only | Transcript before play |

## 9. Sinhala accessibility

1. Set `lang="si"` on Sinhala blocks and `lang="en"` on English terms; use
   Sinhala-capable fonts with tested fallbacks, never images of Sinhala text.
2. Line height and button sizing accommodate conjuncts and descenders.
3. Screen-reader support varies: test NVDA, VoiceOver and TalkBack and report
   results. `[RESEARCH REQUIRED: Sinhala screen-reader quality]`
4. Forms, errors, acknowledgements and legal notices are translated and
   reviewed; machine translation is never published as final.
5. Numbers, dates and currency formats are localised consistently.

## 10. Focus and forms

Focus: skip link on every page; route changes move focus to the heading or main
landmark; modals, mobile menu and Character overlay trap and restore focus;
Escape closes only the topmost layer; live regions announce language, mode,
errors and submission results; no positive `tabindex`.

Forms: persistent visible labels (not placeholder-only); instructions before
fields; errors linked to fields and summarised with links; `autocomplete` and
`inputmode`; required, optional and privacy purpose stated in text; keyboard file
upload with format/size guidance; draft save, timeout warning and a reference
confirmation.

## 11. Testing

| Level | Method | Gate |
| --- | --- | --- |
| Automated | axe-core in unit/E2E, Lighthouse CI | Zero critical/serious |
| Manual | Keyboard, zoom, reduced motion, reading order | Checklist per release |
| AT matrix | NVDA + Firefox/Chrome, VoiceOver + Safari, TalkBack + Chrome; Sinhala review before locale release | Primary flows pass |
| Manual + 3D | Keyboard, zoom, reduced motion, reading order, fallback parity, canvas escape | Checklist per release |
| User research | Sessions with disabled participants | Before major redesigns |
| Independent audit | Third-party WCAG 2.2 AA audit | Before any compliance claim |

Findings are logged with severity and owner; critical findings block release.

## 12. Risks and open questions

- WCAG 2.2 AA is a target until audited; the site must not claim conformance early.
- No accessibility reviewer is named yet. `[OWNER INPUT REQUIRED]`

## 13. Acceptance criteria

- [ ] Every 3D experience has an equivalent DOM experience.
- [ ] Keyboard-only completion of all primary journeys is verified.
- [ ] Screen-reader testing covers English and Sinhala.
- [ ] Reduced motion, captions and transcripts are present.
- [ ] Forms meet the criteria in section 10.
- [ ] No compliance claim is published before an independent audit.

## Related documentation

- [UX strategy](ux-strategy.md)
- [User personas](user-personas.md)
- [Interaction design](interaction-design.md)
- [Responsive behaviour](responsive-behaviour.md)
- [Accessibility standards](../19-performance-and-accessibility/accessibility-standards.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)

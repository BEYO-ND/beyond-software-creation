# Components

**Status:** Proposed (catalogue complete; none implemented)
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, QA, accessibility, content
**Last updated:** 2026-12-18
**Related requirements:** REQ-DS-002, REQ-A11Y-001, REQ-A11Y-002, REQ-UX-005

---

## 1. Purpose

The component catalogue: what each reusable interface element is for, how it is built, which states exist, and the accessibility, content, token and responsive rules it must satisfy. A component without a complete row here is not ready for a released template.

## 2. Scope

Covers 27 primitives and composed components across nine categories. Page-level patterns (navigation flows, enquiry journeys) are described in [layouts](layouts.md) and [interaction design](../05-user-experience/interaction-design.md). Token values are in [design tokens](design-tokens.md).

## 3. States vocabulary

`default` · `hover` · `focus-visible` · `active` · `disabled` · `loading` · `error` · `selected` · `empty` · `success`. Not every component has every state; the row lists the ones that must be designed. Hover is never the only way to reveal content or state.

## 4. Catalogue

### Layout

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| Container | Constrain and centre content. Anatomy: wrapper with max width and inline padding. | default | Not a landmark; no semantic role. | One container per region; nested containers are not allowed. | `--container-*`, `--space-4…8` | Fluid gutters 16/20/24 px; prose caps at 720 px. |
| Section | Group related content with rhythm. Anatomy: `<section>` with optional heading, eyebrow and actions. | default, muted, raised | Labelled by its heading (`aria-labelledby`) when it is a region. | Every section has one idea and one heading; eyebrow is optional and short. | `--space-16…32`, `--surface-*` | Vertical space halves below `md`; no fixed heights. |

### Navigation

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| Header | Persistent orientation and actions. Anatomy: logo link, nav, mode switch, language switch, CTA, menu button. | default, scrolled, menu-open | `<header>` banner; skip link precedes it; current page uses `aria-current="page"`. | Maximum seven primary items; CTA label verb-first. | `--surface-glass`, `--z-header`, `--border-subtle` | Full nav from `lg`; condensed with menu button below. |
| Mobile drawer | Primary navigation on small screens. Anatomy: scrim, panel, close button, nested groups, pinned CTA. | closed, opening, open, closing | Modal dialog semantics; focus trapped; Escape closes; focus returns to trigger. | Two levels maximum; language switch at top level. | `--overlay-scrim`, `--z-modal`, `--motion-fast` | Full height below `lg`; never covers the close control. |
| Breadcrumbs | Show hierarchy. Anatomy: ordered list of links, current item as text. | default | `<nav aria-label="Breadcrumb">`; current item not a link. | Mirror visible hierarchy; truncate middle items on mobile. | `--text-tertiary`, `--text-body-sm` | Collapse to "Parent / Current" below `sm`. |
| Language switch | Change locale. Anatomy: button or link with language name in its own script (English, සිංහල). | default, current, unavailable | Accessible name states the result; `hreflang` and `lang` on each option. | Never auto-redirect; explain when a translation is missing. | `--text-label-md`, `--focus-ring` | Visible at all sizes, including inside the drawer. |

### Content

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| Prose | Long-form reading. Anatomy: headings, paragraphs, lists, links, inline code, blockquotes, tables. | default | One H1 per page; no skipped levels; descriptive links. | Measure 60–75 Latin characters, 45–60 Sinhala; British English. | `--text-body-md`, `--measure-*` | 16 px minimum; headings scale through the type scale. |
| Card | Entry point to a page or item. Anatomy: media slot, eyebrow, title link, summary, meta, optional status. | default, hover, focus-within, disabled | Entire card not clickable via a wrapper; the title is the link; focus visible. | One title; summary ≤ 2 lines; status always shown for portfolio items. | `--surface-raised`, `--radius-lg`, `--shadow-1` | Grid 1/2/3 columns; media aspect ratio fixed to prevent shift. |
| Accordion | Progressive disclosure of dense content. Anatomy: item, trigger, panel, icon. | collapsed, expanded, focus, disabled | Button controls panel (`aria-expanded`, `aria-controls`); heading wraps the trigger. | Short, scannable triggers; never hide required form fields. | `--border-subtle`, `--motion-base` | Single column always; multiple items may open. |
| Callout | Emphasise a note, warning or preliminary result. Anatomy: icon, title, body, optional action. | info, success, warning, danger, neutral | Role `note` by default; `alert` only for urgent dynamic errors; icon has text label. | State the consequence first; no marketing tone in warnings. | `--info-500`, `--warning-500`, `--danger-500`, `--surface-raised` | Full width of parent; stacks icon above text below `sm`. |

### Media

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| Figure | Image, diagram or video with caption. Anatomy: media, caption, credit, transcript link. | loading, loaded, error | Meaningful alt text or `alt=""` when decorative; caption connected with `figcaption`; video needs captions and transcript. | Every asset has provenance and licence; no stock people implying real staff. | `--surface-raised`, `--text-body-sm` | Aspect ratio reserved; art direction via `srcset`; never full-bleed text overlap. |

### Forms

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| Button | Trigger an action. Anatomy: root, label, optional icon, spinner. | default, hover, focus-visible, active, disabled, loading, destructive | Native `<button>`; 44×44 minimum; loading keeps label and sets `aria-busy`; icon-only needs an accessible name. | Verb-first, ≤ 3 words; no "Click here"; destructive labels name the object. | `--button-*`, `--focus-ring`, `--motion-fast` | Full width in forms on `xs`; inline from `sm`; never below 44 px height. |
| Text field | Single-line or multiline input. Anatomy: label, input, hint, error, optional counter. | default, hover, focus, filled, disabled, read-only, error, success | Label always visible and programmatically associated; error linked with `aria-describedby`; `autocomplete` and `inputmode` set. | Explain why data is requested; mark required in text, not colour. | `--border-strong`, `--danger-500`, `--focus-ring` | Full width; font size ≥ 16 px to avoid iOS zoom. |
| Select | Choose one or many options. Anatomy: label, trigger, listbox, option, error. | default, open, focus, disabled, error | Prefer native `<select>` for short lists; custom listbox needs full keyboard support and `aria-activedescendant`. | Options are ordered logically; include a "Choose…" placeholder. | `--surface-raised`, `--z-dropdown` | Full width; listbox flips above the trigger near the viewport edge. |
| File upload | Attach documents to an enquiry. Anatomy: label, button, drop zone, file list, size/type hint, error. | default, drag-over, uploading, uploaded, rejected, error | Button is the primary control; drag-and-drop is an enhancement; announce results politely; never require drag. | State allowed types, maximum size and privacy notice before selection. | `--border-strong`, `--danger-500`, `--motion-fast` | Full width; drop zone hidden on touch; 44 px targets. |
| Form stepper | Show progress through a multi-step form. Anatomy: step list, current marker, summary. | upcoming, current, complete, error | `aria-current="step"`; completed steps must be revisitable; errors summarised at the top. | Short step names; show "Step n of m" as text. | `--accent`, `--text-tertiary` | Horizontal compact below `md`; vertical in the summary view. |

### Feedback

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| Alert | Inline message about a state. Anatomy: icon, title, body, action, dismiss. | info, success, warning, danger, neutral | Static alerts use `role="status"` where appropriate; error summary receives focus on submit. | Say what happened, what it means and what to do next. | `--*-500`, `--surface-raised` | Full width; action wraps below text on `xs`. |
| Dialog | Focused decision or detail overlay. Anatomy: scrim, panel, title, description, close, actions. | closed, opening, open, closing | `role="dialog"` with `aria-modal`, labelled title, focus trapped, Escape closes, focus restored. | One decision per dialog; title is a sentence fragment. | `--overlay-scrim`, `--z-modal`, `--radius-xl` | Centred from `md`; full-height sheet below `sm`. |
| Toast | Transient confirmation. Anatomy: icon, message, optional action, close. | entering, visible, leaving, error | `role="status"` polite; never the only record of a critical outcome. | ≤ 1 sentence; no personal data; auto-dismiss ≥ 5 s with pause on hover/focus. | `--z-toast`, `--motion-base` | Bottom-pinned above safe area; full width minus 16 px gutters. |
| Skeleton | Reserve space while content loads. Anatomy: shape blocks matching final layout. | loading, loaded | `aria-hidden` with a polite "Loading" status elsewhere; respects reduced motion. | Shapes match the final content; no fake data. | `--surface-raised`, `--radius-md` | Mirrors the responsive layout of the real component. |

### Data display

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| Data table | Show structured comparison or admin records. Anatomy: caption, header cells, rows, sort controls, pagination. | default, sorted, empty, loading, error | Real `<table>` with `<th scope>`; sort announced; caption describes the data. | Units in headers; never truncate axes or mislead; provide a summary for complex tables. | `--border-subtle`, `--text-body-sm` | Horizontal scroll with sticky first column below `md`; cards alternative for enquiries. |
| Status chip | Show lifecycle or process state. Anatomy: dot or icon, label, tone. | neutral, info, success, warning, danger | Text label always present; colour is never the only signal. | Use the exact lifecycle vocabulary (Concept, Research, Prototype, In Development, Released). | `--*-500`, `--radius-full` | Never truncates the label; wraps to a new line if needed. |

### Immersive

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| 3D viewport | Host an R3F scene. Anatomy: canvas, DOM chrome, controls help, exit, fallback slot, loading label. | unsupported, idle, loading, running, degraded, error, exited | Canvas wrapper is `aria-hidden` and not focusable while the DOM mirror is shown; "View in full 3D" enters a labelled interactive canvas region; Escape exits and restores focus; keyboard controls documented; static fallback carries the same information. | Never the only route to content; show an honest size/time hint before loading. | `--z-base`, `--surface-canvas`, `--motion-*` | Click-to-load on mobile; quality tiers low–ultra; static image when reduced motion. |
| Mode switch | Choose Standard, Guided or Immersive. Anatomy: label, three options, short explanation. | standard, guided, immersive, unavailable | Radio group semantics; state announced; never buried in a menu. | Explain each mode in one sentence; remember within session only. | `--accent`, `--surface-glass` | Compact segmented control on desktop; stacked options in the drawer. |

### AI and character

| Component | Purpose and anatomy | States | Accessibility | Content rules | Tokens | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| Character launcher | Optional entry to ORIN. Anatomy: labelled button, small avatar, close state. | idle, active, speaking, muted, unavailable | Accessible name "Open BEYO.ND guide"; never auto-focuses; returns focus on close. | Make clear it is an AI and optional. | `--z-character`, `--accent` | Bottom-right above safe area; never covers the primary CTA. |
| AI panel | Conversational or assessment surface. Anatomy: disclosure, messages, citations, input, stop, consent, delete. | consent-required, idle, streaming, complete, error, rate-limited, deleted | Live region for streaming, stop always reachable, transcript readable, consent dialog before processing. | Label **Preliminary**, cite sources, no company facts beyond approved content. | `--surface-raised`, `--orbit-400`, `--z-overlay` | Full-width sheet below `md`; side panel from `lg`. |
| Preliminary label | Mark unreviewed AI output. Anatomy: icon, "Preliminary", tooltip or inline explanation. | static, with-tooltip | Text is always visible; tooltip is supplementary and keyboard accessible. | Explain what preliminary means and how review happens. | `--warning-500`, `--text-label-md` | Inline; wraps without truncation. |

## 5. Cross-cutting rules

1. Every component ships in both environments and both languages, with Sinhala line heights tested.
2. Hover-only behaviour is prohibited; every hover affordance has focus and touch equivalents.
3. Loading states keep layout stable and always carry a text label.
4. Errors are described in text, linked to the field, and preserved when the language changes.
5. Components never import page-specific copy; labels arrive as props or translation keys.

## 6. Risks and open questions

- Radix primitives cover behaviour, but custom visuals can regress focus styles; each component needs manual keyboard tests.
- The 3D viewport and AI panel are the hardest to make truly accessible; they may remain `Experimental` for several releases.
- Sinhala truncation and wrapping are untested until fonts are final.
- A 26-component catalogue may grow beyond what a small team can maintain; additions need a maintenance owner.

## 7. Acceptance criteria

- [ ] Every component has states, accessibility, content, token and responsive rules documented.
- [ ] Every interactive component passes keyboard and screen-reader review before `Stable`.
- [ ] Visual regression baselines exist for dark, light, English and Sinhala.
- [ ] No component uses raw token values.

## Related documentation

- [Design system overview](design-system-overview.md)
- [Design tokens](design-tokens.md)
- [Layouts](layouts.md)
- [Iconography](iconography.md)
- [Animation guidelines](animation-guidelines.md)
- [Responsive design](responsive-design.md)
- [Interaction design](../05-user-experience/interaction-design.md)
- [Acceptance criteria](../03-product-requirements/acceptance-criteria.md)

# Wireframe Specifications

**Status:** Proposed · low-fidelity structural wireframes, not visual design
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, content, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-002, REQ-UX-001 … REQ-UX-006, REQ-3D-005

---

## 1. Purpose and scope

Annotated ASCII wireframes fixing the structure and content priority of the core screens before visual design. Every screen also exists in `/si/` with the same structure; boxes are regions, not spacing decisions. `P0` is essential (must render without JS), `P1` primary, `P2` supporting; `[Mode]` is the Standard/Guided/Immersive switch and `[EN|SI]` the language switch. Both switches appear on every page, and every screen ends with a purposeful next step.

## 2. Home

```
┌──────────────────────────────────────────────────────────────┐
│ BEYO.ND Engineering Industries Products [EN|SI] [Mode] [→]   │
│ P0 H1: Advanced engineering, beyond dimensions.              │
│    [Primary CTA]  [Explore capabilities]                      │
│ P1 Divisions · Industries · Insights · Enquiry (3D optional) │
└──────────────────────────────────────────────────────────────┘
```
P0 is server-rendered; the 3D entry never autoplays; mode and language switches stay in the header.

## 3. Engineering division

```
┌──────────────────────────────────────────────────────────────┐
│ Breadcrumb: Home / Engineering / Division                    │
│ P0 H1 Division name   P0 One-line outcome statement          │
│ P1 What it solves (problem → system)   P2 Industries         │
│ P1 Capabilities · Method · FAQ       P2 Products/research  │
│ P2 Trust note                        P1 [Discuss capability] │
└──────────────────────────────────────────────────────────────┘
```
Anchors expose deep links; every capability links to its detail page; no implied client work.

## 4. Product

```
┌──────────────────────────────────────────────────────────────┐
│ P0 Product name  [Status: Concept | Research | Prototype]    │
│ P0 One-line problem statement                                │
│ P1 Media/demo (labelled)   P1 What it does · Who it is for   │
│ P1 Limits · P2 Roadmap   P1 [Register interest] [Discuss]    │
└──────────────────────────────────────────────────────────────┘
```
Lifecycle status is never hidden; demos are labelled; no pricing until supplied.

## 5. Insight article

```
┌──────────────────────────────────────────────────────────────┐
│ Breadcrumb: Home / Insights / Article      [Share] [EN|SI]   │
├──────────────────┬───────────────────────────────────────────┤
│ P2 Contents (sticky) · Related   │ P0 Article body (680 px)   │
│                                  │    H2/H3 · alt text · tables│
└──────────────────┴───────────────────────────────────────────┘
```
Reading is the priority; the margin rail collapses on mobile; no invented author identities.

## 6. Contact / enquiry

```
┌──────────────────────────────────────────────────────────────┐
│ P0 H1 Start a conversation      P1 Why we ask · privacy      │
├─────────────────────────────────┬────────────────────────────┤
│ Step 1 [Name] [Org] [Email]     │ P1 Contact details        │
│ Step 2 Problem → Step 3 Review  │ P2 [Use the non-AI form]   │
│ [Industry] [Constraints] [Budget?] [Timeline?] → [Submit]     │
└─────────────────────────────────┴────────────────────────────┘
```
One topic per step; drafts save; errors keep data; after submit show a reference number and status link.

## 7. 3D hub with DOM fallback

```
┌──────────────────────────────────────────────────────────────┐
│ P0 H1 Engineering Universe     [Exit 3D] [Controls ?]        │
│  ┌─────────────────────┐      │ P0 DOM node list (always)   │
│  │    3D canvas        │      │ ● Intelligence · Software  │
│  │ selected: <node>    │      │ ● Cloud · Data · Security  │
│  └─────────────────────┘      │ ● Emerging → P1 summary    │
└──────────────────────────────────────────────────────────────┘
```
The DOM list is the accessible source of truth; the canvas mirrors it; Escape exits; without WebGL the list and a static image remain.

## 8. Character overlay controls

```
┌──────────────────────────────────────────────────────────────┐
│ Character (optional)                              [Close ×] │
│ P0 AI assistant, not a human. P1 Transcript / answer area   │
│ [Start] [Pause] [Mute] [Text|Voice] [EN|SI] [Animation off]  │
│ [What is this?] [Privacy]                                    │
└──────────────────────────────────────────────────────────────┘
```
Never auto-starts; voice requires consent; every spoken answer has text; focus is trapped while open and Escape restores it.

## 9. Mobile navigation

```
┌──────────────────────────────┐
│ BEYO.ND          [SI] [Menu ×]│
│ P0 Engineering · Industries  │
│ P0 Products · Insights       │
│ P0 About · Contact           │
│ P1 [Start a conversation]    │
└──────────────────────────────┘
```
Focus trapped; Escape closes and restores focus; language is top-level; mode is offered inside, no third level.

## 10. Risks and open questions

- Wireframes are untested with users. `[RESEARCH REQUIRED: moderated prototype tests]`

## 11. Acceptance criteria

- [ ] Each wireframe maps to a journey and requirement IDs.
- [ ] Fallbacks are shown, not implied.

## Related documentation

- [UX strategy](ux-strategy.md)
- [User journeys](user-journeys.md)
- [Interaction design](interaction-design.md)
- [Responsive behaviour](responsive-behaviour.md)
- [Accessibility experience](accessibility-experience.md)

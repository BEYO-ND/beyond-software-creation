# Layouts
**Status:** Proposed
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end engineering, content, 3D, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-002, REQ-UX-005, REQ-DS-003, REQ-3D-004

---

## 1. Purpose
Defines the page templates that compose the site from the component catalogue: their regions, grid, widths and composition rules. Templates keep pages recognisably BEYO.ND without making every page identical.

## 2. Scope
Covers the eight template families used by public and administrative pages. Individual page content is specified in the information architecture set; this document governs structure and visual composition only.

## 3. Grid
| Viewport | Columns | Gutter | Margin | Notes |
| --- | --- | --- | --- | --- |
| `< 480` (xs) | 4 | 16 px | 16 px | Single content column |
| `480–767` (sm) | 4 | 20 px | 20 px | Media may span all 4 |
| `768–1023` (md) | 8 | 24 px | 32 px | Two-column content allowed |
| `1024–1279` (lg) | 12 | 24 px | 48 px | Full navigation, sidebars |
| `1280–1439` (xl) | 12 | 32 px | 64 px | Content capped at 1200 px |
| `≥ 1440` (2xl) | 12 | 32 px | Auto | Wide marketing compositions up to 1440 px |
| `≥ 1920` (3xl) | 12 | 32 px | Auto | Content stays centred; backgrounds may extend |

Grid is mobile-first. Editorial text always occupies a narrower measure than the grid allows.

## 4. Widths
Prose caps at 720 px, default content at 1200 px and wide compositions at 1440 px; 3D canvases, backgrounds and footer bands run full width.

## 5. Template families
| Template | Used by | Header | Footer | Primary grid |
| --- | --- | --- | --- | --- |
| Marketing | Home, Philosophy, About, Solutions | Full | Full | 12-col asymmetric |
| Editorial | Insights, publications, news | Full | Full | 8-col prose + margin |
| Product | Products, projects, industries | Full | Full | 12-col with media |
| Research | Research detail, lab notes | Full | Full | 8-col prose + references |
| Legal | Privacy, Terms, Security, Accessibility | Compact | Full | 8-col prose |
| Platform / 3D | Universe, experiences, character | Immersive | Minimal | Canvas + DOM chrome |
| Form / flow | Enquiry, assessment, discovery | Compact | Minimal | 6-col form column |
| Admin | Payload CMS | Admin shell | None | Dense admin grid |

## 6. Template rules
### 6.1 Marketing
- Hero: one statement, one supporting line, one primary action; optional quiet 3D or visual on the right from `lg`.
- Follow with a proof sequence: what BEYO.ND does → how → for whom → evidence → next step.
- Alternate dark cinematic and light architectural bands intentionally; never more than two environment changes per page.
- Maximum one full-bleed immersive moment above the fold.

### 6.2 Editorial
- Title block spans the content width; body is capped at 720 px with an optional 200 px margin-note column from `lg`.
- Table of contents for articles over 1,200 words, sticky from `lg`, collapsible on mobile.
- Figures break out to the content width but never to full bleed without a caption.
- Related content closes the page; no infinite scroll.

### 6.3 Product
- Lead with name, lifecycle status and one-sentence value; never a fabricated screenshot.
- Media region reserves aspect ratio; detail column carries capabilities, context and honesty labels.
- Related products and research are limited to six, ordered by relevance.
- CTA: discuss a similar problem (enquiry) plus one secondary route (research or industry).

### 6.4 Research
- Publication metadata (authors, date, venue, identifiers) appears before the abstract when supplied, with owner-input markers otherwise.
- Citations use a consistent style; every claim links to a source or is labelled as BEYO.ND's own research.
- Diagrams carry alt text and an accessible data alternative.
- A collaboration CTA closes the page.

### 6.5 Legal
- Compact header, prose width, "Last updated" date, table of contents and contact route for questions.
- Plain-language summaries may open each section, but the binding text is clearly the legal text.
- Both languages are complete; if Sinhala is pending, the English page states it honestly.
- No marketing modules inside legal pages.

### 6.6 Platform / 3D
- Canvas fills the viewport below a slim DOM header; all text and controls remain DOM chrome.
- Visible exit, controls help, quality indicator and mode switch; Escape always exits.
- A static fallback and DOM node list occupy the same route when the scene cannot run.
- No essential content is drawn only inside the canvas.

### 6.7 Form / flow
- Single column, 640 px maximum, one topic per step; progress and language visible.
- Summary step before submission; errors summarised at the top and linked to fields.
- Sidebar (from `lg`) explains privacy, what happens next and the non-AI alternative.
- Keep the header minimal to reduce escape routes mid-task, but never hide "Exit" or "Save".

### 6.8 Admin
- Uses the Payload admin shell with BEYO.ND branding where supported; content editing is dense and utilitarian.
- Bilingual fields are grouped side by side or tabbed with a visible equivalence indicator.
- Enquiry views prioritise status, assignment and safe PII handling; export actions require permission.

## 7. Header variants
| Variant | Contents | Used by |
| --- | --- | --- |
| Full | Logo, nav, mode, language, CTA | Marketing, editorial, product, research |
| Compact | Logo, back link, language | Legal, form/flow |
| Immersive | Logo, exit, mode, language, help | Platform / 3D |
| Admin | Product mark, user menu | Admin |

Header is sticky but compacts on scroll; it never exceeds 72 px on mobile or 88 px on desktop.

## 8. Footer
- Full footer: sitemap columns, contact, language, legal links, social or external profiles only if owner-supplied.
- Minimal footer: legal links, language and "Back to site" for flows.
- Footer is a navigation landmark with a heading on each column; it never contains the only language switch.
- Contact details and company facts appear only when supplied; otherwise omit rather than invent.

## 9. Reading measure and rhythm
- Latin body: 60–75 characters (`--measure-latin: 68ch`); Sinhala: 45–60 (`--measure-sinhala: 52ch`).
- Vertical rhythm uses spacing tokens; section gaps are 64–128 px desktop and 40–64 px mobile.
- Headings sit closer to the content they introduce than to the content above.
- Never set long paragraphs full-width inside a 12-column grid.

## 10. Composition rules
1. One focal idea per viewport; remove competing accents.
2. Asymmetry is deliberate: quiet mass against detail cluster.
3. Images support meaning; typography carries the message.
4. Dark and light bands are chosen for content mood, not alternation for its own sake.
5. Every page has exactly one H1 and one primary CTA.
6. Avoid dead ends: every template ends with a purposeful next step.
7. Keep the same content priority at every breakpoint; reorder, do not remove.

## 11. Risks and open questions
- Marketing compositions may not survive Sinhala expansion without redesign; test early.
- The immersive template depends on the Phase 2 3D gate; its DOM layout must be useful on its own.
- `[OWNER INPUT REQUIRED: official logo dimensions and clear space]` affects header height.

## 12. Acceptance criteria
- [ ] Every public page maps to exactly one template family.
- [ ] Templates work at 360 px and 200% zoom.
- [ ] Both environments are visually reviewed per template.
- [ ] No template relies on 3D, AI or the Character for its primary content.

## Related documentation
- [Components](components.md)
- [Design tokens](design-tokens.md)
- [Dark environment](dark-environment.md)
- [Light environment](light-environment.md)
- [Responsive design](responsive-design.md)
- [Interaction design](../05-user-experience/interaction-design.md)

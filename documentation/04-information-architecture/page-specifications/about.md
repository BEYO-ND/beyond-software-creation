# About Page Specification

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-002, REQ-BUS-001, REQ-BUS-002, REQ-BUS-003, REQ-PRV-006

---

## 1. Purpose

Defines `/about/`: who BEYO.ND is, the three identities, how the company works,
and where to verify the rest. It is the human answer to "who am I dealing with?"
without inventing history, headcount or offices.

## 2. Scope

Covers content, structure, interactions, SEO and analytics for English and
Sinhala. Team, leadership, locations and company registration are owner facts and
appear only when supplied. It does not duplicate the Philosophy page or the legal
pages.

## 3. Page identity

| Field | Value |
| --- | --- |
| Page ID | PG-003 |
| URLs | `/about/` (EN) · `/si/about/` (SI) |
| Type / mode | Static editorial · Standard |
| Priority / phase | Must · Phase 1 |
| Indexability / control | Index · Hybrid |

## 4. Purpose

Let a visitor decide within a minute whether BEYO.ND is credible, relevant and
approachable, and give them a route to evidence rather than adjectives.

## 5. Target audience

Business owners · CTOs and technical evaluators · enterprise buyers ·
researchers and partners · prospective collaborators · Sinhala readers.

## 6. User intent

"Who are they?" · "Are they a real engineering company?" · "Where are they based?"
· "Who will I work with?" · "How do they treat clients and data?"

## 7. Main message

BEYO.ND is the brand of BEYOND Software Creation: an advanced engineering company
that is at once an established technology company, an innovation and research
studio, and a trusted enterprise partner.

## 8. Content hierarchy

| Priority | Content |
| --- | --- |
| P0 | H1 "About BEYO.ND", one-paragraph identity, location statement or owner-input marker |
| P0 | Three identities with one concrete behaviour each |
| P1 | What BEYO.ND does (disciplines) and for whom (Sri Lanka and international, equal) |
| P1 | How BEYO.ND works: discovery, architecture, delivery, review, honesty rules |
| P1 | Principles: privacy-first, accessibility, bilingual, no invented credibility |
| P2 | Leadership and team `[OWNER INPUT REQUIRED: names, roles, biographies]` |
| P2 | Company facts: registration, founding date, offices `[OWNER INPUT REQUIRED]` |
| P2 | Trust links: Security, Accessibility, Privacy, Decision register (internal only) |
| P1 | CTA to contact and engineering |

## 9. Page sections

| # | Section | Content | Control |
| --- | --- | --- | --- |
| 1 | Hero | H1, identity paragraph, location line or marker | CMS |
| 2 | Three identities | Cards with what each means in practice | CMS |
| 3 | What we engineer | Discipline summary linking to Engineering | CMS + references |
| 4 | How we work | Five-step model with honest boundaries | CMS |
| 5 | Principles | Short list linking to Privacy, Accessibility, Security | CMS |
| 6 | People | Only when supplied; otherwise the section is omitted, not faked | CMS |
| 7 | Company facts | Only supplied facts; registration details appear in the footer/legal | CMS |
| 8 | CTA band | Contact and engineering | CMS |

## 10. Navigation

Breadcrumb Home / About. Contextual links to Philosophy, Engineering, Research,
Contact, Privacy and Accessibility. In-page TOC not required unless the page
exceeds four H2 sections; footer global.

## 11. Interactions

- Identity cards are links, not expandable secrets; the whole card is one target.
- The "how we work" steps can be an accordion on mobile and an ordered list on desktop.
- Language and mode switches behave globally; there is no page-specific mode beyond Standard.
- No autoplay media, no carousel, no counter animations.

## 12. 3D experiences

**None.** About is a reading page; a decorative canvas would compete with credibility and slow the page. A supplied brand video may be embedded as an opt-in player with captions and a transcript.

## 13. Character interactions

**None.** ORIN is not present on About; the page states that the Character is a digital assistant if it is mentioned at all. No voice, no auto-launch.

## 14. Calls to action

"Start a conversation" → `/contact/` (primary) · "Explore engineering" →
`/engineering/` · "Read our research" → `/research/` · "See how we handle data" →
`/privacy/`.

## 15. Responsive behaviour

Two-column editorial layout at `lg`, single column below. Identity cards stack.
Long biographies `[OWNER INPUT]` collapse into disclosures on mobile. Sinhala
typography uses the tested stack and increased line height. 320 px safe.

## 16. Accessibility

Semantic headings; team cards as lists; images of people only with supplied
photos and meaningful alt text; no motion-only emphasis; all links descriptive;
readable at 200% zoom; language attributes in mixed text.

## 17. SEO

| Item | Specification |
| --- | --- |
| Title pattern | `About BEYO.ND – BEYOND Software Creation` |
| Meta description | 140–160 characters: who BEYO.ND is, the three identities, where to go next |
| Schema | `AboutPage` + `Organization` (only supplied facts) + `BreadcrumbList` |
| Canonical / hreflang | Self-canonical per locale; `en`, `si`, `x-default` |
| Notes | No `LocalBusiness` schema until addresses are supplied |

## 18. Analytics events

`page_view` · `section_view` {section_id} · `cta_click` {cta_id, location} ·
`trust_link_click` {destination} · `language_switch` · `outbound_click` (only for approved profiles).

## 19. Dependencies

Owner-supplied company facts, team biographies, photos and social profiles ·
approved identity copy · Sinhala translation · legal entity details for the
footer · Privacy, Terms, Security and Accessibility pages.

## 20. Acceptance criteria

- [ ] No founding date, office, headcount, client or award appears without owner supply.
- [ ] The three identities each have a concrete example, not a slogan.
- [ ] Team and company-fact sections are absent (not empty placeholders) until supplied.
- [ ] Every claim can be traced to the brief or an approved owner input.
- [ ] Sinhala and English carry the same intent.
- [ ] No `LocalBusiness` structured data before addresses exist.

## Open questions

- Does the owner want a leadership section in Phase 1 or later?
- Should the About page mention the future client portal? Recommended: only in `/portal/`.
- Which official social profiles, if any, should be linked? `[OWNER INPUT REQUIRED]`

## Related documentation

- [Home page](home.md) · [Philosophy page](philosophy.md) · [Contact page](contact.md)
- [Client portal entry](client-portal-entry.md) · [Legal pages](legal-pages.md)
- [Brand philosophy](../../02-brand-identity/brand-philosophy.md)
- [Project overview](../../PROJECT_OVERVIEW.md) · [Master requirements](../../MASTER_REQUIREMENTS.md)

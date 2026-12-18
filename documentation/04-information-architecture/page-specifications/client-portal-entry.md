# Client Portal Entry Page Specification

**Status:** Proposed
**Owner:** Client services lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, security, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-001, REQ-PRV-002, REQ-SEC-002, REQ-CRM-002

---

## 1. Purpose

Defines `/portal/` (PG-025): a link and an explanation, **not the portal**. It tells
a returning client what exists today, where to sign in when the portal launches,
and how to get help in the meantime.

## 2. Scope

Covers the public entry page in English and Sinhala. The portal itself (authentication,
project tracking, documents, approvals, invoices, support) is out of scope for this
project and documented separately in the future-portal set. This page never hosts
a login form.

## 3. Page identity

| Field | Value |
| --- | --- |
| Page ID | PG-025 |
| URLs | `/portal/` (EN) · `/si/portal/` (SI) |
| Type / mode | Static page · Standard |
| Priority / phase | Should · Phase 1 |
| Indexability / control | Index · Hybrid |

## 4. Purpose

Prevent confusion and phishing-style imitation: one official page states plainly
whether a portal exists, what the official address will be and what BEYO.ND will
never ask for.

## 5. Target audience

Existing and returning clients · project stakeholders · procurement or IT contacts checking the official link · Sinhala readers.

## 6. User intent

"Where do I sign in?" · "Is this link real?" · "Where are my documents or project
status?" · "I have not received an invitation."

## 7. Main message

Today: enquiry status is available by reference number, and documents are shared
securely through your BEYO.ND contact. The client portal is planned separately and
will be announced here. BEYO.ND will never ask for your password by email.

## 8. Content hierarchy

| Priority | Content |
| --- | --- |
| P0 | H1 "Client portal", honest current-state paragraph |
| P0 | Primary action for today (status page / contact) |
| P1 | What the future portal will cover (high level, "planned") |
| P1 | Official sign-in link when it exists, clearly external |
| P1 | What BEYO.ND will never ask (password by email, payment to an unlisted account) |
| P2 | Access help and invitation problems |
| P2 | Security and privacy links |
| P2 | FAQ |
| P1 | Contact CTA |

## 9. Page sections

| # | Section | Content | Control |
| --- | --- | --- | --- |
| 1 | Hero | H1 + current state | CMS |
| 2 | Available today | Status lookup by reference, contact for documents | CMS + code link |
| 3 | Planned portal | Scope summary labelled "planned", no dates | CMS |
| 4 | Sign-in | External link only when live; otherwise "not yet available" | Code + CMS |
| 5 | Security notice | What will never be asked; verify the domain | CMS |
| 6 | Access help | Invitation, lost reference, account questions | CMS |
| 7 | FAQ | Accessible disclosure | CMS |
| 8 | CTA | Contact | CMS |

## 10. Navigation

Breadcrumb Home / Client Portal. Links to Contact, Enquiry status, Security and
Privacy. The future sign-in link is visually and semantically marked as external
(`target` only if a new tab is announced, `rel="noopener noreferrer"`). Footer global.

## 11. Interactions

- Sign-in is a plain link, never an embedded form.
- "Copy official address" is allowed; the address is shown in text.
- Status lookup opens `/contact/status/` and explains that it needs no login.
- FAQ disclosures are keyboard operable.
- No password field, no email field, no "remember me" exists on this page.

## 12. 3D experiences

**None.** A portal entry must be instantly legible and trustworthy.

## 13. Character interactions

**None.** ORIN is not part of the portal entry, and no AI collects credentials or identity data here.

## 14. Calls to action

"Check your enquiry status" → `/contact/status/` (primary today) ·
"Contact us for documents" → `/contact/` · "Sign in" → external portal (only when
live) · "Read our security practices" → `/security/`.

## 15. Responsive behaviour

Single column, generous type, no sticky marketing bar. The external-link notice sits next to the link at every size. Sinhala and 320 px support apply.

## 16. Accessibility

The external link is announced as such; the "never ask" list uses real list semantics; no colour-only warning; focus visible; heading order; 200% zoom; plain language in both languages.

## 17. SEO

| Item | Specification |
| --- | --- |
| Title pattern | `Client Portal – Entry & Sign-in \| BEYO.ND` |
| Meta description | 140–160 characters: what exists today, where to check status, and that sign-in is separate |
| Schema | `WebPage` + `BreadcrumbList` |
| Canonical / hreflang | Self-canonical; `en`, `si`, `x-default` |
| Notes | No `potentialAction` login markup; no claim that the portal is live |

## 18. Analytics events

`page_view` · `portal_link_click` {placement, portal_live} · `status_link_click` ·
`help_link_click` {topic} · `faq_toggle` {question_id} · `cta_click` {cta_id, location} ·
`language_switch`.

## 19. Dependencies

Portal launch decision and domain `[OWNER INPUT REQUIRED]` · client-support contact
`[OWNER INPUT REQUIRED]` · security wording review · status-page reference format ·
Sinhala translation.

## 20. Acceptance criteria

- [ ] The page contains no login form, password field or credential collection.
- [ ] The current state is honest: "not yet available" until the portal exists.
- [ ] Any sign-in link points to the official external domain and is labelled external.
- [ ] The "we will never ask" notice is present.
- [ ] A client without a portal can still check status or contact a person.
- [ ] No planned portal feature is described as available.

## Open questions

- Portal domain and launch timing? `[OWNER INPUT REQUIRED]`
- Will invitations come from the portal or from the CRM?
- Should this page be `noindex` until the portal is live? Current: index, because returning clients search for it and the page prevents confusion.
- What is the official support channel for access problems?

## Related documentation

- [Contact page](contact.md) · [Consultation page](consultation.md) · [Legal pages](legal-pages.md)
- [Sitemap](../sitemap.md) · [Page inventory](../page-inventory.md)
- [Scope and boundaries](../../00-project-governance/scope-and-boundaries.md)
- [Decision register](../../00-project-governance/decision-register.md)

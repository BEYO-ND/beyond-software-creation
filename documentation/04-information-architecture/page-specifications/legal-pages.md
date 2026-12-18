# Legal and Trust Pages Specification

**Status:** Proposed · legal text requires counsel review
**Owner:** Owner (BEYOND Software Creation) · legal counsel `[OWNER INPUT REQUIRED]`
**Audience:** content, legal, privacy, security, accessibility, design, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRV-006, REQ-PRV-008, REQ-SEC-001, REQ-A11Y-001, REQ-I18N-003

---

## 1. Purpose

Specifies four public trust pages: Privacy (`/privacy/`, PG-026), Terms
(`/terms/`, PG-027), Security (`/security/`, PG-028) and Accessibility
(`/accessibility/`, PG-029). They must be readable, bilingual and honest about
what has and has not been validated.

## 2. Scope

Covers structure, minimum content, metadata and acceptance. It does **not** author
legal text: final wording must be prepared with qualified counsel for the
applicable jurisdictions. Legal entity name, registration, address, jurisdiction,
data-protection contact and governing law are `[OWNER INPUT REQUIRED]` and appear
nowhere until supplied.

## 3. Page identities

| Field | PG-026 Privacy | PG-027 Terms | PG-028 Security | PG-029 Accessibility |
| --- | --- | --- | --- | --- |
| URLs | `/privacy/` · `/si/privacy/` | `/terms/` · `/si/terms/` | `/security/` · `/si/security/` | `/accessibility/` · `/si/accessibility/` |
| Type / mode | Legal · Standard | Legal · Standard | Trust page · Standard | Trust page · Standard |
| Priority / phase | Must · 1 | Must · 1 | Must · 1 | Must · 1 |
| Indexability / control | Index · CMS | Index · CMS | Index · Hybrid | Index · Hybrid |

## 4. Privacy – full specification (PG-026)

### 4.1 Purpose · Target audience · User intent

Give any visitor a plain account of what data is handled and how to exercise
rights: all visitors, privacy-conscious buyers, procurement, security reviewers,
accessibility users, journalists and Sinhala readers. Intent: "What do you do with
my data?"

### 4.2 Main message · Content hierarchy

BEYO.ND collects the minimum, explains the purpose, protects what it holds and
publishes limitations instead of claiming perfection. P0: H1, effective date,
version, summary, what is collected and why, rights and contact. P1: cookies and
analytics, AI processing, uploads and retention, sharing and transfers. P2:
security summary, children, changes, definitions.

### 4.3 Page sections · Navigation

Sections: who we are (entity `[OWNER INPUT REQUIRED]`, role, contact) · summary ·
data collected · why · cookies and analytics · AI processing · uploads · sharing ·
transfers · rights · security · children · changes · contact. Breadcrumb Home /
Privacy; desktop TOC with `aria-current`; cross-links to Terms, Security,
Accessibility, Contact and Status; global footer.

### 4.4 Interactions · 3D experiences · Character interactions

TOC anchors with stable IDs; version selector for previous read-only versions;
language switch preserves the anchor; optional print/PDF while HTML remains
canonical; consent preferences open from here and the footer; no modal disclaimers
or scroll traps. **3D: none.** **Character: none** – ORIN is not a party to legal
content and never speaks on these pages.

### 4.5 Calls to action · Responsive behaviour

"Exercise your rights" → contact · "Manage preferences" (if any) · "Read the
security page". Single readable column, 16 px minimum, no justified text, TOC
collapses to a disclosure, tables become definition lists on mobile, back-to-top
link, Sinhala line height 1.7–1.9, 320 px safe.

### 4.6 Accessibility · SEO

Plain language, short paragraphs, structured headings, real lists and tables with
headers, descriptive links, no images of text, 200% zoom, keyboard-only completion
of rights and contact links. SEO: `Privacy Policy | BEYO.ND`; 140–160-character
description with no compliance claim; `WebPage` + `BreadcrumbList`; self-canonical
per locale; `en`, `si`, `x-default` only when the Sinhala legal text is
human-reviewed and published.

### 4.7 Analytics events · Dependencies

`page_view` {path, locale} · `toc_anchor_click` {anchor} · `rights_contact_click` ·
`version_view` {version} · `consent_preferences_open` · `language_switch`. No
rights-request content is measured and no marketing pixels run. Dependencies:
legal counsel, owner entity details, data inventory and retention decisions,
sub-processor list, Sinhala legal translation, version archive.

### 4.8 Acceptance criteria

- [ ] Effective date, version and legal contact exist.
- [ ] Counsel has reviewed the text before publication.
- [ ] No registration, address or jurisdiction is invented.
- [ ] The page matches actual data practices and is updated when a tool or provider changes.
- [ ] Sinhala text is human-reviewed before `hreflang` is emitted.

## 5. Privacy minimum content

| Block | Must include |
| --- | --- |
| Who we are | Entity `[OWNER INPUT REQUIRED]`, controller role, contact |
| Data | Category, examples, purpose, basis, retention – enquiry, consultation, uploads, analytics, AI inputs, email, logs, consent |
| Use | Respond, deliver, secure, improve, comply; no sale of personal data |
| Cookies | Essential vs non-essential, consent and withdrawal |
| AI | Which tools, what is sent, providers, no training without consent, human review, retention |
| Uploads | Private storage, scan, access, retention, deletion |
| Sharing | Processor categories; sub-processor list source |
| Transfers | Where and with what safeguards `[OWNER INPUT REQUIRED]` |
| Rights | Access, correction, deletion, objection, withdrawal, complaint authority `[OWNER INPUT REQUIRED]` |
| Changes | Version history, effective dates, notification |

## 6. PG-027 Terms

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | State the rules for using the site and its content · all visitors, especially commercial users · "What am I agreeing to?" |
| Main message · Content hierarchy | Fair use, ownership respected, AI output is not professional advice · acceptance, permitted use, IP, enquiries and user content, AI outputs, third-party links, availability, disclaimers, liability, governing law, changes. |
| Page sections · Navigation | Summary, full clauses, effective date, contact · breadcrumb, TOC, related trust links. |
| Interactions · 3D · Character | TOC anchors, version archive, print · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Contact · Privacy · single column, scalable tables · plain-language summary before the clauses · `Terms of Use \| BEYO.ND`, WebPage + Breadcrumb, no compliance claim. |
| Analytics · Dependencies | `page_view`, `toc_anchor_click`, `language_switch` · counsel, owner entity, governing-law decision. |
| Acceptance criteria | Counsel-approved; entity details supplied; AI limits stated; no unilateral jurisdiction claim. |

## 7. PG-028 Security

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Explain the security approach and how to report an issue · all visitors, technical reviewers, researchers · "Is my data safe? How do I report a problem?" |
| Main message · Content hierarchy | Security is designed in; no system is perfect; responsible disclosure is welcome · P0 commitment; P1 practices (secure SDLC, least privilege, encryption, MFA, reviews); P1 disclosure route; P2 what is not claimed; status link. |
| Page sections · Navigation | Summary, practices, responsible disclosure, scope, contact, related · breadcrumb, TOC, links to Privacy and Status. |
| Interactions · 3D · Character | Copy disclosure policy; PGP key only if supplied (never invented) · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Report a vulnerability · Read privacy · single column · plain language, no jargon-only content · `Security at BEYO.ND – Practices & Disclosure`, WebPage + Breadcrumb. |
| Analytics · Dependencies | `page_view`, `disclosure_contact_click`, `status_link_click` · security contact `[OWNER INPUT REQUIRED]`, incident process, legal review. |
| Acceptance criteria | No certification claimed; disclosure route works; scope and safe-harbour wording counsel-reviewed. |

## 8. PG-029 Accessibility

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | State the commitment, standard, known limitations and feedback route · disabled users, advocates, procurement, QA · "Can I use this? What if I cannot?" |
| Main message · Content hierarchy | WCAG 2.2 AA is the target; limitations are published and reports answered · commitment, standard (target, not certification), known limitations, feedback, audit status, technical measures. |
| Page sections · Navigation | Summary, conformance status, limitations, feedback form/contact, dates, related · breadcrumb, TOC, link to Contact. |
| Interactions · 3D · Character | Barrier report form with email/phone alternatives; no CAPTCHA-only path · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Report a barrier · Contact · single column, 200% zoom tested · the page itself must meet the same standard · `Accessibility Statement \| BEYO.ND`, WebPage + Breadcrumb. |
| Analytics · Dependencies | `page_view`, `barrier_report_start`, `barrier_report_submit`, `contact_channel_click` · independent audit findings, reviewer, feedback channel. |
| Acceptance criteria | No conformance claim before an independent audit; specific limitations; a response commitment or marker; Sinhala version. |

## Open questions

- Who is legal counsel and the data-protection contact? `[OWNER INPUT REQUIRED]`
- Which jurisdictions govern terms and privacy? `[OWNER INPUT REQUIRED]`
- Is a consent banner needed if analytics is cookie-free and no third-party scripts run?
- Who translates Sinhala legal text, and who reviews it legally?

## Related documentation

- [Contact page](contact.md) · [AI Experiences](ai-experiences.md) · [Client portal entry](client-portal-entry.md) · [Utility pages](utility-pages.md)
- [Navigation system](../navigation-system.md) · [Decision register](../../00-project-governance/decision-register.md) · [Scope and boundaries](../../00-project-governance/scope-and-boundaries.md)
- [Accessibility experience](../../05-user-experience/accessibility-experience.md)

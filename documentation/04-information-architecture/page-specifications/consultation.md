# Consultation Page Specification

**Status:** Proposed
**Owner:** Client services lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, CRM, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CRM-001, REQ-CRM-004, REQ-UX-004, REQ-PRV-002, REQ-INT-002

---

## 1. Purpose

Defines `/consultation/` (PG-021): how a visitor books a focused conversation
with a person, what to expect, and what happens before and after it. Scheduling
is a Should requirement (Phase 6); Phase 1 needs the page, the request fallback
and a clear promise.

## 2. Scope

Covers purpose, content, scheduling interaction, fallback form, privacy, SEO and
analytics for English and Sinhala. Meeting providers, calendars and CRM pipelines
are integration concerns. Nothing here creates a paid service, and no price is
invented.

## 3. Page identity

| Field | Value |
| --- | --- |
| Page ID | PG-021 |
| URLs | `/consultation/` (EN) · `/si/consultation/` (SI) |
| Type / mode | Form/flow · Standard |
| Priority / phase | Must (page) · Should (scheduling) · Phase 1 / Phase 6 |
| Indexability / control | Index · Hybrid |

## 4. Purpose

Remove hesitation before a first conversation: explain what a consultation is,
what it is not, how long it takes and how to get one without an AI tool or an
account.

## 5. Target audience

Business owners and executives with an early problem · technical leaders wanting a focused discussion · returning clients · Sinhala speakers who want a Sinhala-capable conversation `[OWNER INPUT REQUIRED: language availability]`.

## 6. User intent

"Can I talk to a human?" · "Will this be a sales call?" · "What should I prepare?"
· "How soon can I get a slot?" · "Can I do this in Sinhala?"

## 7. Main message

A consultation is a 20–45 minute working conversation about your problem, with no
obligation and no AI in the room. `[OWNER INPUT REQUIRED: confirmed duration,
channels and availability]`

## 8. Content hierarchy

| Priority | Content |
| --- | --- |
| P0 | H1, what it is, primary booking CTA |
| P0 | Duration, format, language – or honest owner-input markers |
| P1 | Who it is for / when it is not the right step |
| P1 | What to prepare (problem, context, constraints, desired outcome) |
| P1 | What happens after (summary, next steps, no obligation) |
| P2 | What it is not (not a free architecture review, not a quote, not legal advice) |
| P2 | Privacy and data retention |
| P2 | FAQ |
| P1 | Fallback request form and contact routes |

## 9. Page sections

| # | Section | Content | Control |
| --- | --- | --- | --- |
| 1 | Hero | H1, one paragraph, CTA | CMS |
| 2 | What to expect | Format, duration, languages, agenda | CMS |
| 3 | Who it is for | Three situations and two where another route is better | CMS |
| 4 | Prepare | Checklist | CMS |
| 5 | Book | Scheduler if available, else request form | Code |
| 6 | After | Summary, next step, no obligation | CMS |
| 7 | Privacy | What is stored, where, retention, link to policy | CMS |
| 8 | FAQ | Accessible disclosures | CMS |
| 9 | Other routes | Contact, AI assessment, standard enquiry | CMS |

## 10. Navigation

Breadcrumb Home / Consultation. Contextual links to Contact, AI Experiences (with
preliminary label) and Privacy. The booking section is an anchor (`#book`) reachable
from the hero and every CTA. Footer global.

## 11. Interactions

- Scheduler (Phase 6): date/time with timezone shown and detected but editable; duration; channel (online/phone/in person `[OWNER INPUT REQUIRED]`); language; confirmation and calendar file; reschedule/cancel link.
- No third-party scheduler script loads before consent if it sets cookies; a privacy-friendly fallback request form is always available.
- Request fallback: name, email, organisation, topic, preferred times, language, consent. No file upload needed.
- Confirmation states the reference, date/time in the visitor's timezone, and how to reschedule.
- Errors preserve choices and show an alternative channel.

## 12. 3D experiences

**None.** Scheduling needs speed and clarity; a canvas would compete with the date picker.

## 13. Character interactions

**None.** ORIN does not book, attend or summarise consultations in this scope. The visitor is speaking to a person, and the page must not blur that.

## 14. Calls to action

"Book a consultation" (primary, anchor) · "Request a time by form" (fallback) ·
"Send a project enquiry" → `/contact/` · "Prefer AI-assisted preparation?" →
`/ai/business-assessment/` (labelled preliminary).

## 15. Responsive behaviour

Scheduler stacks (month grid, then time slots, then details). Date picker is touch-friendly with 44 px targets. Sticky "Book" button on mobile only until the booking section. Sinhala date/time formatting is localised. 320 px safe.

## 16. Accessibility

Native date/time inputs where possible; keyboard-operable calendar with announced selection; timezone in text; errors linked; consent fieldset; focus moved to confirmation heading; no time-limit on the form; 200% zoom; Sinhala labels and validation.

## 17. SEO

| Item | Specification |
| --- | --- |
| Title pattern | `Book a Consultation \| BEYO.ND` |
| Meta description | 140–160 characters: a focused conversation, who it suits, no obligation, how to book |
| Schema | `WebPage` + `BreadcrumbList` + `ContactPoint` (only supplied channels) |
| Canonical / hreflang | Self-canonical; `en`, `si`, `x-default` |
| Notes | No `Service` or price markup until the owner supplies a real offering |

## 18. Analytics events

`page_view` · `booking_start` {source} · `slot_selected` {channel, language} ·
`booking_confirmed` {channel} · `booking_error` {error_class} ·
`fallback_form_start` / `fallback_form_submit` {outcome} ·
`cta_click` {cta_id, location} · `language_switch`.

Names, emails and topics are never sent to analytics.

## 19. Dependencies

Calendar/meeting provider `[OWNER INPUT REQUIRED]` · availability and timezone ·
CRM pipeline · confirmation and reminder email templates in both languages ·
privacy notice · consent configuration · Sinhala translation.

## 20. Acceptance criteria

- [ ] No account or payment is required to book.
- [ ] Duration, channel and language are either confirmed or clearly marked pending.
- [ ] The fallback request works when scheduling is unavailable or declined.
- [ ] Timezone is visible and correct.
- [ ] Confirmation is bilingual-capable and includes reschedule/cancel instructions.
- [ ] No AI is involved, and no Character appears.
- [ ] Data collected is minimal and explained before submission.

## Open questions

- Are consultations free, paid or scoped? `[OWNER INPUT REQUIRED]`
- Which channels are offered, and in which languages?
- Which scheduling provider, given cookie consent?
- Is there a response-time commitment for fallback requests?

## Related documentation

- [Contact page](contact.md) · [AI Experiences](ai-experiences.md) · [Client portal entry](client-portal-entry.md)
- [Legal pages](legal-pages.md) · [Business Intelligence page](business-intelligence.md)
- [User journeys](../../05-user-experience/user-journeys.md)
- [Master requirements](../../MASTER_REQUIREMENTS.md)

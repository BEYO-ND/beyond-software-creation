# Contact and Enquiry Pages Specification

**Status:** Proposed
**Owner:** Client services lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, CRM, privacy, security, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CRM-001, REQ-CRM-002, REQ-CRM-004, REQ-UX-004, REQ-PRV-001, REQ-PRV-004, REQ-SEC-003, REQ-INT-002

---

## 1. Purpose

Specifies Contact (`/contact/`, PG-022), the acknowledgement (`/contact/received/`,
PG-023) and the reference-based Status page (`/contact/status/`, PG-024): a
structured project enquiry, secure upload, reference number, consultation option,
a non-AI route and privacy microcopy.

## 2. Scope

Covers the public form experience in English and Sinhala. CRM pipelines, email
templates and storage implementation are integration concerns. Public contact
details are owner facts `[OWNER INPUT REQUIRED: email, phone, WhatsApp Business,
postal address]`. No AI is required to submit an enquiry.

## 3. Page identities

| Field | PG-022 Contact | PG-023 Received | PG-024 Status |
| --- | --- | --- | --- |
| URLs | `/contact/` · `/si/contact/` | `/contact/received/` · `/si/contact/received/` | `/contact/status/` · `/si/contact/status/` |
| Type / mode | Form/flow · Standard | Utility · Standard | Utility · Standard |
| Priority / phase | Must · 1 | Must · 1 | Must · 1 |
| Indexability / control | Index · Hybrid | Noindex · Hybrid | Noindex · Hybrid |

## 4. Contact – full specification (PG-022)

### 4.1 Purpose · Target audience · User intent

Let a person describe a real problem in their own language, attach what matters
safely and receive a reference: prospective clients, existing clients, technical
evaluators, partners, Sinhala speakers and accessibility users. Intent: "I want
to explain my problem, not fill a sales form."

### 4.2 Main message · Content hierarchy

Tell BEYO.ND the problem and constraints; a person reads it; you get a reference,
a next step and no spam. P0: H1, expectation, privacy microcopy, form. P1: direct
channels, consultation, what happens next and response window. P2: upload help,
FAQ, status lookup.

### 4.3 Page sections · Navigation

Hero · channels (only when supplied) · enquiry form · consultation link · what
happens next · upload help · FAQ · status link. Breadcrumb Home / Contact; steps
have Back, Continue and Save and exit; a persistent "Need a person now?" link
opens direct channels; Received and Status link back to Contact and Home.

### 4.4 Interactions

Autosave with visible expiry; drafts survive errors and timeouts; validation on
blur and an error summary on submit; file upload with button alternative and
removal; Turnstile (privacy-friendly, accessible alternative) plus honeypot and
rate limit; idempotent submit; success redirect with reference and an email copy
in the visitor's language; rate limiting explains the wait and offers email.

### 4.5 Enquiry steps

| Step | Fields | Why | Rules |
| --- | --- | --- | --- |
| 1 About you | Name, email, organisation, role, phone (optional), preferred language | Reply and route | Email validated; phone optional |
| 2 Problem | Title, description, affected users, current systems, desired outcome | Understand before proposing | 50–5,000 characters; prompts |
| 3 Context | Industry, division interest, timeline, budget range, compliance/accessibility needs | Judge fit without forcing disclosure | Budget has "prefer not to say" |
| 4 Files | Optional upload | Evidence only | See §4.6 |
| 5 Consent | Privacy acknowledgement, contact consent, optional research/updates consent | Purpose and choice | Contact consent required; marketing separate and unticked |
| 6 Review | Summary with edit links | Correct before sending | – |
| 7 Submit | Abuse protection | – | Reference issued |

### 4.6 Secure upload

Private bucket, short-lived signed URLs, server-side type/size validation,
malware scan, no execution, per-file limits `[OWNER INPUT REQUIRED]`, retention
stated before upload, deletion route. Proposed types: PDF, DOCX, PNG, JPG. Never
request passwords, card data, national ID scans or medical records.

### 4.7 3D experiences · Character interactions

**3D: none** – forms need predictability and performance. **Character: none** –
ORIN is suppressed throughout the enquiry and status flow so it cannot distract,
intercept input or imply it handles the submission.

### 4.8 Calls to action · Responsive behaviour

Send the enquiry (primary) · Save and continue later · Book a consultation ·
Email directly `[OWNER INPUT REQUIRED]` · Check an existing enquiry. One field
group per screen on mobile; sticky actions never cover privacy text; uploads
stack; review summary collapses; status timeline is vertical; Sinhala and 320 px
support apply.

### 4.9 Accessibility · SEO

Persistent labels, fieldsets, error summary with links, `aria-describedby`, file
button, announced progress, timeout warning, focused success heading, CAPTCHA
alternative, 200% zoom, bilingual labels and validation. SEO:
`Contact BEYO.ND – Start a Project Enquiry`; `ContactPage` + `Organization`
(`ContactPoint` only for supplied channels) + `BreadcrumbList`; self-canonical;
`en`, `si`, `x-default`; no response-time claim.

### 4.10 Analytics events · Dependencies

`contact_form_start` · `contact_step_view` {step} · `contact_step_complete`
{step, duration_bucket} · `upload_attempt` {file_type, size_bucket, outcome} ·
`contact_submit` {outcome, error_class} · `contact_reference_view` ·
`consultation_click` · `direct_channel_click` · `status_lookup` {outcome}.

Names, emails, descriptions, file names and references are never sent. Dependencies:
CRM enquiry abstraction, transactional email, private storage and scanning,
Turnstile/rate limiting, consent configuration, privacy policy, reference format
`[DECISION PENDING]`, response-time commitment `[OWNER INPUT REQUIRED]`, Sinhala
translation.

### 4.11 Acceptance criteria

- [ ] Completable without AI, without an account, and without JS for the core path.
- [ ] Every field states why it is needed; budget is optional.
- [ ] Uploads are private, validated and scanned; retention is stated first.
- [ ] A reference is issued and emailed; the status page can use it.
- [ ] Errors and timeouts never lose input.
- [ ] Marketing consent is separate and unticked.
- [ ] Received and status pages are `noindex` with no personal data in the URL.
- [ ] Abuse protection has an accessible alternative.

## 5. PG-023 Enquiry received

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Confirm submission and reduce anxiety · anyone who just submitted, including Sinhala readers · "Did it send? What now?" |
| Main message · Content hierarchy | Received, with a reference; a person will review it · P0 confirmation and reference; P0 next steps and response window; P1 email copy note; P2 status link and consultation. |
| Page sections · Navigation | Confirmation, copyable reference, what happens next, status link, contact fallback · no form; links to Home, Status and Contact. |
| Interactions · 3D · Character | Copy reference with announcement; status needs the reference · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Check status · Book a consultation · Back to Home · single column, no marketing above confirmation · focus to H1, status is text, reference readable · `Enquiry Received \| BEYO.ND`, `noindex, nofollow`, no schema or hreflang. |
| Analytics · Dependencies | `contact_reference_view`, `status_link_click`, `consultation_click` · reference format, email delivery, CRM record. |
| Acceptance criteria | Reference matches the email; no data leak in the URL; refresh does not resubmit. |

## 6. PG-024 Enquiry status

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Show progress without an account · returning enquirers and clients · "Where is my request?" |
| Main message · Content hierarchy | Enter your reference and email to see a high-level status · P0 lookup; P0 timeline; P1 what each state means; P2 contact if stuck. |
| Page sections · Navigation | Lookup, timeline, definitions, contact fallback · back to Contact; no login. |
| Interactions · 3D · Character | Reference + email (or emailed code) lookup; generic errors; no enumeration; rate limited; no auto-refresh · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Check status · Contact the team · vertical timeline, large targets · generic linked errors, no timing differences, status announced · `Enquiry Status \| BEYO.ND`, `noindex, nofollow`, no hreflang. |
| Analytics · Dependencies | `status_lookup` {outcome}, `contact_fallback_click` · CRM status model, reference format, anti-enumeration design. |
| Acceptance criteria | No personal data in the URL; identical response for unknown reference and wrong email; plain-language statuses; internal notes never shown. |

## Open questions

- Which direct channels are public? `[OWNER INPUT REQUIRED]`
- Response-time commitment and working hours?
- Reference format, and whether status needs email plus reference or a one-time code?
- Retention for enquiries, drafts and uploads? `[DECISION PENDING: privacy review]`
- Are consultations offered in Sinhala, English or both?

## Related documentation

- [Consultation page](consultation.md) · [Client portal entry](client-portal-entry.md) · [AI Experiences](ai-experiences.md) · [Legal pages](legal-pages.md) · [Utility pages](utility-pages.md)
- [User journeys](../../05-user-experience/user-journeys.md) · [Interaction design](../../05-user-experience/interaction-design.md)
- [Master requirements](../../MASTER_REQUIREMENTS.md)

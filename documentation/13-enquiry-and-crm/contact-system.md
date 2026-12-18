# Contact System

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]` · Content lead `[OWNER INPUT REQUIRED]`
**Audience:** product, UX, engineering, security, privacy, content, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CRM-001, REQ-CRM-002, REQ-UX-004, REQ-PRV-001, REQ-SEC-003, REQ-A11Y-001, REQ-ANL-002

---

## 1. Purpose and scope

Specifies the public contact surface of beyond.lk for PG-022 (Contact), PG-023
(Enquiry received) and PG-024 (Enquiry status): routes, fields and their
purposes, validation, abuse protection, uploads, acknowledgement and reference
tracking. Discovery questions are in [project discovery](project-discovery.md);
the lifecycle is in [enquiry workflows](enquiry-workflows.md). CMS admin and
the future portal are out of scope.

## 2. Context and constraints

No implementation exists. Contact channels are `[OWNER INPUT REQUIRED: email,
phone, address, WhatsApp]`. Abuse protection follows
[ADR-012](../15-technical-architecture/architecture-decision-records/ADR-012-form-abuse-protection.md).
Stack direction: Next.js route handlers/server actions, PostgreSQL, Redis rate
limits, private S3 uploads, SES email, Cloudflare Turnstile. A reduced
server-rendered form works without client JavaScript.

## 3. Contact routes

| Route | Audience | Intent | AI | Data |
| --- | --- | --- | --- | --- |
| General contact | Anyone | Non-project question | No | Name, email, message, optional organisation |
| Project enquiry | Prospective client | Structured brief | Optional draft | Discovery fields |
| Consultation | Prospective client | Book a person | Optional helper | Scheduling fields |
| Existing-client support | Client | Active engagement issue | No | Name, email, organisation, engagement reference |
| Security disclosure | Researcher | Responsible disclosure | No | Reporter contact, affected asset, description |
| Non-AI alternative | Anyone | Reach a person without AI | No | As chosen route, AI step skipped |

Each route has its own heading and purpose. Support and security contacts are
`[OWNER INPUT REQUIRED]`; no address is hard-coded.

## 4. Field model

Every field has a purpose; fields without one are not built.

| Field | Req. | Purpose | Validation |
| --- | --- | --- | --- |
| Name | Yes | Address the person | 2–120 chars |
| Organisation / role | No | Business context | ≤160 / ≤120 chars |
| Email | Yes | Only guaranteed reply channel | ≤254 chars, normalised |
| Phone / WhatsApp | No | Faster follow-up if consented | E.164 |
| Preferred language | No | Reply language | `en`/`si`, defaults to locale |
| Enquiry type | Yes | Routing | general, project, consultation, support, security |
| Summary | Yes | Understand the request | 20–2,000 chars (4,000 discovery) |
| Goals, constraints, systems | No | Qualification | ≤1,000 chars each |
| Timeline / budget range | No | Prioritisation, never a promise | Enum; "prefer not to say" always present |
| Files | No | Receive documents | See §6 |
| Contact consent | Yes | Basis to reply | Unticked checkbox |
| Marketing consent | No | Future updates only | Separate, unticked |
| Privacy acknowledgement | Yes | Notice understood | Link to `/privacy/` |
| Source / UTM, brief ID | No | Attribution, draft link | First-party values, UUID |
| Turnstile token / honeypot | Technical | Abuse protection | Verified, not stored |

## 5. Validation and privacy microcopy

Zod schemas are shared but the server is authoritative. Unknown fields are
stripped, oversized payloads rejected before parsing, HTML refused and Markdown
escaped in internal views. A project enquiry without a summary fails; marketing
consent requires an email.

- **EN:** "We use these details only to respond to your enquiry. We do not sell your data and do not use it to train AI models. You can ask us to delete it."
- **SI (draft, native review required):** "ඔබගේ විස්තර භාවිතා කරන්නේ ඔබගේ විමසුමට පිළිතුරු දීමට පමණි. අපි ඒවා අලෙවි නොකරමු. ඔබට ඒවා මකා දැමීමට ඉල්ලිය හැකිය."

Retention is shown before submission: `[DECISION PENDING: enquiry retention period]`.

## 6. Secure upload

| Control | Specification |
| --- | --- |
| Storage | Private S3, no public ACLs, lifecycle rules |
| Transfer | Signed PUT URL valid 10–15 min after validation |
| Types / limits | PDF, DOCX, DOC, PNG, JPEG; 10 MB per file, 5 files `[DECISION PENDING]` |
| Checks | Magic bytes, extension/MIME agreement, no executables or archives |
| Quarantine | Scanned before promotion; infected files deleted and security notified |
| Access / retention | Signed GET URLs for authorised staff, audited; deleted with the enquiry |

An enquiry is never blocked because a file failed; the text can be submitted.

Legacy `.doc` is discouraged and should be dropped unless the owner requires it: macro-bearing formats are scanned in quarantine and never opened directly on a staff workstation.

## 7. References and acknowledgement

Format: `[DECISION PENDING]`; Proposed `BEY-{YY}{MM}-{6 Base32 chars}`.
References are unique, contain no personal data, are not sequential-only and
are not the sole secret: lookup needs the email or a signed token.

- **EN:** "Thank you. Your enquiry has been received. Reference: {reference}. We will reply to the email address you provided. Track it at /contact/status/."
- **SI (draft, native review required):** "ස්තූතියි. ඔබගේ විමසුම අපට ලැබී ඇත. යොමු අංකය: {reference}. අපි ඔබ දුන් ඊමේල් ලිපිනයට පිළිතුරු දෙන්නෙමු."

No response time is promised: `[OWNER INPUT REQUIRED: response-time targets]`.

## 8. Abuse protection and rate limits

| Control | Proposed default |
| --- | --- |
| Turnstile | Every submission; server `siteverify` with action/hostname checks |
| Per IP / session | 5 per hour and 20 per day / 3 per 10 minutes |
| Progressive delay | After the third attempt |
| Honeypot / timing | Hidden field empty; fast completion flagged, not rejected |
| WAF | Cloudflare managed rules and rate limiting |

Blocked users see a readable reason and the non-AI route. If Redis is
unavailable, submissions fail closed with the alternative shown
([system architecture](../15-technical-architecture/system-architecture.md)).

## 9. Status page and accessibility

PG-024 takes a reference plus email or signed token and shows public state,
last update, next step and contact option, never notes, owners, scores or
documents. It is rate-limited, `noindex` and returns one generic message on
failure; correction and deletion requests start here.

WCAG 2.2 AA: labelled controls, fieldset/legend, autocomplete tokens, inline
errors plus a focused summary, target ≥24 px, visible focus, no colour-only
meaning. Turnstile alternatives are enabled; timeouts warn and can be extended;
Sinhala uses correct `lang` metadata.

## 10. Analytics events

| Event | Trigger | Properties (no PII) |
| --- | --- | --- |
| `contact_view` / `contact_start` | Page viewed / first interaction | `locale`, `route` |
| `contact_step_complete` | Step advanced | `step` |
| `contact_submit` | Server accepted | `route`, `has_files`, `has_brief` |
| `contact_error` | Validation/server error | `error_code`, `field_group` |
| `contact_abuse_blocked` | Rate/Turnstile failure | `reason_code` |
| `upload_rejected` | File refused or infected | `reason_code`, `mime_class` |

Events are aggregate only and never include names, emails, contents or file names.

## 11. Error states

| Error | Message | Recovery |
| --- | --- | --- |
| Validation | Specific hint | Inline correction, data preserved |
| Turnstile | "Please retry the verification" | Retry, alternative contact |
| Rate limited | "Too many attempts; try later or email us" | Alternative route |
| Upload rejected | Generic reason | Replace or remove file |
| Storage failure | "Submit the text now" | Retry link for the file |
| Server error | "Something went wrong; your text is preserved" | Copy, retry or email |
| Duplicate | "This looks like a duplicate" | Link to existing reference |

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Spam floods | Inbox and cost | Layered controls |
| Malware upload | Staff and systems | Private bucket, quarantine, scanning |
| Reference enumeration | Privacy | Email/token requirement, vague errors |
| Email deliverability | Missed acknowledgements | Domain authentication, bounce handling |
| CAPTCHA accessibility | Blocked users | Alternatives, non-AI route, testing |
| Weak Sinhala | Mistrust | Native review |

## 13. Acceptance criteria

- [ ] Every field has a purpose and validation rule.
- [ ] Turnstile is verified server-side and tested.
- [ ] Upload allowlist, size limit and scan path are tested.
- [ ] No personal data in URLs, analytics or logs.
- [ ] The form is keyboard and screen-reader usable without client JavaScript.
- [ ] Acknowledgement is bilingual and promises no response time.
- [ ] Status lookup resists enumeration.
- [ ] ADR-012 controls trace to this document.

## Related documentation

- [Project discovery](project-discovery.md)
- [Enquiry workflows](enquiry-workflows.md)
- [Consultation scheduling](consultation-scheduling.md)
- [Communication architecture](../14-integrations-and-communications/communication-architecture.md)
- [ADR-012: Form abuse protection](../15-technical-architecture/architecture-decision-records/ADR-012-form-abuse-protection.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)

# Publishing Workflows

**Status:** Proposed
**Owner:** Content manager `[OWNER INPUT REQUIRED]`
**Audience:** content, administration, engineering, QA, translation reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-002, REQ-CMS-003, REQ-CMS-004, REQ-I18N-004

---

## 1. Purpose

Defines the editorial state machine every public entry follows. It makes review
visible, prevents accidental publication and preserves an auditable record of
who approved what, in which language, at which version.

## 2. Scope

Applies to all public collections in [content models](content-models.md).
Media follows the same states at asset level. Permission records and lifecycle
status can block transitions but are not themselves edited through this
workflow. Roles are defined in [RBAC](rbac.md).

## 3. States

| State | Meaning | Publicly visible | Editable |
| --- | --- | --- | --- |
| Draft | Work in progress | No | Author and above |
| In Review | Submitted for editorial review | No | Reviewers may comment |
| Approved | Content and claims accepted | No | Locked except by approver |
| Scheduled | Approved with a future publication time | No | Publisher or administrator |
| Published | Live on the public site | Yes | Creates a new draft on edit |
| Archived | Removed from public view, retained | No | Administrator |

An entry has one state per locale. English and Sinhala are tracked separately
but share a translation group.

## 4. Transitions

| From | To | Who may perform | Conditions |
| --- | --- | --- | --- |
| Draft | In Review | Author, Content Manager | Required fields valid, English complete |
| In Review | Draft | Author, Reviewer, Content Manager | Feedback recorded |
| In Review | Approved | Content Manager, Marketing Manager, Product Manager | No blocking comments, claims sourced |
| Approved | Draft | Approver, Content Manager | Material change after approval |
| Approved | Scheduled | Publisher, Website Administrator | Publication date future, all gates passed |
| Approved | Published | Publisher, Website Administrator | Immediate publication permitted |
| Scheduled | Published | System job, Publisher | Reached time, still approved |
| Scheduled | Approved | Publisher, Administrator | Cancelled schedule |
| Published | Archived | Content Manager, Website Administrator | Reason recorded |
| Archived | Draft | Administrator | Restore as new draft |
| Published | Draft (emergency unpublish) | Website Administrator, Super Administrator | Reason mandatory, audited, hold flag set |

A user who authors content cannot approve the same version unless they hold
an explicitly authorised overrides capability; segregation of duties is enforced
by RBAC.

## 5. Workflow rules

The transitions table is authoritative. The diagram is omitted deliberately: a
state machine that exists twice drifts, and this document must have one source
of truth.

## 6. Preview

Preview is available from every state to authorised users. Reviewers see the
real frontend with the entry's locale, draft media and permission-redacted
fields. Preview links expire, are `noindex` and never expose internal notes.
Approval requires a preview of the exact version being approved.

## 7. Emergency unpublish

An administrator can unpublish immediately for legal, confidentiality, security
or factual reasons. The action requires a reason code and note, notifies the
content manager and owner, and creates an audit event. Re-publication requires a
new approval. Emergency unpublish is reviewed monthly for abuse.

## 8. Translation workflow

1. English is authored and approved first.
2. The translation group is created or updated.
3. A qualified translator produces the Sinhala draft; machine translation is
   allowed only as a labelled draft.
4. A native reviewer checks terminology, claims and SEO fields.
5. Sinhala enters the same review and approval states independently.
6. If Sinhala is not published, the English page displays a language notice.
7. Material English changes reset the Sinhala review state.

## 9. Version diffs

Every transition records a version. Reviewers can compare text, metadata, media
and relationships against the previously approved version. Diffs are readable
in the admin and stored with the audit trail. A restored version becomes a new
draft rather than deleting history.

## 10. Notifications

| Event | Recipients | Channel |
| --- | --- | --- |
| Submitted for review | Reviewers for that collection | Email and in-app |
| Changes requested | Author | Email and in-app |
| Approved | Author, publisher | In-app |
| Scheduled | Content manager | In-app |
| Published or failed | Author, publisher, administrator on failure | Email |
| Permission or review date expiring | Content manager, portfolio lead | Email at 30 and 7 days |
| Emergency unpublish | Owner, content manager, administrator | Email immediately |

Notifications contain no confidential body text, only the entry title and a link
to the admin.

## 11. Publication gates

Before a publish transition the system checks: required fields, claim provenance,
permission validity, lifecycle status, translation status, SEO basics, media
rights, no unresolved blocking comments, review date in the future and the
absence of a confidentiality hold. A failed gate returns a specific message.

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Approver rubber-stamping | Quality and claim failures | Preview requirement, audit report of approval times |
| Scheduled job outage | Missed publication | Retries, alerting, manual publish with audit |
| Translation approved without native review | Public language errors | Reviewer qualification and state tracking |
| Emergency unpublish misuse | Censorship or confusion | Reason code, monthly review, notification |
| Stale approved entry published later | Outdated claims | Re-validation at publish time |

## 13. Acceptance criteria

- [ ] No public entry can reach Published without passing the gates.
- [ ] Each transition records actor, timestamp, version and reason.
- [ ] Authors cannot approve their own content by default.
- [ ] Scheduled publication re-validates permission and review dates.
- [ ] Emergency unpublish is immediate, reasoned and audited.
- [ ] Locale states are independent and visible in the admin.
- [ ] Version diffs are readable and restorable.

## 14. Related documentation

- [CMS requirements](cms-requirements.md)
- [Content models](content-models.md)
- [Administration architecture](administration-architecture.md)
- [RBAC](rbac.md)
- [Audit logging](audit-logging.md)
- [Media management](media-management.md)
- [Portfolio content model](../11-portfolio-and-products/portfolio-content-model.md)
- [ADR-004: CMS](../15-technical-architecture/architecture-decision-records/ADR-004-cms.md)

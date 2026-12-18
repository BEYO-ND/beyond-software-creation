# Role-Based Access Control

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** administrators, security, content operations, engineering, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-003, REQ-CMS-004, REQ-SEC-002

---

## 1. Purpose

Defines who may see and change what in the administration system. The system will hold client-confidential content, permission records and personal enquiry data, so access is granted by task, reviewed regularly and removed promptly.

## 2. Scope

Covers CMS and administration permissions. It does not cover public-site access (which is anonymous), future client-portal identity, or infrastructure credentials. Workflow states are defined in [publishing workflows](publishing-workflows.md).

## 3. Principles

1. Least privilege and default deny: the smallest permission that completes the task; no access unless granted.
2. Segregation of duties: author, approver and publisher are separate where risk is high.
3. Role plus scope: a role grants actions; scope limits which collections or locales.
4. Regular review: access is a maintained asset, not a one-time setup.
5. MFA everywhere, step-up for sensitive actions, and every permission change audited.

## 4. Permission taxonomy

Permissions are expressed as `resource:action` and grouped.

| Resource | Actions |
| --- | --- |
| Entry (per collection) | `read`, `create`, `update`, `delete`, `submit`, `approve`, `publish`, `unpublish`, `archive`, `restore` |
| Media | `read`, `upload`, `update`, `delete`, `manage-rights` |
| User and role | `read`, `invite`, `create`, `update-role`, `assign`, `delete`, `reset-mfa`, `deactivate` |
| Settings, navigation and SEO | `read`, `update`, `publish` |
| Permission record | `read`, `create`, `update`, `revoke` |
| Enquiry | `read`, `assign`, `update-status`, `export`, `delete` |
| Audit | `read`, `export` |
| System | `view-jobs`, `retry-job`, `manage-integrations` |

Field-level restrictions overlay the taxonomy: permission records, consent metadata, internal notes and personal data are visible only to roles that need them.

## 5. Predefined roles

| Role | Intended holder | Primary purpose |
| --- | --- | --- |
| Super Administrator | Owner or delegated platform owner | Full configuration, user and security management |
| Website Administrator | Web operations lead | Site settings, navigation, publication, operations |
| Content Manager | Editorial lead | Content lifecycle, review and approval |
| Marketing Manager | Marketing lead | Announcements, insights, enquiries, SEO |
| Research Editor | R&D editorial | Research and publications |
| Product Manager | Product owner | Products, experiences and related AI features |
| Technical Administrator | Engineering operations | Integrations, jobs, technical configuration, audit read |

## 6. Permission matrix

Legend: ✓ full · S scoped/own items · R read-only · – none.

| Capability | Super Admin | Website Admin | Content Manager | Marketing Manager | Research Editor | Product Manager | Technical Admin |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Pages read | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | R |
| Pages create/edit | ✓ | ✓ | ✓ | S | S | S | – |
| Pages approve | ✓ | ✓ | ✓ | – | – | – | – |
| Pages publish/unpublish | ✓ | ✓ | S | – | – | – | – |
| Portfolio read | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | R |
| Portfolio create/edit | ✓ | ✓ | ✓ | – | S (research) | S (products) | – |
| Portfolio approve | ✓ | ✓ | ✓ | – | S (research) | S (products) | – |
| Portfolio publish | ✓ | ✓ | S | – | – | S (products) | – |
| Case studies and permission records | ✓ | ✓ | ✓ (no self-approve) | – | – | – | R |
| Media upload/edit | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – |
| Media rights and consent | ✓ | ✓ | ✓ | – | – | – | R |
| Navigation and SEO globals | ✓ | ✓ | S | S | – | – | – |
| Enquiries | ✓ | ✓ | R | ✓ | – | – | R |
| Users and roles | ✓ | S (no Super Admin creation) | – | – | – | – | – |
| Audit read/export | ✓ | R | – | – | – | – | R |
| System jobs and integrations | ✓ | S | – | – | – | – | ✓ |

## 7. Custom roles

Custom roles are composed from the taxonomy with a documented business reason, an owner, a scope and a review date. They cannot exceed the creator's own permissions, and only Super Administrators can create them. Each role has a description, a permission list and at least one named holder. Unused roles are removed at review.

## 8. Segregation of duties

| Activity | Cannot be performed by the same person in one workflow |
| --- | --- |
| Case study publication | Author and final approver |
| Permission record or privileged role change | Requester/initiator and approver/confirmer |
| Audit export review | Exporter and sole reviewer |
| Emergency unpublish | Decider and sole recorder (a second person reviews within 5 days) |

Small-team reality may require overrides. An override is explicit, time-bound, reasoned and audited, never a silent second role.

## 9. MFA requirements

| Role or action | MFA | Step-up re-authentication |
| --- | --- | --- |
| All admin accounts | Required | – |
| Super Administrator | Required, passkey preferred | Publish, role change, MFA reset, export |
| Website Administrator | Required | Publish, settings change, user changes |
| Technical Administrator | Required | Integration secrets, job retry, audit export |
| Content, Marketing, Research, Product | Required | Case study publish, permission edit, sensitive exports |

Recovery codes are stored hashed, issued once, and MFA reset is a two-person audited process.

## 10. Access review

| Review | Frequency | Owner | Evidence |
| --- | --- | --- | --- |
| Privileged roles | Quarterly | Super Administrator | Signed review record |
| All admin accounts and custom roles | Every six months | Technical lead and role owners | Exported user list and role inventory with decisions |
| Dormant accounts (60 days inactive → report; disabled at 90 days) | Monthly | Administrator | Automated report |
| After a role change or incident | Immediately | Super Administrator | Audit entry |

Reviews confirm each account is still needed, still least-privileged and still MFA-enrolled. Findings are closed within 14 days.

## 11. Offboarding

1. On the day of departure or role end, disable the account and revoke all sessions and API keys.
2. Remove MFA devices and recovery codes; reassign owned drafts, permission records and media.
3. Rotate shared secrets and record the action in the audit log and access review; contractor access expires at the engagement end date.

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Role sprawl | Excessive access | Composition rules, review, unused-role removal |
| Super Administrator used for routine work | Weak accountability | Dedicated roles, audit review |
| MFA fatigue or bypass | Account compromise | Step-up, passkeys, rate limits |
| Overrides become permanent | Segregation bypass | Time-bound override with expiry and review |

## 13. Acceptance criteria

- [ ] Anonymous and non-admin users cannot reach admin resources, and every admin action is authorised by a role and scope.
- [ ] All seven predefined roles are implemented with the documented matrix.
- [ ] MFA is enforced at login and step-up for sensitive actions.
- [ ] Access reviews occur at the stated cadence with recorded evidence.
- [ ] Offboarding completes within one business day and is audited.
- [ ] Custom roles cannot exceed their creator's permissions.

## 14. Related documentation

- [CMS requirements](cms-requirements.md)
- [Administration architecture](administration-architecture.md)
- [Publishing workflows](publishing-workflows.md)
- [Audit logging](audit-logging.md)
- [Confidentiality rules](../11-portfolio-and-products/confidentiality-rules.md)
- [ADR-004: CMS](../15-technical-architecture/architecture-decision-records/ADR-004-cms.md)

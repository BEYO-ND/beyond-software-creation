# Audit Logging

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineering, security, administrators, compliance reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-004, REQ-SEC-005, REQ-PRV-001

---

## 1. Purpose

Records who did what, when and to which content, so that publication, permission and access decisions can be reconstructed. The log is evidence, not a debugging convenience: it must be complete, append-only and readable by an authorised human without access to the application database.

## 2. Scope

Covers audit events from the CMS, administration surfaces, authentication and content operations. Application performance logs, access logs and AI observability are separate systems. Retention of enquiry personal data is governed by privacy documentation.

## 3. Event catalogue

| Category | Events | Minimum fields |
| --- | --- | --- |
| Authentication | Login success/failure, logout, MFA challenge, MFA reset, session revocation, password change | Actor, result, IP hash, user agent family, time |
| Authorisation | Role change, permission grant/revoke, scope change, custom role edit | Actor, target user, before/after role |
| Content | Create, update, submit, approve, reject, restore version | Actor, collection, entry ID, version, changed fields summary |
| Publication | Publish, schedule, cancel schedule, unpublish, emergency unpublish, archive | Actor, entry, locale, reason code |
| Permission records | Create, update, revoke, expiry | Actor, record ID, client reference (restricted), scope summary |
| Media | Upload, replace, delete, rights change, consent change | Actor, asset ID, MIME type, hash |
| Exports | Audit export, enquiry export, content export | Actor, format, record count, reason |
| Deletion | Entry, media, user, role deletion | Actor, object, recoverability |
| Administration | Settings change, navigation change, integration change, job retry | Actor, setting, before/after (non-secret) |
| Access anomalies | Repeated failures, impossible travel signal, rate limit, dormant account use | Actor or account, signal, action taken |

Secrets, passwords, MFA codes and full personal data are never recorded.

## 4. Event schema

```jsonc
{
  "id": "evt_01HX...",
  "occurredAt": "2026-12-18T09:14:03Z",
  "actorId": "usr_...",
  "actorRole": "content-manager",
  "action": "entry.publish",
  "resourceType": "case-study",
  "resourceId": "cs_...",
  "locale": "en",
  "result": "success",
  "reasonCode": "routine",
  "requestId": "req_...",
  "ipHash": "sha256:...",
  "userAgentFamily": "Firefox on Linux",
  "metadata": { "versionId": "v42", "permissionRecordId": "PR-2026-014" },
  "previousHash": "sha256:...",
  "hash": "sha256:..."
}
```

Metadata is a small, typed object. Full before/after content is stored as version references, not duplicated into the log.

## 5. Immutable append-only design

- The application writes through a database role that has `INSERT` only; no `UPDATE` or `DELETE` grant exists.
- Each record includes a hash of the previous record and its own canonical payload, forming a hash chain per day or per stream.
- Daily chain heads are exported to write-once object storage (S3 Object Lock in compliance mode, or an equivalent).
- Administrators cannot edit or delete events through the CMS; no UI exists for it.
- Log writes happen in the same transaction as the audited action where feasible; a failed audit write fails the action.
- Application logs are not the audit record; exporting to the immutable store is part of the pipeline.

## 6. Retention

| Tier | Retention | Storage |
| --- | --- | --- |
| Hot, queryable | 24 months | PostgreSQL audit schema, read replica allowed |
| Warm archive | 7 years | S3 Object Lock, lifecycle-managed |
| Authentication failures | 24 months hot, then archive | As above |
| Exports of the audit log | Recorded and themselves archived | As above |

Final retention is subject to legal and owner review `[DECISION PENDING: statutory retention period]`. Deletion at expiry is documented and applies to the whole tier, not selected records.

## 7. PII minimisation

The log stores actor IDs and role names, not email addresses or names, which are resolved from the user table at read time. IP addresses are hashed with a rotating salt. Request bodies, uploaded files and free-text notes are excluded. Where an event concerns a data subject, only the record identifier is stored. Access to the log is itself restricted and audited.

## 8. Review process

| Review | Frequency | Reviewer | Focus |
| --- | --- | --- | --- |
| Failed logins and lockouts | Weekly | Technical Administrator | Brute force, credential stuffing |
| Privileged actions | Monthly | Super Administrator | Role changes, settings, exports |
| Publication and permission changes | Monthly | Content Manager | Unapproved or anomalous publication |
| Emergency unpublish | Within 5 days | Owner or delegate | Justification and containment |
| Access anomalies | As alerted | Technical Administrator | Dormant accounts, unusual location |
| Full sample review | Quarterly | Security reviewer | Random sample and chain verification |

Findings are recorded with an owner, action and closure date. Repeated anomalies trigger incident response.

## 9. Tamper evidence

Verification recomputes the hash chain and compares daily heads with the immutable store. A mismatch is a security incident: the affected period is quarantined, the cause investigated and the incident logged outside the suspect chain. Verification runs daily automatically and quarterly by a human.

## 10. Access

| Role | Access |
| --- | --- |
| Super Administrator | Read, filtered export with reason |
| Technical Administrator | Read, operational export for investigations |
| External auditor (time-bound) | Read-only, specific date range, NDA and audit trail |
| Content Manager | Read own collection's publication events |
| Everyone else | No access |

Exports are watermarked, expire, and are stored in a restricted location. No one can alter or delete the record of their own access.

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Audit write failure ignored | Missing evidence | Transactional write or fail-closed action |
| Log contains secrets or personal data | New breach | Schema allow-list, redaction tests |
| Shared admin accounts | Attribution lost | Named accounts, MFA, no human shared accounts |
| Retention too short or too long | Legal or privacy harm | Owner and legal review, documented lifecycle |
| Tamper detection untested | False confidence | Automated verification with alerting |

## 12. Acceptance criteria

- [ ] Every catalogue event is emitted with the documented fields.
- [ ] No application role can update or delete audit records.
- [ ] Hash-chain verification runs daily and alerts on mismatch.
- [ ] Exports require a reason and are themselves audited.
- [ ] Personal data and secrets are absent from stored events.
- [ ] Quarterly human review is recorded with findings.
- [ ] Retention follows the approved schedule.

## 13. Related documentation

- [CMS requirements](cms-requirements.md)
- [Administration architecture](administration-architecture.md)
- [RBAC](rbac.md)
- [Publishing workflows](publishing-workflows.md)
- [Confidentiality rules](../11-portfolio-and-products/confidentiality-rules.md)
- [ADR-004: CMS](../15-technical-architecture/architecture-decision-records/ADR-004-cms.md)
- [Decision register](../00-project-governance/decision-register.md)

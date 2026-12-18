# Data Classification

**Status:** Proposed
**Owner:** Security reviewer / privacy reviewer `[OWNER INPUT REQUIRED]`
**Audience:** engineers, content editors, data handlers, reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRV-001, REQ-PRV-004, REQ-SEC-002

---

## 1. Purpose

Defines the classification levels used across BEYO.ND, with examples and handling rules for storage, transmission, sharing, access and retention. Classification determines the controls applied to a dataset and must be assigned before a new field or integration is built.

## 2. Scope

Applies to all data created, received, stored, processed or transmitted by the BEYO.ND platform, including CMS content, visitor submissions, AI conversations, logs, backups, source code and brand assets. It does not govern confidential business documents held outside this system.

## 3. Levels

| Level | Definition | Impact if disclosed |
| --- | --- | --- |
| **Public** | Intended for anyone; already or soon to be published | None |
| **Internal** | Needed for operations; not personal and not secret | Minor embarrassment or operational advantage |
| **Confidential** | Business-sensitive or personal data with limited harm | Commercial harm or limited personal impact |
| **Restricted** | Secrets, credentials, or sensitive personal data with serious harm | Severe harm to a person or to the business |

Restricted is the highest level; when unsure between two levels, choose the higher.

## 4. Examples

| Level | Examples |
| --- | --- |
| Public | Published pages, insights, product descriptions, brand logo once published, job-independent marketing copy |
| Internal | Draft content, internal style guides, search analytics aggregates, AI system prompts, evaluation datasets, configuration without secrets |
| Confidential | Enquiry names, emails, phone numbers and project descriptions; uploaded business documents; CRM notes; audit logs; admin account metadata; message transcripts |
| Restricted | Passwords and password hashes, MFA secrets, API keys, session tokens, break-glass credentials, government identifiers, health or financial data volunteered in a brief, unreviewed voice recordings, database backups |

## 5. Personal and sensitive personal data

Personal data is any information relating to an identified or identifiable person. It is at least Confidential. Sensitive personal data (for example health, biometric, financial, religious or ethnic data, or identity numbers) is Restricted. Voice audio, transcripts and uploaded documents may contain either and are treated as Restricted until reviewed.

Special handling:
- Do not send Restricted data to an LLM provider unless the feature is explicitly designed and consented.
- Do not place personal data in URLs, filenames, cache keys, analytics event properties or logs.
- Redact before sharing with a subprocessor that does not need it.

## 6. Handling rules

| Rule | Public | Internal | Confidential | Restricted |
| --- | --- | --- | --- | --- |
| Storage | CDN/S3 public media | Private S3 / Postgres | Encrypted Postgres / private S3 | Encrypted, access-controlled, minimal copies |
| Transmission | TLS | TLS | TLS | TLS, short-lived signed access |
| Access | Anyone | Staff | Need-to-know staff role | Named individuals, MFA, audited |
| Sharing | Allowed | With approval | DPA and need-to-know | Owner/security approval only |
| Logging | Allowed | Safe fields only | Redacted | Never; hash or redact at boundary |
| Export | Standard | Standard | Approved export, logged | Explicit approval, encrypted, logged |
| Retention | Published life | Per content policy | Per [Data Retention](data-retention.md) | Shortest justified period |
| Destruction | To trash | Deletion job | Anonymise/delete job | Verified deletion, backups per caveat |

## 7. Access rules

Access follows least privilege and role:

- Public: no authentication.
- Internal: staff with a relevant role.
- Confidential: roles such as enquiry manager, content publisher, analytics viewer; no blanket "staff".
- Restricted: named administrators with MFA; secrets only through Secrets Manager; break-glass is audited.

Access to Confidential and Restricted data is logged. Exports are logged with actor, reason and row count.

## 8. Labeling in systems

| System | Mechanism |
| --- | --- |
| Database | Column comments and domain prefixes (`enquiry`, `audit`, `ai_`); data dictionary entry |
| S3 | Bucket class and prefix encode handling (`uploads-private`, `brand-assets`) |
| Logs | Redaction rules tagged by field name and classification |
| AI traces | Langfuse tags (`internal`, `redacted`) and short retention |
| Documents | Metadata header and a classification line in each architecture/security doc |

A field's classification travels with it through exports, backups and analytics.

## 9. Retention linkage

Each classification maps to retention: Public until unpublished; Internal 24 months unless operational; Confidential per enquiry/CRM schedule; Restricted as short as possible. Legal holds override deletion and are recorded. See [Data Retention](data-retention.md).

## 10. Incident implications

A suspected exposure of Confidential data is at least a medium incident; Restricted data is always high severity. Classification determines who is notified and whether regulatory or individual notification may be required (legal review). Evidence handling preserves classification.

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Misclassification (e.g. PII marked Internal) | Under-protection | Default upward, review at schema change, automated field checks |
| Classification drift in copies | Leak through exports | Propagate labels to backups, analytics and AI traces |
| Over-classification | Usability and cost | Periodic review of data dictionary |
| Unknown sensitive content inside uploads | Exposure to reviewers | Restrict access, warn submitters, short retention |
| AI provider receives Restricted data | Third-party exposure | Consent gate, redaction, provider terms |

## 12. Acceptance criteria

- [ ] Every table and bucket has a classification in the data dictionary.
- [ ] Access roles map to classification levels.
- [ ] Logging and AI trace redaction rules are tested against Restricted fields.
- [ ] Export and sharing procedures require the right approval.
- [ ] Retention schedules exist for every level.
- [ ] Incident severity references classification.

## Related documentation

- [Data retention](data-retention.md)
- [Privacy policy requirements](privacy-policy-requirements.md)
- [AI security](ai-security.md)
- [Access control](access-control.md)
- [Security requirements](security-requirements.md)
- [Database architecture](../15-technical-architecture/database-architecture.md)
- [Storage architecture](../15-technical-architecture/storage-architecture.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)

# Data Retention

**Status:** Proposed (owner confirmation required)
**Owner:** Owner + privacy reviewer `[OWNER INPUT REQUIRED]`
**Audience:** owner, privacy reviewer, engineers, legal counsel
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRV-004, REQ-PRV-007

---

## 1. Purpose

Sets how long each category of data is kept, why, and how it is deleted or anonymised. Retention limits exposure, reduces cost and is a legal expectation in most privacy regimes. The schedule supports the statements in the privacy notice and the deletion jobs in the platform.

## 2. Scope

Covers data in PostgreSQL, S3, logs, backups, analytics, AI observability and CRM copies. Third-party retention (for example WhatsApp or an email provider) must be configured to match or be shorter where possible; provider settings are recorded in the subprocessor register.

## 3. Status of the periods

Every period below is a **proposal** pending owner confirmation and legal review. Statutes may require longer retention (for example tax or contract records) or impose shorter limits. `[LEGAL REVIEW REQUIRED]` before publication. Where a period is unknown, the marker remains rather than a guess.

## 4. Retention schedule

| Data | Store | Proposed period | Basis / note |
| --- | --- | --- | --- |
| Enquiries – open / active | Postgres | While active + 24 months after last contact | Business follow-up |
| Enquiries – closed, no engagement | Postgres | 12 months after closure, then anonymise | Minimisation |
| Enquiries – converted to client | Postgres / CRM | 7 years after contract end `[LEGAL REVIEW REQUIRED]` | Contract/tax records |
| Uploaded documents – used in engagement | S3 private | With the engagement record, then 7 years `[LEGAL REVIEW REQUIRED]` | Evidence |
| Uploaded documents – not used | S3 private | 90 days after last activity | Minimisation |
| AI conversation messages | Postgres | 30 days (max 90 with consent) | Default short retention |
| AI traces (Langfuse) | Langfuse | 30 days, redacted | Observability |
| Character aggregate metrics | Monitoring | 12 months `[OWNER INPUT REQUIRED]` | Non-identifying reliability data |
| AI embeddings (public content) | Postgres | Until content changes or is unpublished | Derived, rebuildable |
| Application logs | CloudWatch | 30 days | Debugging |
| Security / auth logs | CloudWatch / Postgres | 90 days online, 12 months archive | Investigation |
| Audit log | Postgres + S3 Object Lock | 2 years online, 7 years archive `[OWNER INPUT REQUIRED]` | Accountability; tier design owned by [audit logging](../12-cms-and-administration/audit-logging.md) |
| Analytics aggregates | Plausible | 24 months | Trend analysis |
| Search query logs (aggregate) | Postgres | 30 days raw, aggregate longer | Quality |
| Consent records | Postgres | Life of consent + 3 years | Evidence |
| Backups – database | RDS snapshots | 35 days PITR max (proposed 14) `[OWNER INPUT REQUIRED]` | Recovery |
| Backups – objects | S3 versioning / cross-region | 90 days non-current versions | Recovery |
| CRM copies | External CRM | Mirror enquiry schedule; deletion propagated | Consistency |
| Email / WhatsApp messages | Providers | Provider minimum; local records with enquiry | Provider terms |
| Communication delivery metadata (status, error codes) | Providers / Postgres | 90 days `[OWNER INPUT REQUIRED]` | Troubleshooting and reporting; no message bodies |
| Admin accounts | Postgres | Employment + 12 months, then anonymise | Accountability |
| DSAR records | Postgres | 3 years after resolution | Proof of compliance |

Financial and contract records involving real clients may require statutory retention; the exact period is `[LEGAL REVIEW REQUIRED]`.

## 5. Legal holds

A `legal_hold` table or flag (subject, reason, authority, start, end, owner) suspends deletion for named records during litigation, investigation or a regulator request. Holds are reviewed every six months and released by the owner or counsel. Deletion jobs skip held rows and report them.

## 6. Deletion automation

| Mechanism | Implementation |
| --- | --- |
| Database | Nightly batched job (for example 10,000 rows) using the retention rules; counts and failures recorded |
| S3 | Lifecycle rules plus reconciliation for orphaned objects |
| Logs | CloudWatch log-group retention settings |
| Langfuse | Project retention configuration and manual purge |
| Plausible | Aggregate retention setting; no raw identifiers |
| Backups | Automatic expiry; deletion requests noted in the DSAR record |
| CRM | Adapter propagates deletion where the provider supports it |

Deletion is soft first (with a grace window) only where recovery matters; otherwise hard delete. Each job is idempotent and observable.

## 7. Anonymisation

Anonymisation overwrites direct identifiers (name, email, phone, free-text personal content), replaces them with a keyed hash where linkage is needed for statistics, and removes the key separately. Uploaded files are deleted, not just dereferenced. Residual risk (rare re-identification from free text) is documented rather than claimed impossible.

## 8. DSAR deletion

When an individual requests deletion:

1. Verify identity proportionately.
2. Record the request and the scope in `dsar_request`.
3. Delete from primary stores and queue deletion from derived stores (search index, embeddings, CRM, analytics identifiers).
4. Explain the backup caveat: backups rotate within the retention window before deletion.
5. Confirm completion to the requester, within the statutory period.

Exceptions for legal obligations or active disputes are recorded and explained.

## 9. Backups caveat

Deleting a record does not instantly delete every backup copy. Backups are isolated, encrypted and expire on the schedule above; restored data re-applies the deletion log before use. This is stated in the privacy notice and the DSAR response.

## 10. Owner decisions needed

- Confirm or adjust every period in §4.
- Confirm statutory retention obligations with counsel.
- Confirm audit-log and security-log retention.
- Confirm backup retention and RTO/RPO.
- Name the person accountable for retention reviews.

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Keeping personal data too long | Legal and trust exposure | Automated jobs, metrics, quarterly review |
| Deleting evidence too early | Dispute or investigation harm | Legal hold, counsel review |
| Backup deletion impossible to guarantee | Incomplete DSAR | Documented caveat, short backup window |
| Provider retains copies | Hidden exposure | DPA terms, configuration review, subprocessor register |
| Unverified schedule | Wrong legal assumption | Mark Proposed until counsel confirms |

## 12. Acceptance criteria

- [ ] Owner approves the schedule and it is reflected in the privacy notice.
- [ ] Every personal-data table has a retention rule and a job or manual process.
- [ ] Legal hold is implemented and tested.
- [ ] DSAR deletion runbook is tested end to end.
- [ ] Backup expiry and restore re-deletion are documented.
- [ ] Metrics show successful deletion counts and failures.

## Related documentation

- [Data classification](data-classification.md)
- [Privacy policy requirements](privacy-policy-requirements.md)
- [AI security](ai-security.md)
- [Incident response](incident-response.md)
- [Security requirements](security-requirements.md)
- [Database architecture](../15-technical-architecture/database-architecture.md)
- [Storage architecture](../15-technical-architecture/storage-architecture.md)
- [Decision register](../00-project-governance/decision-register.md)

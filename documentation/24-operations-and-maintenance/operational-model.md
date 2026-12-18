# Operational Model

**Status:** Proposed
**Owner:** Operations lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, technical lead, operations, support
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-003, REQ-OPS-001

---

## 1. Purpose

Defines how the BEYO.ND website is run after launch: who owns what, how changes
and access are managed, how vendors are handled and what cadence keeps the
platform healthy.

## 2. Scope

Covers day-to-day operations, ownership and cadence. Incident handling is in
[incident management](incident-management.md); support is in
[support procedures](support-procedures.md); maintenance is in
[maintenance strategy](maintenance-strategy.md).

## 3. Operating principles

1. **Boring and observable.** Prefer managed services, automate checks, alert
   on symptoms that matter.
2. **Least privilege.** Human and machine access is scoped, logged and
   reviewed.
3. **Documented change.** Production changes go through CI/CD and a record.
4. **Backup before belief.** Restores are tested, not assumed.
5. **Privacy and accessibility are operational concerns**, not just design
   concerns.
6. **One source of truth.** The documentation set and the repository.

## 4. Roles and responsibilities

| Function | Responsibility | Holder |
| --- | --- | --- |
| Service owner | Overall accountability, budget, risk acceptance | `[OWNER INPUT REQUIRED]` |
| Technical operations | Infrastructure, deployments, monitoring | `[OWNER INPUT REQUIRED]` |
| Content operations | Publishing, translation, editorial quality | `[OWNER INPUT REQUIRED]` |
| Security contact | Vulnerability intake, incidents | `[OWNER INPUT REQUIRED]` |
| Privacy contact | Data requests, notices, processor records | `[OWNER INPUT REQUIRED]` |
| Support | Visitor and client enquiries | `[OWNER INPUT REQUIRED]` |
| On-call | After-hours response | `[OWNER INPUT REQUIRED]` |

One person may hold several roles at launch, but each role must have a named
backup before the client portal or AI features handle sensitive data.

## 5. Environments and change flow

| Environment | Owner | Change rule |
| --- | --- | --- |
| Local | Developer | Free |
| Preview | CI | Per pull request |
| Staging | Technical operations | Deploy from main, test before promotion |
| Production | Service owner | Approved release only |

Promotion path: pull request → required checks → review → staging → owner or
delegate approval → production → verification → announcement.

## 6. Operating cadence

| Cadence | Activity | Output |
| --- | --- | --- |
| Daily (business days) | Error and uptime check, enquiry triage, backup status | Triage notes |
| Weekly | Release review, content publishing, security advisories | Release notes |
| Monthly | Cost review, access review, dependency updates, metrics review | Monthly report |
| Quarterly | Restore drill, ADR review, roadmap review, vendor review | Quarterly review |
| Annually | Full architecture and threat-model review, privacy notice review | Annual assessment |

The exact days and owners are `[OWNER INPUT REQUIRED]`.

## 7. Service levels

Availability, response and recovery targets are an owner decision:

- Availability target: `[OWNER INPUT REQUIRED]`
- Support response target: `[OWNER INPUT REQUIRED]`
- RPO / RTO: `[OWNER INPUT REQUIRED]` (see
  [backup and recovery](../21-infrastructure-and-devops/backup-and-recovery.md))

Until targets are approved, monitoring records baselines rather than judging
performance against an SLA.

## 8. Access management

- MFA is mandatory for all administrative access.
- Access is granted by role, reviewed monthly and revoked on offboarding.
- Break-glass accounts are documented, sealed and audited.
- Secrets live in the secrets manager, never in documents or tickets.
- Contractor access is time-boxed.

Details: [access control](../16-security-and-privacy/access-control.md) and
[RBAC](../12-cms-and-administration/rbac.md).

## 9. Vendor management

For each provider (hosting, AI, voice, email, WhatsApp, SMS, scheduling,
analytics, monitoring):

- Owner and business purpose recorded.
- Data-processing agreement reviewed before personal data flows.
- Data residency and subprocessors understood.
- Exit plan (export, replacement adapter).
- Renewal date and cost tracked.

The register lives in the operations tracker `[OWNER INPUT REQUIRED: location]`.

## 10. Capacity and cost

- Monthly cost review against a budget `[OWNER INPUT REQUIRED]`.
- Alerts at 80% and 100% of the monthly budget.
- AI usage caps per feature.
- 3D and media assets reviewed for CDN egress impact.
- Scaling decisions documented before traffic events (campaigns, launches).

## 11. Documentation and knowledge

- Runbooks in the repository.
- Postmortems linked from incidents.
- ADRs updated when architecture changes.
- The documentation index is the entry point.
- Knowledge is written down, never held by one person.

## 12. Handover checklist

- [ ] Named owners and backups for all roles.
- [ ] Access to domain, cloud, analytics, search console, AI and comms accounts.
- [ ] Billing ownership confirmed.
- [ ] On-call rotation and escalation defined.
- [ ] Runbooks reviewed.
- [ ] Backup restore tested.
- [ ] Incident and support channels published internally.
- [ ] Privacy and security contacts confirmed.

## 13. Risks

| Risk | Mitigation |
| --- | --- |
| Single person holds all operational knowledge | Documented runbooks, backups, cross-training |
| Unreviewed cost growth | Budget alerts, monthly review |
| Stale access after staff change | Access reviews, offboarding checklist |
| Untested backups | Quarterly restore drills |
| Vendor lock-in | Adapters, export plans |

## 14. Acceptance criteria

- [ ] Owner has approved roles, cadence and service levels.
- [ ] Every operational account has a named owner.
- [ ] Runbooks exist for deploy, rollback, restore and incident response.
- [ ] Access review completed before launch.

## Related documents

- [Maintenance strategy](maintenance-strategy.md)
- [Incident management](incident-management.md)
- [Support procedures](support-procedures.md)
- [Monitoring](../21-infrastructure-and-devops/monitoring.md)
- [Disaster recovery](../21-infrastructure-and-devops/disaster-recovery.md)

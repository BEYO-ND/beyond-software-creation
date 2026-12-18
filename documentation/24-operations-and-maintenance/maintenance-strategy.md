# Maintenance Strategy

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-003, REQ-SEC-005, REQ-OPS-003

---

## 1. Purpose

Keeps the BEYO.ND platform secure, fast, supported and affordable over its
lifetime: patching, upgrades, debt management, renewals and reviews.

## 2. Maintenance categories

| Category | Examples | Target response |
| --- | --- | --- |
| Emergency security | Critical CVE in framework/dependency | Patch or mitigate within `[OWNER INPUT REQUIRED]` (proposed 24–72 h) |
| Routine security | Medium/high advisories | Monthly cycle |
| Bug fixes | Functional defects | By severity from QA |
| Dependency updates | Minor/patch packages | Weekly automated PRs |
| Framework upgrades | Next.js/React major | Quarterly assessment |
| Database | Vacuum, index bloat, version upgrades | Quarterly / annual |
| Infrastructure | OS/base image, Terraform provider | Monthly |
| Content | Corrections, updates | Editorial cycle |
| Brand/design | Token and component versions | Per release |

## 3. Patch management

1. Automation (Dependabot/Renovate) opens updates.
2. CI runs full checks; security scans are mandatory.
3. Patches merge after review.
4. Production deployment follows the standard release process.
5. Exceptions are documented with a rationale and expiry.

Emergency path: incident commander may deploy a minimal security patch outside
the usual window, then complete the full review retrospectively.

## 4. Upgrade policy

- Framework majors: assess within one quarter of release; upgrade when
  ecosystem support and test coverage allow.
- Keep at most one major behind the current supported version.
- Deprecations are tracked in a register with planned removal.
- 3D libraries are upgraded with visual regression tests.
- Database major upgrades are planned with staging rehearsal and backups.

## 5. Technical debt

Debt is recorded as a backlog item with:

- Description and location.
- Impact (security, performance, maintainability, cost).
- Proposed remedy and effort class.
- Owner decision if it changes scope.

A debt review happens monthly; 10–20% of each phase's capacity is reserved for
debt and hardening (proposed).

## 6. Renewals and calendars

| Item | Owner | Renewal risk |
| --- | --- | --- |
| Domain `beyond.lk` | `[OWNER INPUT REQUIRED]` | Expiry breaks site and email |
| TLS certificates | Automated / Cloudflare | Automated renewal monitored |
| Cloud accounts | `[OWNER INPUT REQUIRED]` | Payment failure |
| AI/voice subscriptions | `[OWNER INPUT REQUIRED]` | Quota outage |
| Analytics/search console | `[OWNER INPUT REQUIRED]` | Loss of measurement |
| Software licences (fonts, tools) | `[OWNER INPUT REQUIRED]` | Legal exposure |

A shared calendar with 60/30/7-day alerts is required.

## 7. Backups and restore

- Automated database backups with PITR.
- S3 versioning for media and uploads.
- Quarterly restore drill with evidence.
- Retention per the data-retention policy.

See [backup and recovery](../21-infrastructure-and-devops/backup-and-recovery.md).

## 8. Performance maintenance

- Monthly Core Web Vitals review.
- 3D scene budget checks per release.
- Asset pruning (unused media, shaders, chunks).
- Database query review after traffic growth.
- Cache configuration review.

## 9. Accessibility maintenance

- Automated axe checks in CI.
- Manual audit each release for changed templates.
- Screen-reader regression for form and character controls.
- Sinhala content checks.

## 10. Maintenance windows

- Planned windows are announced internally (and publicly if downtime is
  expected).
- Prefer zero-downtime deployments.
- Databases use replicas or maintenance windows `[OWNER INPUT REQUIRED]`.
- Rollback plan is mandatory.

## 11. Cost maintenance

- Monthly hosting and AI cost review.
- Right-size instances.
- Remove unused services and storage.
- Review CDN egress.
- Budget thresholds from the infrastructure docs.

## 12. End-of-life planning

- Track provider EOL dates (Node.js, Postgres, Three.js, CMS).
- Schedule migrations with at least one quarter of buffer.
- Maintain an exit plan for every critical provider.

## 13. Maintenance checklist (monthly)

- [ ] All security advisories triaged.
- [ ] Dependency PRs merged or deferred with reason.
- [ ] Backups verified.
- [ ] Uptime and error budgets reviewed.
- [ ] Cost reviewed.
- [ ] Access list reviewed.
- [ ] Debt register updated.

## 14. Risks

| Risk | Mitigation |
| --- | --- |
| Critical CVE with no patch | WAF rule, feature disable, vendor responsible disclosure |
| Maintenance neglect | Calendar, alerts, named owner |
| Type drift after upgrade | Full test suite, visual regression |
| Renewal lapse | Calendar alerts, multiple payment owners |

## 15. Acceptance criteria

- [ ] Owner approves response targets and maintenance capacity.
- [ ] Renewal calendar exists.
- [ ] Automated dependency updates are configured at implementation.
- [ ] Restore drill completed before launch.

## Related documents

- [Operational model](operational-model.md)
- [Incident management](incident-management.md)
- [Security strategy](../16-security-and-privacy/security-strategy.md)
- [CI/CD](../21-infrastructure-and-devops/ci-cd.md)

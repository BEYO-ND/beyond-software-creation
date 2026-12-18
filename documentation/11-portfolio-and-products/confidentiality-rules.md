# Confidentiality Rules

**Status:** Proposed
**Owner:** Owner `[OWNER INPUT REQUIRED]`
**Audience:** all staff and contributors, content, engineering, sales, support
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-004, REQ-PRV-001, REQ-SEC-002

---

## 1. Purpose

Protects client, partner, visitor and BEYO.ND information across the website and
its administration. Confidentiality failures are usually cumulative: a small
detail in a caption, a file name or a diagram label completes a picture that a
single field would have hidden. These rules define classification, review and
removal before that can happen.

## 2. Scope

Applies to all public content, media, metadata, demos and exports, and to
internal administration screens. It complements the privacy and security
documentation and the client permission model in
[case study framework](case-study-framework.md).

## 3. Classification

| Level | Definition | Examples | Public handling |
| --- | --- | --- | --- |
| Public | Already published or explicitly approved for open release | Brand copy, public research, released product docs | May publish |
| Publishable with permission | Non-public but approvable | Named project, client quote, outcome figure | Written permission plus owner sign-off |
| Confidential | Sensitive business information | Client identity, contract terms, internal architecture | Redact or withhold |
| Restricted | Harm if disclosed | Personal data, credentials, security findings, legal advice | Never published; restricted access |
| Prohibited | Legally or ethically barred | Another person's data without basis, stolen material | Never stored or published |

Classification is assigned when content enters the CMS and recorded in the item's permission fields. When unsure, classify upward.

## 4. NDA awareness

- Check whether an NDA exists before drafting anything about an engagement.
- An NDA may allow anonymised description, or nothing at all; read the terms.
- Permission from a client contact is not valid if the NDA forbids disclosure.
- Subcontractors and AI tools used for drafting are subject to the same terms;
  do not paste confidential material into unapproved tools.
- Expiry of an NDA does not automatically make material public.

## 5. Never publish

- Client or partner names, logos or quotes without written permission.
- Source code, private repositories, credentials, API keys, tokens or secrets.
- Personal data of visitors, clients or employees; names of individuals in
  client organisations without consent.
- Security details: vulnerabilities, internal hostnames, IP ranges, firewall
  rules, penetration-test findings, incident details.
- Contract values, margins, pricing not approved for publication.
- Unannounced products, roadmaps or client plans.
- Production data, screenshots or datasets; use synthetic data instead.
- Internal documents, meeting notes, legal advice or personnel matters.
- Details that allow re-identification when combined.

## 6. Redaction workflow

1. **Classify** the item and record the source.
2. **Identify** client-specific content: names, dates, sector plus region,
   architecture, screenshots, data, file names, metadata.
3. **Redact** by removing, generalising or replacing with a labelled generic
   example. Prefer removal over clever obfuscation.
4. **Review** by a second person who has not drafted the text, using the
   re-identification checklist.
5. **Record** what was removed and why in the private CMS notes.
6. **Approve** through the appropriate gate.
7. **Re-review** when the client, the claim or the media changes.

Redaction applies to text, slugs, alt text, captions, diagrams, EXIF, PDF
properties, filenames and social preview images.

## 7. Approvals

| Content | Approver |
| --- | --- |
| Public brand and capability copy | Portfolio lead |
| Named client content | Owner plus client representative |
| Outcome figures | Owner, with source evidence |
| Media showing people or premises | Owner plus consent record |
| Security-related disclosures | Technical lead plus owner |
| Legal or financial statements | Owner plus qualified adviser |

Approvals are recorded with date, approver and the exact version approved.

## 8. Takedown process

1. **Receive** a request or discover a problem; log it immediately with a
   reference number.
2. **Contain** by unpublishing the page or asset within 24 hours of a credible
   request, or sooner where the owner directs.
3. **Verify** the claim with the owner or client contact.
4. **Purge** caches, CDN copies, sitemaps and social previews as applicable.
5. **Correct** or keep offline; never silently reword to evade the request.
6. **Record** the outcome, cause and preventive action.
7. **Notify** the requester of completion and the route for follow-up.

Emergency unpublish is available to authorised administrators without a full
workflow, and is always audited.

## 9. Roles and responsibilities

| Role | Responsibility |
| --- | --- |
| Owner | Final authority on disclosure and takedown |
| Portfolio lead | Classification, drafting, redaction review |
| Content manager | Publication gate, records, takedown coordination |
| Technical lead | Security-sensitive review |
| All contributors | Report uncertainty rather than guess |

## 10. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Incremental disclosure across pages | Re-identification | Whole-portfolio review, not page-by-page only |
| Metadata leaks in files | NDA breach | EXIF stripping, filename rules, review |
| Permission assumed from familiarity | Legal harm | Written record requirement |
| Slow takedown | Relationship and legal damage | 24-hour containment target, emergency unpublish |
| AI drafting with confidential text | Third-party exposure | Approved tools only, data-handling rules |

## 11. Acceptance criteria

- [ ] Every portfolio item has a recorded classification.
- [ ] Restricted material cannot be saved in publicly queried fields.
- [ ] Named client content requires a written permission record.
- [ ] Redaction is reviewed by a second person before publication.
- [ ] Takedown requests are logged and contained within the target window.
- [ ] Emergency unpublish is audited.

## 12. Related documentation

- [Portfolio strategy](portfolio-strategy.md)
- [Portfolio content model](portfolio-content-model.md)
- [Project presentation](project-presentation.md)
- [Case study framework](case-study-framework.md)
- [Media management](../12-cms-and-administration/media-management.md)
- [Audit logging](../12-cms-and-administration/audit-logging.md)
- [RBAC](../12-cms-and-administration/rbac.md)
- [Decision register](../00-project-governance/decision-register.md)

# Case Study Framework

**Status:** Proposed
**Owner:** Portfolio lead `[OWNER INPUT REQUIRED]`
**Audience:** content, owner, legal review, sales, design, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-003, REQ-PRT-004, REQ-PRV-001, REQ-BUS-006

---

## 1. Purpose

Defines when a case study may exist, what it may contain and who must approve
it. A case study is the strongest evidence format on the site and therefore the
most dangerous: it can expose a client, overstate a result or age into a false
claim. These rules make those failures preventable and allow launch with none.

## 2. Scope

Covers case studies for Engineered Solutions. It does not cover project pages
without outcome claims ([project presentation](project-presentation.md)),
product pages ([product presentation](product-presentation.md)) or the
permission classification itself ([confidentiality rules](confidentiality-rules.md)).
No case study content is supplied in this documentation set; all such content is owner-supplied.

## 3. When a case study is allowed

All conditions must be true:

1. A real engagement or project exists and is documented internally.
2. The client has given **written permission** for the specific content.
3. The outcome data has a verifiable source approved by the owner.
4. The wording, imagery and metadata have passed redaction review.
5. The owner has signed off the final text and its claims.
6. The page can be withdrawn within the agreed window if permission ends.

If any condition is missing, the material stays a project page, an anonymised
capability note, or nothing at all. A case study is never created to fill a
layout.

## 4. Permission model

| Field | Meaning |
| --- | --- |
| Permission record ID | Unique reference stored in the CMS and in the client file |
| Granting party | Named client representative with authority |
| Date granted / expiry | Start and end of the permission |
| Scope | Which statements, figures, names, logos and media are allowed |
| Channels | Website, social preview, PDF export, sales use |
| Review trigger | Client review before publication and before material changes |
| Withdrawal route | Who to contact and the removal window |
| Evidence | Signed letter, email thread or contract clause, stored privately |

Permission is never inferred from a public mention, a conference talk or an
existing relationship. Testimonials and client logos need their own explicit
approval, even when the written case study is approved.

## 5. Structure

| Section | Content | Rule |
| --- | --- | --- |
| Context | Sector, size band and situation | Owner-approved facts only |
| Problem | The operational or business difficulty | Concrete, not sensational |
| Constraints | Time, regulation, legacy, budget, team | Genericised where identifying |
| Approach | Method, options considered, decisions | Explain why, not only what |
| Architecture | Generic diagram and capability description | No real topology or secrets |
| What changed | Delivered capability and its state | Distinguish pilot from production |
| Outcomes | Only verified data with basis and source | No composite or illustrative numbers |
| Limits | What was not measured or not achieved | Mandatory |
| Testimonial | Client words | Only if separately approved and attributed |
| Next step | Discuss a similar problem | Non-AI path offered |

## 6. Outcomes with verified data only

Every outcome figure carries:

- The statement and its unit.
- Basis: **measured**, **modelled** or **estimated**.
- Source: system report, client-confirmed figure or published document.
- Period and scope the figure covers.
- Approval date and approver.

Rules: no cherry-picked baseline without disclosure; no percentage derived from
an unstated denominator; no combining several clients into one hero number; no
forward-looking projection presented as achieved. If a client cannot verify a
number, it is omitted, not softened with "approximately" repeatedly.

## 7. Review and sign-off

```mermaid
flowchart LR
    A[Draft by portfolio lead] --> B[Redaction review]
    B --> C[Owner claim review]
    C --> D[Client review]
    D -->|Changes| A
    D -->|Approved| E[Legal and consent check]
    E --> F[Publisher schedules]
    F --> G[Periodic review or withdrawal]
```

The CMS records the permission ID, reviewer names, approval dates and the exact
version the client approved. Any material edit after approval returns the page
to draft and requires a new sign-off.

## 8. Anonymisation

When permission is for an anonymised study, remove or generalise: client name,
product names, locations, dates precise to a quarter, headcount bands that
identify, distinctive architecture, screenshots, dataset names, domain names,
metadata and any combination of sector plus technology plus region that points
to one organisation. Run a re-identification check with a second reviewer.

## 9. Template with zero case studies

The site ships with the case study index live and an honest empty state:

> **Case studies are published only with client permission.**
> Approved case studies will appear here. You can explore
> [projects](../04-information-architecture/page-specifications/projects.md) and
> [research](../04-information-architecture/page-specifications/research-and-development.md),
> or [discuss your problem with us](../04-information-architecture/page-specifications/contact.md).

The detail template exists in the CMS but is not linked. The sitemap excludes it
until the first approved study. No teaser card, blurred logo or "coming soon"
placeholder is used.

## 10. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Permission scope exceeded or expired | Legal and relationship harm | Scoped record, expiry field, client review, workflow alert |
| Pressured publication | Quality failure | Gate that cannot be bypassed by marketing urgency |

## 11. Acceptance criteria

- [ ] No case study can publish without a written permission record, and client approval applies to the exact published version.
- [ ] Every outcome has a basis, source, period and approver.
- [ ] The index has a respectful empty state and works with zero studies.
- [ ] Withdrawal removes the page and its sitemap entry within the agreed window; anonymised studies pass a two-person review.

## 12. Related documentation

- [Portfolio strategy](portfolio-strategy.md)
- [Project presentation](project-presentation.md)
- [Confidentiality rules](confidentiality-rules.md)
- [Publishing workflows](../12-cms-and-administration/publishing-workflows.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)

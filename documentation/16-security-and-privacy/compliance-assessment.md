# Compliance Assessment

**Status:** Proposed · not assessed
**Owner:** Owner + privacy reviewer `[OWNER INPUT REQUIRED]`
**Audience:** owner, legal counsel, security and privacy reviewers, enterprise clients
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRV-008, REQ-A11Y-001, REQ-SEC-001

---

## 1. Purpose

Records which legal, regulatory and voluntary frameworks may apply to BEYO.ND, how controls map to them, and the honest current status of each. It exists to prevent accidental overclaiming ("we are GDPR compliant") and to create a plan for validated assessment once counsel is engaged.

## 2. Scope

Covers the public website, enquiry and CRM processing, AI features, analytics and the administrative platform. It excludes employment law, tax, corporate registration and payment compliance beyond noting where they may later apply.

## 3. Current position

- The project is in documentation phase; **no system has been built or assessed**.
- **No certification, attestation or compliance claim is made or may be implied.**
- Statuses below are documentation judgements, not audit results.
- Legal applicability must be confirmed by qualified Sri Lankan counsel and, if serving EU/EEA or other jurisdictions, by counsel competent in those regimes.

## 4. Status vocabulary

| Status | Meaning |
| --- | --- |
| **Not assessed** | Applicability or control state unknown; no evidence |
| **Gap** | Known missing control or unclear obligation |
| **Planned** | A control or assessment is scheduled in the roadmap |
| **In progress** | Work is underway; not yet verified |
| **Validated** | Evidence reviewed by a competent reviewer (none yet) |
| **Not applicable** | Reasoned exclusion, revisitable if scope changes |

## 5. Frameworks under investigation

| Framework | Why it may apply | Status | Notes |
| --- | --- | --- | --- |
| Sri Lanka Personal Data Protection Act (No. 9 of 2022) | Company based in Sri Lanka; processes personal data | Not assessed | Applies in phases; counsel must confirm current obligations and thresholds |
| GDPR-style regimes (EU/EEA, UK) | International visitors and clients may be in scope | Not assessed | Applicability depends on targeting/monitoring; legal review required |
| WCAG 2.2 AA | Owner brief and accessibility requirement | Planned | Design target; conformance requires audit with assistive technology |
| OWASP ASVS Level 2 | Security design target | Planned | Verification blueprint, not a certificate |
| ISO/IEC 27001 | Enterprise client expectations | Not assessed | Future consideration; certification only if business case justifies |
| SOC 2 Type II | Possible enterprise procurement demand | Not assessed | Not planned at launch |
| PCI DSS | Only if card payments are added | Not applicable at launch | No payments on the site |
| Contractual / client security addenda | Each enterprise agreement | Not assessed | Review per contract |

**Research update (2026-12-18):** the Sri Lanka Data Protection Authority
(`dpa.gov.lk`) is operating and has published draft regulations on Data
Protection Officer appointment (Section 20) and a 2026 circular for
public-sector DPOs. Secondary sources indicate full obligations from
1 January 2027; this date and the Act's applicability to BEYO.ND must be
confirmed with Sri Lankan counsel. The website design assumes PDPA-relevant
processing (enquiries, uploads, conversations) and applies data minimisation,
consent, retention and rights workflows regardless.

## 6. Control mapping (excerpt)

| Area | Framework reference | Current control intent | Status | Owner |
| --- | --- | --- | --- | --- |
| Lawful basis and notice | PDPA / GDPR | [Privacy policy requirements](privacy-policy-requirements.md) | Gap (counsel required) | Owner |
| Consent records | PDPA / GDPR | `consent_record`, withdrawal flow | Planned | Privacy reviewer |
| Data subject rights | PDPA / GDPR | DSAR runbook, retention jobs | Planned | Privacy reviewer |
| Breach notification | PDPA / GDPR | [Incident response](incident-response.md) | Gap (legal timelines unconfirmed) | Owner + counsel |
| Cross-border transfers | PDPA / GDPR | Subprocessor register, DPAs | Gap | Owner + counsel |
| Data retention | PDPA / GDPR | [Data retention](data-retention.md) | Planned (owner approval) | Owner |
| Access control | ASVS 2 / ISO 27001 | [Access control](access-control.md) | Planned | Technical lead |
| Encryption | ASVS 6 | TLS, KMS at rest | Planned | Technical lead |
| Secure development | ASVS 1 / ISO 27001 | [Security strategy](security-strategy.md) | Planned | Technical lead |
| Vulnerability management | ASVS / ISO 27001 | Scans, patch SLAs | Planned | Technical lead |
| Backups | ASVS / ISO 27001 | PITR, restore tests | Planned | Technical lead |
| Incident response | PDPA / GDPR / ISO 27001 | Runbooks and exercises | Planned | Technical lead |
| AI governance | PDPA / AI guidance | [AI security](ai-security.md), human review | Planned | AI lead |
| Perceivable content | WCAG 2.2 AA | Design system, alt text, transcripts | Planned | Design lead |
| Operable content | WCAG 2.2 AA | Keyboard, focus, motion preferences | Planned | Frontend lead |
| Understandable content | WCAG 2.2 AA | Bilingual plain language, form errors | Planned | Content lead |
| Robust content | WCAG 2.2 AA | Semantic HTML, AT testing | Planned | Frontend lead |

No row may move to **Validated** without recorded evidence from a competent reviewer.

## 7. Privacy obligations to investigate

- Controller/processor roles and the legal entity (Q-06 in
  [Open Questions](../00-project-governance/open-questions.md)).
- Registration or appointment requirements (for example a Data Protection Officer) under the PDPA.
- Cross-border transfer rules and any adequacy whitelist or consent mechanism.
- Breach notification deadlines and recipients.
- Children's data thresholds.
- Marketing consent and electronic communication rules.
- Record-keeping obligations.
- Penalties and enforcement posture.

## 8. Accessibility position

WCAG 2.2 AA is a design target, not a achieved state. Conformance requires automated checks plus manual keyboard and screen-reader testing (NVDA, VoiceOver) in English and Sinhala, with a documented conformance report and known exceptions. A third-party accessibility audit is recommended before launch. An accessibility statement with a contact route is required.

## 9. Security assurance position

OWASP ASVS Level 2 guides verification; an external penetration test is required before launch. Neither produces a certificate. ISO 27001 would require an ISMS, management commitment, internal audit, risk treatment and a certification body – far beyond the current phase and only worth pursuing against a concrete client requirement.

## 10. Assessment method (when performed)

1. Counsel confirms applicable law and obligations.
2. Map controls to clauses, gather evidence and interview owners.
3. Record gaps with risk and remediation owner.
4. Remediate and re-test; external audit only where a framework requires it.
5. Re-assess on major change, annually, or when serving a new jurisdiction.

## 11. Outputs and records

A living compliance register (this document plus evidence links), gap treatment plan, accessibility conformance report, pen-test report, privacy notices and DPAs. These are retained for as long as the obligations apply.

## 12. Owner decisions needed

- Engage legal counsel for PDPA and international privacy review.
- Confirm whether enterprise clients require ISO 27001 or SOC 2.
- Approve budget for an accessibility audit and a pen test.
- Name the privacy contact/DPO decision.
- Confirm the governing-law and entity details.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Assuming GDPR applies or does not | Wrong investment or exposure | Counsel assessment per market |
| Claiming compliance prematurely | Legal and reputational harm | Vocabulary discipline; no certificate claims |
| PDPA obligations misunderstood | Penalties | Sri Lankan counsel review |
| Accessibility claimed without audit | Exclusion and complaint | Manual testing and external audit |
| Certification pursued for vanity | Cost without benefit | Only against client or legal demand |

## 14. Acceptance criteria

- [ ] Every applicable framework has a status and an owner.
- [ ] Legal applicability is confirmed by counsel and recorded.
- [ ] No document claims compliance or certification without evidence.
- [ ] Accessibility conformance report exists before launch.
- [ ] Pen-test report exists before launch.
- [ ] Gaps have a treatment plan with dates or an accepted-risk decision.
- [ ] Re-assessment triggers are documented.

## Related documentation

- [Security strategy](security-strategy.md)
- [Threat model](threat-model.md)
- [Security requirements](security-requirements.md)
- [Privacy policy requirements](privacy-policy-requirements.md)
- [Data classification](data-classification.md)
- [Data retention](data-retention.md)
- [Incident response](incident-response.md)
- [Access control](access-control.md)
- [Open questions](../00-project-governance/open-questions.md)
- [Decision register](../00-project-governance/decision-register.md)

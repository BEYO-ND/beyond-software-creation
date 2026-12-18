# Release Checklists

**Status:** Proposed
**Owner:** Project lead `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-002, REQ-RM-001

---

## 1. Purpose

Repeatable checklists that turn release gates into explicit, evidence-backed steps. Every item is either checked with evidence or explicitly waived by the owner with a recorded reason.

## 2. General release checklist (all releases)

### Scope and planning
- [ ] Scope approved and matches [release phases](release-phases.md).
- [ ] All Must requirements implemented or formally deferred.
- [ ] Changes recorded in the decision register where significant.
- [ ] Rollback plan written and tested.
- [ ] Feature flags configured with owner and expiry.

### Engineering
- [ ] CI green: lint, typecheck, unit, integration, build.
- [ ] Code review completed by a second person.
- [ ] No secrets in code or logs.
- [ ] Database migrations tested forward and backward.
- [ ] Error handling and empty/loading states reviewed.
- [ ] Dependencies patched; no known critical advisories unaddressed.

### Security and privacy
- [ ] Threat model updated for new surfaces.
- [ ] Auth/RBAC changes reviewed.
- [ ] Input validation and upload restrictions verified.
- [ ] Security scan (ZAP baseline, dependency, secret) clean of critical/high.
- [ ] Privacy review: new data fields have purpose, basis, retention and notice.
- [ ] AI features: prompt-injection tests, data-minimisation, provider settings.

### Accessibility
- [ ] Automated axe checks pass for changed templates.
- [ ] Keyboard-only journey tested.
- [ ] Screen reader spot-check (NVDA or VoiceOver).
- [ ] Contrast and focus states verified.
- [ ] Reduced-motion mode tested.
- [ ] 3D/voice features have accessible equivalents.
- [ ] Sinhala page language and rendering checked.

### Performance and SEO
- [ ] Lighthouse CI within budgets.
- [ ] 3D scenes within frame/asset budgets.
- [ ] Images/fonts optimised.
- [ ] Metadata unique per locale; hreflang reciprocal; canonical correct.
- [ ] Structured data valid.
- [ ] Sitemap/robots updated.
- [ ] Redirects mapped for removed URLs.

### Internationalization
- [ ] All new strings in both locales (or documented fallback).
- [ ] Sinhala professionally reviewed.
- [ ] Date/number/currency formatting correct.
- [ ] Language switcher preserves context.

### Content
- [ ] No placeholders or owner-input markers in public pages.
- [ ] No invented company facts.
- [ ] All claims approved.
- [ ] Alt text, captions, transcripts present.
- [ ] Portfolio items have permission and lifecycle status.

### Operations
- [ ] Monitoring and alerts configured for new surfaces.
- [ ] Runbooks updated.
- [ ] Backup verified.
- [ ] Cost impact reviewed.
- [ ] Support briefed.
- [ ] Status page/communication ready.

### Sign-off
- [ ] Technical lead.
- [ ] Design lead.
- [ ] Security reviewer.
- [ ] Privacy/legal reviewer.
- [ ] Content lead.
- [ ] Owner.

## 3. Phase 1 launch checklist (condensed)

- [ ] All core bilingual pages live or documented deferral.
- [ ] Contact and enquiry end-to-end, including upload and acknowledgement.
- [ ] Legal pages reviewed.
- [ ] Portal entry point honest (no broken login).
- [ ] 404/500 pages.
- [ ] Analytics and Search Console verified.
- [ ] Domain, TLS, email DNS (SPF/DKIM/DMARC) verified.
- [ ] Backup restore drill evidence.
- [ ] Owner sign-off.

## 4. Phase 2 3D checklist

- [ ] Performance tiers tested on device matrix.
- [ ] Frame budget met on reference devices.
- [ ] Asset memory within limits.
- [ ] Every scene has a DOM mirror and static poster.
- [ ] Keyboard navigation and focus order.
- [ ] Reduced-motion mode.
- [ ] No content trapped in canvas.
- [ ] GPU crash/fallback tested.
- [ ] Art-direction approval.

## 5. Phase 3 Character checklist

- [ ] All controls work and are discoverable.
- [ ] No audio autoplay.
- [ ] Consent and transcript.
- [ ] Language switch and honest quality note.
- [ ] Interrupt/barge-in works.
- [ ] Latency measured.
- [ ] Cost caps and kill switch.
- [ ] Privacy review.
- [ ] Accessibility review.
- [ ] Personality approved by owner.

## 6. Phase 4 AI checklist

- [ ] Evaluation dataset and thresholds.
- [ ] Groundedness/factuality/refusal/safety results.
- [ ] Prompt versions recorded.
- [ ] Cost and rate limits.
- [ ] Human review path.
- [ ] Output labels and disclaimers.
- [ ] Red-team report.
- [ ] Kill switch tested.
- [ ] Model/provider fallback.

## 7. Phase 6 Business Operations checklist

- [ ] Lead pipeline tested.
- [ ] Assignment and notifications.
- [ ] Scheduling flow.
- [ ] Consent and unsubscribe.
- [ ] Retention and deletion.
- [ ] Audit logs.
- [ ] Staff training.
- [ ] Support runbook.

## 8. Emergency hotfix checklist

- [ ] Incident or defect documented.
- [ ] Minimal fix reviewed (at least one reviewer).
- [ ] Tests added or reason recorded.
- [ ] Security implications assessed.
- [ ] Deploy and verify.
- [ ] Retrospective within 5 days.

## 9. Waiver process

A waiver requires:

- The exact item.
- Reason and impact.
- Compensating control.
- Owner approval.
- Expiry date.

Waivers are recorded in the release notes and never used for accessibility, privacy or security critical items without explicit owner and reviewer acceptance.

## Related documents

- [Release phases](release-phases.md)
- [Release acceptance](../22-testing-and-quality/release-acceptance.md)
- [QA strategy](../22-testing-and-quality/qa-strategy.md)
- [Deployment](../21-infrastructure-and-devops/deployment.md)

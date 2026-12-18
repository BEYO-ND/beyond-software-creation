# Acceptance Criteria

**Status:** Proposed
**Owner:** QA lead `[OWNER INPUT REQUIRED]`
**Audience:** QA, engineering, design, accessibility, product
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-002, REQ-UX-001 … REQ-UX-006, REQ-A11Y-001 … REQ-A11Y-005

---

## 1. Purpose

Defines the Given/When/Then criteria for the critical journeys that gate a release. They are written to be executed manually and, where feasible, automated with Playwright and axe.

## 2. Scope

Covers nine critical journeys: navigation, enquiry, upload, AI assessment, character controls, language switch, 3D fallback, admin publish and RBAC. Component-level criteria live in the [design system](../06-design-system/components.md); complete page specifications live in the information architecture set.

## 3. Conventions

- **AC IDs are permanent.** A criterion marked `Withdrawn` keeps its number.
- Unless stated otherwise, every scenario runs in English and Sinhala.
- "Visitor" means any person using the public site; "staff" means an authenticated CMS user.
- A scenario passes only when it passes on the reference device matrix in [responsive behaviour](../05-user-experience/responsive-behaviour.md).

## 4. AC-01 Navigation without 3D or JavaScript

- **Given** JavaScript is disabled and I open any public page, **when** I use the header and footer, **then** top-level sections are reachable as ordinary links and all essential content is readable.
- **Given** I use only a keyboard, **when** I load a page and press Tab, **then** the skip link appears first, focus is always visible, menus open with Enter/Space and close with Escape.
- **Given** I am on a mobile viewport, **when** I open the menu, **then** focus is trapped in the drawer until I close it, and closing returns focus to the menu button.
- **Given** 3D is unavailable or enabled, **when** I explore the primary navigation, **then** the available destinations are identical.

## 5. AC-02 Enquiry submission

- **Given** I am a prospective client, **when** I complete the multi-step enquiry with valid data and consent, **then** I see a confirmation with a reference number, the server stores the enquiry, and I receive a bilingual acknowledgement email.
- **Given** I submit an invalid field, **when** validation runs, **then** the error is announced, linked to the field, described in text (not colour alone), and my entered data is preserved.
- **Given** I decline AI assistance, **when** I choose the plain contact option, **then** I can submit the same core enquiry without any AI processing.
- **Given** the server or network fails during submission, **when** the request times out, **then** my draft survives and a reference code lets me resume.

## 6. AC-03 Secure upload

- **Given** I attach an allowed document within the size limit, **when** I submit, **then** it is stored in a private bucket and I receive no public URL.
- **Given** I attach a disallowed type or oversized file, **when** I select it, **then** the interface explains the rule in my language and blocks the upload.
- **Given** an authorised staff member views the enquiry later, **when** they download the file, **then** access is granted by a short-lived signed URL and the action is logged.
- **Given** an unauthenticated person guesses the storage path, **when** they request it, **then** access is denied.

## 7. AC-04 AI assessment

- **Given** I open an AI assessment, **when** I have not consented, **then** no text of mine is sent to a model and the consent explanation is visible.
- **Given** I consent and describe my problem, **when** the assessment responds, **then** it cites the BEYO.ND content it used and refuses questions about unapproved company facts.
- **Given** a generated brief or estimate, **when** it is displayed, **then** it is labelled **Preliminary** and states its assumptions until an authorised engineer approves it.
- **Given** a response is streaming, **when** I press stop, **then** generation halts promptly and the partial text remains readable.
- **Given** the AI provider is unavailable, **when** I open the experience, **then** I am offered the non-AI enquiry path instead.

## 8. AC-05 Character controls

- **Given** I load any page, **when** I take no action, **then** the Character is not started, no voice plays and no microphone permission is requested.
- **Given** the Character is active, **when** I use the controls, **then** start/pause, mute, disable animation, text/voice, language, disclosure and close all work and their state is announced.
- **Given** the Character speaks, **when** I read along, **then** a transcript of the same answer is visible.
- **Given** I press close or Escape, **when** the overlay closes, **then** focus returns to the launcher and the session ends.
- **Given** I have reduced motion enabled, **when** the Character is active, **then** it stays static while voice and text remain optionally available.

## 9. AC-06 Language switch

- **Given** I am on a translated page in English, **when** I choose Sinhala, **then** I land on the Sinhala equivalent of the same page, not the home page.
- **Given** the equivalent page is untranslated, **when** I choose Sinhala, **then** I am told the page is unavailable in Sinhala and offered the Sinhala home or English original.
- **Given** I am on `/si/`, **when** the page renders, **then** `lang="si"` is set on Sinhala content, English technical terms keep `lang="en"`, and `hreflang` alternates are reciprocal.
- **Given** I am mid-enquiry, **when** I switch language, **then** step labels, validation and consent copy switch and my answers are preserved.

## 10. AC-07 3D fallback and degradation

- **Given** a device without WebGL2, **when** I open a 3D-enabled page, **then** I see a static labelled visual and a DOM list of the same nodes and links.
- **Given** `prefers-reduced-motion: reduce`, **when** the scene loads, **then** there is no camera flight or ambient motion and I can still select every item.
- **Given** a low-tier device or sustained low frame rate, **when** the scene runs, **then** quality reduces (LOD, DPR, effects) before any content is removed.
- **Given** I am in a 3D scene, **when** I press Escape or activate Exit, **then** I leave the scene and focus returns to a sensible DOM location.
- **Given** save-data is on or I am on mobile, **when** the page loads, **then** the scene is not fetched until I press "Explore in 3D" and I see an honest size hint.

## 11. AC-08 Admin publish

- **Given** I am an editor, **when** I create a page, **then** I can save a draft without publishing it.
- **Given** a draft is reviewed, **when** I publish or schedule it, **then** the public site shows it at the chosen time with SEO metadata, locale fields and redirects intact.
- **Given** a published page has a previous revision, **when** I restore the revision, **then** the public page returns to that version and the change is audited.
- **Given** required bilingual or alt-text fields are missing, **when** I try to publish, **then** the CMS blocks publication with a specific message.

## 12. AC-09 RBAC

- **Given** I am a content editor, **when** I open the admin, **then** I can edit content and media but cannot change users, roles, settings or export enquiries.
- **Given** I am a privileged administrator, **when** I sign in, **then** MFA is required before access is granted.
- **Given** any permission change, **when** it is saved, **then** the actor, target, before/after values and timestamp appear in the audit log.
- **Given** my session expires, **when** I act, **then** I am asked to re-authenticate and unsaved content is preserved where possible.

## 13. Risks and open questions

- Some scenarios depend on features deferred to L2 (3D, Character, AI) and must be re-validated when those ship.
- Sinhala email and validation copy need native review before AC-02 and AC-06 can pass fully.
- Automated coverage of 3D controls and screen-reader behaviour is limited; manual testing is mandatory.
- The reference device matrix is provisional.

## 14. Acceptance criteria

- [ ] Every AC scenario passes in English and Sinhala before the relevant release gate.
- [ ] Failures are linked to an FR or NFR and a defect.
- [ ] AC IDs are referenced by functional requirements and test plans.
- [ ] Deferred features have ACs kept as `Pending phase`, not deleted.

## Related documentation

- [Functional requirements](functional-requirements.md)
- [Non-functional requirements](non-functional-requirements.md)
- [User stories](user-stories.md)
- [Feature inventory](feature-inventory.md)
- [Interaction design](../05-user-experience/interaction-design.md)
- [Responsive behaviour](../05-user-experience/responsive-behaviour.md)
- [Accessibility experience](../05-user-experience/accessibility-experience.md)
- [Components](../06-design-system/components.md)

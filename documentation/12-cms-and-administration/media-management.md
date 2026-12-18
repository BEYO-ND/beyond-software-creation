# Media Management

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** content, design, engineering, security, administration
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-002, REQ-PERF-003, REQ-SEC-003, REQ-A11Y-002, REQ-PRV-001

---

## 1. Purpose

Defines how editorial media is accepted, transformed, stored, published and removed. Media is the most common accidental leak of client identity or personal data and the most common cause of performance regressions, so the rules are explicit and enforced by the pipeline.

## 2. Scope

Covers images, video, audio and documents uploaded by editors. 3D assets and interactive code are excluded and remain developer-controlled. Visitor uploads (enquiry attachments) use a separate bucket and pipeline. Storage follows the S3-compatible direction in [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md).

## 3. Upload rules

- Only authenticated admin roles may upload editorial media.
- Every asset requires a title, alt text or transcript, credit, rights basis and consent record where people appear.
- Client-identifying material requires a permission record before upload to a public collection.
- Files are validated by content, not only extension.
- Executable files, scripts, HTML and unsanitised SVG are rejected.
- Duplicate detection uses a content hash.
- Uploads are scanned and metadata-stripped before derivatives are generated.

## 4. MIME types and size limits

| Type | Allowed formats | Max size | Additional limits |
| --- | --- | --- | --- |
| Image | JPEG, PNG, WebP, AVIF | 10 MB | Max 8000 × 8000 px; no animated GIF |
| Video | MP4 (H.264), WebM | 200 MB | 5 minutes inline; longer requires owner approval |
| Audio | MP3, WAV | 25 MB | 5 minutes; transcript required |
| Document | PDF | 20 MB | Text-based PDF preferred; scanned PDFs need OCR review |
| 3D asset | Not accepted in CMS | – | Developer pipeline only |

Limits are configuration values, reviewed with real usage, not hard-coded assumptions. An editor who needs a larger file requests a reviewed exception.

## 5. Image transformations

At upload the pipeline generates AVIF, WebP and a JPEG fallback at responsive
widths (320, 640, 960, 1280, 1600, 1920 px), preserving aspect ratio and never
upscaling. Quality is tuned per format with a maximum of 75 for AVIF/WebP and 82
for JPEG fallback. Thumbnails for the admin are small and excluded from the CDN.
Art direction crops are defined per component, not by editors. Intrinsic width
and height are stored and emitted to prevent layout shift. Derivative names
include a content hash for immutable caching.

## 6. Video and audio

Video is transcoded to web-safe MP4 and WebM where practical, with a poster
image, captions, and a transcript. Autoplay is prohibited except muted decorative
loops, which must respect reduced motion and have a pause control. Audio requires
a transcript and never autoplays. Long recordings are hosted deliberately, not
dumped into the media library.

## 7. 3D assets

3D scenes, models, textures and interactive demos are not editable media. They
are versioned in the code repository, optimised through the
[3D asset pipeline](../07-three-dimensional-experience/asset-pipeline.md),
reviewed by engineering, and referenced from CMS entries by a registered key.
Editors can select an approved key and write its description, but cannot upload
or replace the asset. This protects performance, licensing and security.

## 8. Alt text

Every image needs alt text that conveys its purpose in context. Decorative
images use an explicit empty alt attribute, recorded as a deliberate choice.
Diagrams need a short alt plus a longer description or data table. Video needs
captions; audio needs a transcript. Alt text is localised. "Image", file names
and "screenshot" alone are rejected.

## 9. Consent and rights metadata

Each asset records: creator, rights holder, licence or permission, consent record for identifiable people, permitted channels, expiry and withdrawal route. The metadata is stored with the asset and copied to the audit trail on publication. An asset without a rights basis cannot be published, even if it is technically valid.

## 10. EXIF and metadata stripping

All GPS, camera, author, software and embedded thumbnail metadata is removed from public derivatives. Colour profiles are preserved when needed for fidelity. PDF metadata, document properties and hidden layers are cleaned. Originals are kept privately only when there is a rights or audit reason, never served publicly.

## 11. S3 buckets

| Bucket | Visibility | Contents | Retention |
| --- | --- | --- | --- |
| `beyond-media-public` | CDN read | Approved derivatives | Life of the page plus 30 days |
| `beyond-media-originals` | Private | Original editorial files | Per rights record, reviewed annually |
| `beyond-uploads-visitor` | Private | Enquiry attachments | Short retention, then deletion |
| `beyond-3d-assets` | Private, CDN via signed manifest | Developer-controlled 3D builds | Versioned with releases |
| `beyond-backups` | Private, object lock where applicable | Database and media backups | Backup policy |

Public reads go through the CDN; direct bucket access is restricted. Private files use short-lived signed URLs. Bucket policies deny public listing and enforce TLS.

## 12. Virus scanning

Editorial uploads are scanned before processing. Visitor uploads are scanned in an isolated pipeline before any staff member opens them; infected files are quarantined, the sender is not given details that aid abuse, and the enquiry is handled without the attachment. Scanning signatures update automatically. A scan failure blocks publication, not just warns.

## 13. CDN and caching

Hashed derivatives are cached immutably at the edge. HTML and metadata use revalidation. Unpublishing purges the CDN path and the social preview cache. Image optimisation at the edge is not used as a substitute for the build-time pipeline. Cache keys include format, width and hash.

## 14. Lifecycle and backups

Upload → scan → strip → derive → rights check → publish → review → unpublish → purge. Orphaned derivatives are removed on a schedule. Soft-deleted assets are recoverable for 30 days, then purged, with audit retained. Originals under a rights record are reviewed annually. Backups are encrypted, versioned and restore-tested quarterly.

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Client identity visible in image or filename | NDA breach | Redaction review, metadata stripping, filename rules |
| Malicious upload | Admin or visitor compromise | Type validation, scanning, no SVG/HTML, quarantine |
| Unoptimised media | Performance failure | Build-time derivatives, budgets, CI checks |
| Missing consent | Legal harm | Required metadata, publication gate |
| Bucket misconfiguration | Data leak | Private by default, policy tests, CDN-only public reads |

## 16. Acceptance criteria

- [ ] Every published image has localised alt text and a rights basis.
- [ ] Public derivatives contain no EXIF GPS or author metadata.
- [ ] Only AVIF, WebP and JPEG derivatives are served to visitors.
- [ ] 3D assets cannot be uploaded or replaced through the CMS.
- [ ] Visitor uploads are scanned and quarantined before access.
- [ ] Public media is served through the CDN, and private buckets deny public access.
- [ ] Unpublished media is purged from the CDN and removed after retention.
- [ ] Backups restore successfully in the quarterly test.

## 17. Related documentation

- [CMS requirements](cms-requirements.md)
- [Content models](content-models.md)
- [Administration architecture](administration-architecture.md)
- [RBAC](rbac.md)
- [Audit logging](audit-logging.md)
- [Confidentiality rules](../11-portfolio-and-products/confidentiality-rules.md)
- [3D asset pipeline](../07-three-dimensional-experience/asset-pipeline.md)
- [ADR-006: Hosting](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)

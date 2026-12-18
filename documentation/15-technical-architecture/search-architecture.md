# Search Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, content leads, SEO and accessibility reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEO-002, REQ-SEO-004, REQ-I18N-002, REQ-PRV-003

---

## 1. Purpose

Defines site search and the internal retrieval surface used by AI features: what is indexed, how indexes are built and kept current, ranking, bilingual tokenisation, facets, the search experience, privacy and testing. It records the staged decision to start with PostgreSQL and adopt Meilisearch only when evidence demands it (D-028 in the [decision register](../00-project-governance/decision-register.md)).

## 2. Scope

Covers public-site search over published content and the retrieval corpus for grounded AI. It excludes CMS admin filtering (native Payload), external search-engine SEO (separate documents) and embedding generation detail ([AI Security](../16-security-and-privacy/ai-security.md)).

## 3. Staged strategy

| Stage | Technology | Trigger |
| --- | --- | --- |
| Launch | PostgreSQL full-text search + `pg_trgm` + pgvector for semantic retrieval | Default |
| Growth | Meilisearch for typo tolerance, facets and instant UX | Postgres relevance or latency fails agreed thresholds |
| Future | Evaluate hybrid ranking (BM25 + vector) | Content volume and query-quality evidence |

Adding Meilisearch requires an ADR update and a privacy review; it never becomes the system of record. Search documents remain rebuildable from Postgres.

## 4. Index model

The `search_document` projection contains: `id`, `source_type` (`page`, `insight`, `publication`, `project`, `product`, `industry`, `capability`, `research`, `announcement`), `source_id`, `locale` (`en`/`si`), `title`, `summary`, `body`, `url`, `facets` (type, industry, capability, year), `content_hash`, `tsv`, optional `embedding` and `updated_at`.

Only published, publicly visible, non-personal content is indexed. Drafts, previews, enquiries, admin documents and unpublished translations are excluded by construction, not by query filters alone.

## 5. Indexing pipeline

1. Payload `afterChange`/`afterDelete` hooks enqueue a `search.reindex` outbox event with document ID and locale.
2. The worker loads the published document, normalises rich text to plain text, hashes it and upserts the projection.
3. Deletions and unpublishes remove the row; a locale update does not touch the other locale.
4. Embeddings regenerate only when the hash changes.
5. A nightly reconciliation compares published CMS IDs with indexed IDs and repairs drift.
6. A tested full rebuild is the recovery path for index corruption.

Indexing failures never block publication; they alert and retry with backoff.

## 6. Bilingual tokenisation

English uses the built-in `english` configuration (stemming, stop words). Sinhala is the hard problem:

- Postgres has no Sinhala stemmer; `simple` tokenisation gives exact matching but misses inflection.
- Sinhala uses combining marks and optional zero-width joiners; text is normalised (NFC) before indexing and querying.
- Mixed-script content (English technical terms inside Sinhala pages) must be searchable in both scripts.
- Sinhala–Latin transliteration is not assumed; if wanted it needs a curated mapping and evaluation.
- A custom dictionary/stemmer is `[RESEARCH REQUIRED: Sinhala tokenisation and stemming approach]`, evaluated by native speakers.

`pg_trgm` covers partial and fuzzy matches in both scripts with lower weight than exact full-text matches.

## 7. Ranking, facets and synonyms

Ranking uses `ts_rank_cd` over weighted vectors: A title, B summary, C headings, D body. Tie-breakers: exact title match, recency for announcements and insights, content-type priority (capability and product pages above generic pages) and locale match. `websearch_to_tsquery` gives intuitive quote and minus behaviour. Semantic results, when enabled, are merged with a documented formula and labelled, never silently replacing keyword results.

Facets at launch: content type, industry, capability, language and year. Counts respect the active query and locale; empty facets are hidden; state lives in the URL (`?q=&type=insight&industry=healthcare`). Curated, versioned synonyms cover brand vocabulary (`AI`/`artificial intelligence`, `3D`/`three-dimensional`, `Sinhala`/`සිංහල`, `BEYO.ND`/`BEYOND`) and are reviewed by content, never auto-generated from visitor queries.

## 8. Search experience and zero results

Search appears in the header and on `/search?q=` (and `/si/search`). The input is a labelled combobox with a submit button; results work without JavaScript as a plain form; updates debounce at 300 ms. Results show title, breadcrumb, highlighted snippet (`<mark>`), type, locale and date – no personal data. Keyboard support covers arrows, Enter, Escape and focus return; a live region announces the result count. No AI answer is required, and any offered answer cites sources and is labelled as generated.

Zero results is never a dead end: trigram spelling suggestions, related or popular topics, browsing by engineering division or industry, and a contact link. Zero-result queries are logged in aggregate (no personal data) to improve synonyms.

## 9. Privacy and analytics

Queries are not tied to identities. Raw query logs, if kept for quality, are retained 30 days, stripped of obvious personal data and never joined to IP addresses or sessions. Analytics records aggregate counts and zero-result terms only; search does not profile visitors, and AI retrieval respects the same published-content boundary.

Track query count, zero-result rate, click-through, refine actions and latency (p50/p95), reviewed monthly. Thresholds to revisit Meilisearch: p95 above 500 ms, zero-result rate above 15% for common terms, or facet/relevance complaints Postgres cannot address.

## 10. Testing

| Test | Coverage |
| --- | --- |
| Unit | Query parsing, normalisation, ranking weights, snippet generation |
| Integration | Index pipeline, locale isolation, unpublish removal, rebuild |
| Fixture corpus | English, Sinhala, mixed script, diacritics, typos, long queries |
| Accessibility | Keyboard, screen reader, result announcements |
| Performance | 10k and 100k document corpora with p95 measurement |
| Relevance | Golden query set with expected top results, reviewed by content and a native Sinhala speaker |

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Weak Sinhala relevance | Poor bilingual UX | Research, native evaluation set, trigram fallback, Meilisearch trigger |
| Index drift | Missing content | Nightly reconciliation, full rebuild |
| Query logging becomes surveillance | Privacy harm | Aggregate only, short retention, no identifiers |
| Premature Meilisearch | Extra ops cost | Evidence-based trigger (D-028) |
| Embedding model change | Stale vectors | Content hashes, re-embedding job, versioned columns |
| XSS via snippets | Security | Escape HTML, server-side highlight with allowlisted tags |

## 12. Acceptance criteria

- [ ] English and Sinhala queries return correct, locale-appropriate results.
- [ ] Only published public content is indexed.
- [ ] Publish/unpublish updates the index within the documented delay.
- [ ] Zero-result pages offer useful next steps.
- [ ] Search is keyboard and screen-reader accessible without JavaScript.
- [ ] Query logging contains no personal data and follows retention.
- [ ] A full rebuild restores the index from the CMS.
- [ ] Meilisearch adoption is evidence-gated, not assumed.

## Related documentation

- [Database architecture](database-architecture.md)
- [Architecture overview](architecture-overview.md)
- [System architecture](system-architecture.md)
- [Backend architecture](backend-architecture.md)
- [ADR-005: Database](architecture-decision-records/ADR-005-database.md)
- [ADR-011: Internationalization](architecture-decision-records/ADR-011-i18n.md)
- [ADR-010: AI orchestration](architecture-decision-records/ADR-010-ai-orchestration.md)
- [Decision register](../00-project-governance/decision-register.md)

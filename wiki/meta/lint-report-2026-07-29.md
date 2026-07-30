---
type: meta
title: "Lint Report 2026-07-29"
created: 2026-07-29
updated: 2026-07-29
tags: [meta, lint]
status: developing
---

# Lint Report: 2026-07-29

## Summary
- Pages scanned: 60
- Transport: filesystem (Obsidian CLI absent)
- DragonScale addresses: **enabled** (allocator + counter present)
- Semantic tiling: skipped (ollama not run this pass)
- Real issues found: 2 HIGH clusters, 3 MEDIUM, misc LOW
- Auto-fixed: 0 (awaiting your go-ahead)

Findings are tiered by severity, not by ease of fix. False positives (example wikilinks inside code spans, path-qualified `_index` links) are excluded.

---

## HIGH-1 — ManageEngine checklist cluster (1 root cause, 6 symptoms)

`wiki/concepts/ManageEngine.md` links to the three checklists by their Vietnamese `title:`, but Obsidian resolves wikilinks by **filename or alias**, never by `title:`. The files carry no `aliases:`. Result: 3 dead links **and** the 3 files are orphaned (nothing successfully points to them). The checklists also cross-link each other the same broken way.

Dead links in [[ManageEngine]]:
- `[[Checklist Hiện trạng OpManager]]` → file is `wiki/references/opmanager-checklist.md`
- `[[Checklist Hiện trạng ServiceDesk Plus]]` → file is `wiki/references/servicedesk-plus-checklist.md`
- `[[Checklist Hiện trạng Endpoint Central]]` → file is `wiki/references/endpoint-central-checklist.md`

Same broken pattern inside the checklists' own `related:` blocks (e.g. opmanager-checklist → `[[Checklist Hiện trạng Endpoint Central]]`).

Orphaned as a consequence:
- [[opmanager-checklist]]
- [[servicedesk-plus-checklist]]
- [[endpoint-central-checklist]]

**Fix (recommended):** add `aliases:` to each checklist file matching the Vietnamese title. This keeps the readable display text and resolves every link at once:
```yaml
aliases:
  - "Checklist Hiện trạng OpManager"
```
Alternative: rewrite the links as `[[opmanager-checklist|Checklist Hiện trạng OpManager]]`. Aliases are cleaner because the cross-refs inside the checklists get fixed too.

---

## HIGH-2 — DragonScale address allocator is non-functional on this host

`./scripts/allocate-address.sh --peek` fails: `flock: command not found` (not present on stock macOS). The counter file reads `3`, so the allocator *should* hand out `c-000003` next, but it can't run. Consequence: `wiki-ingest` cannot assign addresses, so every new page silently ships without one — exactly the silent-regression path Mechanism 2 was meant to close.

Post-rollout pages currently missing `address:` (DragonScale errors per spec):
- [[ManageEngine]] (created 2026-07-15)
- [[Persistent Wiki Artifact]] (2026-04-24)
- [[Query-Time Retrieval]] (2026-04-24)
- [[Source-First Synthesis]] (2026-04-24)
- [[Research - ManageEngine Retention and Decommission]] (2026-07-20)
- [[endpoint-central-checklist]] (2026-07-24)
- [[opmanager-checklist]] (2026-07-28)
- [[servicedesk-plus-checklist]] (2026-07-28)
- [[server-naming-convention]] (2026-07-21)
- [[vtv-khao-sat-quy-trinh-t7-2026]] (2026-07-22)

Address-map (`.raw/.manifest.json`) is consistent for the one mapped page (`DragonScale Memory.md` → `c-000001`). No collisions, no format errors, no counter drift among existing addresses.

**Fix:** install a `flock` shim (`brew install flock`, or patch the script to no-op the lock on macOS) so the allocator runs, then let `wiki-ingest` backfill. Lint only observes — it does not auto-assign. If you'd rather grandfather the older ones, list them in `.vault-meta/legacy-pages.txt`.

---

## MEDIUM

### Dead links to non-existent pages
- `[[Wiki Map]]` — no `Wiki Map.md` exists. Referenced in [[index]], [[getting-started]], and [[hot]]'s `related`. Create the page or drop the links.
- `[[How does the LLM Wiki pattern work?]]` — trailing `?`; the actual file is `How does the LLM Wiki pattern work.md` (no `?`). Referenced in [[hot]] and [[log]]. Strip the `?` in the links.
- `[[dashboard.base]]` — referenced in [[dashboard]] but no `.base` file exists. Either create the Base (see the `obsidian-bases` skill) or remove the embed.
- `[[claude-obsidian-presentation]]`, `[[AI Marketing Hub Cover Images Canvas]]` — referenced in [[overview]]; these are external canvas/presentation artifacts not in the vault. Convert to plain text or add the files.
- `[[methodology-modes-guide]]`, `[[wiki-mode]]` — referenced in `wiki/references/methodology-modes.md`; both live outside `wiki/` (docs/skills), so they don't resolve as vault wikilinks.

### Frontmatter gaps (real, non-templated)
- `wiki/meta/tiling-report-2026-04-24.md` — missing `type, status, created, updated, tags` (generated report, but should carry `type: meta`).
- `wiki/meta/retrieval-benchmark-v1.7.md` — missing `created, tags`.
- `wiki/references/methodology-modes.md` — missing `created, updated`.
- `wiki/references/transport-fallback.md` — missing `created, tags`.

Missing `created` on the index/hot/log/`_index`/daily pages is expected for templated meta pages and is not flagged as an error.

---

## LOW

### Orphans that are likely by-design (flag, don't force)
- `wiki/daily/2026-07-23.md` — daily note, not linked from `daily/_index` or `log`. Consider linking from the daily index.
- `wiki/meta/2026-04-10-backlink-empire-session.md`, `wiki/meta/tiling-report-2026-04-24.md` — session log / generated report. Isolation is normal.
- `wiki/references/methodology-modes.md`, `wiki/references/transport-fallback.md` — reference pages; could be linked from [[index]] under a References section.

### Empty / heading-only sections
Several pages have headings whose body is a placeholder or only sub-headings. Genuine placeholders worth filling:
- [[cherry-picks]] — Tier 1–4 headings with the content apparently below fold; verify each tier still has items.
- Entity pages ([[Ar9av-obsidian-wiki]], [[Claudian-YishenTu]], [[ballred-obsidian-claude-pkm]], [[rvk7895-llm-knowledge-bases]]) — `## Key Innovations` / `## Key Features` sit empty.
- [[vtv-khao-sat-quy-trinh-t7-2026]] — `## 5 quy trình khảo sát` empty.
- [[Research - ManageEngine Retention and Decommission]] — `## Key Findings` empty.

(Headings immediately followed by a sub-heading — e.g. `# Wiki vs RAG` → `##` — are structural, not empty, and are not counted here.)

---

## Naming note
Four files share the basename `_index` (`concepts/`, `daily/`, `entities/`, `sources/`). Bare `[[_index]]` would be ambiguous; the vault correctly uses path-qualified links (`[[entities/_index]]`), which resolve fine. No action needed — just don't introduce bare `[[_index]]`.

---

## Recommended fix order
1. **HIGH-1** — add `aliases:` to the three checklists (clears 3 dead links + 3 orphans + checklist cross-refs in one move). Safe auto-fix.
2. **MEDIUM** — strip the `?` from the LLM-Wiki-pattern links and decide on `[[Wiki Map]]` (create vs. remove). Safe auto-fix.
3. **HIGH-2** — install a `flock` shim so the address allocator runs again, then backfill via `wiki-ingest`. Needs your call on the shim approach.
4. **MEDIUM/LOW** — frontmatter backfill and empty-section fills as you touch those pages.

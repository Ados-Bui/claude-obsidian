---
type: meta
title: "Concepts Index"
updated: 2026-04-07
tags:
  - meta
  - index
  - concept
domain: knowledge-management
status: evergreen
related:
  - "[[index]]"
  - "[[dashboard]]"
  - "[[Wiki Map]]"
  - "[[Hot Cache]]"
  - "[[LLM Wiki Pattern]]"
  - "[[Compounding Knowledge]]"
  - "[[LLM Wiki Pattern]]"
  - "[[Hot Cache]]"
  - "[[Compounding Knowledge]]"
---

# Concepts Index

Navigation: [[index]] | [[entities/_index|Entities]] | [[sources/_index|Sources]]

All concept pages — ideas, patterns, and frameworks extracted from sources.

---

## Knowledge Management

- [[LLM Wiki Pattern]] — the core architecture for persistent, compounding knowledge bases
- [[Hot Cache]] — ~500-word session context file, updated after every ingest
- [[Compounding Knowledge]] — why the wiki grows more valuable over time, unlike RAG
- [[DragonScale Memory]] — memory-layer spec: fold operator, deterministic page addresses, semantic tiling, boundary-first autoresearch (status: shipped v0.4, all four mechanisms opt-in)
- [[Persistent Wiki Artifact]]: durable Markdown page as the LLM's memory object (developing)
- [[Source-First Synthesis]]: provenance discipline for LLM wiki layers (developing)
- [[Query-Time Retrieval]]: query synthesis with citations, complementary to Obsidian search (developing)

---

## Agents & Orchestration

Từ [[agents-loops-graphs]] (2026-08-05). Ba lớp xếp chồng: agent, loop, graph.

- [[Agentic Levels]] — thang 4 mức từ chat tới fully autonomous; khác biệt nằm ở tools + memory + loop, không ở model
- [[Agent Loop]] — chu trình PLAN/EXECUTE/CHECK/ITERATE/STOP; 4 điều kiện đáng xây; ngưỡng keep rate 50%
- [[Agent Memory Checkpoint]] — ba kiểu vỡ trí nhớ và cách buộc agent ghi state ra ngoài process
- [[Node Contract]] — schema in/out cố định; contract trước, logic sau
- [[Fake Edge Test]] — thủ tục 5 phút tách sequence khỏi dependency
- [[Diamond Pattern]] — fan out rồi converge; `depends_on` là thứ duy nhất cần hiểu
- [[Fresh-Context Checker]] — worker không bao giờ tự kiểm tra; ba check song song, đa số thắng

---

## Add new concepts here as they are extracted from sources.

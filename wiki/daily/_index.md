---
type: meta
title: "Daily Tasks"
updated: 2026-07-21
tags:
  - meta
  - daily
  - index
status: evergreen
related:
  - "[[index]]"
  - "[[hot]]"
  - "[[log]]"
---

# Daily Tasks — Task theo ngày

Navigation: [[index|Wiki Index]] | [[hot]] | [[log]]

Mỗi ngày một note trong folder này. Tên file: `YYYY-MM-DD.md`. Mở note hôm nay, thêm task theo nhóm (FIM, ManageEngine, ...), tick khi xong.

## Nhật ký

- [[2026-07-21]] — VTV: tạo giải pháp · ManageEngine: lên kế hoạch học
- [[2026-07-20]] — FIM: viết lại baseline + task anh Quang giao

## Tất cả task chưa xong

```dataview
TASK
FROM "wiki/daily"
WHERE !completed
GROUP BY file.link
```

## Task đã xong

```dataview
TASK
FROM "wiki/daily"
WHERE completed
GROUP BY file.link
```

---
type: concept
address: c-000007
title: "Agent Memory Checkpoint"
complexity: basic
domain: agents
aliases:
  - "Checkpoint prompt"
  - "State ra ngoài process"
created: 2026-08-28
updated: 2026-08-28
tags:
  - concept
  - agents
  - memory
status: developing
related:
  - "[[Agent Loop]]"
  - "[[Agentic Levels]]"
  - "[[Hot Cache]]"
  - "[[Persistent Wiki Artifact]]"
  - "[[agents-loops-graphs]]"
  - "[[concepts/_index]]"
sources:
  - "[[agents-loops-graphs]]"
---

# Agent Memory Checkpoint

Nơi agent hỏng nhiều nhất là memory, và nó hỏng theo đúng ba kiểu.

1. **Task chạy quá dài và agent mất phần đầu.** Mục tiêu gốc, các quyết định đã
   ra, các ràng buộc bạn đặt, tất cả rơi khỏi context window. Agent vẫn làm việc
   nhưng đã âm thầm quên nó đang làm việc hướng tới cái gì.
2. **Đóng phiên, mở phiên mới.** Agent bắt đầu từ số không. Mọi thứ của lần chạy
   trước biến mất.
3. **Agent bị ngắt giữa task.** Quay lại thì không có bản ghi nào về chỗ nó dừng,
   thứ nó đã thử, thứ đã fail.

Cả ba cùng một cách chữa: **buộc agent tự viết memory của nó ra ngoài process.**

---

## Ba prompt dùng ngay

**Tạo bản ghi tiến độ (dán giữa task):**

```text
Before we continue, write a checkpoint:
1. What have you completed so far?
2. What decisions were made and why?
3. What still needs to happen?
4. What would you need to resume this in a new session?

Keep it under 150 words. Be specific - vague checkpoints are useless.
```

**Nén khi phiên dài ra:**

```text
The conversation is getting long. Compress what matters into a summary:
1. The original goal
2. What has been done and what was found
3. Key decisions made
4. What still needs to happen

After writing the summary, continue from there. Treat it as the new starting point.
```

**Khôi phục ở phiên mới:**

```text
We are resuming from a previous session. Here is the context:

[dán checkpoint vào đây]

Confirm your understanding of where we are, identify the next step, and continue
without repeating work already done.
```

Ràng buộc 150 từ không phải để tiết kiệm. Checkpoint mơ hồ vô dụng ngang không
có checkpoint, và giới hạn ngắn ép agent chọn cái gì thực sự quan trọng.

---

## Fact cố định thì đưa vào system prompt

Với agent chạy đều đặn, đưa các fact nó **luôn** cần thẳng vào system prompt.
System prompt được đọc ở đầu mỗi phiên, nên mọi thứ nằm đó luôn ở trong context
bất kể hội thoại dài tới đâu. Checkpoint dành cho state thay đổi; system prompt
dành cho state không đổi.

---

## Quan hệ với vault này

Vault chính là hiện thực bền của ý tưởng trên, ở quy mô lớn hơn một checkpoint
dán tay:

- [[Hot Cache]] là checkpoint cấp phiên, tự động, ~500 từ, cập nhật sau mỗi
  ingest. Đúng vai trò của prompt "nén khi phiên dài".
- [[Persistent Wiki Artifact]] là memory dài hạn: trang Markdown bền, tồn tại
  độc lập với mọi phiên chat.
- Hook `SessionStart` đọc `wiki/hot.md` và hook `PostCompact` đọc lại sau khi
  compact. Đó là bước "khôi phục ở phiên mới" được tự động hóa.

Khác biệt so với bản dán tay: vault ghi ra **file**, không giữ trong hội thoại.
Đó là điều kiện để state sống sót qua việc process chết.

---

## Liên hệ

- [[Agent Loop]] — "bản ghi những gì đã chạy" là một trong ba thành phần bắt buộc
- [[Agentic Levels]] — memory là một trong ba thứ biến chat thành agent
- [[Hot Cache]] · [[Persistent Wiki Artifact]] — hiện thực trong vault
- Nguồn: [[agents-loops-graphs]]

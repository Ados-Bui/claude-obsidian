---
type: concept
address: c-000005
title: "Agentic Levels"
complexity: basic
domain: agents
aliases:
  - "Thang mức độ agentic"
  - "Levels of Agentic Work"
created: 2026-08-28
updated: 2026-08-28
tags:
  - concept
  - agents
status: developing
related:
  - "[[Agent Loop]]"
  - "[[Agent Memory Checkpoint]]"
  - "[[Diamond Pattern]]"
  - "[[agents-loops-graphs]]"
  - "[[concepts/_index]]"
sources:
  - "[[agents-loops-graphs]]"
---

# Agentic Levels

Thang 4 mức mô tả khoảng cách giữa "chat với model" và "agent chạy tự động".
Điểm cốt lõi: khác biệt giữa mức 1 và mức 4 **không nằm ở model**. Cùng một model,
cái thay đổi là thứ bao quanh nó.

---

## Bốn mức

**Level 1 — Chat.** Bạn hỏi, model trả lời, phiên kết thúc. Không tool, không
memory, không mục tiêu kéo dài. Người dùng là động cơ; model là công cụ cầm tay.

**Level 2 — Model có tool.** Model tự search web trước khi trả lời, tự đọc file,
tự chạy code để kiểm tra kết quả. Đã hơi agentic rồi: bạn không chỉ định từng
bước, model tự quyết định nó cần.

**Level 3 — Multi-step workflow.** Bạn giao một goal. Model tự chẻ thành các
bước, thực thi từng bước, kiểm tra kết quả, giao output hoàn chỉnh. Bạn không
tham gia vào khoảng giữa.

**Level 4 — Fully autonomous.** Agent chạy theo lịch hoặc theo trigger, giám sát
input, gọi dịch vụ ngoài, hoàn thành task phức tạp không cần người trong vòng
lặp. Bạn đặt goal một lần rồi đọc output.

---

## Ba thứ biến chat thành agent

Một agent có ba thứ mà chat thường không có:

1. **Tool nó tự gọi được** — search, file system, code execution, API ngoài. Nó
   không đợi bạn đi lấy thông tin, nó tự đi lấy.
2. **Memory bắc qua các task**, không chỉ trong một phiên. Nó biết đã thử gì, cái
   gì chạy được, đã quyết định gì trước đó. Xem [[Agent Memory Checkpoint]].
3. **Loop chạy tới khi task xong**, không phải tới khi sinh xong một response.
   Xem [[Agent Loop]].

Đủ ba thứ này thì model thôi là thứ để trò chuyện và thành thứ để làm việc.

---

## Cách dùng thang này

Thang không phải để phấn đấu lên mức 4. Nó để **định vị** task đang ở đâu và
thêm đúng một thứ để lên một mức. Phần lớn công việc thực tế dừng tốt ở mức 3.

Mức 4 chỉ đáng khi bốn điều kiện của [[Agent Loop]] cùng đúng. Nhảy thẳng lên
mức 4 khi chưa chạy tay được ổn định ở mức 3 chỉ làm nó hỏng nhanh hơn và tốn
hơn.

---

## Liên hệ

- [[Agent Loop]] — thứ đưa từ mức 2 lên mức 3
- [[Agent Memory Checkpoint]] — thứ giữ agent không quên mục tiêu ở task dài
- [[Diamond Pattern]] — khi một agent mức 3 không đủ, chẻ thành graph
- Nguồn: [[agents-loops-graphs]]

---
type: entity
address: c-000004
entity_type: person
title: "Mahaximus"
handle: "@Mahaximus_"
aliases:
  - "@Mahaximus_"
created: 2026-08-28
updated: 2026-08-28
tags:
  - entity
  - person
  - agents
status: developing
related:
  - "[[agents-loops-graphs]]"
  - "[[Diamond Pattern]]"
  - "[[Fresh-Context Checker]]"
  - "[[entities/_index]]"
---

# Mahaximus

Tác giả trên X (`@Mahaximus_`), viết về kiến trúc agent và orchestration cho
Claude. Nguồn duy nhất hiện có trong vault là bài dài
[[agents-loops-graphs|Agents, Loops, Graphs]] công bố 2026-08-05.

## Đóng góp ghi nhận

Bài viết gộp ba khái niệm thường được dạy rời rạc (agent, loop, graph) vào một
thang xếp chồng, kèm prompt và code chạy được ngay. Ba đóng góp có giá trị riêng:

- **[[Fake Edge Test]]** — thủ tục 5 phút tách sequence khỏi dependency trong
  workflow đang chạy. Đây là phần thực dụng nhất của bài.
- **[[Diamond Pattern]]** — đặt tên cho hình fan-out/converge và nêu rõ hai điều
  kiện phải đúng để nó thành lập.
- **Ngưỡng keep rate 50%** — tiêu chí định lượng để quyết định loop có đáng xây
  không, thay cho lập luận định tính thường gặp.

## Đánh giá độ tin cậy

Chưa xác minh được danh tính thật, tổ chức, hay công trình khác. Nội dung bài
tự nhất quán và các pattern kiểm chứng được bằng thực nghiệm, nhưng phần khẳng
định "mọi nghiên cứu nghiêm túc về AI self-review đều cho cùng kết luận" không
kèm trích dẫn cụ thể.

> [!gap] Chưa có citation cho claim về self-review
> Luận điểm nền của [[Fresh-Context Checker]] dựa trên "model bỏ sót phần lớn lỗi
> của chính nó" nhưng bài không dẫn nghiên cứu nào. Nếu cần dùng để thuyết phục
> người khác, phải tự tìm nguồn gốc.

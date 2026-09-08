---
type: concept
address: c-000006
title: "Agent Loop"
complexity: intermediate
domain: agents
aliases:
  - "Self-checking loop"
  - "PLAN EXECUTE CHECK ITERATE STOP"
created: 2026-08-28
updated: 2026-08-28
tags:
  - concept
  - agents
  - loops
status: developing
related:
  - "[[Agentic Levels]]"
  - "[[Fresh-Context Checker]]"
  - "[[Agent Memory Checkpoint]]"
  - "[[agents-loops-graphs]]"
  - "[[concepts/_index]]"
sources:
  - "[[agents-loops-graphs]]"
---

# Agent Loop

Prompt giao cho model **một lệnh** rồi đợi bạn quyết bước kế. Loop giao cho model
**một mục tiêu** và để nó tự tìm đường tới.

Khác biệt thực tế: prompt dừng khi model sinh ra thứ gì đó. Loop dừng khi task
thực sự xong.

---

## Chu trình

```text
PLAN    - xác định task thực sự đòi hỏi gì
EXECUTE - làm
CHECK   - đo kết quả so với mục tiêu
ITERATE - chưa đạt thì tìm chỗ yếu nhất và sửa
STOP    - khi đạt, hoặc khi chạm trần cứng
```

Ba trong năm bước là nơi loop sống hoặc chết.

**CHECK là thứ làm loop có thật.** Không có bài kiểm tra thật trên output thì
bạn không có loop, bạn có một model sinh draft rồi tự tuyên bố xong. Check phải
là thứ **fail được**: một test pass hoặc không, một điểm số vượt ngưỡng hoặc
không, một rubric có tiêu chí cứng. Check mềm không phải là check.

**STOP giữ nó khỏi chạy mãi.** Mỗi loop cần hai đường thoát: task xong, hoặc
chạm trần. "Sau 8 lần thử, dừng và báo cáo chuyện gì xảy ra" không phải tùy chọn.
Đó là thứ ngăn loop âm thầm đốt tiền trên bài toán nó không giải nổi.

Lấy bất kỳ prompt nào, thêm ba thứ: một test fail được, một bản ghi những gì đã
chạy, và một trần số lần thử. Thiếu một thì bạn có thứ trông như loop và tốn
tiền như loop.

---

## Bốn điều kiện để loop đáng xây

Loop chỉ đáng khi **cả bốn** cùng đúng:

1. **Sẽ chạy lại** — đều đặn, không phải "chắc sau này". Task làm một lần không
   xứng một loop.
2. **Công việc tự chấm được** — tồn tại một check không cần mắt bạn, pass hoặc
   fail không cần bạn.
3. **Giao goal, nhận result** — nếu nó cần bạn nhảy vào giữa chừng thì đó không
   phải loop.
4. **Vạch đích là sự kiện, không phải cảm nhận** — nếu quyết định "đủ tốt chưa"
   cần phán đoán con người, loop không gọi được cuộc gọi đó.

Thiếu một điều kiện, loop tốn hơn phần nó tiết kiệm.

---

## Loop tối giản chạy được ngay

Không cần server, scheduler, hay hạ tầng. Vừa trong một prompt:

```text
Work in a loop until the output clears every criterion below. Do not stop early.

GOAL:
[mô tả chính xác thứ cần tạo ra]

CRITERIA — be specific, no soft passes:
- [thế nào là tốt, đo được]
- [thế nào là tốt, đo được]
- [thế nào là tốt, đo được]

EACH PASS:
1. DRAFT - produce or improve the work
2. SCORE - rate the result 1-10 against each criterion, be harsh
3. GAPS  - list exactly what is still weak
4. CALL  - if every score is 8 or above, write DONE and stop.
           If not, write NEXT PASS and fix the weakest gap first.

RULES:
- Never call it done until every criterion clears 8.
- Each pass fixes the single weakest score from the last round.
- No questions. Make a reasonable assumption, note it, keep going.
```

Giới hạn của bản này: **bạn vẫn là trigger**. Đóng tab là nó dừng. Không lịch,
không "chạy mỗi sáng".

---

## Thứ tự triển khai

1. **Chạy tay trước.** Làm xong task bằng tay trong một hội thoại. Nếu ở đó nó
   đã không ổn định thì lên lịch chỉ làm nó hỏng nhanh hơn và đắt hơn.
2. **Khóa cái chạy được thành template dùng lại.** Loop sống trong một chat sẽ
   chết cùng chat đó.
3. **Thêm gate và stop condition.** Thiếu cả hai thì đó là cách tự động hóa việc
   tiêu tiền.

---

## Chi phí

Loop không rẻ. Mỗi vòng gửi lại toàn bộ context qua model: goal, output trước,
điểm số, cái gì fail. Đống đó phình ra mỗi vòng. Loop chạy 10 lần không tốn bằng
10 prompt. Nó tốn bằng 10 prompt mỗi lúc một dài hơn.

**Chỉ số nên theo dõi không phải tổng token mà là số output thực sự giữ lại.**
Loop chạy 10 lần và bạn bỏ 6 kết quả nghĩa là trả tiền 10 để lấy 4. Dưới **50%
keep rate**, loop đắt hơn tự làm.

---

## Điểm giao với các trang khác

Loop tự chấm ở trên vi phạm nguyên tắc của [[Fresh-Context Checker]]: agent viết
output cũng là agent chấm output. Bản tối giản chấp nhận đánh đổi này để đổi lấy
việc chạy được trong một prompt. Khi độ chính xác quan trọng hơn tiện lợi, tách
bước SCORE ra thành node riêng với context rỗng.

- [[Agentic Levels]] — loop là thứ đưa từ mức 2 lên mức 3
- [[Fresh-Context Checker]] — vì sao self-score là điểm yếu đã biết
- [[Agent Memory Checkpoint]] — "bản ghi những gì đã chạy" hiện thực thế nào
- Nguồn: [[agents-loops-graphs]]

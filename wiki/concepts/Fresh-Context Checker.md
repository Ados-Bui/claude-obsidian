---
type: concept
address: c-000011
title: "Fresh-Context Checker"
complexity: intermediate
domain: agents
aliases:
  - "Verifier node"
  - "Worker không tự kiểm tra"
created: 2026-08-28
updated: 2026-08-28
tags:
  - concept
  - agents
  - graphs
  - verification
status: developing
related:
  - "[[Diamond Pattern]]"
  - "[[Node Contract]]"
  - "[[Agent Loop]]"
  - "[[Source-First Synthesis]]"
  - "[[agents-loops-graphs]]"
  - "[[concepts/_index]]"
sources:
  - "[[agents-loops-graphs]]"
---

# Fresh-Context Checker

Agent viết ra output là thẩm phán tệ nhất có thể cho output đó.

Không phải vì nó thiếu trung thực. Vì nó không thấy được điểm mù của chính nó.
Chuỗi lập luận sinh ra sai sót cũng chính là chuỗi lập luận đang được dùng để tìm
sai sót.

Quy tắc rút ra rất đơn giản: **agent làm việc không bao giờ kiểm tra việc**.

---

## Node verifier

Đặt một node riêng giữa các worker và bước cuối. Việc duy nhất của nó là thử phá
từng finding trước khi finding đó đi tiếp. Không phải cải thiện, không phải tóm
tắt. Tìm lý do để loại bỏ.

Thứ hay bị bỏ sót: checker cần **context hoàn toàn rỗng**.

Đưa cho nó cùng hội thoại mà worker đã có thì nó không kiểm tra gì cả, nó gật gù
theo cùng một chuỗi lập luận trong một cửa sổ khác. Verifier dùng chung context
với worker nó kiểm tra không phải verifier. Đó là một agent giả vờ làm hai.

---

## Chẻ ba hướng

```text
VERIFIER NODE

INPUT:   the finding only - never the worker's conversation
CONTEXT: fresh and empty, has not seen the work it is judging

THREE CHECKS, run in parallel:
1. Is it correct?     Does the claim actually hold up?
2. Is it current?     Is the source recent, not something stale?
3. Is the source real? Does the link resolve to what it claims?

PASS: keep the finding if the majority of checks clear
FAIL: drop it before it reaches the final step
```

Ba câu hỏi khác nhau, mỗi câu cố giết finding từ một góc khác. Đa số thắng, 2/3
là đủ giữ.

Điều kiện tiên quyết: input là **một object**, không phải văn xuôi. Đó là lý do
[[Node Contract]] phải có trước. Không có schema thì không truyền được finding
lẻ vào một context rỗng.

---

## Chi phí và giới hạn

Ba check song song cho mỗi finding nghĩa là 30 finding tốn 90 lần gọi model.
Không rẻ. Nguồn gốc khẳng định đây là chi phí bắt buộc nhưng không so với phương
án chọn lọc, ví dụ chỉ verify các finding `confidence: low` hoặc chỉ verify
finding sẽ vào phần Top Threats của báo cáo.

> [!gap] Claim nền chưa có citation
> "Mọi nghiên cứu nghiêm túc về AI self-review đều cho cùng kết luận: model bỏ
> sót phần lớn lỗi của chính nó." Nguồn không dẫn nghiên cứu nào. Kết luận vẫn
> hợp lý về mặt cơ chế nhưng chưa kiểm chứng được từ bài gốc.

---

## Mâu thuẫn nội bộ của nguồn

> [!contradiction] Loop tự chấm vi phạm chính quy tắc này
> [[Agent Loop]] đưa ra một prompt trong đó model tự DRAFT rồi tự SCORE output
> của mình 1-10. Đó chính xác là "agent chấm bài của chính nó" mà trang này gọi
> là sai. Nguồn không nêu mâu thuẫn.
>
> Cách hòa giải hợp lý: loop tự chấm là bản đánh đổi có ý thức, chấp nhận độ
> chính xác thấp hơn để chạy được trong một prompt duy nhất không cần hạ tầng.
> Khi độ chính xác quan trọng hơn, tách bước SCORE thành node riêng với context
> rỗng. Đây là suy luận của vault, không phải phát biểu của nguồn.

---

## Áp dụng trong workspace

Nguyên tắc số 2 của **Cybersecurity Report Aggregation System v2**: "Worker không
bao giờ tự kiểm tra. Checker chạy fresh context, chỉ nhận JSON findings, không
thấy conversation của worker." Đây là bản triển khai trực tiếp, kèm ba trường
provenance bắt buộc (`source`, `date`, `confidence`) khớp với ba câu hỏi ở trên.

Xem [[Source-First Synthesis]] cho nguyên tắc tương ứng ở tầng wiki: nguồn thô
bất biến, tầng tổng hợp phải trích dẫn được.

---

## Liên hệ

- [[Diamond Pattern]] — checker là bước VERIFY giữa fan-out và converge
- [[Node Contract]] — điều kiện để checker nhận được finding lẻ
- [[Agent Loop]] — nơi quy tắc này bị đánh đổi có chủ ý
- Nguồn: [[agents-loops-graphs]]

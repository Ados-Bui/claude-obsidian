---
type: concept
address: c-000008
title: "Node Contract"
complexity: intermediate
domain: agents
aliases:
  - "Contract trước, logic sau"
  - "Defined output shape"
created: 2026-08-28
updated: 2026-08-28
tags:
  - concept
  - agents
  - graphs
status: developing
related:
  - "[[Diamond Pattern]]"
  - "[[Fake Edge Test]]"
  - "[[Fresh-Context Checker]]"
  - "[[Source-First Synthesis]]"
  - "[[agents-loops-graphs]]"
  - "[[concepts/_index]]"
sources:
  - "[[agents-loops-graphs]]"
---

# Node Contract

Trong một graph, **node** là một đơn vị công việc: một agent, một task, một input
xác định, một output xác định. Không phải "nghiên cứu chủ đề này, tóm tắt nó, rồi
viết draft". Chỉ một trong ba. Job càng nhỏ và càng có biên rõ, node càng dùng
được.

Thứ làm node thực sự dùng được là **hình dạng output cố định**. Node trả free
text chỉ đọc được bởi con người. Node có output cố định đọc được bởi node kế
tiếp, không cần người đứng giữa.

---

## Hình dạng của một contract

```text
JOB: research one competitor's pricing - one task, nothing else
IN:  { competitor: "name", url: "https://..." }
OUT: { price: number, plan: string, source: url, date: "YYYY-MM-DD" }
RULE: if the output doesn't match this shape, reject and retry
```

Bốn dòng, và dòng `RULE` là dòng quan trọng nhất. Không có nó thì contract chỉ là
gợi ý. Có nó thì output lệch schema bị chặn tại biên node thay vì trôi xuống làm
hỏng bước converge.

Contract này là thứ làm graph chạy mà bạn không phải quản từng lần bàn giao.

---

## Vì sao đặt contract trước khi viết logic

Thứ tự "contract trước, logic sau" không phải phong cách. Nó là điều kiện để hai
việc khác khả thi:

- **Chạy song song.** [[Diamond Pattern]] chỉ hoạt động nếu bước converge biết
  trước nó sẽ nhận hình dạng gì từ mỗi worker. Không có contract thì phải đọc
  output của worker rồi mới viết được bước tổng hợp, tức là quay lại tuần tự.
- **Verify độc lập.** [[Fresh-Context Checker]] nhận JSON finding, không nhận
  hội thoại của worker. Điều đó chỉ khả thi khi finding là một object có schema.

---

## Retry có trần

Rule "không khớp schema thì reject và retry" cần một trần. Retry vô hạn trên một
node hỏng là biến thể của loop không có stop condition, xem [[Agent Loop]]. Ba
lần là con số đang dùng trong project **Cybersecurity Report Aggregation System
v2**: quá ba lần thì node báo fail lên trên thay vì thử tiếp.

---

## Trường bắt buộc nên có gì

Kinh nghiệm từ workspace: schema nào sinh ra claim về thế giới bên ngoài thì bắt
buộc có ba trường provenance — `source` (URL gốc resolve đúng nội dung claim),
`date`, `confidence`. Không xác minh được thì ghi rõ "không xác minh được", không
được im lặng bỏ qua. Xem [[Source-First Synthesis]] cho nguyên tắc tương ứng ở
tầng wiki.

---

## Liên hệ

- [[Diamond Pattern]] — contract là điều kiện để fan-out/converge chạy được
- [[Fake Edge Test]] — contract làm rõ dữ liệu nào thực sự chảy giữa hai node
- [[Fresh-Context Checker]] — checker chỉ nhận object, không nhận context
- [[Source-First Synthesis]] — kỷ luật provenance ở tầng wiki
- Nguồn: [[agents-loops-graphs]]

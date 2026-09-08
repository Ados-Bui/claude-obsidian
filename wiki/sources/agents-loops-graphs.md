---
type: source
address: c-000003
title: "Agents, Loops, Graphs — Everything You Need to Know in One Place"
author: "[[Mahaximus]]"
source_url: "https://x.com/Mahaximus_/status/2085024744387092973"
published: 2026-08-05
created: 2026-08-28
updated: 2026-08-28
tags:
  - source
  - article
  - agents
  - orchestration
status: current
related:
  - "[[Mahaximus]]"
  - "[[Agentic Levels]]"
  - "[[Agent Loop]]"
  - "[[Agent Memory Checkpoint]]"
  - "[[Node Contract]]"
  - "[[Fake Edge Test]]"
  - "[[Diamond Pattern]]"
  - "[[Fresh-Context Checker]]"
  - "[[sources/_index]]"
raw_file: ".raw/AI_Workspace/agents-loops-graphs-2026-08-05.md"
clipping: "Clippings/Agents, Loops, Graphs. Everything You Need to Know in One Place..md"
---

# Source: Agents, Loops, Graphs

**Loại**: bài viết dài trên X (long-form post)
**Tác giả**: [[Mahaximus]]
**Công bố**: 2026-08-05 | **Clip về vault**: 2026-08-21 | **Ingest**: 2026-08-28
**Độ dài**: 462 dòng markdown

## Luận điểm chính

Phần lớn người dùng chạy AI ở đúng một tốc độ: hỏi, đọc, sửa, hỏi lại. Bài viết
lập luận rằng có ba lớp kiến trúc xếp chồng lên nhau, mỗi lớp giải một vấn đề mà
lớp dưới không giải được:

| Lớp | Giải vấn đề gì | Cơ chế cốt lõi |
|---|---|---|
| **Agent** | Con người phải dắt tay từng bước | tools + memory + loop |
| **Loop** | Output "trông có vẻ xong" thay vì thực sự đạt chuẩn | check cứng + trần lặp |
| **Graph** | Một prompt không xử lý nổi khối lượng lớn | fan-out song song + converge |

Câu chốt của bài: mỗi lớp xây trên lớp trước. Không phải task nào cũng cần đủ ba.
Giá trị nằm ở chỗ nhìn ra task đang cần lớp nào.

## Các trang sinh ra từ nguồn này

- [[Agentic Levels]] — thang 4 mức từ chat tới fully autonomous
- [[Agent Loop]] — chu trình PLAN/EXECUTE/CHECK/ITERATE/STOP và điều kiện đáng xây
- [[Agent Memory Checkpoint]] — ba kiểu vỡ trí nhớ và cách buộc agent tự ghi
- [[Node Contract]] — schema in/out cố định làm node đọc được bởi node kế
- [[Fake Edge Test]] — tách sequence khỏi dependency
- [[Diamond Pattern]] — fan-out rồi converge
- [[Fresh-Context Checker]] — worker không bao giờ tự kiểm tra output của mình

## Ghi chú quan trọng

1. **Loop chỉ đáng xây khi cả bốn điều kiện cùng đúng**: chạy lại đều đặn, công
   việc tự chấm được, giao goal nhận result không cần can thiệp giữa chừng, và
   vạch đích là một sự kiện chứ không phải cảm nhận. Thiếu một là loop tốn hơn
   làm tay. Chi tiết ở [[Agent Loop]].
2. **Chỉ số nên theo dõi là keep rate, không phải tổng token**. Loop chạy 10 lần
   mà bỏ 6 kết quả nghĩa là trả tiền 10 để lấy 4. Dưới 50% keep rate thì loop đắt
   hơn tự làm.
3. **Từ khóa `workflow`** đứng đầu prompt đổi cách Claude xử lý: thay vì đọc
   tuần tự, nó dựng script điều phối, nhận diện node không có dependency và chạy
   song song. Cú pháp `depends_on` là thứ duy nhất cần hiểu để thiết kế graph.
4. Bài đưa ba system prompt dùng được ngay (research agent, data analysis agent,
   code agent) và ba prompt xử lý memory (checkpoint giữa task, nén hội thoại
   dài, khôi phục phiên mới). Bản gốc giữ nguyên trong `raw_file`.

## Ứng dụng đã có trong workspace

Năm nguyên tắc bất biến của project **Cybersecurity Report Aggregation System v2**
(`03_Projects/ai_experiments/`) map thẳng vào nguồn này:

| Rule trong project | Trang wiki |
|---|---|
| Contract trước, logic sau | [[Node Contract]] |
| Worker không bao giờ tự kiểm tra | [[Fresh-Context Checker]] |
| Sequence ≠ Dependency | [[Fake Edge Test]] |
| Loop phải có gate cứng | [[Agent Loop]] |
| State ra ngoài process | [[Agent Memory Checkpoint]] |

Đây là bằng chứng nguồn đã được đem ra dùng thật, không phải chỉ đọc.

## Phản biện

> [!gap] Bài không định lượng phần graph
> Ngưỡng 50% keep rate cho loop là con số cụ thể và kiểm chứng được. Phần graph
> thì không có con số tương đương: bài nói diamond nhanh hơn linear "một phần
> nhỏ thời gian" nhưng không nêu chi phí token tăng thêm khi fan-out, cũng không
> nêu ngưỡng số node mà chi phí điều phối vượt lợi ích song song. Cần đo thực tế
> trước khi áp cho graph nhiều hơn 5 worker.

> [!gap] Fresh context không miễn phí
> [[Fresh-Context Checker]] yêu cầu mỗi checker chạy context rỗng, ba check song
> song cho mỗi finding. Với 30 finding là 90 lần gọi model. Bài khẳng định đây là
> chi phí bắt buộc nhưng không so với phương án rẻ hơn như chỉ verify các finding
> có confidence thấp.

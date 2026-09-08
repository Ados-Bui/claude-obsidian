---
type: concept
address: c-000010
title: "Diamond Pattern"
complexity: intermediate
domain: agents
aliases:
  - "Fan out then converge"
  - "The Diamond"
created: 2026-08-28
updated: 2026-08-28
tags:
  - concept
  - agents
  - graphs
  - orchestration
status: developing
related:
  - "[[Fake Edge Test]]"
  - "[[Node Contract]]"
  - "[[Fresh-Context Checker]]"
  - "[[Agentic Levels]]"
  - "[[agents-loops-graphs]]"
  - "[[concepts/_index]]"
sources:
  - "[[agents-loops-graphs]]"
---

# Diamond Pattern

Khi bắt đầu xóa cạnh giả bằng [[Fake Edge Test]], một hình xuất hiện nhiều hơn
mọi hình khác. Công việc tách thành vài job độc lập chạy đồng thời. Các job đó
cùng đổ vào một bước cuối gom output lại. Vẽ ra thì giống viên kim cương: phình
ở giữa, thắt ở hai đầu.

Tên chuẩn: **fan out, then converge**.

---

## Ví dụ

Nghiên cứu ba đối thủ. Bản tuần tự chạy lần lượt: xong thứ nhất, bắt đầu thứ
hai, xong thứ hai, bắt đầu thứ ba. Bản diamond chạy cả ba cùng lúc và chỉ đợi
cái chậm nhất trước khi sang bước tổng hợp. Cùng input, cùng output, thời gian
là một phần nhỏ.

Diamond chạy được là nhờ cấu trúc cạnh. Bước tổng hợp có dependency thật vào cả
ba output, những cạnh đó tồn tại. Nhưng ba job nghiên cứu không phụ thuộc lẫn
nhau, những cạnh đó không tồn tại. Nên chúng chạy song song, và chỗ duy nhất phải
đợi là ở cuối, nơi đợi là điều không tránh được.

---

## Hai điều kiện phải đúng

1. **Các job song song phải thực sự độc lập.** Không tài nguyên dùng chung ẩn,
   không độc lập giả.
2. **Bước converge phải thực sự cần tất cả.** Nếu nó chỉ cần một, phần còn lại là
   công lãng phí.

Thiếu một điều kiện thì diamond vẫn vẽ ra được nhưng không tiết kiệm gì.

---

## Khung code

```text
# the diamond - one pattern, any job

angles = [
    "pricing vs the top 3 competitors",
    "what buyers complain about in reviews",
    "gaps the market hasn't filled yet",
]

# FAN OUT - one worker per angle, all at once
raw = run_in_parallel([
    agent(task=f"research: {a}. every claim needs a source and date.")
    for a in angles
])

# REDUCE - plain code, no model, no tokens spent
findings = deduplicate(filter(None, raw))

# VERIFY - a fresh skeptic per finding, tries to disprove it
survivors = [
    f for f, verdict in zip(findings, run_in_parallel([
        agent(task="try to disprove this. return keep or drop.",
              input=f,
              fresh_context=True)
        for f in findings
    ]))
    if verdict == "keep"
]

# SYNTHESIZE - one agent writes from what survived
return agent(task="one report, ranked by confidence, sources attached.",
             input=survivors)
```

Chú ý bước **REDUCE**: dedupe và filter là code thường, không gọi model, không
tốn token. Đây là chỗ hay bị bỏ sót, người ta giao cả việc dedupe cho một agent.

---

## Khai báo cho Claude Code

Một từ đổi cách Claude xử lý prompt: **`workflow`**. Thiếu nó, Claude đọc prompt
như một dãy tuần tự và làm từng bước. Có nó, Claude viết một script điều phối
ngắn, nhận diện node nào không có dependency, và chạy những node đó song song.
Bạn mô tả graph; Claude tự tính thứ tự thực thi.

```text
workflow: competitive-research

nodes:
  research_a:
    task: "Research [Company A]. Cover pricing, core features,
           recent changes, public sentiment. Output a structured summary."
    output: company_a.md

  research_b:
    task: "Research [Company B]. ..."
    output: company_b.md

  research_c:
    task: "Research [Company C]. ..."
    output: company_c.md

  checker:
    task: "Review all three summaries. Flag anything incomplete,
           outdated, or off-topic."
    depends_on: [research_a, research_b, research_c]
    output: checker.md

  synthesize:
    task: "Using the summaries and checker report, write a comparison
           across price, features, and positioning."
    depends_on: [checker]
    output: comparison.md
```

`depends_on` là thứ duy nhất cần hiểu để thiết kế graph bất kỳ. Không có
dependency nghĩa là song song. Có dependency nghĩa là đợi.

Cùng khung này áp cho multi-file code review: mỗi file một node review, một
checker gom, một node viết danh sách fix xếp theo mức ưu tiên.

---

## Áp dụng trong workspace

Project **Cybersecurity Report Aggregation System v2** chạy đúng hình này: 4
worker fan-out thu thập finding trong cùng một message, một checker fresh-context
verify, một node synthesize viết báo cáo tuần. Nguyên tắc số 3 của project
("Sequence ≠ Dependency, worker độc lập chạy song song trong CÙNG 1 message")
là phát biểu vận hành của trang này.

---

## Liên hệ

- [[Fake Edge Test]] — bước phải làm trước để biết cái gì song song hóa được
- [[Node Contract]] — điều kiện để bước converge đọc được output worker
- [[Fresh-Context Checker]] — bước VERIFY trong khung code
- Nguồn: [[agents-loops-graphs]]

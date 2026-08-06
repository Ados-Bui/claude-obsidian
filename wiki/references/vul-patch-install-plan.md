---
type: reference
title: "Kế hoạch Quy trình Xử lý & Cài đặt Bản vá Lỗ hổng (VUL)"
aliases:
  - "Kế hoạch Install VUL"
  - "VUL Patch Install Plan"
  - "Quy trình Patch Management"
created: 2026-08-06
updated: 2026-08-06
tags:
  - manageengine
  - endpoint-central
  - patch-management
  - vulnerability
  - plan
status: active
related:
  - "[[endpoint-central-checklist]]"
  - "[[ManageEngine]]"
---

# Kế hoạch Quy trình Xử lý & Cài đặt Bản vá Lỗ hổng (VUL / Patch Management)

## 1. Mục tiêu

Xây dựng quy trình chuẩn để tiếp nhận danh sách lỗ hổng (VUL), xử lý từng bản vá một cách an toàn, kiểm thử trước trên môi trường máy ảo, và triển khai xuống máy thật theo đúng nhánh điều kiện (yêu cầu reset hoặc không), kèm cơ chế thông báo email cho các bên liên quan.

## 2. Đầu vào và đầu ra

- **Input:** Danh sách VUL (danh sách các lỗ hổng cần vá, thường lấy từ dashboard Endpoint Central hoặc báo cáo scan).
- **Output:** Với mỗi bản vá tương ứng một VUL, trạng thái được xử lý (chuyển sang **Approve**), đã kiểm thử trên máy ảo, và đã triển khai (**push** hoặc **approve**) xuống máy thật kèm email thông báo khi cần.

## 3. Bước chuẩn bị (thực hiện MỘT LẦN trước khi vào vòng lặp)

Trước tiên, **tắt toàn bộ cơ chế tự động vá (Automatic Patch Deployment)** để đảm bảo mọi bản vá đều đi qua quy trình kiểm soát thủ công, tránh việc bản vá chưa kiểm thử tự động đẩy xuống máy thật (**Hint 1**). Sau đó chuẩn bị sẵn **môi trường máy ảo (VM)** đại diện cho cấu hình máy thật để phục vụ kiểm thử, và chuẩn bị sẵn **mẫu email thông báo**.

**Sắp xếp danh sách VUL theo độ ưu tiên (severity)** trước khi vào vòng lặp: **Critical → Important → Moderate → Low**. Vòng lặp xử lý lần lượt theo thứ tự này — làm hết nhóm Critical rồi mới sang Important, v.v. Riêng nhóm **Critical xử lý TỪNG bản vá một** (tuần tự, không gộp lô) để kiểm soát chặt và cô lập rủi ro; các nhóm ưu tiên thấp hơn có thể gộp/tăng tốc tùy chính sách.

## 4. Quy trình xử lý cho TỪNG bản vá (vòng lặp qua danh sách VUL)

**Bước 1 — Kiểm thử trên máy ảo.**
Với mỗi VUL trong danh sách, xác định bản vá tương ứng, triển khai lên máy ảo và chạy test thử để đánh giá tính tương thích và ổn định trước khi động đến máy thật.

**Bước 2 — Đánh giá kết quả test và phân nhánh:**

 - **Nhánh A — Test THÀNH CÔNG:** Chỉ khi test đạt mới **chuyển trạng thái bản vá sang Approve** (đưa vào diện được phép triển khai). Sau đó kiểm tra thuộc tính của bản vá xem có **yêu cầu reset** (khởi động lại máy) hay không.
  - Nếu **YÊU CẦU reset** → **Push** bản vá xuống máy thật, đồng thời **gửi email** thông báo cho các bên liên quan (**Hint 2**). Lý do gửi mail: việc push có kèm reset gây gián đoạn hoạt động của người dùng, nên họ cần được báo trước.
  - Nếu **KHÔNG yêu cầu reset** → **Approve** xuống máy thật (triển khai êm, không gián đoạn), có thể không cần gửi mail hoặc chỉ gửi thông báo nhẹ tùy chính sách.
- **Nhánh B — Test KHÔNG THÀNH CÔNG:** Không chuyển trạng thái Approve, dừng triển khai bản vá này xuống máy thật. Chuyển sang giai đoạn **phân tích tiếp** (điều tra nguyên nhân lỗi: xung đột phần mềm, thiếu điều kiện tiên quyết, lỗi bản vá...), ghi nhận lại, rồi lặp lại kiểm thử sau khi khắc phục. Chỉ khi test đạt mới quay lại nhánh A.

**Bước 3 — Lặp lại** cho bản vá tiếp theo trong danh sách cho đến khi hết.

## 5. Nội dung email thông báo (khi push xuống máy) — Hint 3

Email gửi cho các bên liên quan phải có đầy đủ các thông tin sau:

- **Người liên quan / đối tượng nhận:** các bộ phận, người quản trị hoặc người dùng chịu ảnh hưởng bởi bản vá.
- **Deadline 1:** mốc thời gian thứ nhất (ví dụ: hạn hoàn tất cài đặt / phản hồi ban đầu).
- **Deadline 2:** mốc thời gian thứ hai (ví dụ: hạn cuối bắt buộc, sau Deadline 1).
- **Hệ quả nếu không thực hiện:** nêu rõ rủi ro/hậu quả nếu không cài bản vá đúng hạn (rủi ro bảo mật, cưỡng chế triển khai, trách nhiệm liên quan...).

## 6. Lưu đồ quyết định (tóm tắt)

> [!note] Chuẩn bị 1 lần trước vòng lặp (Hint 1)
> Tắt tự động vá (Automatic Patch Deployment) — không nằm trong luồng lặp bên dưới.

```mermaid
flowchart TD
    A[Danh sách VUL] --> P[Sắp xếp theo độ ưu tiên<br/>Critical → Important → Moderate → Low]
    P --> C{{Duyệt từng bản vá theo thứ tự ưu tiên<br/>Critical: từng bản vá một}}
    C --> E[Test trên máy ảo]
    E --> F{Test thành công?}
    F -->|KHÔNG| G[Phân tích tiếp<br/>khắc phục & test lại]
    G --> E
    F -->|CÓ| D[Chuyển trạng thái → APPROVE]
    D --> H{Yêu cầu reset?}
    H -->|CÓ| I[PUSH xuống máy<br/>+ Gửi email - Hint 2,3]
    H -->|KHÔNG| J[APPROVE xuống máy]
```

Phiên bản text thuần:

```
(Chuẩn bị 1 lần - Hint 1: Tắt tự động vá — ngoài vòng lặp)

Danh sách VUL
      │
      ▼
[Sắp xếp theo độ ưu tiên]
 Critical → Important → Moderate → Low
      │
      ▼
┌── Duyệt từng bản vá theo thứ tự ưu tiên ────────┐
│   (Critical: xử lý TỪNG bản vá một)             │
│  Test trên máy ảo                               │
│        │                                        │
│        ▼                                        │
│   Test thành công? ──── KHÔNG ──► Phân tích tiếp│
│        │ CÓ                       (khắc phục &   │
│        ▼                           test lại)    │
│  Chuyển trạng thái → APPROVE                    │
│        │                                        │
│        ▼                                        │
│   Yêu cầu reset?                                │
│    ├── CÓ  → PUSH xuống máy + Gửi email(Hint2,3)│
│    └── KHÔNG → APPROVE xuống máy                 │
└─────────────────────────────────────────────────┘
```

## Ghi chú liên quan (k8s — việc chuẩn bị riêng)

Từ note gốc, chưa gộp vào quy trình trên:

- **k8s ID:** hỏi anh Quang lấy ID của k8s. Tìm hiểu k8s trước khi đụng vào.
- **Đẩy toàn bộ k8s lên** (push toàn bộ cấu hình/manifest k8s).

## Việc cần làm rõ (Open questions)

- k8s ID cụ thể là gì, lấy ở đâu (anh Quang cung cấp).
- Ngưỡng thời gian cho Deadline 1 và Deadline 2 (bao nhiêu ngày).
- Bản vá "push" và "approve" khác nhau thế nào trong Endpoint Central (cơ chế reboot).

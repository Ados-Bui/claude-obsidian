---
type: reference
title: "Checklist Hiện trạng ServiceDesk Plus"
aliases:
  - "Checklist Hiện trạng ServiceDesk Plus"
created: 2026-07-28
updated: 2026-07-28
tags:
  - manageengine
  - servicedesk-plus
  - itsm
  - checklist
  - audit
status: evergreen
related:
  - "[[ManageEngine]]"
  - "[[Research - ManageEngine Retention and Decommission]]"
  - "[[Checklist Hiện trạng Endpoint Central]]"
---

# Bảng kiểm tra (Checklist) Hiện trạng ServiceDesk Plus

Để nắm toàn bộ hiện trạng vận hành dịch vụ IT (ITSM), vào từng module trong giao diện ServiceDesk Plus và điền số liệu thực tế vào các bảng dưới đây.

## 1. Quản lý Sự cố (Incident / Request Management)

Xem tại: **Requests** và **Home Dashboard**

| Hạng mục                                       | Giá trị              |
| ---------------------------------------------- | -------------------- |
| Tổng ticket đang mở (Open Requests)            | `[.........]`        |
| Ticket quá hạn SLA (Overdue)                   | `[.........]`        |
| Ticket chưa gán (Unassigned)                   | `[.........]`        |
| Ticket chờ xử lý (On Hold / Pending)           | `[.........]`        |
| Ticket đóng trong tháng (Resolved/Closed)      | `[.........]`        |
| Tỷ lệ tuân thủ SLA (%)                          | `[.........]`        |

## 2. Vấn đề & Thay đổi (Problem & Change Management)

Xem tại: **Problems** và **Changes**

| Hạng mục                                       | Giá trị              |
| ---------------------------------------------- | -------------------- |
| Problem đang mở                                | `[.........]`        |
| Change đang chờ phê duyệt (Pending Approval)   | `[.........]`        |
| Change đang triển khai (In Progress)           | `[.........]`        |
| Change thất bại / rollback                     | `[.........]`        |

## 3. Quản lý Tài sản (Asset Management / CMDB)

Xem tại: **Assets**

| Hạng mục                                       | Giá trị              |
| ---------------------------------------------- | -------------------- |
| Tổng tài sản (Total Assets)                    | `[.........]`        |
| Tài sản đang dùng (In Use)                     | `[.........]`        |
| Tài sản hết hạn (Expired)                      | `[.........]`        |
| Tài sản thanh lý (Disposed)                    | `[.........]`        |
| Tài sản chưa gán chủ (Unassigned)              | `[.........]`        |
| License sắp hết hạn (Software License)         | `[.........]`        |
| Đồng bộ với Endpoint Central (Asset Discovery) | `[ ] Có` / `[ ] Không` |

> [!note] Retention tài sản
> SDP **không có default theo thời gian**. Asset retire qua **Asset State** (Expired / Disposed = giữ historic record, nhả license). Ticket dùng **Scheduled Archiving / Deletion** theo criteria. Xem [[Research - ManageEngine Retention and Decommission]].

## 4. Tự động hóa & Tích hợp (Automation & Integration)

Xem tại: **Admin → Business Rules** và **Admin → Integrations**

| Hạng mục                                          | Giá trị              |
| ------------------------------------------------- | -------------------- |
| Business Rule đang hoạt động                      | `[.........]`        |
| Nhận alert từ OpManager → auto tạo ticket         | `[ ] Đã bật` / `[ ] Đang tắt` |
| Tích hợp Endpoint Central (remediation)           | `[ ] Có` / `[ ] Không` |
| Self-service portal cho end-user                  | `[ ] Bật` / `[ ] Tắt` |

## 5. Retention & Lưu trữ (Data Archiving)

Xem tại: **Admin → Data Archiving** (Scheduled Archiving / Deletion)

| Hạng mục                                       | Giá trị              |
| ---------------------------------------------- | -------------------- |
| Scheduled Archiving cho ticket                 | `[ ] Đã cấu hình` / `[ ] Chưa` |
| Điều kiện archive (số ngày sau khi đóng)       | `[.........]` ngày   |
| Scheduled Deletion                             | `[ ] Đã cấu hình` / `[ ] Chưa` |

---

Điền đủ các thông số trên sẽ cho bức tranh toàn cảnh về khối lượng ticket, mức tuân thủ SLA, tình trạng tài sản và độ trưởng thành tự động hóa của quy trình ITSM đang chạy trên [[ManageEngine|ServiceDesk Plus]].

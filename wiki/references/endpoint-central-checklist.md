---
type: reference
title: "Checklist Hiện trạng Endpoint Central"
aliases:
  - "Checklist Hiện trạng Endpoint Central"
created: 2026-07-24
updated: 2026-07-24
tags:
  - manageengine
  - endpoint-central
  - checklist
  - audit
status: evergreen
related:
  - "[[ManageEngine]]"
  - "[[Research - ManageEngine Retention and Decommission]]"
---

# Bảng kiểm tra (Checklist) Hiện trạng Endpoint Central

Để hiểu rõ toàn bộ hiện trạng hệ thống, vào trang tổng quan (Dashboard) và các module trong giao diện Endpoint Central, điền số liệu thực tế vào danh sách dưới đây.

## 1. Trạng thái Tác nhân & Kết nối (Agent & System Health)

Xem tại: **Home → Summary**

| Hạng mục                             | Giá trị |
| ------------------------------------ | ------- |
| Tổng số thiết bị đang quản lý        | 554 máy |
| Agent cài thành công (Succeeded)     | 553     |
| Agent cài thất bại (Failed)          | 0       |
| Máy đang trực tuyến (Live — Xanh)    | 450     |
| Máy đang ngoại tuyến (Live — Đỏ)     | 25      |
| Mất kết nối trên 30 ngày             | 84 máy  |
| Mất kết nối 16–30 ngày               | máy     |
| Agent chưa nâng cấp (Upgrade status) | 87 máy  |

## 2. Quản lý Bản vá & Lỗ hổng (Patch Management)

Xem tại: **Patch Management → Dashboard**

| Hạng mục                                        | Giá trị |
| ----------------------------------------------- | ------- |
| Máy khỏe mạnh (Healthy Systems)                 | 26      |
| Máy có lỗ hổng (Vulnerable Systems)             | 4       |
| Máy có lỗ hổng nghiêm trọng (Highly Vulnerable) | 426     |
| Bản vá đang thiếu (Missing Patches)             | 3965    |
| Triển khai thất bại (Deployment Failed Systems) | 36      |
| Đang chờ khởi động lại (Reboot Required)        | 114     |
| Đang chờ phê duyệt (Awaiting Approval)          | 2737    |
|                                                 |         |

## 3. Quản lý Tài sản Phần mềm & Phần cứng (Inventory)

Xem tại: **Inventory**

cả 3 hạng mục đều chưa đưuocj cấu hình trong hệ thống 

| Hạng mục                                                 | Giá trị                        |
| -------------------------------------------------------- | ------------------------------ |
| Phần mềm trái phép (Prohibited Software) phát hiện       | `[.........]` thiết bị vi phạm |
| Quy tắc chặn thực thi (Blocked Executables / Hash rules) | `[.........]` quy tắc          |
| Phần mềm bản quyền ít sử dụng (Software Metering)        | `[.........]`                  |
|                                                          |                                |

## 4. Quản lý Cấu hình & Triển khai (Configurations & Software Deployment)

Xem tại: **Configurations** và **Software Deployment**

| Hạng mục                                 | Giá trị    |
| ---------------------------------------- | ---------- |
| Tổng gói phần mềm (Packages) đã tạo      | 1 gói      |
| Cấu hình đang áp dụng thành công         | 4 cấu hình |
| Cấu hình triển khai lỗi (Failed Targets) | 5          |

## 5. Kiểm tra Tuân thủ Bảo mật & Hỗ trợ (Security & Remote Control)

Xem tại: **Tools → Remote Control**

| Hạng mục                                      | Giá trị                       |
| --------------------------------------------- | ----------------------------- |
| User Confirmation khi remote                  | `[ ] Đã bật` / `[X] Đang tắt` |
| Máy loại trừ (Exclude — remote không cần hỏi) | 0 máy                         |
| Screen Recording phiên remote                 | `[ ] Có` / `[X] Không`        |

---

Điền đủ các thông số trên sẽ cho bức tranh toàn cảnh về trạng thái sức khỏe, lỗ hổng bảo mật và tình hình tuân thủ quy định của toàn bộ mạng lưới thiết bị đầu cuối đang được [[ManageEngine|Endpoint Central]] quản lý.

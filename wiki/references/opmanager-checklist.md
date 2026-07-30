---
type: reference
title: "Checklist Hiện trạng OpManager"
aliases:
  - "Checklist Hiện trạng OpManager"
created: 2026-07-28
updated: 2026-07-28
tags:
  - manageengine
  - opmanager
  - checklist
  - audit
status: evergreen
related:
  - "[[ManageEngine]]"
  - "[[Research - ManageEngine Retention and Decommission]]"
  - "[[Checklist Hiện trạng Endpoint Central]]"
---

# Bảng kiểm tra (Checklist) Hiện trạng OpManager

Để nắm toàn bộ hiện trạng giám sát network và server, vào từng module trong giao diện OpManager và điền số liệu thực tế vào các bảng dưới đây.

## 1. Tổng quan Giám sát & Sức khỏe Thiết bị (Inventory & Availability)

Xem tại: **Home → Dashboard** và **Inventory**

| Hạng mục                                       | Giá trị                                                                                                                      |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Tổng số thiết bị đang giám sát (Total Devices) | 596 thiết bị                                                                                                                 |
| Thiết bị đang up (Available — Xanh)            | 217                                                                                                                          |
| Thiết bị đang down (Not Available — Đỏ)        | 333                                                                                                                          |
| Thiết bị cảnh báo (Trouble / Critical)         | **18** Trouble + **27** Attention + **1** Service Down = **46** ở trạng thái cảnh báo (Critical đã tính riêng ở dòng "down") |
| Thiết bị chưa phân loại (Unmanaged)            | `[.........]`                                                                                                                |
| Interface/cổng đang giám sát                   | 3.932                                                                                                                        |

## 2. Cảnh báo & Sự cố (Alarms & Events)

Xem tại: **Alarms**

| Hạng mục                                 | Giá trị                       |
| ---------------------------------------- | ----------------------------- |
| Tổng cảnh báo đang mở (Active Alarms)    | `[.........]`                 |
| Nghiêm trọng (Critical)                  | `[.........]`                 |
| Cảnh báo (Warning)                       | `[.........]`                 |
| Attention / Trouble                      | `[.........]`                 |
| Cảnh báo chưa ai nhận (Unacknowledged)   | `[.........]`                 |
| Tự động tạo ticket sang ServiceDesk Plus | `[ ] Đã bật` / `[ ] Đang tắt` |
|                                          |                               |

## 3. Hiệu năng & Ngưỡng (Performance & Thresholds)

Xem tại: **Reports → Performance** và **Settings → Thresholds**

| Hạng mục                                       | Giá trị              |
| ---------------------------------------------- | -------------------- |
| Thiết bị CPU vượt ngưỡng                       | `[.........]`        |
| Thiết bị RAM/Memory vượt ngưỡng                | `[.........]`        |
| Thiết bị Disk sắp đầy (>85%)                    | `[.........]`        |
| Link/bandwidth quá tải (>ngưỡng)               | `[.........]`        |
| Số monitor/service đang theo dõi (Applications) | `[.........]`        |

## 4. Cấu hình Retention Dữ liệu (Database Maintenance)

Xem tại: **Settings → General Settings → Database Maintenance**

> [!note] Mặc định của OpManager
> Raw data **7 ngày** · Hourly **30 ngày** · Daily **365 ngày** · giữ **10.000 alarm** gần nhất. Đây là hệ thống ManageEngine **duy nhất** tự purge theo thời gian (xem [[Research - ManageEngine Retention and Decommission]]).

| Hạng mục                            | Giá trị mặc định | Giá trị thực tế |
| ----------------------------------- | ---------------- | --------------- |
| Raw data retention                  | 7 ngày           | `[.........]`   |
| Hourly aggregated retention         | 30 ngày          | `[.........]`   |
| Daily aggregated retention          | 365 ngày         | `[.........]`   |
| Số alarm lưu tối đa                  | 10.000           | `[.........]`   |

## 5. Discovery & Credential

Xem tại: **Settings → Discovery** và **Credential Settings**

| Hạng mục                                       | Giá trị              |
| ---------------------------------------------- | -------------------- |
| Lịch Discovery tự động (Scheduled Discovery)   | `[ ] Có` / `[ ] Không` |
| Thiết bị fail credential (SNMP/WMI/SSH)        | `[.........]`        |
| Số credential profile đang dùng                | `[.........]`        |

---

Điền đủ các thông số trên sẽ cho bức tranh toàn cảnh về khả năng giám sát, tình trạng cảnh báo và mức độ tận dụng ngưỡng hiệu năng của toàn bộ hạ tầng đang được [[ManageEngine|OpManager]] theo dõi.

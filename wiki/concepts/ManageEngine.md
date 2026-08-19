---
type: concept
title: "ManageEngine"
created: 2026-07-15
updated: 2026-07-20
tags:
  - tools
  - it-management
  - manageengine
  - server-management
status: developing
related:
  - "[[index]]"
  - "[[Research - ManageEngine Retention and Decommission]]"
  - "[[Checklist Hiện trạng Endpoint Central]]"
  - "[[server-naming-convention]]"
---

# ManageEngine

Bộ ba công cụ IT management của Zoho Corporation. Mục tiêu sử dụng: **quản lý server đúng, đủ, tự động**.

## Mục đích chính

Quản lý đúng và đủ server trong hệ thống:

- Biết chính xác server nào đang chạy, server nào cần xoá
- Label cũ lưu bao lâu, database record giữ bao lâu sau khi server bị retire
- Tự động hoá lifecycle: provision → monitor → alert → retire → cleanup

## Endpoint Central

Unified endpoint management (UEM). Quản lý toàn bộ thiết bị đầu cuối gồm server, desktop, laptop, mobile.

Chức năng chính:
- Patch management — deploy patch tự động theo schedule
- Software deployment — cài/gỡ phần mềm hàng loạt
- Remote control — truy cập từ xa để troubleshoot
- OS imaging — chuẩn hoá cấu hình server/workstation
- Inventory — kiểm kê phần cứng, phần mềm, license

Hỗ trợ Windows, macOS, Linux, iOS, Android.

→ **[[Checklist Hiện trạng Endpoint Central]]** — bảng kiểm tra toàn bộ hiện trạng: agent health, patch, inventory, cấu hình, bảo mật.

> [!note] Vị trí Custom Group
> `Admin → Global Settings → Custom Group`

## OpManager

Giám sát network và server. Hai module chính:

- **OpManager (Operations)** — giám sát server uptime, CPU/RAM/disk, network devices, bandwidth, firewall, switch port
- **OpManager (Applications)** — giám sát application performance, service availability, response time, transaction tracing

Cung cấp real-time dashboard, cảnh báo theo ngưỡng (threshold-based alerting), báo cáo capacity planning.

→ **[[Checklist Hiện trạng OpManager]]** — bảng kiểm tra: inventory, alarms, hiệu năng/ngưỡng, retention DB, discovery.

## ServiceDesk Plus

Nền tảng IT service management (ITSM) theo ITIL. Bao gồm:

- Incident management — tiếp nhận và xử lý sự cố
- Problem management — phân tích nguyên nhân gốc
- Change management — kiểm soát thay đổi hạ tầng
- Asset management — quản lý tài sản IT (server, thiết bị, license)
- Self-service portal — người dùng tự tạo ticket

Tích hợp với Endpoint Central và OpManager: alert từ OpManager tự động tạo ticket trong ServiceDesk Plus.

→ **[[Checklist Hiện trạng ServiceDesk Plus]]** — bảng kiểm tra: incident/SLA, problem/change, asset/CMDB, tự động hóa, data archiving.

→ **[[servicedesk-plus-processes]]** — 5 quy trình cốt lõi giải thích chi tiết: Incident, Problem, Change, Ticket, CMDB/Configuration + cách khớp nối.

## Vòng lặp tích hợp

```
OpManager phát hiện sự cố
    → ServiceDesk Plus tạo ticket tự động
        → Endpoint Central thực thi remediation
            → OpManager xác nhận đã khắc phục
```

## Câu hỏi cần tìm hiểu

> Đã research 2026-07-20 → xem chi tiết [[Research - ManageEngine Retention and Decommission]]. Tóm tắt bên dưới.

- [x] Khi xoá server khỏi Endpoint Central, record giữ lại bao lâu? → **Không có default theo ngày**; do Inactive Computer Policy (admin nhập `n` ngày). Purge DB thực tế chưa xác nhận.
- [x] OpManager lưu historical data bao lâu mặc định? → **Raw 7 ngày / Hourly 30 ngày / Daily 365 ngày + 10.000 alarm gần nhất**. Cấu hình: Settings → General Settings → Database Maintenance.
- [x] ServiceDesk Plus giữ ticket/asset record retire bao lâu? → **Không default**; ticket dùng Scheduled Archiving/Deletion theo criteria, asset dùng Asset State (Expired/Disposed = giữ historic, nhả license).
- [x] Quy trình chuẩn decommission trên cả 3 hệ thống? → Không có one-click; quy trình đề xuất: SDP change → OpManager unmanage → Endpoint Central delete SoM → SDP set Expired/Disposed.
- [x] Retention mặc định vs custom? → Chỉ OpManager tự purge theo thời gian; Endpoint Central + SDP **mặc định giữ vô thời hạn**, phải chủ động dựng policy.

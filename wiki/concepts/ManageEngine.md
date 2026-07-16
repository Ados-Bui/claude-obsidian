---
type: concept
title: "ManageEngine"
created: 2026-07-15
updated: 2026-07-15
tags:
  - tools
  - it-management
  - manageengine
  - server-management
status: developing
related:
  - "[[index]]"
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

## OpManager

Giám sát network và server. Hai module chính:

- **OpManager (Operations)** — giám sát server uptime, CPU/RAM/disk, network devices, bandwidth, firewall, switch port
- **OpManager (Applications)** — giám sát application performance, service availability, response time, transaction tracing

Cung cấp real-time dashboard, cảnh báo theo ngưỡng (threshold-based alerting), báo cáo capacity planning.

## ServiceDesk Plus

Nền tảng IT service management (ITSM) theo ITIL. Bao gồm:

- Incident management — tiếp nhận và xử lý sự cố
- Problem management — phân tích nguyên nhân gốc
- Change management — kiểm soát thay đổi hạ tầng
- Asset management — quản lý tài sản IT (server, thiết bị, license)
- Self-service portal — người dùng tự tạo ticket

Tích hợp với Endpoint Central và OpManager: alert từ OpManager tự động tạo ticket trong ServiceDesk Plus.

## Vòng lặp tích hợp

```
OpManager phát hiện sự cố
    → ServiceDesk Plus tạo ticket tự động
        → Endpoint Central thực thi remediation
            → OpManager xác nhận đã khắc phục
```

## Câu hỏi cần tìm hiểu

- [ ] Khi xoá server khỏi Endpoint Central, record giữ lại bao lâu?
- [ ] OpManager lưu historical data (metrics, alerts) bao lâu mặc định?
- [ ] ServiceDesk Plus giữ ticket/asset record của server đã retire bao lâu?
- [ ] Quy trình chuẩn để decommission server trên cả 3 hệ thống?
- [ ] Retention policy mặc định vs. custom cho từng product?

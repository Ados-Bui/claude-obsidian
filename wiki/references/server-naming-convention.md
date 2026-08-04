---
type: reference
title: "Server Naming Convention"
created: 2026-07-21
updated: 2026-08-04
tags:
  - reference
  - naming-convention
  - server-management
  - fpt-ops
status: developing
related:
  - "[[ManageEngine]]"
  - "[[index]]"
---

# Server Naming Convention

Quy tắc đặt tên server nội bộ. Tên ghép liền không dấu, đọc từ trái sang phải theo các segment cố định rồi tới phần tự do (name + service).

## Cấu trúc

```
[hạ tầng][loại][hệ điều hành][name + service]
```

## Bảng ký hiệu

| Vị trí       | Ký hiệu | Ý nghĩa                                                                |
| ------------ | ------- | ---------------------------------------------------------------------- |
| Hạ tầng      | `fc`    | FCI **c**loud                                                          |
| Hạ tầng      | `op`    | **o**n-**p**remise                                                     |
| Loại         | `s`     | server                                                                 |
| Hệ điều hành | `l`     | linux                                                                  |
| Hệ điều hành | `w`     | windows                                                                |
| Phần tự do   | —       | `name` + `service` (tên hệ thống + vai trò dịch vụ, ví dụ `db`, `web`) |

## Ví dụ

**`fcslbookmedb`**
- `fc` → FCI cloud
- `s` → server
- `l` → linux
- `bookme` → name
- `db` → service

**`fcswwebbmefcu`**
- `fc` → FCI cloud
- `s` → server
- `w` → windows
- `web` → service
- `bmefcu` → name

## Ký hiệu thiết bị mạng / endpoint

Ngoài server, một số thành phần hạ tầng dùng ký hiệu ghép bằng dấu gạch ngang `-`, đọc từ trái sang phải.

| Ký hiệu | Ý nghĩa                                   |
| ------- | ----------------------------------------- |
| `cp`    | check point (tường lửa Check Point)       |
| `gw`    | gateway                                   |
| `fcd`   | FPT computer devices (máy người dùng FPT) |

### Ví dụ

**`cp-gw-fcd`**
- `cp` → check point
- `gw` → gateway
- `fcd` → FPT computer devices (máy người dùng FPT)

→ Đọc là: gateway Check Point đứng trước lớp máy người dùng FPT (endpoint FPT đi ra ngoài qua gateway Check Point).

## Điểm cần chốt

> [!warning] Thứ tự `name` và `service` chưa nhất quán giữa hai ví dụ
> - `fcsl**bookme·db**` → **name trước, service sau**
> - `fcsw**web·bmefcu**` → **service trước, name sau**
>
> Rule khai báo là "name / service" (name trước). Cần xác nhận đâu là chuẩn chính thức để dùng nhất quán khi đặt tên server mới.

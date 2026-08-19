---
type: reference
title: "ServiceDesk Plus — CMDB CI Types (Computer branch)"
created: 2026-08-04
updated: 2026-08-04
tags:
  - reference
  - servicedesk-plus
  - cmdb
  - ci-type
  - fpt-ops
status: developing
related:
  - "[[ManageEngine]]"
  - "[[servicedesk-plus-checklist]]"
  - "[[manageengine-cmdb-ci-class-hierarchy]]"
  - "[[index]]"
---

# ServiceDesk Plus — CMDB CI Types (Computer branch)

Nơi xem cây phân cấp và tạo/sửa **CI Type** trong ServiceDesk Plus, kèm toàn bộ cấu trúc nhánh `Computer`.

## Vị trí quản lý / tạo CI Type

Vào biểu tượng bánh răng ⚙️ (**Admin**) góc trên bên phải → nhóm **Customization** → **CMDB** → tab **CI Types**.

- URL: `itdesk.fpt.com/app#/admin/ci-types/`
- Đây là nơi **duy nhất** để xem cây phân cấp và tạo/sửa CI Type.
- Nút **"New"** ở đầu bảng là nơi tạo một CI Type mới.

## Cấu trúc phân cấp Computer và các CI con

```
CMDB (cmdb)
 └─ Computer  (cmdb_computer)          ← CI cha
      ├─ Server  (cmdb_server)         ← CI con của Computer
      │     ├─ File Server      (cmdb_file_server)
      │     ├─ IBM Mainframe     (cmdb_ibm_mainframe)
      │     ├─ UNIX Server       (cmdb_unix_server)     ← còn mở rộng được nữa
      │     └─ Windows Server    (cmdb_windows_server)
      │
      └─ Workstation  (cmdb_workstation)   ← CI con của Computer
            ├─ IBM Workstation     (cmdb_ibm_workstation)
            ├─ UNIX Workstation    (cmdb_unix_workstation)   ← còn mở rộng được nữa
            └─ Windows Workstation (cmdb_windows_workstation)
```

## CI Type con của Server và Workstation

- **Con của Server:** File Server, IBM Mainframe, UNIX Server, Windows Server. (UNIX Server còn có cấp con sâu hơn nữa.)
- **Con của Workstation:** IBM Workstation, UNIX Workstation, Windows Workstation. (UNIX Workstation còn có cấp con nữa.)

## Cấu trúc bản ghi CI (API — `cmdb_computer_device`)

Ví dụ một CI instance lấy qua API (SDP CMDB `/api/v3`). Object bọc ngoài là `cmdb_computer_device`.

### Field hệ thống (top-level)

| Field                                   | Kiểu / ví dụ                                                                 | Ý nghĩa                                                          |
| --------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `id`                                    | `"2434"`                                                                     | ID nội bộ của CI instance                                        |
| `name`                                  | `"fcdw-fho-00002"`                                                           | Tên CI (theo quy tắc đặt tên — xem [[server-naming-convention]]) |
| `status`                                | `{ name: "Attention", id: "3" }`                                             | Trạng thái CI (Attention / …)                                    |
| `inactive`                              | `false`                                                                      | CI còn active hay không                                          |
| `description`                           | `null`                                                                       | Mô tả                                                            |
| `site`                                  | `null`                                                                       | Site gắn CI                                                      |
| `linked_instance` / `linked_entity`     | `null`                                                                       | Liên kết tới instance / entity khác                              |
| `created_time`                          | `display_value` + epoch `value` (ms)                                         | Thời điểm tạo (`Aug 4, 2026 11:38 AM`)                           |
| `created_by`                            | object user (email, name, id, department)                                    | Người tạo (`khanhbd12@fpt.com`)                                  |
| `last_updated_time` / `last_updated_by` | `null`                                                                       | Lần sửa gần nhất                                                 |
| `has_attachments` / `attachments`       | `false` / `[]`                                                               | Tệp đính kèm                                                     |
| `module`                                | object (`id: "916"`, `category.id: "18"`, `display_name: "computer device"`) | Định danh CI Type / module                                       |

### Field tùy biến (`udf_fields`)

| UDF field             | Ví dụ             | Ý nghĩa                 |
| --------------------- | ----------------- | ----------------------- |
| `udf_ip_address`      | `169.225.101.115` | Địa chỉ IP              |
| `udf_os`              | `null`            | Hệ điều hành            |
| `udf_service_pack`    | `null`            | Service pack            |
| `udf_mac_address`     | `null`            | MAC address             |
| `udf_serial_number`   | `null`            | Serial number           |
| `udf_service_tag`     | `null`            | Service tag             |
| `udf_manufacturer`    | `null`            | Hãng sản xuất           |
| `udf_processor_name`  | `null`            | Tên CPU                 |
| `udf_processor_count` | `null`            | Số CPU                  |
| `udf_owned_by`        | `null`            | Chủ sở hữu              |
| `udf_managed_by`      | `null`            | Người quản lý           |
| `udf_business_impact` | `null`            | Mức ảnh hưởng nghiệp vụ |

> [!note] Đa số UDF đang `null`
> Ở CI mẫu `fcdw-fho-00002` chỉ có `udf_ip_address` được điền. Các trường OS / serial / manufacturer / owner đều trống — dữ liệu asset chưa được đồng bộ/điền đầy đủ.

### JSON mẫu

```json
{
  "cmdb_computer_device": {
    "id": "2434",
    "name": "fcdw-fho-00002",
    "status": { "name": "Attention", "id": "3" },
    "inactive": false,
    "module": {
      "id": "916",
      "name": "cmdb_computer_device",
      "display_name": "computer device",
      "category": { "id": "18" }
    },
    "created_time": { "display_value": "Aug 4, 2026 11:38 AM", "value": "1785818318888" },
    "created_by": { "name": "Bui Duc Khanh", "email_id": "khanhbd12@fpt.com", "id": "907" },
    "udf_fields": { "udf_ip_address": "169.225.101.115" }
  }
}
```

---
type: synthesis
title: "Research: ManageEngine Retention & Decommission"
created: 2026-07-20
updated: 2026-07-20
tags:
  - research
  - manageengine
  - retention
  - decommission
  - it-management
status: developing
related:
  - "[[ManageEngine]]"
  - "[[index]]"
sources:
  - "https://www.manageengine.com/network-monitoring/help/database-maintenance.html"
  - "https://www.manageengine.com/products/desktop-central/onboarding/how-to/configure-inactive-computer-policy.html"
  - "https://help.servicedeskplus.com/configurations/general/data-archiving.html"
  - "https://help.servicedeskplus.com/configurations/asset_management/resource-state.html"
---

# Research: ManageEngine Retention & Decommission

Trả lời 5 câu hỏi retention/decommission còn mở trong [[ManageEngine]]. Kết luận ngắn: **chỉ OpManager có retention mặc định cứng** (7 / 30 / 365 ngày). Endpoint Central và ServiceDesk Plus **không có default day-value** — retention là do admin cấu hình, mặc định là *giữ vô thời hạn cho tới khi có policy*.

## Key Findings

### 1. Endpoint Central — retire server → inventory record giữ bao lâu?

**Không có retention mặc định theo ngày.** Endpoint Central không tự xoá record theo thời gian; việc dọn dẹp do **Inactive Computer Policy** (thuộc Scope of Management) điều khiển, và admin phải nhập số ngày `n` thủ công. (confidence: **medium** — official doc, nhưng doc không công bố default day-value)

Ba hành động có thể cấu hình khi máy không liên lạc Central server trong `n` ngày:
- **Notify only** — chỉ gửi email cảnh báo
- **Move to Ready to Manage** — gỡ khỏi quản lý active nhưng chưa xoá
- **Delete and Notify** — xoá khỏi SoM

Ràng buộc quan trọng: *thời gian remove khỏi SoM phải LỚN HƠN thời gian gửi notify* — nếu không, máy bị xoá trước khi admin kịp phản ứng.

> [!gap] Sau khi "Delete" khỏi SoM, doc không nói rõ inventory record (lịch sử phần cứng/phần mềm) bị purge hẳn khỏi DB hay chỉ ẩn khỏi active list. Agent bị gỡ ở lần kết nối kế tiếp. Cần verify trực tiếp trên DB/console. (confidence: **low**)

### 2. OpManager — historical data giữ bao lâu (mặc định)?

**Có default cứng, cấu hình tại `Settings → General Settings → Database Maintenance`** (confidence: **high** — official doc xác nhận):

| Loại dữ liệu | Mặc định | Max cấu hình |
|---|---|---|
| Raw / Detailed data | **7 ngày** | 89 ngày |
| Hourly data (`_HOURLY`) | **30 ngày** | 90 ngày |
| Daily data (`_DAILY`) | **365 ngày** | 3.650 ngày (~10 năm) |
| Alarms/alerts | **10.000 alarm gần nhất** | tuỳ chỉnh theo số lượng |

Lưu ý: alarm giữ theo **số lượng** (10k gần nhất), không theo thời gian. Đặt limit vượt max khuyến nghị sẽ ảnh hưởng storage; vượt xa phải liên hệ support.

### 3. ServiceDesk Plus — ticket/asset của server retired giữ bao lâu?

**Không có default — admin cấu hình.** Retention chia hai cơ chế riêng, cùng chỗ: `Admin → General Settings → Data Deletion and Archiving` (chỉ SDAdmin) (confidence: **high**):

- **Data Archiving** — chuyển request closed/resolved sang kho lưu trữ riêng. Archived request **không sửa/không restore về active được**, nhưng vẫn nằm trong DB (archiving *không* giảm đáng kể dung lượng DB). Ví dụ criteria: "Any completed status AND Created Date before 1 year".
- **Data Deletion** — xoá thật theo criteria. Nếu bật cả hai, **deletion chạy trước archiving**.

**Asset của server retired** dùng **Asset State** (không xoá): (confidence: **high**)
- Mặc định khi thêm/scan: `In Store` → gán cho user/site → tự chuyển `In Use`
- Retire: chuyển sang **`Expired`** hoặc **`Disposed`** → **không còn tính là node / không chiếm license**, nhưng **giữ lại làm historic data**
- Có thể tạo custom asset state tại `Setup → Customization → Asset Management → Asset State` (workflow builder drag-and-drop)

### 4. Quy trình decommission chuẩn đồng bộ 3 hệ thống

Không có "one-click cross-product decommission" chính thức. Quy trình đề xuất theo thứ tự (confidence: **medium** — tổng hợp từ khả năng từng sản phẩm, chưa phải SOP chính hãng):

```
1. ServiceDesk Plus  → tạo Change ticket (change management) cho việc retire
2. OpManager         → xoá/unmanage device để dừng monitoring + alert spam
3. Endpoint Central  → Inactive Computer Policy: Delete khỏi SoM (agent tự gỡ khi kết nối)
4. ServiceDesk Plus  → đổi Asset State sang Expired/Disposed (giữ historic, nhả license)
5. Đóng Change ticket, đính kèm bằng chứng
```

### 5. Default vs custom retention — tổng hợp

| Product | Có default cứng? | Cơ chế | Vị trí cấu hình |
|---|---|---|---|
| **OpManager** | ✅ 7/30/365 ngày + 10k alarm | Time-based purge tự động | Settings → General Settings → Database Maintenance |
| **Endpoint Central** | ❌ (giữ tới khi có policy) | Inactive Computer Policy, admin nhập `n` ngày | SoM / Onboarding policy |
| **ServiceDesk Plus (ticket)** | ❌ | Scheduled Archiving + Deletion theo criteria | Admin → General Settings → Data Deletion and Archiving |
| **ServiceDesk Plus (asset)** | ❌ | Asset State (Expired/Disposed = giữ historic, nhả node/license) | Setup → Customization → Asset Management → Asset State |

**Điểm mấu chốt cho AIOps:** chỉ OpManager tự dọn theo thời gian. Hai sản phẩm còn lại **mặc định giữ vô thời hạn** — muốn "đủ và đúng" phải chủ động dựng policy (Inactive Computer Policy + Scheduled Data Deletion), nếu không DB phình theo số server đã retire.

## Open Questions

- [ ] Endpoint Central: sau "Delete khỏi SoM", inventory record bị purge hẳn hay chỉ ẩn? Retention DB thực tế bao nhiêu ngày?
- [ ] OpManager: raw data max chính xác là 89 hay 90 ngày? (nguồn ghi 89, cần xác nhận trên build hiện tại)
- [ ] SDP: xoá archived request khỏi DB có cần thao tác DB trực tiếp không (community đề cập)?
- [ ] Có API/script nào orchestrate decommission cross-product tự động (zero-touch) không?

## Sources

- OpManager — [Database Archiving and Maintenance](https://www.manageengine.com/network-monitoring/help/database-maintenance.html) (official, high)
- OpManager — [Performance Monitor Data Archiving FAQ](https://www.manageengine.com/network-monitoring/faq/performance-monitor-data-archiving.html) (official, high)
- Endpoint Central — [Configure Inactive Computer Policy](https://www.manageengine.com/products/desktop-central/onboarding/how-to/configure-inactive-computer-policy.html) (official, medium)
- ServiceDesk Plus — [Data Deletion and Data Archiving](https://help.servicedeskplus.com/configurations/general/data-archiving.html) (official, high)
- ServiceDesk Plus — [Asset State / lifecycle](https://help.servicedeskplus.com/configurations/asset_management/resource-state.html) (official, high)

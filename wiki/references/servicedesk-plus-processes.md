---
type: reference
title: "ServiceDesk Plus — 5 Quy trình cốt lõi"
created: 2026-08-19
updated: 2026-08-19
tags:
  - manageengine
  - servicedesk-plus
  - itsm
  - itil
  - process
status: developing
related:
  - "[[index]]"
  - "[[ManageEngine]]"
  - "[[servicedesk-cmdb-ci-types]]"
  - "[[manageengine-cmdb-ci-class-hierarchy]]"
  - "[[Checklist Hiện trạng ServiceDesk Plus]]"
---

# ServiceDesk Plus — 5 Quy trình cốt lõi

Năm quy trình ITSM chính trong ManageEngine ServiceDesk Plus, theo khung ITIL. Ba quy trình đầu (Incident → Problem → Change) là chuỗi xử lý sự cố; CMDB là nền dữ liệu; Ticket là đơn vị công việc chung.

Quan hệ tổng thể:

```
Request/Ticket ──► Incident ──► Problem ──► Change
                      │            │           │
                      └────────────┴───────────┴──► CMDB (CI liên quan)
```

## 1. Incident Management (Quản lý sự cố)

Mục tiêu: **khôi phục dịch vụ nhanh nhất**, giảm gián đoạn cho người dùng. Không tìm nguyên nhân gốc — chỉ chữa triệu chứng.

- Đầu vào: người dùng báo lỗi qua portal/mail/điện thoại, hoặc alert tự động từ [[ManageEngine|OpManager]].
- Vòng đời: Log → Categorize → Prioritize (Impact × Urgency) → Assign → Diagnose → Resolve → Close.
- SLA: ràng buộc thời gian phản hồi (response) và xử lý (resolution) theo priority.
- Ví dụ: "Không đăng nhập được email" → mở incident, khôi phục quyền, đóng.

> [!note] Vị trí
> Tab **Requests** (mỗi request có thể phân loại là Incident hoặc Service Request).

## 2. Problem Management (Quản lý vấn đề)

Mục tiêu: **tìm và loại bỏ nguyên nhân gốc (root cause)** để ngăn sự cố lặp lại. Xử lý phần chìm của tảng băng mà Incident chỉ chạm phần nổi.

- Kích hoạt: nhiều incident lặp cùng triệu chứng, hoặc một incident lớn cần điều tra sâu.
- Khái niệm chính:
  - **Known Error** — nguyên nhân đã xác định nhưng chưa có fix vĩnh viễn.
  - **Workaround** — giải pháp tạm để incident tiếp tục xử lý nhanh.
  - **RCA (Root Cause Analysis)** — phân tích nguyên nhân gốc.
- Đầu ra: đề xuất Change để sửa triệt để.
- Ví dụ: email chậm 5 lần/tuần → problem điều tra ra RAM server thiếu → yêu cầu Change nâng cấp.

> [!note] Vị trí
> Tab **Problems**.

## 3. Change Management (Quản lý thay đổi)

Mục tiêu: **kiểm soát mọi thay đổi hạ tầng** để giảm rủi ro gián đoạn. Không có thay đổi nào lên production mà không được duyệt và ghi vết.

- Vòng đời: Submit → Review → Approve (CAB) → Plan (rollout + rollback) → Implement → Review → Close.
- **CAB (Change Advisory Board)** — hội đồng duyệt thay đổi rủi ro cao.
- Phân loại: Standard (rủi ro thấp, pre-approved) · Normal (qua CAB) · Emergency (khẩn, duyệt rút gọn).
- Bắt buộc có kế hoạch rollback trước khi triển khai.
- Liên kết trực tiếp tới [[servicedesk-plus-processes#5-cmdb-configuration-management-quản-lý-cấu-hình|CMDB]]: thay đổi CI nào phải khai rõ.
- Ví dụ: nâng RAM server (từ Problem ở trên) → tạo Change, CAB duyệt, lên lịch ngoài giờ, có rollback.

> [!note] Vị trí
> Tab **Changes**. Liên quan quy trình nội bộ [[vul-patch-install-plan]] (push cần reset = một dạng change có rollback).

## 4. Ticket (Đơn vị công việc)

"Ticket" là **thuật ngữ chung** cho một bản ghi công việc trong hệ thống — không phải một module riêng biệt. Trong ServiceDesk Plus, ticket được cụ thể hoá thành hai loại chính dưới tab **Requests**:

- **Incident** — báo lỗi, gián đoạn (mục 1).
- **Service Request** — yêu cầu dịch vụ đã được duyệt trước theo catalog (cấp tài khoản, xin phần mềm, cấp quyền...). Đi qua workflow phê duyệt, không phải sự cố.

Mỗi ticket mang: requester, category, priority, technician được gán, SLA, trạng thái, lịch sử trao đổi. Ticket là "sợi chỉ" nối người dùng với kỹ thuật viên; Incident/Problem/Change là các hình thái xử lý chuyên biệt của công việc đó.

> [!tip] Phân biệt nhanh
> Có gì đó **hỏng** → Incident. Cần **cấp/xin** thứ gì đó (bình thường) → Service Request. Cả hai đều là ticket.

## 5. CMDB / Configuration Management (Quản lý cấu hình)

Mục tiêu: **kho dữ liệu duy nhất về mọi tài sản IT và quan hệ giữa chúng**. Là nền để 4 quy trình trên biết "sự cố/thay đổi này đụng vào cái gì".

- **CI (Configuration Item)** — mỗi tài sản: server, workstation, phần mềm, dịch vụ, network device.
- **CI Type** — phân loại CI theo cây phân cấp. Xem [[servicedesk-cmdb-ci-types]] (nhánh Computer → Server/Workstation) và [[manageengine-cmdb-ci-class-hierarchy]] (cây đầy đủ Application → Wireless).
- **Relationship** — quan hệ giữa CI (server A *chạy* dịch vụ B, dịch vụ B *phụ thuộc* database C). Cho phép impact analysis: đổi server A ảnh hưởng ai.
- Nuôi dữ liệu cho: Incident (CI nào lỗi), Problem (CI nào là gốc), Change (CI nào bị đổi).

> [!note] Vị trí
> `Admin ⚙️ → Customization → CMDB → tab CI Types` (`itdesk.fpt.com/app#/admin/ci-types/`). Chi tiết [[servicedesk-cmdb-ci-types]].

## Cách 5 quy trình khớp nhau

1. Người dùng mở **Ticket** (Incident) — "email không vào được".
2. **Incident** khôi phục nhanh (reset quyền), đóng ticket.
3. Lặp lại nhiều lần → mở **Problem**, RCA ra server thiếu RAM.
4. Problem đề xuất **Change** — nâng RAM, CAB duyệt, có rollback.
5. Mọi bước tra **CMDB** để biết server nào, dịch vụ nào phụ thuộc, ai bị ảnh hưởng.

## Liên kết

- [[ManageEngine]] — tổng quan bộ ba công cụ (Endpoint Central, OpManager, ServiceDesk Plus).
- [[Checklist Hiện trạng ServiceDesk Plus]] — bảng kiểm tra hiện trạng theo từng quy trình.
- [[Research - ManageEngine Retention and Decommission]] — retention của ticket/asset record.

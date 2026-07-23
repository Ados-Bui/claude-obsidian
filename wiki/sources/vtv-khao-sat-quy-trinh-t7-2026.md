---
type: source
title: "VTV — Khảo sát quy trình TCKT (T7.2026)"
created: 2026-07-22
updated: 2026-07-22
tags:
  - source
  - vtv
  - process-survey
  - tckt
  - automation
status: current
related:
  - "[[2026-07-21]]"
raw_file: ".raw/vtv-khao-sat-quy-trinh-t7-2026.docx"
---

# Source: VTV — Khảo sát quy trình

**Đơn vị**: Trung tâm Công nghệ và Truyền dẫn Phát sóng, Đài Truyền hình Việt Nam (VTV)
**Phòng nghiệp vụ**: Tài chính Kế toán (TCKT)
**Thời điểm khảo sát**: T7.2026
**File gốc**: `.raw/vtv-khao-sat-quy-trinh-t7-2026.docx`

## Tóm tắt

Khảo sát 5 quy trình nghiệp vụ TCKT. Toàn bộ đang xử lý thủ công trên Excel + Fast accounting, chứng từ bản cứng, chưa số hóa. Kết luận khảo sát: cả 5 quy trình có thể ứng dụng AI và tự động hóa, cần một hệ thống quản lý tập trung xử lý theo 5 luồng.

## Hệ thống đang dùng

| Hệ thống           | Vai trò                                     | Dùng trong quy trình |
| ------------------ | ------------------------------------------- | -------------------- |
| Fast (App)         | Kế toán, tạo phiếu chi, hạch toán, EInvoice | 1, 2, 3, 5           |
| Ebanking SHB (Web) | Chuyển khoản, ủy nhiệm chi                  | 1                    |
| Excel              | Bảng kê, tổng hợp, tính toán                | 2, 3, 4, 5           |
| Website kpi.vtv.vn | Tải bảng lương toàn đơn vị                  | 3                    |

## 5 quy trình khảo sát

### 1. Thanh toán chuyển khoản qua ngân hàng
Hệ thống: Fast + Ebanking SHB.
1. Tiếp nhận hồ sơ đề nghị thanh toán chuyển khoản (chứng từ bắt buộc: Giấy đề nghị thanh toán, Hóa đơn hoặc Thông báo yêu cầu thanh toán, Bảng kê chi phí).
2. Kiểm tra chứng từ, đối chiếu nội dung, kiểm tra chữ ký người yêu cầu và lãnh đạo đơn vị.
3. Trình ký lên Kế toán trưởng và Chủ Tài khoản (Giám đốc).
4. Chuyển khoản trên Ebanking.
5. In Ủy nhiệm chi từ Ebanking, trình ký lại.
6. Tạo Phiếu chi và hạch toán báo có trên Fast.

#### Sơ đồ luồng — Quy trình 1 (Fast App + Ebanking SHB Web)

```mermaid
flowchart TD
    classDef startEnd fill:#d5d5d5,stroke:#333,stroke-width:2px,color:#000;
    classDef tiepNhan fill:#dae8fc,stroke:#6c8ebf,color:#000;
    classDef kiemTra fill:#fff2cc,stroke:#d6b656,color:#000;
    classDef trinhKy fill:#ffe6cc,stroke:#d79b00,color:#000;
    classDef hachToan fill:#e1d5e7,stroke:#9673a6,color:#000;
    classDef ebanking fill:#d5e8d4,stroke:#82b366,color:#000;
    classDef guiChungTu fill:#f8cecc,stroke:#b85450,color:#000;

    Start([Bắt đầu]):::startEnd
    B1[/Tiếp nhận bộ hồ sơ/]:::tiepNhan
    B2["Kiểm tra chứng từ và đối chiếu nội dung (kiểm tra chữ ký người yêu cầu và lãnh đạo đơn vị)"]:::kiemTra
    B3["Trình ký lên Kế toán trưởng và Chủ Tài khoản (Giám đốc)"]:::trinhKy
    B4["Chuyển khoản / thanh toán trên Ebanking"]:::ebanking
    B5["In Ủy nhiệm chi từ Ebanking và trình ký lên Kế toán trưởng và Chủ Tài khoản (Giám đốc)"]:::trinhKy
    B6["Tạo Phiếu chi và Hạch toán báo có trên Fast"]:::hachToan
    End([Kết thúc]):::startEnd

    Start --> B1
    B1 -->|Giấy ĐNTT, Hóa đơn, Bảng kê...| B2
    B2 --> B3
    B3 --> B4
    B4 --> B5
    B5 --> B6
    B6 --> End
```

### 2. Thanh toán tiền mặt
Hệ thống: Excel + Fast.
1. Tiếp nhận hồ sơ đề nghị thanh toán tiền mặt (công tác phí, tiếp khách, mua vật tư/thiết bị, thuê khoán nhân công, điện thoại/viễn thông, xăng dầu, cầu đường...). Chứng từ bắt buộc: Giấy đề nghị thanh toán, Hóa đơn, Bảng kê chi phí.
2. Kiểm tra chứng từ, đối chiếu nội dung, kiểm tra chữ ký.
3. Tạo Bảng kê chi tiết theo loại tài khoản kế toán.
4. Trình ký lên Kế toán trưởng và Chủ Tài khoản.
5. Tạo Phiếu chi và hạch toán trên Fast, in và trình ký.
6. Gửi chứng từ cho Kế toán ngân hàng để chuyển khoản trực tiếp cho người thụ hưởng hoặc chi tiền mặt.

#### Sơ đồ luồng — Quy trình 2 (Excel + Fast)

```mermaid
flowchart TD
    classDef startEnd fill:#d5d5d5,stroke:#333,stroke-width:2px,color:#000;
    classDef tiepNhan fill:#dae8fc,stroke:#6c8ebf,color:#000;
    classDef kiemTra fill:#fff2cc,stroke:#d6b656,color:#000;
    classDef trinhKy fill:#ffe6cc,stroke:#d79b00,color:#000;
    classDef hachToan fill:#e1d5e7,stroke:#9673a6,color:#000;
    classDef ebanking fill:#d5e8d4,stroke:#82b366,color:#000;
    classDef guiChungTu fill:#f8cecc,stroke:#b85450,color:#000;

    Start([Bắt đầu]):::startEnd
    B1[/Tiếp nhận bộ hồ sơ đề nghị thanh toán tiền mặt/]:::tiepNhan
    B2["Kiểm tra chứng từ và đối chiếu nội dung (kiểm tra chữ ký)"]:::kiemTra
    B3["Tạo Bảng kê chi tiết theo loại tài khoản kế toán (Excel)"]:::hachToan
    B4["Trình ký lên Kế toán trưởng và Chủ Tài khoản (Giám đốc)"]:::trinhKy
    B5["Tạo Phiếu chi và hạch toán trên Fast, in và trình ký"]:::hachToan
    B6["Gửi chứng từ cho Kế toán ngân hàng: chuyển khoản cho người thụ hưởng hoặc chi tiền mặt"]:::guiChungTu
    End([Kết thúc]):::startEnd

    Start --> B1
    B1 -->|Giấy ĐNTT, Hóa đơn, Bảng kê chi phí| B2
    B2 --> B3
    B3 --> B4
    B4 --> B5
    B5 --> B6
    B6 --> End
```

### 3. Thống kê bảng lương và phụ cấp theo tháng
Hệ thống: Excel + Fast + Website kpi.vtv.vn.
1. Truy cập website, tải Bảng lương toàn đơn vị (xlsx).
2. Kiểm tra, chỉnh sửa dữ liệu để gửi Kế toán ngân hàng.
3. Tạo Bảng kê chi phí BHXH, BHYT, BH thất nghiệp.
4. Tiếp nhận hồ sơ thanh toán chi phí bồi dưỡng độc hại bằng hiện vật từ đơn vị (Bảng kê ca làm việc + hiện vật đã nhận, Hóa đơn mua hiện vật, Giấy đề nghị thanh toán).
5. Kiểm tra hồ sơ, đối chiếu số lượng, tổng chi phí.
6. Tạo Bảng kê chi tiết theo loại tài khoản kế toán.
7. Trình ký lên Kế toán trưởng và Chủ Tài khoản.
8. Tạo Phiếu chi và hạch toán trên Fast, in và trình ký.
9. Gửi chứng từ cho Kế toán ngân hàng để chuyển khoản.

#### Sơ đồ luồng — Quy trình 3 (Excel + Fast + kpi.vtv.vn)

```mermaid
flowchart TD
    classDef startEnd fill:#d5d5d5,stroke:#333,stroke-width:2px,color:#000;
    classDef tiepNhan fill:#dae8fc,stroke:#6c8ebf,color:#000;
    classDef kiemTra fill:#fff2cc,stroke:#d6b656,color:#000;
    classDef trinhKy fill:#ffe6cc,stroke:#d79b00,color:#000;
    classDef hachToan fill:#e1d5e7,stroke:#9673a6,color:#000;
    classDef ebanking fill:#d5e8d4,stroke:#82b366,color:#000;
    classDef guiChungTu fill:#f8cecc,stroke:#b85450,color:#000;

    Start([Bắt đầu]):::startEnd
    B1[/"Truy cập kpi.vtv.vn, tải Bảng lương toàn đơn vị (xlsx)"/]:::tiepNhan
    B2["Kiểm tra, chỉnh sửa dữ liệu để gửi Kế toán ngân hàng"]:::kiemTra
    B3["Tạo Bảng kê chi phí BHXH, BHYT, BH thất nghiệp"]:::hachToan
    B4[/"Tiếp nhận hồ sơ chi phí bồi dưỡng độc hại bằng hiện vật"/]:::tiepNhan
    B5["Kiểm tra hồ sơ: đối chiếu số lượng, tổng chi phí"]:::kiemTra
    B6["Tạo Bảng kê chi tiết theo loại tài khoản kế toán"]:::hachToan
    B7["Trình ký lên Kế toán trưởng và Chủ Tài khoản (Giám đốc)"]:::trinhKy
    B8["Tạo Phiếu chi và hạch toán trên Fast, in và trình ký"]:::hachToan
    B9["Gửi chứng từ cho Kế toán ngân hàng để chuyển khoản"]:::guiChungTu
    End([Kết thúc]):::startEnd

    Start --> B1
    B1 --> B2
    B2 --> B3
    B3 --> B4
    B4 -->|Bảng kê ca + hiện vật, Hóa đơn, Giấy ĐNTT| B5
    B5 --> B6
    B6 --> B7
    B7 --> B8
    B8 --> B9
    B9 --> End
```

### 4. Thanh toán cước phát sóng truyền hình
Hệ thống: Excel.
1. Đọc và trích xuất Hợp đồng cước phát sóng theo năm (pdf) từng đài địa phương, nhập vào bảng Tổng hợp Excel (tên địa phương, chi phí, lịch thanh toán, thời hạn hợp đồng).
2. Tiếp nhận file Tổng hợp số giờ phát sóng theo tháng của Phòng vệ tinh, tính tổng tiền thanh toán tháng.
3. Tạo Bảng kê chi phí cho từng đài địa phương, export pdf, gửi địa phương kiểm tra.
4. Kiểm tra file einvoice nháp do địa phương xuất, xác nhận.
5. Tiếp nhận Hóa đơn giấy và Bảng kê thanh toán đã ký + dấu.
6. Trình ký lên Kế toán trưởng và Chủ Tài khoản.
7. Gửi chứng từ cho Kế toán ngân hàng để thanh toán.

#### Sơ đồ luồng — Quy trình 4 (Excel)

```mermaid
flowchart TD
    classDef startEnd fill:#d5d5d5,stroke:#333,stroke-width:2px,color:#000;
    classDef tiepNhan fill:#dae8fc,stroke:#6c8ebf,color:#000;
    classDef kiemTra fill:#fff2cc,stroke:#d6b656,color:#000;
    classDef trinhKy fill:#ffe6cc,stroke:#d79b00,color:#000;
    classDef hachToan fill:#e1d5e7,stroke:#9673a6,color:#000;
    classDef ebanking fill:#d5e8d4,stroke:#82b366,color:#000;
    classDef guiChungTu fill:#f8cecc,stroke:#b85450,color:#000;

    Start([Bắt đầu]):::startEnd
    B1[/"Đọc/trích xuất Hợp đồng cước (pdf) từng đài địa phương, nhập bảng Tổng hợp Excel"/]:::tiepNhan
    B2["Tiếp nhận file số giờ phát sóng của Phòng vệ tinh, tính tổng tiền tháng"]:::kiemTra
    B3["Tạo Bảng kê chi phí từng đài, export pdf, gửi địa phương kiểm tra"]:::hachToan
    B4["Kiểm tra file einvoice nháp do địa phương xuất, xác nhận"]:::kiemTra
    B5[/"Tiếp nhận Hóa đơn giấy + Bảng kê đã ký và đóng dấu"/]:::tiepNhan
    B6["Trình ký lên Kế toán trưởng và Chủ Tài khoản (Giám đốc)"]:::trinhKy
    B7["Gửi chứng từ cho Kế toán ngân hàng để thanh toán"]:::guiChungTu
    End([Kết thúc]):::startEnd

    Start --> B1
    B1 --> B2
    B2 --> B3
    B3 --> B4
    B4 --> B5
    B5 --> B6
    B6 --> B7
    B7 --> End
```

### 5. Yêu cầu thanh toán chi phí phát sóng truyền hình
Hệ thống: Excel + Fast.
1. Đọc và trích xuất Hợp đồng cước phát sóng theo năm (pdf) từng công ty, nhập vào bảng Tổng hợp Excel (tên đối tác, chi phí, lịch thanh toán, thời hạn hợp đồng).
2. Tạo Bảng kê thanh toán, Biên bản nghiệm thu, Đề nghị thanh toán.
3. Tạo EInvoice trên Fast, export pdf.
4. In hồ sơ, trình ký lên Kế toán trưởng và Chủ Tài khoản trước khi gửi đối tác.

#### Sơ đồ luồng — Quy trình 5 (Excel + Fast)

```mermaid
flowchart TD
    classDef startEnd fill:#d5d5d5,stroke:#333,stroke-width:2px,color:#000;
    classDef tiepNhan fill:#dae8fc,stroke:#6c8ebf,color:#000;
    classDef kiemTra fill:#fff2cc,stroke:#d6b656,color:#000;
    classDef trinhKy fill:#ffe6cc,stroke:#d79b00,color:#000;
    classDef hachToan fill:#e1d5e7,stroke:#9673a6,color:#000;
    classDef ebanking fill:#d5e8d4,stroke:#82b366,color:#000;
    classDef guiChungTu fill:#f8cecc,stroke:#b85450,color:#000;

    Start([Bắt đầu]):::startEnd
    B1[/"Đọc/trích xuất Hợp đồng cước (pdf) từng công ty, nhập bảng Tổng hợp Excel"/]:::tiepNhan
    B2["Tạo Bảng kê thanh toán, Biên bản nghiệm thu, Đề nghị thanh toán"]:::hachToan
    B3["Tạo EInvoice trên Fast, export pdf"]:::hachToan
    B4["In hồ sơ, trình ký lên Kế toán trưởng và Chủ Tài khoản trước khi gửi đối tác"]:::trinhKy
    End([Kết thúc]):::startEnd

    Start --> B1
    B1 --> B2
    B2 --> B3
    B3 --> B4
    B4 --> End
```

## Đánh giá hiện trạng (từ khảo sát)

- Các bước xử lý thủ công trên Excel và Fast, chưa số hóa (chứng từ bản cứng).
- Gây khó khăn cho phòng TCKT trong xử lý và lưu trữ bộ chứng từ.
- 5 quy trình đều có thể ứng dụng AI và tự động hóa.
- Cần hệ thống quản lý tập trung xử lý theo 5 luồng nghiệp vụ.

## Điểm chung rút ra (cho thiết kế giải pháp)

Cả 5 luồng lặp lại một xương sống: **tiếp nhận + trích xuất chứng từ → kiểm tra/đối chiếu → tạo bảng kê/phiếu → trình ký → hạch toán Fast → thanh toán/lưu trữ**. Các cơ hội tự động hóa: OCR/trích xuất chứng từ và hợp đồng pdf, đối chiếu dữ liệu, sinh bảng kê tự động, tích hợp Fast (phiếu chi / hạch toán / EInvoice), luồng trình ký số.

## Bảng so sánh 5 quy trình

| Nhóm công việc / Bước chuẩn     | QT 1 (Chuyển khoản)   | QT 2 (Tiền mặt)          | QT 3 (Bảng lương)              | QT 4 (TT cước phát sóng)          | QT 5 (YC cước phát sóng)   |
| ------------------------------- | --------------------- | ------------------------ | ------------------------------ | --------------------------------- | -------------------------- |
| 1. Xử lý dữ liệu đầu vào        | Không có              | Không có                 | Tải & kiểm tra Bảng lương web  | Đọc HĐ, tổng hợp số giờ phát sóng | Đọc HĐ, trích xuất dữ liệu |
| 2. Lập Bảng kê (Excel)          | Không có              | Lập bảng kê theo loại TK | Lập bảng kê theo loại TK, BHXH | Lập bảng kê cho từng đài          | Lập bảng kê, BBNT, ĐNTT    |
| 3. Tiếp nhận hồ sơ (Xanh dương) | ĐNTT chuyển khoản     | ĐNTT tiền mặt            | ĐNTT bồi dưỡng độc hại         | File Hóa đơn giấy & Bảng kê       | (Không có)                 |
| 4. Kiểm tra chứng từ (Vàng)     | Có (chữ ký, nội dung) | Có (chữ ký, nội dung)    | Có (đối chiếu hiện vật)        | Kiểm tra einvoice nháp            | (Không có)                 |
| 5. Trình ký (Cam)               | Có (Hồ sơ gốc)        | Có (Hồ sơ gốc)           | Có (Hồ sơ gốc)                 | Có (Hồ sơ gốc)                    | Có (Hồ sơ yêu cầu)         |
| 6. Thao tác trên Fast (Tím)     | Tạo Phiếu chi         | Tạo Phiếu chi            | Tạo Phiếu chi                  | (Không có)                        | Tạo E-Invoice              |
| 7. Ebanking / Kế toán NH        | Chuyển khoản Ebanking | Gửi Kế toán NH (Hồng)    | Gửi Kế toán NH (Hồng)          | Gửi Kế toán NH (Hồng)             | Gửi hồ sơ cho đối tác      |


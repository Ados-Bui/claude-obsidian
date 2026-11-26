---
template: quy-trinh
title: "Chuẩn Thuật Ngữ QMS và Phân Định 4 Cấp Độ Sự Cố CNTT"
version: 1.0
render: docx | pdf
created: 2026-11-20
status: approved
---

# Chuẩn Thuật Ngữ QMS và Phân Định 4 Cấp Độ Sự Cố CNTT
> Mã: HD-QMS-INC-001 · Phiên bản: 1.0 · Ngày hiệu lực: 2026-11-20 · Đơn vị ban hành: Ban Kỹ thuật & Vận hành Hệ thống

---

## 1. Mục đích và Phạm vi sử dụng
Tài liệu này chuẩn hóa toàn bộ các định nghĩa, thuật ngữ theo Hệ thống Quản lý Chất lượng (QMS - Quality Management System) áp dụng cho công tác giám sát, cảnh báo và xử lý sự cố công nghệ thông tin. Tài liệu đóng vai trò làm tài liệu tham chiếu gốc (Single Source of Truth), phục vụ:
1. Đồng bộ thuật ngữ chuyên môn trong các văn bản quy trình, báo cáo vận hành và báo cáo sau sự cố (Post-Mortem).
2. Quy định danh mục và vị trí lưu trữ hồ sơ minh chứng (Evidences) phục vụ đánh giá tuân thủ quy trình QMS và kiểm toán chất lượng ISO/ITIL.
3. Phân định rõ ràng tiêu chí định lượng của 4 cấp độ sự cố (Cấp 1 đến Cấp 4) và cam kết thời gian đáp ứng (SLA).

---

## 2. Các định nghĩa chuẩn theo QMS

### 2.1. Sự cố công nghệ thông tin (IT Incident)
- **Định nghĩa QMS:** Là bất kỳ sự gián đoạn ngoài kế hoạch hoặc sự suy giảm chất lượng dịch vụ vượt ngoài trạng thái vận hành bình thường của hệ thống, gây ảnh hưởng hoặc đình trệ hoạt động của người dùng, làm sai lệch hoặc thiếu hụt dữ liệu kinh doanh, hoặc tiềm ẩn rủi ro an toàn thông tin.
- **Phân biệt với Yêu cầu dịch vụ (Service Request):** Yêu cầu dịch vụ là các tác vụ phát sinh theo kế hoạch (cấp quyền truy cập, tạo tài khoản, cấu hình tham số theo yêu cầu). Sự cố là lỗi phát sinh ngoài dự kiến đòi hỏi phục hồi hiện trạng.

### 2.2. Cảnh báo hệ thống (System Alert)
- **Định nghĩa QMS:** Là thông điệp hoặc tín hiệu được phát sinh tự động từ hệ thống giám sát tập trung (Prometheus, Zabbix, Grafana), trung tâm điều hành an ninh mạng (SOC/SIEM), hoặc từ phản ánh sơ khởi của người dùng khi một chỉ số kỹ thuật vượt ngưỡng an toàn đã được định nghĩa.
- **Ý nghĩa vận hành:** Cảnh báo là dấu hiệu cảnh báo sớm nguy cơ. Một cảnh báo có thể được xử lý ngăn ngừa trước khi nó biến thành sự cố gián đoạn dịch vụ thực tế.

### 2.3. Quy trình Quản lý sự cố & Cảnh báo (Incident & Alert Management)
- **Định nghĩa QMS:** Quy trình khép kín gồm 6 giai đoạn chuẩn hóa:
  1. *Phát hiện & Tiếp nhận:* Thu thập cảnh báo từ hạ tầng, gom cụm và loại bỏ nhiễu.
  2. *Phân loại & Gán mức:* Xác định mức độ nghiêm trọng (Cấp 1 đến Cấp 4).
  3. *Khoanh vùng & Khắc phục:* Huy động nhân sự đúng thẩm quyền, triển khai giải pháp kỹ thuật theo Runbook.
  4. *Xác minh & Phục hồi:* Kiểm tra chức năng sau khắc phục và hoàn trả trạng thái dịch vụ.
  5. *Đóng sự cố:* Gửi thông báo hoàn tất và cập nhật hồ sơ ticket.
  6. *Cải tiến liên tục:* Họp đánh giá sau sự cố (Post-Incident Review), phân tích nguyên nhân gốc rễ (RCA) và ban hành hành động phòng ngừa (CAPA).

### 2.4. Gọi trực dự phòng tự động (Automated Paging)
- **Định nghĩa QMS:** Cơ chế hệ thống tự động kích hoạt cuộc gọi thoại hoặc tin nhắn khẩn cấp đa kênh để chuyển giao ca trực cho nhân sự dự phòng (L1-B) hoặc cấp quản lý (L2) khi nhân sự trực chính không xác nhận tiếp nhận sự cố trong khung thời gian cam kết.

### 2.5. Phòng ứng cứu khẩn cấp (War Room)
- **Định nghĩa QMS:** Kênh phối hợp tập trung (trực tiếp tại phòng họp hoặc phòng họp trực tuyến) được triệu tập khẩn cấp cho các sự cố Cấp 1 hoặc Cấp 2, gồm Chỉ huy sự cố (Incident Commander), đội ngũ kỹ thuật sâu (L2), Thư ký sự cố (Incident Scribe) và đại diện lãnh đạo kỹ thuật (CTO).

---

## 3. Khung phân định 4 cấp độ sự cố (Cấp 1 đến Cấp 4)

| Tiêu chí | Cấp 1 (Critical / Thảm họa) | Cấp 2 (High / Nghiêm trọng) | Cấp 3 (Medium / Trung bình) | Cấp 4 (Low / Thấp) |
|---|---|---|---|---|
| **Mã ưu tiên tương đương** | **P1 / Sev 1** | **P2 / Sev 2** | **P3 / Sev 3** | **P4 / Sev 4** |
| **Mức độ tác động nghiệp vụ** | - Toàn bộ dịch vụ lõi dừng hoạt động.<br>- Sập toàn bộ Data Center hoặc cụm cơ sở dữ liệu chính.<br>- Rò rỉ dữ liệu cá nhân nhạy cảm quy mô lớn (theo Nghị định 13/2023/NĐ-CP).<br>- Bị tấn công mạng tê liệt hoặc lộ quyền Root/Master Cloud.<br>- Thiệt hại doanh thu trực tiếp lớn. | - Gián đoạn một phân hệ hoặc dịch vụ quan trọng, nhưng hệ thống lõi vẫn duy trì được.<br>- Mất tính dự phòng hạ tầng (ví dụ: hỏng 1 node DB Cluster, đứt 1 đường truyền mạng chính).<br>- Tỷ lệ lỗi giao dịch tăng vọt nhưng chưa dừng toàn bộ.<br>- Sự cố kéo dài quá hạn SLA của Cấp 3. | - Ảnh hưởng cục bộ tới một nhóm người dùng hoặc tính năng phụ trợ.<br>- Có giải pháp xử lý thay thế tạm thời (Workaround).<br>- Hiệu năng hệ thống suy giảm nhẹ (tăng thời gian phản hồi) nhưng nghiệp vụ cốt lõi vẫn thông suốt. | - Lỗi nhỏ hiển thị giao diện, không sai lệch số liệu kinh doanh.<br>- Các yêu cầu hỗ trợ người dùng thường nhật.<br>- Cảnh báo tài nguyên vượt ngưỡng nhẹ đã tự giải phóng. |
| **Luồng điều hướng xử lý** | **Vượt cấp khẩn cấp (Fast-track):** Báo động tức thì CTO, Giám đốc điều hành (qua Thư ký BGĐ), mở ngay War Room, không chờ xử lý tuần tự L1. | **Luồng tiêu chuẩn nâng cao:** Paging L1 dự phòng nếu trễ hạn; chuyển cấp L2 và kích hoạt Incident Commander mở War Room. | **Luồng tiêu chuẩn L1:** Kỹ sư L1 trực ca tiếp nhận, xử lý theo Runbook chuẩn. Chuyển cấp L2 khi hết quyền hạn hoặc quá hạn MTTR. | **Luồng hỗ trợ định kỳ:** Xử lý trong giờ hành chính theo hàng đợi ticket của ca trực. |
| **SLA Tiếp nhận (MTTA)** | **≤ 5 phút** (Bất kể ngày đêm, 24/7) | - Trong giờ: **≤ 15 phút**<br>- Ngoài giờ: **≤ 30 phút** | - Trong giờ: **≤ 30 phút**<br>- Ngoài giờ: **≤ 60 phút** | - Trong giờ: **≤ 60 phút**<br>- Ngoài giờ: Đầu ca làm việc kế tiếp |
| **SLA Khắc phục mục tiêu (MTTR)** | - Trong giờ: **≤ 30 - 60 phút**<br>- Ngoài giờ: **≤ 120 phút**<br>*(Xử lý liên tục không gián đoạn)* | - Trong giờ: **≤ 60 phút**<br>- Ngoài giờ: **≤ 120 - 240 phút** | - Trong giờ: **≤ 2 - 4 giờ**<br>- Ngoài giờ: **≤ 8 giờ** | Trong vòng **24 - 48 giờ** làm việc |
| **Tần suất cập nhật trạng thái** | Mỗi **15 - 30 phút / lần** | Mỗi **30 - 60 phút / lần** | Mỗi **2 giờ / lần** hoặc khi có thay đổi trạng thái | Khi bắt đầu và khi hoàn tất |
| **Họp rút kinh nghiệm (PIR)** | Bắt buộc trong **24 - 48 giờ** | Bắt buộc trong **48 - 72 giờ** | Tổng hợp trong báo cáo tuần | Không bắt buộc |

---

## 4. Hồ sơ minh chứng quy trình QMS và Nơi lưu trữ phục vụ truy xuất

Để bảo đảm tính minh bạch và đáp ứng kiểm toán chất lượng QMS định kỳ, mọi sự cố phát sinh phải để lại đầy đủ 5 bộ hồ sơ minh chứng cụ thể:

### 4.1. Minh chứng Tiếp nhận và Khởi tạo sự cố (Ticket Record)
- **Nội dung minh chứng:** Mã định danh ticket, thời điểm phát hiện cảnh báo, thời điểm nhân sự bấm xác nhận tiếp nhận (chứng minh MTTA), mức độ nghiêm trọng phân loại ban đầu, thành phần hệ thống bị ảnh hưởng.
- **Nơi lưu trữ truy xuất:** Hệ thống Quản trị Dịch vụ ITDesk / Jira Service Management.
- **Thời gian lưu trữ tối thiểu:** 24 tháng.

### 4.2. Minh chứng Nhật ký xử lý thời gian thực (Live Timeline Log)
- **Nội dung minh chứng:** Do Thư ký sự cố (Incident Scribe) ghi nhận theo từng phút trong War Room đối với sự cố Cấp 1 và Cấp 2: mốc thời gian, lệnh kỹ thuật đã chạy, người ra lệnh, kết quả trả về của hệ thống, các giả thuyết lỗi đã kiểm chứng.
- **Nơi lưu trữ truy xuất:** Kênh trao đổi War Room (Telegram Incident Channel) và file đính kèm ticket Jira tương ứng.
- **Thời gian lưu trữ tối thiểu:** 24 tháng.

### 4.3. Minh chứng Phê duyệt và Chuyển cấp (Escalation & Approvals)
- **Nội dung minh chứng:**
  - Lịch sử cuộc gọi Paging tự động từ hệ thống điều phối trực ca.
  - Phê duyệt của CTO đối với giải pháp kỹ thuật rủi ro cao (chuyển đổi thảm họa sang site DR, ngắt tải khẩn cấp, rollback phiên bản).
  - Phê duyệt của Giám đốc điều hành (thông qua Thư ký Ban Giám đốc) về phương án truyền thông ra khách hàng hoặc báo cáo cơ quan nhà nước.
- **Nơi lưu trữ truy xuất:** Biên bản điện tử trong ticket hệ thống, email phê duyệt chính thức hoặc ghi nhận trên công cụ cộng tác War Room.
- **Thời gian lưu trữ tối thiểu:** 36 tháng.

### 4.4. Minh chứng Nghiệm thu phục hồi và Đóng sự cố (Closure Record)
- **Nội dung minh chứng:** Báo cáo kiểm tra các chỉ số kỹ thuật về mức an toàn (Healthcheck Dashboard), kết quả smoke-test luồng giao dịch của người dùng, thông báo hoàn tất gửi tới các bên liên quan.
- **Nơi lưu trữ truy xuất:** Trạng thái "Resolved" trên ITDesk / Jira và bản tin đóng sự cố trên kênh điều hành.
- **Thời gian lưu trữ tối thiểu:** 12 tháng.

### 4.5. Minh chứng Phân tích nguyên nhân và Phòng ngừa tái diễn (Post-Mortem & CAPA)
- **Nội dung minh chứng:**
  - Biên bản họp đánh giá sau sự cố (PIR Minutes) có danh sách thành phần tham gia.
  - Báo cáo phân tích nguyên nhân gốc rễ (RCA Report) áp dụng phương pháp 5-Whys hoặc Biểu đồ xương cá (Fishbone).
  - Danh mục hành động khắc phục phòng ngừa (CAPA) có người phụ trách (Owner) và hạn hoàn thành (Deadline).
- **Nơi lưu trữ truy xuất:** Kho tri thức kỹ thuật Confluence / Knowledge Base của đơn vị và các issue liên kết trên Jira.
- **Thời gian lưu trữ tối thiểu:** Vĩnh viễn (Evergreen).

---

## 5. Bảng ma trận ánh xạ thuật ngữ QMS và Hệ thống công cụ

| Khái niệm QMS | Thuật ngữ chuyên ngành | Hệ thống thực thi / Công cụ minh chứng | Vị trí lưu trữ dữ liệu |
|---|---|---|---|
| Tiếp nhận sự cố | Incident Ingestion & Triage | Grafana Alertmanager, Zabbix, ITDesk | Dashboard Giám sát, Cơ sở dữ liệu ITDesk |
| Gọi trực dự phòng | Paging / On-call Escalation | Opsgenie, PagerDuty, Telegram Bot | Nhật ký cuộc gọi và API Log |
| Nhật ký hiện trường | Incident Timeline | Google Docs War Room, Telegram Scribe | File đính kèm Incident Ticket |
| Chỉ đạo kỹ thuật cao | Technical Approval | War Room Chat, Email điều hành | Email lưu trữ, Ticket Log |
| Chỉ đạo quản trị | Executive Escalation | Văn phòng Ban Giám đốc, Kênh khẩn cấp EA | Hồ sơ quản trị của Thư ký BGĐ |
| Báo cáo nguyên nhân gốc | Root Cause Analysis (RCA) | Confluence Post-Mortem Template | Thư viện Confluence đơn vị |
| Hành động cải tiến | Preventive Actions (CAPA) | Jira Software Tasks | Backlog dự án kỹ thuật |

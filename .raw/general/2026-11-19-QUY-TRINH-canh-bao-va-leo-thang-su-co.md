---
template: quy-trinh
title: "Quy trình Cảnh báo và Leo thang Sự cố Hệ thống (Incident Alerting & Escalation Process)"
version: 5.2
render: docx | pdf
created: 2026-11-19
status: approved
---

# Quy trình: Cảnh báo và Leo thang Sự cố Hệ thống
> Mã: QT-SYS-005 · Phiên bản: 5.2 · Hiệu lực: 2026-11-19 · Chủ quy trình: Ban Kỹ thuật & Vận hành Hệ thống (Phòng System)

---

## 1. Mục đích
1. Thiết lập cơ chế phát hiện, tiếp nhận và điều phối sự cố CNTT tập trung, bảo đảm không bị sót hoặc trễ cảnh báo.
2. Phân định rõ hai nhánh leo thang song song khi có sự cố nghiêm trọng: **Leo thang chức năng kỹ thuật (Functional Escalation)** và **Leo thang quản trị điều hành (Hierarchical Escalation)**.
3. Quy định vị trí, thời điểm tham gia và trách nhiệm cụ thể của vai trò **Thư ký sự cố (Scribe)**, **Thư ký Ban Giám đốc** và **Giám đốc điều hành (CEO/BOD)**.
4. Định lượng thời gian phản hồi (MTTA) và thời gian khắc phục (MTTR) theo từng cấp độ nghiêm trọng.
5. Triển khai đánh giá sau sự cố (Post-Incident Review - PIR) không đổ lỗi nhằm triệt tiêu nguyên nhân gốc rễ và ngăn ngừa tái diễn.

---

## 2. Phạm vi áp dụng
- **Bắt đầu khi:** Xuất hiện tín hiệu cảnh báo từ hệ thống giám sát tự động, thông báo bảo mật (SOC/CSIRT), phản ánh gián đoạn từ đối tác, hoặc yêu cầu điều hành khẩn cấp từ ban lãnh đạo.
- **Kết thúc khi:** Sự cố được khắc phục triệt để, dịch vụ khôi phục trạng thái hoạt động bình thường, báo cáo nguyên nhân gốc rễ (Post-Mortem) được phê duyệt và các đầu việc phòng ngừa (Action Items) được tạo trên hệ thống quản lý công việc.
- **Áp dụng cho:** Toàn bộ hạ tầng máy chủ, cụm Kubernetes, mạng kết nối, cơ sở dữ liệu và các ứng dụng vận hành thuộc phạm vi quản lý của Đơn vị.

---

## 3. Các vai trò tham gia & Cơ chế phân luồng

### 3.1. Bảng phân định các vai trò (Bao gồm Thư ký và Giám đốc)

| Ký hiệu | Vai trò | Nhóm luồng | Trách nhiệm chính & Điều cần tránh |
|---|---|---|---|
| L1 | Kỹ sư Trực vận hành (Primary On-call) | Kỹ thuật | Tiếp nhận cảnh báo sơ khởi, phân loại mức độ, xử lý kỹ thuật theo Runbook chuẩn. |
| L1-B | Kỹ sư Dự phòng (Backup On-call) | Kỹ thuật | Tiếp quản xử lý khi L1 không phản hồi trong thời hạn T_ack hoặc hỗ trợ song song. |
| L2 | Trưởng nhóm Kỹ thuật / Quản lý Vận hành | Kỹ thuật | Chỉ đạo điều phối kỹ thuật, cử nhân sự thay thế, chủ trì War Room kỹ thuật. |
| IC | Chỉ huy Sự cố (Incident Commander) | Kỹ thuật | Vai trò chỉ huy tối cao trong sự cố P1/P2; nắm quyền điều phối tài nguyên, tách biệt hoàn toàn với việc gõ lệnh kỹ thuật. |
| **SCR** | **Thư ký sự cố (Incident Scribe)** | **Kỹ thuật (Song song War Room)** | **Trách nhiệm:** Ghi chép timeline sự kiện theo thời gian thực (ai làm gì, lệnh gì, hệ thống phản hồi ra sao lúc mấy giờ), tổng hợp quyết định thống nhất để kỹ sư tập trung 100% vào gỡ lỗi; chuẩn bị dữ liệu đầu vào cho RCA.<br>**Điều cần tránh:** Can thiệp vào chuyên môn phán đoán kỹ thuật. |
| COM | Điều phối Truyền thông (Comms Lead) | Quản trị | Cập nhật bản tin trạng thái (Incident Status Update) định kỳ cho các bên liên quan. |
| **EA** | **Thư ký Ban Giám đốc (Executive Assistant)** | **Quản trị (Cầu nối Lãnh đạo)** | **Trách nhiệm:** Tiếp nhận bản tin tóm tắt từ CTO/Comms Lead, dịch thuật ngữ kỹ thuật sang ngôn ngữ kinh doanh/tác động; gọi điện báo khẩn ngoài giờ cho Giám đốc; điều phối lịch họp khẩn và kết nối Pháp chế, PR, CSKH.<br>**Điều cần tránh:** Tạo thêm tầng chờ đợi gây trễ thông tin khẩn. |
| CTO | Giám đốc Công nghệ | Kỹ thuật & Quản trị | Phê duyệt phương án kỹ thuật rủi ro cao (chuyển vùng DR, ngắt tải khẩn cấp, khôi phục từ bản backup); chuyển giao thông tin quản trị cho Thư ký BGĐ và Giám đốc. |
| **CEO/BOD** | **Giám đốc điều hành / Ban Giám đốc** | **Quản trị (Tầng tối cao)** | **Trách nhiệm:** Tầng leo thang cuối cùng; phê duyệt kích hoạt DR nếu tốn kém chi phí lớn, duyệt ngân sách khẩn cấp, quyết định công bố khủng hoảng ra công chúng/khách hàng, phê duyệt báo cáo rò rỉ dữ liệu theo Nghị định 13/2023/NĐ-CP.<br>**Điều cần tránh:** Hỏi chi tiết kỹ thuật vụn vặt liên tục làm gián đoạn đội xử lý. |

---

### 3.2. Tiêu chí gửi cảnh báo trực tiếp (Fast-track / Bypass L1)

```
┌────────────────────────────────────────────────────────────────────────┐
│                   MA TRẬN KÍCH HOẠT CẢNH BÁO TRỰC TIẾP                  │
├───────────────────────┬────────────────────────────────────────────────┤
│ CẤP ĐỘ GỬI TRỰC TIẾP │ ĐIỀU KIỆN KÍCH HOẠT BẮT BUỘC                  │
├───────────────────────┼────────────────────────────────────────────────┤
│                       │ 1. Sự cố P1 ngay từ khởi phát: Hạ tầng lõi     │
│                       │    ngừng trệ hoàn toàn (Database Cluster down, │
│                       │    mất kết nối Data Center chính, sập Auth SSO)│
│                       │ 2. Cảnh báo an ninh mạng cấp độ cao từ SOC:     │
│  GỬI TRỰC TIẾP CHO    │    Phát hiện Ransomware mã hóa, tấn công DDoS  │
│      QUẢN LÝ (L2)     │    vượt ngưỡng băng thông thiết kế             │
│                       │ 3. Khung giờ vàng kinh doanh (Peak Hours)      │
│                       │    mà dịch vụ chính suy giảm > 20%             │
│                       │ 4. Đối tác chiến lược cấp 1 / VIP phản ánh lỗi │
│                       │ 5. Cả L1 và L1-B không xác nhận sau 5 phút    │
├───────────────────────┼────────────────────────────────────────────────┤
│                       │ 1. Thảm họa hạ tầng (Disaster): Sập toàn bộ DC │
│                       │    hoặc cả site chính lẫn DR đều mất kết nối   │
│  GỬI TRỰC TIẾP CHO    │ 2. Sự cố an ninh mạng cấp độ thảm họa: Rò rỉ  │
│       CTO &           │    dữ liệu người dùng diện rộng (Nghị định 13) │
│    BAN GIÁM ĐỐC       │    hoặc bị chiếm quyền Root/Master Cloud Console│
│  (Qua Thư ký BGĐ)     │ 3. Thiệt hại tài chính trực tiếp lớn (> 100M)  │
│                       │ 4. Cơ quan Nhà nước / Báo chí truyền thông hỏi │
│                       │ 5. Sự cố P1 kéo dài quá 60 phút chưa có hướng  │
└───────────────────────┴────────────────────────────────────────────────┘
```

---

## 4. Sơ đồ luồng (Phân tách Functional Escalation & Hierarchical Escalation)

```mermaid
flowchart TD
    Start([1. Phát hiện cảnh báo: Monitoring / SOC / User]) --> Ticket[2. Tự động gom nhóm & Phân loại P1 - P4]
    
    Ticket --> CheckFastTrack{Thỏa điều kiện Fast-track?}
    
    %% Fast-track
    CheckFastTrack -- "Cấp Thảm họa / Pháp lý / Rò rỉ" --> DirectCTO[Báo động hỏa tốc: CTO & Thư ký BGĐ]
    CheckFastTrack -- "Cấp P1 Sập lõi / DDoS" --> DirectL2[Báo động hỏa tốc: Quản lý L2]
    
    %% Tuần tự
    CheckFastTrack -- "Không (Sự cố tiêu chuẩn)" --> CheckL1{L1 tiếp nhận trong T_ack?}
    CheckL1 -- Trong T_ack --> RespL1[L1 xử lý kỹ thuật]
    CheckL1 -- Quá T_ack --> AutoEsc1[Paging tự động L1-B]
    AutoEsc1 --> CheckL1B{L1-B tiếp nhận?}
    CheckL1B -- Trong T_ack --> RespL1B[L1-B xử lý kỹ thuật]
    CheckL1B -- Quá T_ack --> DirectL2
    
    RespL1 --> Working[Xử lý kỹ thuật theo Runbook]
    RespL1B --> Working
    
    Working --> CheckSLA{Xong trong SLA?}
    CheckSLA -- Đạt SLA --> Resolve[Khôi phục & Nghiệm thu kỹ thuật]
    CheckSLA -- Quá SLA hoặc Vượt quyền --> DirectL2
    
    %% War Room kích hoạt: Tách 2 luồng song song
    DirectL2 --> WarRoom[KÍCH HOẠT WAR ROOM SỰ CỐ P1/P2]
    DirectCTO --> WarRoom
    
    subgraph WarRoomScope [KHÔNG GIAN ĐIỀU PHỐI KHẨN CẤP]
        direction TB
        subgraph FunctionalBranch [Nhánh 1: Leo thang Kỹ thuật - Functional]
            ICLead[Incident Commander chỉ huy điều phối]
            Scribe[Thư ký sự cố - SCR: Ghi Timeline & Log lệnh Realtime]
            TechTeam[Kỹ sư Hạ tầng / Dev / An ninh gỡ lỗi]
            CTOTech[CTO duyệt phương án kỹ thuật sâu: DR / Rollback]
            ICLead --- Scribe
            ICLead --> TechTeam
            TechTeam --> CTOTech
        end
        
        subgraph HierarchicalBranch [Nhánh 2: Leo thang Quản trị - Hierarchical]
            Comms[Comms Lead: Soạn bản tin trạng thái định kỳ]
            SecrBOD[Thư ký Ban Giám đốc - EA: Chuyển ngữ kinh doanh & Báo khẩn]
            CEO[Giám đốc điều hành / BOD: Phê duyệt DR ngân sách lớn & Pháp lý]
            Comms --> SecrBOD
            SecrBOD --> CEO
        end
    end
    
    CTOTech --> ExecFix[Thi hành giải pháp khắc phục]
    CEO --> ExecBiz[Thi hành quyết định quản trị / Truyền thông / Pháp lý]
    
    ExecFix --> Resolve
    ExecBiz --> Resolve
    
    Resolve --> Closure[Đóng sự cố kỹ thuật & Gửi thông báo hoàn tất]
    Closure --> PostMortem[Tổ chức PIR trong 48h: RCA 5-Whys dựa trên Timeline của Scribe]
    PostMortem --> End([Kết thúc quy trình])
```

---

## 5. Ma trận RACI

| Giai đoạn / Bước công việc | L1 / L1-B | L2 / IC | Thư ký sự cố (SCR) | Comms Lead (COM) | Thư ký BGĐ (EA) | CTO | Giám đốc (CEO/BOD) |
|---|---|---|---|---|---|---|---|
| 1. Tiếp nhận và phân loại sự cố | R | A | I | I | I | I | I |
| 2. Kích hoạt báo động hỏa tốc Quản lý L2 | I | A | I | R | I | I | I |
| 3. Kích hoạt báo động hỏa tốc Lãnh đạo | I | C | I | R | R | A | I |
| 4. Xử lý kỹ thuật theo Runbook | R | A | I | I | I | I | I |
| 5. Mở War Room & Ghi log Timeline realtime | C | A | **R** | I | I | I | I |
| 6. Phát bản tin trạng thái kỹ thuật (mỗi 30p) | I | C | C | **R** | I | A | I |
| 7. Chuyển ngữ báo cáo & kết nối Giám đốc | I | I | I | C | **R** | C | A |
| 8. Quyết định kỹ thuật rủi ro cao (Failover DR) | C | R | I | I | I | **A** | C |
| 9. Quyết định ngân sách khẩn cấp & Công bố truyền thông | I | I | I | C | C | C | **A** |
| 10. Đóng sự cố và bàn giao vận hành | R | A | C | R | I | I | I |
| 11. Chủ trì Post-Mortem và nghiệm thu Action Items | C | A | **R (Cung cấp Log)** | I | I | C | I |

*(Ghi chú: R = Responsible - Thực hiện; A = Accountable - Trách nhiệm duy nhất; C = Consulted - Tham vấn; I = Informed - Được thông báo)*

---

## 6. Chi tiết các bước thực hiện

### 6.1. Bước 1: Tiếp nhận, gom cụm cảnh báo và phân loại
- **Người thực hiện:** Hệ thống tự động (Monitoring/AIOps) phối hợp Kỹ sư L1 trực ca.
- **Đầu vào:** Cảnh báo từ Prometheus/Grafana/Zabbix, SIEM/SOC alert, hoặc ticket từ tổng đài IT Service Desk.
- **Hành động:**
  1. Tự động gom cụm các cảnh báo trùng lặp (Deduplication) và liên kết sự kiện.
  2. Xác định ma trận mức độ nghiêm trọng: P1 (Khẩn cấp), P2 (Nghiêm trọng), P3 (Trung bình), P4 (Thấp).
  3. Kiểm tra điều kiện Fast-track: Nếu thỏa mãn mục 3.2, kích hoạt báo động trực tiếp cho L2 hoặc CTO & Thư ký BGĐ.
- **Đầu ra:** Incident Ticket có mã định danh, gán mức ưu tiên chuẩn.
- **SLA:** Hoàn thành trong vòng 2 phút.
- **Công cụ / hệ thống:** Grafana Alertmanager, Opsgenie, Jira Service Management.

### 6.2. Bước 2: Kích hoạt War Room và phân định hai nhánh xử lý
- **Người thực hiện:** Quản lý Vận hành (L2) phối hợp Incident Commander (IC).
- **Đầu vào:** Sự cố mức P1/P2 hoặc sự cố kích hoạt theo diện Fast-track.
- **Hành động:**
  1. IC mở phòng xử lý khẩn cấp (War Room trực tuyến).
  2. Chỉ định ngay **Thư ký sự cố (SCR)** để mở tài liệu ghi chép Live Timeline.
  3. Chỉ định **Comms Lead (COM)** để thiết lập kênh cập nhật trạng thái ra bên ngoài.
- **Đầu ra:** War Room hoạt động, tài liệu Live Incident Doc được chia sẻ cho toàn bộ thành viên tham gia.
- **SLA:** Tối đa 10 phút từ khi xác định sự cố P1/P2.
- **Công cụ / hệ thống:** Google Meet / MS Teams, Live Collaboration Document.

### 6.3. Bước 3: Vận hành nhánh Kỹ thuật (Functional Escalation)
- **Người thực hiện:** Đội ngũ kỹ thuật dưới sự điều hành của IC, phối hợp CTO.
- **Nhiệm vụ của Thư ký sự cố (SCR):**
  1. Ghi nhận chính xác mốc thời gian (hh:mm:ss): Người đề xuất giải pháp, lệnh/thao tác kỹ thuật đã chạy, kết quả phản hồi của hệ thống.
  2. Đánh dấu các mốc quyết định quan trọng (ví dụ: quyết định restart database lúc 14:15, quyết định chuyển sang cụm DR lúc 14:40).
  3. Tuyệt đối không can thiệp tranh luận kỹ thuật để giữ tính khách quan và tập trung.
- **Nhiệm vụ của CTO:**
  1. Phê chuẩn các giải pháp kỹ thuật rủi ro cao: Kích hoạt Failover DR, Rollback toàn diện cơ sở dữ liệu, hoặc cô lập dịch vụ.
  2. Cung cấp tóm tắt kỹ thuật ngắn gọn cho Comms Lead và Thư ký BGĐ.
- **SLA kỹ thuật:** MTTR tối đa 2 giờ đối với P1; 4 giờ đối với P2.
- **Công cụ / hệ thống:** Grafana, Loki/Kibana, Kube-console, Runbook kỹ thuật.

### 6.4. Bước 4: Vận hành nhánh Quản trị (Hierarchical Escalation)
- **Người thực hiện:** Comms Lead (COM), Thư ký Ban Giám đốc (EA) và Giám đốc (CEO/BOD).
- **Nhiệm vụ của Thư ký Ban Giám đốc (EA):**
  1. Nhận bản tin tóm tắt từ COM/CTO, lược bỏ các chi tiết kỹ thuật chuyên sâu, chuyển đổi thành tóm tắt tác động kinh doanh (Business Impact Summary): Dịch vụ nào bị ảnh hưởng, bao nhiêu khách hàng bị gián đoạn, ước tính rủi ro tài chính.
  2. Báo cáo khẩn cấp cho Giám đốc (gọi điện thoại trực tiếp nếu ngoài giờ làm việc).
  3. Kết nối làm việc với các khối phi kỹ thuật: Khối Pháp chế (đánh giá vi phạm SLA hợp đồng, nghĩa vụ báo cáo sự cố an ninh mạng theo Nghị định 13), Khối Truyền thông/PR, Khối Dịch vụ Khách hàng (CSKH).
- **Nhiệm vụ của Giám đốc (CEO/BOD):**
  1. Phê duyệt chi phí khẩn cấp nếu việc khắc phục đòi hỏi huy động tài nguyên lớn từ bên ngoài.
  2. Phê chuẩn phát ngôn chính thức cho báo chí, khách hàng và đối tác lớn.
  3. Đưa ra phán quyết chấp nhận rủi ro kinh doanh (ví dụ: chấp thuận chạy hệ thống ở trạng thái Read-only tạm thời).
- **SLA cập nhật quản trị:** Bản tin tóm tắt gửi Giám đốc mỗi 30 - 45 phút/lần cho đến khi sự cố được khôi phục.
- **Công cụ / hệ thống:** Kênh liên lạc khẩn cấp Ban Điều hành.

### 6.5. Bước 5: Khôi phục dịch vụ, nghiệm thu và đóng sự cố
- **Người thực hiện:** Toàn bộ thành viên War Room.
- **Đầu vào:** Hệ thống ổn định, các chỉ số kỹ thuật về dải an toàn.
- **Hành động:**
  1. Thực hiện Smoke-test kiểm tra tính toàn vẹn dữ liệu và luồng nghiệp vụ người dùng.
  2. Giữ trạng thái theo dõi trong tối thiểu 30-60 phút.
  3. COM gửi bản tin giải tỏa sự cố (Incident Resolved Notice) cho toàn bộ các kênh nội bộ và đối ngoại.
  4. Đóng War Room và chuyển trạng thái ticket sang "Resolved".
- **Đầu ra:** Dịch vụ hoạt động bình thường, thông báo đóng sự cố được ban hành.
- **SLA theo dõi sau khôi phục:** 30 đến 60 phút.
- **Công cụ / hệ thống:** Dashboard giám sát, Jira Service Management.

### 6.6. Bước 6: Đánh giá sau sự cố (Post-Incident Review - PIR) và phòng ngừa
- **Người thực hiện:** Incident Commander chủ trì, Thư ký sự cố (SCR) cung cấp tài liệu.
- **Đầu vào:** Bảng Timeline chi tiết do Thư ký sự cố (SCR) ghi chép trong suốt War Room.
- **Hành động:**
  1. Tổ chức họp PIR trong vòng 48 giờ làm việc theo nguyên tắc Blameless Post-Mortem.
  2. Sử dụng dữ liệu Timeline thực tế để thực hiện phân tích 5-Whys tìm nguyên nhân cốt lõi.
  3. Tạo các Action Items cụ thể (sửa code, siết quyền, thêm monitoring, cập nhật runbook) gán deadline và người chịu trách nhiệm trên Jira.
- **Đầu ra:** Báo cáo Post-Mortem hoàn chỉnh được gửi tới CTO và Thư ký BGĐ (để lưu hồ sơ quản trị).
- **SLA hoàn thành PIR:** Trong vòng 48 giờ làm việc.
- **Công cụ / hệ thống:** Confluence Post-Mortem Template, Jira Software.

---

## 7. Khung SLA tổng thể và Ma trận điểm kiểm soát

| Cấp độ sự cố | Thời gian xác nhận (MTTA) | Tần suất cập nhật quản trị | Thời gian khôi phục mục tiêu (MTTR) | Hạn hoàn thành Post-Mortem |
|---|---|---|---|---|
| **P1 - Critical (Hoặc Fast-track)** | <= 5 phút | Mỗi 30 phút/lần | <= 2 giờ | Trong 24 - 48 giờ |
| **P2 - High** | <= 15 phút | Mỗi 60 phút/lần | <= 4 giờ | Trong 3 ngày làm việc |
| **P3 - Medium** | <= 30 phút | Khi có thay đổi trạng thái | <= 8 giờ | Ghi nhận trong báo cáo tuần |
| **P4 - Low** | <= 60 phút | Khi hoàn tất | <= 24 giờ | Không bắt buộc PIR riêng |

---

## 8. Xử lý ngoại lệ và cơ chế an toàn (Safety Mechanism)

1. **Chống bão cảnh báo (Alert Fatigue / Storming):** Khi số lượng cảnh báo vượt quá 50 alerts/phút từ cùng một phân vùng dịch vụ, hệ thống Alert Gateway tự động chuyển sang chế độ gom nhóm (Group Alerting) thành 1 Ticket duy nhất để tránh nghẽn kênh Paging.
2. **Quyền vượt cấp kỹ thuật (Break-Glass Access):** Trong tình huống khẩn cấp P1 khi người nắm giữ khóa bảo mật chính vắng mặt, L2 và IC được quyền sử dụng tài khoản khẩn cấp (Break-glass account) có ghi log kiểm toán độc lập để can thiệp hạ tầng, và phải giải trình trong phiên PIR.
3. **Bảo vệ đội ngũ kỹ thuật:** Giám đốc và các khối phi kỹ thuật không liên hệ trực tiếp các kỹ sư đang xử lý trong War Room mà toàn bộ trao đổi phải thông qua Comms Lead và Thư ký Ban Giám đốc để tránh gây xao nhãng.

---

## 9. Tài liệu liên quan và Biểu mẫu đính kèm
- `BM-INC-01`: Biểu mẫu Thông báo sự cố khẩn cấp (Incident Broadcast Template).
- `BM-INC-02`: Biểu mẫu Báo cáo đánh giá sau sự cố (Blameless Post-Mortem Template).
- `BM-INC-03`: Biểu mẫu Nhật ký sự cố thời gian thực (Incident Live Scribe Log).
- `RB-SYS-OPS`: Danh mục Runbook vận hành và xử lý lỗi thường gặp.
- `CS-SEC-03`: Quy định bảo đảm an toàn thông tin và ứng cứu sự cố an ninh mạng FPT.

---

### Lịch sử thay đổi

| Phiên bản | Ngày | Người sửa | Nội dung thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-19 | Hệ thống | Sơ đồ luồng cơ bản ban đầu: 2 giai đoạn tiếp nhận và leo thang thủ công. |
| 5.0 | 2026-11-19 | Phòng System | Hoàn thiện qua 5 vòng cải tiến: SLA P1-P4, On-call đa tầng, War Room, CTO/BOD, Blameless PIR. |
| 5.1 | 2026-11-19 | Phòng System | Bổ sung cơ chế Leo thang hỏa tốc (Fast-track Escalation) trực tiếp L2 và CTO/BOD. |
| 5.2 | 2026-11-19 | Phòng System | Bổ sung phân định rõ vai trò Thư ký sự cố (Scribe), Thư ký Ban Giám đốc và Giám đốc điều hành; tách thành 2 nhánh Leo thang Chức năng (Functional) và Leo thang Quản trị (Hierarchical) theo chuẩn ITIL. |

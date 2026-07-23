// Kế hoạch tự học ManageEngine — 2 tuần — render docx theo brand FPT (Profile B ISO)
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  Header, Footer, PageNumber, ImageRun, LevelFormat, TabStopType, TabStopPosition,
} = require("docx");

// ---- Brand ----
const ORANGE = "F27023";
const GREEN = "0DB04B";
const BLUE = "0B67B1";
const CHARCOAL = "2D2D2D";
const SLATE = "6B7280";
const CLOUD = "F3F4F6";
const RED = "D64545";
const AMBER = "E0A526";
const WHITE = "FFFFFF";

const FONT = "Calibri";
const DOC_ID = "KH-SYS-ME-2026-001";
const VERSION = "1.0";
const DATE = "22/07/2026";

const LOGO = "/Users/buiduckhanh/Documents/Claude-Cowork/Claude-Cowork/05_Skills/doc-template/_shared/assets/fpt-logo.png";
const logoBuf = fs.readFileSync(LOGO);

// ---- helpers ----
const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const slateEdge = { style: BorderStyle.SINGLE, size: 4, color: SLATE };

function txt(text, opts = {}) {
  return new TextRun({ text, font: FONT, size: opts.size || 22, bold: opts.bold || false,
    italics: opts.italics || false, color: opts.color || CHARCOAL, break: opts.break });
}

function body(children, opts = {}) {
  return new Paragraph({ spacing: { line: 276, after: opts.after == null ? 120 : opts.after },
    alignment: opts.align, children: Array.isArray(children) ? children : [children] });
}

function h1(text, num) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 260, after: 130 },
    children: [new TextRun({ text: (num ? num + "  " : "") + text, font: FONT, size: 32, bold: true, color: ORANGE })] });
}
function h2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 },
    children: [new TextRun({ text, font: FONT, size: 26, bold: true, color: BLUE })] });
}
function h3(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_3, spacing: { before: 150, after: 80 },
    children: [new TextRun({ text, font: FONT, size: 23, bold: true, color: CHARCOAL })] });
}

function bullet(runs, level = 0) {
  return new Paragraph({ numbering: { reference: "bl", level }, spacing: { after: 60, line: 276 },
    children: Array.isArray(runs) ? runs : [txt(runs)] });
}
function check(text) {
  return new Paragraph({ spacing: { after: 60, line: 276 },
    children: [txt("☐  " + text)] });
}

// status colored word
function status(word) {
  const map = { "Đạt": GREEN, "Theo dõi": AMBER, "Trễ": RED };
  return new TextRun({ text: word, font: FONT, size: 20, bold: true, color: map[word] || CHARCOAL });
}

// generic table builder
function cell(children, { width, shade, header } = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: shade ? { type: ShadingType.CLEAR, color: "auto", fill: shade } : undefined,
    margins: { top: 60, bottom: 60, left: 90, right: 90 },
    borders: { top: slateEdge, bottom: slateEdge, left: noBorder, right: noBorder },
    children: (Array.isArray(children) ? children : [children]).map((c) =>
      typeof c === "string"
        ? new Paragraph({ children: [new TextRun({ text: c, font: FONT, size: 19, bold: !!header, color: header ? WHITE : CHARCOAL })], spacing: { after: 0, line: 250 } })
        : c),
  });
}

function table(colWidths, headerCells, rows) {
  const total = colWidths.reduce((a, b) => a + b, 0);
  const head = new TableRow({
    tableHeader: true,
    children: headerCells.map((h, i) => cell(h, { width: colWidths[i], shade: ORANGE, header: true })),
  });
  const bodyRows = rows.map((r, ri) =>
    new TableRow({ children: r.map((c, i) => cell(c, { width: colWidths[i], shade: ri % 2 === 1 ? CLOUD : undefined })) }));
  return new Table({ columnWidths: colWidths, width: { size: total, type: WidthType.DXA },
    borders: { top: slateEdge, bottom: slateEdge, left: noBorder, right: noBorder, insideHorizontal: slateEdge, insideVertical: noBorder },
    rows: [head, ...bodyRows] });
}

function hr(color = ORANGE, size = 12) {
  return new Paragraph({ spacing: { before: 40, after: 120 },
    border: { bottom: { style: BorderStyle.SINGLE, size, color } }, children: [txt("")] });
}

function callout(kind, lines) {
  const cfg = {
    info: { fill: CLOUD, edge: BLUE, icon: "ℹ️ " },
    warn: { fill: "FDF6E3", edge: AMBER, icon: "⚠️ " },
    danger: { fill: "FBEAEA", edge: RED, icon: "⛔ " },
    tip: { fill: "EAF6EC", edge: GREEN, icon: "💡 " },
  }[kind];
  return new Table({ columnWidths: [9360], width: { size: 9360, type: WidthType.DXA },
    borders: { top: noBorder, bottom: noBorder, right: noBorder,
      left: { style: BorderStyle.SINGLE, size: 24, color: cfg.edge }, insideHorizontal: noBorder, insideVertical: noBorder },
    rows: [new TableRow({ children: [new TableCell({
      width: { size: 9360, type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, color: "auto", fill: cfg.fill },
      margins: { top: 100, bottom: 100, left: 160, right: 120 },
      borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
      children: lines.map((ln, i) => new Paragraph({ spacing: { after: i === lines.length - 1 ? 0 : 60, line: 270 },
        children: [ new TextRun({ text: (i === 0 ? cfg.icon : "") + ln, font: FONT, size: 20, color: CHARCOAL }) ] })),
    })] })] });
}

// ---- header / footer ----
const header = new Header({ children: [
  new Table({ columnWidths: [1400, 7960], width: { size: 9360, type: WidthType.DXA },
    borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder, insideHorizontal: noBorder, insideVertical: noBorder },
    rows: [ new TableRow({ children: [
      new TableCell({ width: { size: 1400, type: WidthType.DXA }, verticalAlign: "center",
        borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
        children: [ new Paragraph({ children: [ new ImageRun({ type: "png", data: logoBuf, transformation: { width: 76, height: 53 } }) ] }) ] }),
      new TableCell({ width: { size: 7960, type: WidthType.DXA }, verticalAlign: "center",
        borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
        children: [ new Paragraph({ alignment: AlignmentType.RIGHT, children: [
          new TextRun({ text: "FPT Corporation — Phòng System", font: FONT, size: 18, bold: true, color: SLATE }),
          new TextRun({ text: "     Kế hoạch tự học ManageEngine", font: FONT, size: 18, color: SLATE, break: 1 }),
        ] }) ] }),
    ] }) ] }),
  hr(ORANGE, 12),
] });

const footer = new Footer({ children: [
  hr(SLATE, 4),
  new Paragraph({ children: [
    new TextRun({ text: `Mã: ${DOC_ID}  ·  Phiên bản: ${VERSION}  ·  Hiệu lực: ${DATE}`, font: FONT, size: 16, color: SLATE }),
    new TextRun({ children: ["     Trang ", PageNumber.CURRENT, "/", PageNumber.TOTAL_PAGES], font: FONT, size: 16, color: SLATE }),
  ], tabStops: [{ type: TabStopType.RIGHT, position: 9360 }] }),
  new Paragraph({ children: [ new TextRun({ text: "Nội bộ — không phổ biến ra ngoài khi chưa được phép.", font: FONT, size: 15, italics: true, color: SLATE }) ] }),
] });

// ============ COVER ============
const cover = [
  new Paragraph({ spacing: { before: 400, after: 300 },
    children: [ new ImageRun({ type: "png", data: logoBuf, transformation: { width: 150, height: 105 } }) ] }),
  new Paragraph({ spacing: { after: 60 }, children: [ new TextRun({ text: "KẾ HOẠCH", font: FONT, size: 24, bold: true, color: ORANGE, characterSpacing: 60 }) ] }),
  new Paragraph({ spacing: { after: 120 }, children: [ new TextRun({ text: "Tự học ManageEngine — OpManager · Endpoint Central · ServiceDesk Plus", font: FONT, size: 52, bold: true, color: CHARCOAL }) ] }),
  new Paragraph({ spacing: { after: 200 }, children: [ new TextRun({ text: "Lộ trình onboarding hands-on 2 tuần trên console production (read-only)", font: FONT, size: 26, color: SLATE }) ] }),
  hr(ORANGE, 16),
  table([2400, 6960],
    ["Trường", "Nội dung"],
    [
      ["Đơn vị", "Phòng System — FPT Corporation"],
      ["Người lập / thực thi", "Khánh Bùi (khanhbd12) — AI Engineer"],
      ["Phê duyệt", "Trưởng phòng System"],
      ["Mã tài liệu", DOC_ID],
      ["Phiên bản", VERSION],
      ["Ngày lập", DATE],
      ["Thời gian chạy", "22/07/2026 → 04/08/2026 (2 tuần, 10 ngày làm việc)"],
      ["Trạng thái", "Draft"],
    ]),
];

// ============ BODY ============
const b = [];

// 1. Mục tiêu
b.push(h1("Mục tiêu", "1."));
b.push(body(txt("Trong 2 tuần, làm chủ ở mức vận hành cơ bản (đọc – hiểu – giải thích) ba sản phẩm ManageEngine đang chạy thực tế tại Phòng System: OpManager (giám sát mạng/máy chủ), Endpoint Central 11 (UEM, 552 máy) và ServiceDesk Plus (ITSM, ~4.000 request mở). Học hands-on trực tiếp trên console production nhưng chỉ thao tác quan sát (read-only).")));
b.push(h2("1.1. Mục tiêu chính"));
b.push(bullet("Nắm kiến trúc tổng thể và luồng dữ liệu của cả 3 sản phẩm, hiểu vai trò từng module trên console."));
b.push(bullet("Tự giải thích được 3 cơ chế cốt lõi: Discovery/Credentials (OpManager), Threshold → Alarm, và vòng đời ticket theo ITIL (ServiceDesk Plus)."));
b.push(bullet("Ghi lại toàn bộ ghi chú thực hành vào trang wiki [[ManageEngine]] làm tài sản tri thức cho Phòng System."));
b.push(h2("1.2. Tiêu chí thành công (KPI)"));
b.push(table([3400, 3560, 2400],
  ["Chỉ số", "Ngưỡng đạt", "Cách đo"],
  [
    ["Hoàn thành checklist quan sát", "100% (30/30 mục)", "Đếm mục tick trong kế hoạch"],
    ["Ghi chú module vào wiki", "≥ 1 note / module chính (≥ 28 module)", "Số mục cập nhật ở [[ManageEngine]]"],
    ["Giải thích 3 cơ chế cốt lõi", "Trình bày trôi chảy không cần tài liệu", "Tự kiểm / hỏi đáp cuối tuần 2"],
    ["Kịch bản end-to-end", "Mô tả được 1 luồng liên sản phẩm", "Review ngày cuối"],
    ["An toàn production", "0 thay đổi cấu hình ngoài máy/nhóm test", "Rà log thao tác"],
  ]));

// 2. Phạm vi
b.push(h1("Phạm vi", "2."));
b.push(h2("2.1. Trong phạm vi"));
b.push(bullet("OpManager: 12 module chính — Dashboard, Inventory, Network, Servers, Virtualization, Storage, Alarms, Maps, Applications, Workflow, Settings, Reports; mô hình Remote Probe → Central."));
b.push(bullet("Endpoint Central 11: Home/Dashboards, Inventory, Configurations, Threats & Patches, Software/OS Deployment, MDM, Tools, Reports, Admin (RBAC/Scope)."));
b.push(bullet("ServiceDesk Plus: Requests, Problems, Changes (CAB), Assets, CMDB, Solutions (KB), Reports, Projects, Releases."));
b.push(bullet("Ghi chú và tổng hợp tri thức vào wiki [[ManageEngine]]."));
b.push(h2("2.2. Ngoài phạm vi"));
b.push(bullet("Thay đổi cấu hình production: đẩy patch/config/software diện rộng, sửa credential, chỉnh threshold thật (chỉ quan sát; nếu cần thử thì làm trên máy/nhóm test riêng)."));
b.push(bullet("Cấu hình tích hợp thật giữa 3 sản phẩm (auto-ticket, remote từ ticket) — chỉ tìm hiểu khái niệm, chưa triển khai."));
b.push(bullet("Cài đặt/nâng cấp hạ tầng máy chủ ManageEngine, xử lý sự cố production ngoài mục đích học."));
b.push(callout("danger", [
  "Cảnh báo an toàn: console đang mở là môi trường sản xuất thật (552 máy Endpoint, ~4.000 ticket).",
  "Toàn bộ hoạt động học mặc định read-only. Mọi thao tác thử nghiệm chỉ thực hiện trên một máy/nhóm test đã tách riêng và được xác nhận trước.",
]));

// 3. Giai đoạn & cột mốc
b.push(h1("Các giai đoạn & cột mốc", "3."));
b.push(body(txt("Kế hoạch chia 3 giai đoạn theo sản phẩm, trải trên 10 ngày làm việc (T2–T6). Mỗi giai đoạn khép lại bằng ghi chú vào [[ManageEngine]].")));

b.push(h2("3.1. Bảng cột mốc tổng"));
b.push(table([1180, 3050, 1180, 1180, 2770],
  ["Ngày", "Việc chính", "Bắt đầu", "Kết thúc", "Đầu ra (deliverable)"],
  [
    ["Ngày 1", "OpManager GĐ1–2: Dashboard + Discovery/Credentials/Inventory", "22/07", "23/07", "Note kiến trúc + sơ đồ Probe→Central"],
    ["Ngày 3", "OpManager GĐ3–4: Monitoring/Threshold + Alarms", "24/07", "24/07", "Note cơ chế Threshold→Alarm"],
    ["Ngày 4", "OpManager GĐ5: Workflow, Maps, Reports, Add-ons", "27/07", "27/07", "Checklist OpManager 100%"],
    ["Ngày 5", "Endpoint Central GĐ1–2: Nền tảng + Inventory", "28/07", "28/07", "Note Server/Agent + license compliance"],
    ["Ngày 6", "Endpoint Central GĐ3–4: Configurations + Threats & Patches", "29/07", "29/07", "Note quy trình APD (scan→deploy)"],
    ["Ngày 7", "Endpoint Central GĐ5–6: Deployment + MDM/Tools/Admin", "30/07", "30/07", "Checklist Endpoint Central 100%"],
    ["Ngày 8", "ServiceDesk Plus GĐ1–2: Nền tảng + Request Management", "31/07", "31/07", "Note vòng đời ticket ITIL"],
    ["Ngày 9", "ServiceDesk Plus GĐ3–4: Problem/Change + Assets/CMDB/KB", "03/08", "03/08", "Note CAB + cấu trúc KB"],
    ["Ngày 10", "SDP GĐ5 + Review end-to-end", "04/08", "04/08", "Kịch bản liên sản phẩm + tự đánh giá KPI"],
  ]));

b.push(h2("3.2. Giai đoạn 1 — OpManager (Ngày 1–4)"));
b.push(h3("Trọng tâm"));
b.push(bullet("Discovery & Credentials (SNMP/WMI/SSH/CLI) là gốc rễ thu thập dữ liệu — nguyên nhân số một gây lỗi 'Data Collection Manager'."));
b.push(bullet("Cơ chế Threshold / Adaptive Threshold quyết định khi nào một chỉ số thành cảnh báo Attention/Trouble/Critical."));
b.push(bullet("Alarms: đọc Active Alarms, phân biệt mức độ, Acknowledge/Clear; hiểu mô hình Remote Probe → Central của hệ thống."));
b.push(h3("Checklist quan sát"));
b.push(check("Dashboard: đọc Business View, HeatMap, Infrastructure Snapshot; chuyển giữa các dashboard con."));
b.push(check("Settings > Discovery: các cách thêm thiết bị + xem cấu hình Credentials."));
b.push(check("Inventory: lọc/tìm/nhóm thiết bị; hiểu cách tạo Groups theo vị trí/loại/phòng ban."));
b.push(check("Settings > Monitoring: Performance Monitors, Device Template, Interface Template."));
b.push(check("Alarms + Alarm Rules/Escalation/Suppression + Notification Profiles."));
b.push(check("Workflow, Maps/Business Views, Reports; Add-ons (NetFlow/NCM/Firewall/OpUtils)."));

b.push(h2("3.3. Giai đoạn 2 — Endpoint Central (Ngày 5–7)"));
b.push(h3("Trọng tâm"));
b.push(bullet("Kiến trúc Server ↔ Agent; đọc số liệu Managed computers (552), Configuration Summary, phân bố OS."));
b.push(bullet("Threats & Patches là phần bảo mật quan trọng nhất: quy trình scan → Automate Patch Deployment (APD) → kiểm thử → triển khai theo lịch → xử lý declining/rollback."));
b.push(bullet("Configurations: đọc trạng thái Executed/Ready/In Progress/Failed và cách xử lý cấu hình lỗi."));
b.push(h3("Checklist quan sát"));
b.push(check("Home: 3 dashboard Summary / Security / Zia's Analysis."));
b.push(check("Inventory: hardware/software/license (16.387 phần mềm; In/Over/Under-Licensed); Prohibited Software."));
b.push(check("Configurations & Collections: đọc trạng thái thực thi, xử lý Failed."));
b.push(check("Threats & Patches: quy trình APD + Vulnerability Management + EDR."));
b.push(check("Software Deployment & OS Deployment: package, template, lịch cài."));
b.push(check("MDM, Tools (Remote Control/Wake on LAN), Reports, Admin (RBAC/Scope/domains)."));

b.push(h2("3.4. Giai đoạn 3 — ServiceDesk Plus + Review (Ngày 8–10)"));
b.push(h3("Trọng tâm"));
b.push(bullet("Request Management là trái tim: vòng đời ticket (tạo → phân loại → gán → trạng thái → Due By/SLA → đóng); Incident vs Service Request theo ITIL."));
b.push(bullet("Problem (root cause) & Change (kiểm soát thay đổi qua CAB); Assets/CMDB và Solutions (KB) vòng đời Draft→Review→Published→Expired."));
b.push(bullet("Ngày cuối: dựng 1 kịch bản end-to-end mô tả luồng liên sản phẩm và tự đánh giá KPI."));
b.push(h3("Checklist quan sát"));
b.push(check("Home 'My View' + 11 module trên thanh điều hướng."));
b.push(check("Requests: các view (Open/My tasks), list vs kanban, trường thông tin 1 ticket."));
b.push(check("Problems & Changes (quy trình CAB)."));
b.push(check("Assets, CMDB, Solutions (KB) — cấu trúc Topics phân cấp, mức Public/Private."));
b.push(check("Reports (SLA/volume/thời gian xử lý), Projects, Releases."));
b.push(check("Dựng kịch bản end-to-end: nhân viên mới → cấp laptop + phần mềm → lỗi mạng tại chỗ ngồi."));

// 4. Phân công & nguồn lực
b.push(h1("Phân công & nguồn lực", "4."));
b.push(table([2600, 2200, 3560, 1000],
  ["Vai trò", "Người", "Trách nhiệm", "% thời gian"],
  [
    ["Người học / thực thi", "Khánh Bùi", "Thực hiện toàn bộ checklist, ghi chú vào wiki, tự đánh giá KPI", "~30%/ngày"],
    ["Người phê duyệt", "Trưởng phòng System", "Duyệt kế hoạch, xác nhận quyền truy cập console", "—"],
    ["Hỗ trợ chuyên môn", "Admin ManageEngine hiện tại", "Giải đáp khi vướng, xác nhận máy/nhóm test", "Khi cần"],
  ]));
b.push(h2("4.1. Nguồn lực & công cụ"));
b.push(bullet("Quyền truy cập read-only 3 console: OpManager, Endpoint Central 11, ServiceDesk Plus."));
b.push(bullet("Tài nguyên chính thức: nút Getting Started / Training Videos trên console; Help Documentation (manageengine.com), YouTube ManageEngine, User Community."));
b.push(bullet("Trang wiki [[ManageEngine]] để ghi chú; ~1,5–2 giờ học tập trung/ngày."));
b.push(body([txt("Ngân sách: ", { bold: true }), txt("không phát sinh chi phí — dùng license và hạ tầng ManageEngine sẵn có của Phòng System.")]));

// 5. Phụ thuộc & giả định
b.push(h1("Phụ thuộc & giả định", "5."));
b.push(h2("5.1. Phụ thuộc"));
b.push(bullet("Được cấp tài khoản/quyền xem trên cả 3 console trước Ngày 1 (22/07)."));
b.push(bullet("Có sẵn máy/nhóm test tách riêng nếu muốn thao tác thử (Endpoint Central, OpManager)."));
b.push(h2("5.2. Giả định"));
b.push(bullet("Hệ thống production hoạt động ổn định, dữ liệu đủ phong phú để học trong suốt 2 tuần."));
b.push(bullet("Khánh dành được ~1,5–2 giờ/ngày làm việc, không bị cắt bởi sự cố ưu tiên cao."));
b.push(bullet("Không có thay đổi lớn về phiên bản/hạ tầng ManageEngine trong kỳ học."));

// 6. Rủi ro
b.push(h1("Rủi ro & dự phòng", "6."));
b.push(table([2500, 1150, 1150, 3160, 1400],
  ["Rủi ro", "Khả năng", "Ảnh hưởng", "Phòng ngừa / dự phòng", "Owner"],
  [
    ["Vô tình thay đổi cấu hình production", "Thấp", "Cao", "Mặc định read-only; chỉ thử trên máy/nhóm test; xác nhận với admin trước", "Khánh"],
    ["Chưa được cấp quyền đúng hạn", "TB", "Cao", "Gửi yêu cầu quyền trước 22/07; leo thang Trưởng phòng", "Trưởng phòng"],
    ["Bị cuốn vào việc ưu tiên khác, trễ tiến độ", "Cao", "TB", "Cố định khung giờ học; dồn phần trễ vào cuối tuần; giãn mốc trong biên độ 2 ngày", "Khánh"],
    ["Kẹt kỹ thuật ở 1 module (vd Credentials)", "TB", "TB", "Ghi câu hỏi, hỏi admin/Community; không chặn cả giai đoạn", "Khánh"],
  ]));

// 7. Theo dõi & báo cáo
b.push(h1("Theo dõi & báo cáo", "7."));
b.push(bullet([txt("Nhịp review: ", { bold: true }), txt("tự kiểm cuối mỗi ngày (tick checklist) + 2 mốc chốt tuần (cuối T6: 24/07 và 31/07).")]));
b.push(bullet([txt("Hình thức: ", { bold: true }), txt("cập nhật trạng thái trong trang wiki [[ManageEngine]] và mục 'Cuối ngày' của daily note.")]));
b.push(bullet([txt("Người nhận báo cáo: ", { bold: true }), txt("Trưởng phòng System (tóm tắt tiến độ cuối 2 tuần).")]));
b.push(h2("7.1. Quy ước trạng thái"));
b.push(new Paragraph({ spacing: { after: 120, line: 276 }, children: [
  status("Đạt"), txt(" đúng tiến độ / hoàn thành    "),
  status("Theo dõi"), txt(" cận hạn hoặc còn dang dở    "),
  status("Trễ"), txt(" quá hạn, cần giãn mốc"),
]}));

// 8. DoD
b.push(h1("Tiêu chí hoàn thành (Definition of Done)", "8."));
b.push(check("Hoàn thành 100% checklist quan sát của cả 3 sản phẩm (Ngày 4, 7, 10)."));
b.push(check("Trang wiki [[ManageEngine]] có ghi chú cho mọi module chính (≥ 28 module)."));
b.push(check("Giải thích trôi chảy 3 cơ chế cốt lõi: Discovery/Credentials, Threshold→Alarm, vòng đời ticket ITIL."));
b.push(check("Có 1 kịch bản end-to-end mô tả luồng liên sản phẩm."));
b.push(check("Không có thao tác thay đổi cấu hình production nào ngoài máy/nhóm test."));
b.push(check("Bản tóm tắt tiến độ gửi Trưởng phòng System."));

// 9. Lịch sử sửa đổi
b.push(h1("Lịch sử sửa đổi", "9."));
b.push(table([1400, 1600, 2760, 3600],
  ["Phiên bản", "Ngày", "Người sửa", "Nội dung thay đổi"],
  [
    ["1.0", "22/07/2026", "Khánh Bùi", "Khởi tạo kế hoạch tự học ManageEngine 2 tuần"],
  ]));

// ---- assemble ----
const doc = new Document({
  creator: "Khánh Bùi — Phòng System, FPT Corporation",
  title: "Kế hoạch tự học ManageEngine",
  description: DOC_ID,
  numbering: { config: [{ reference: "bl", levels: [
    { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { run: { color: ORANGE }, paragraph: { indent: { left: 460, hanging: 260 } } } },
    { level: 1, format: LevelFormat.BULLET, text: "–", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 900, hanging: 260 } } } },
  ] }] },
  styles: { default: { document: { run: { font: FONT, size: 22, color: CHARCOAL } } } },
  sections: [
    { properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1300, left: 1440, right: 1440 } } },
      children: cover },
    { properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1700, bottom: 1300, left: 1440, right: 1440 } } },
      headers: { default: header }, footers: { default: footer },
      children: b },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  const out = "/Users/buiduckhanh/Documents/Claude-Cowork/Claude-Cowork/05_Skills/claude-obsidian/outputs/Ke-hoach-tu-hoc-ManageEngine.docx";
  fs.writeFileSync(out, buf);
  console.log("WROTE " + out + " (" + buf.length + " bytes)");
});

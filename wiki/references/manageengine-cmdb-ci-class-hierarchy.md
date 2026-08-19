---
type: reference
title: "ManageEngine CMDB — CI Class Hierarchy (đầy đủ)"
created: 2026-08-18
updated: 2026-08-18
tags:
  - reference
  - manageengine
  - cmdb
  - ci-type
  - ci-class
  - fpt-ops
status: developing
related:
  - "[[ManageEngine]]"
  - "[[servicedesk-cmdb-ci-types]]"
  - "[[server-naming-convention]]"
  - "[[index]]"
---

# ManageEngine CMDB — CI Class Hierarchy (đầy đủ)

Cây phân cấp **toàn bộ CI class** trong CMDB ManageEngine (ServiceDesk Plus). Trang [[servicedesk-cmdb-ci-types]] đi sâu riêng nhánh `Computer` + cấu trúc bản ghi CI qua API; trang này liệt kê **tất cả class gốc** để tra cứu nhanh khi phân loại / ghi CI.

Nơi xem và tạo/sửa: **Admin ⚙️ → Customization → CMDB → CI Types** (`itdesk.fpt.com/app#/admin/ci-types/`).

## Cây phân cấp CI class

```
CMDB
├─ Application
│   ├─ Apache Instance
│   ├─ Database Instance
│   │   ├─ DB2 Instance
│   │   ├─ MSSQL Instance
│   │   ├─ MYSQL Instance
│   │   ├─ ORACLE Instance
│   │   └─ SYBASE Instance
│   └─ IIS Instance
├─ Application Servers
│   ├─ APM Insight Application
│   ├─ APM Insight Instance
│   └─ Tomcat Server
├─ Cluster
├─ Computer                          ← chi tiết ở [[servicedesk-cmdb-ci-types]]
│   ├─ computer device
│   ├─ Server
│   │   ├─ File Server
│   │   ├─ IBM Mainframe
│   │   ├─ UNIX Server
│   │   ├─ AIX Server
│   │   ├─ HPUX Server
│   │   ├─ LINUX Server
│   │   ├─ MAC Server
│   │   ├─ Solaris Server
│   │   └─ Windows Server
│   └─ Workstation
│       ├─ IBM Workstation
│       ├─ UNIX Workstation
│       ├─ AIX Workstation
│       ├─ HPUX Workstation
│       ├─ LINUX Workstation
│       ├─ MAC Workstation
│       ├─ Solaris Workstation
│       └─ Windows Workstation
├─ Data Center
├─ Database Servers
│   ├─ MS SQL DB Server
│   ├─ Oracle RAC DB Server
│   ├─ Oracle DB Server
│   └─ PostgreSQL DB Server
├─ Department
├─ Document
├─ Environment
├─ MerakiController
├─ Monitor Group
│   ├─ Sub-Group
│   ├─ Web Application Group
│   ├─ Application Server Group
│   ├─ Database Group
│   ├─ Edge Devices Group
│   ├─ End User Transaction (URL) Group
│   ├─ Network Devices Group
│   ├─ Servers Group
│   └─ Web Server Group
├─ Network Gear
│   ├─ Access Point
│   ├─ Firewall
│   ├─ Router
│   └─ Switch
├─ Networks
│   └─ Network
├─ People
├─ Rack
├─ Service
│   ├─ Business Service
│   └─ IT Service
├─ Services
│   └─ Service Monitoring
├─ Storage Device
├─ Support Group
├─ Systems
├─ Team
├─ Unknown
├─ Virtualization
│   ├─ Docker
│   └─ Docker Container
├─ Web Server Services
│   ├─ HTTP(s) URLs
│   ├─ IIS Server
│   ├─ Nginx
│   ├─ SSL TLS Certificate Monitor
│   ├─ Website Content Monitor
│   └─ Website Content Monitor (Webpage Content Monitor)
└─ Wireless
```

## Ghi chú tra cứu nhanh

- **Class gốc (top-level):** Application, Application Servers, Cluster, Computer, Data Center, Database Servers, Department, Document, Environment, MerakiController, Monitor Group, Network Gear, Networks, People, Rack, Service, Services, Storage Device, Support Group, Systems, Team, Unknown, Virtualization, Web Server Services, Wireless.
- **Server vật lý / VM** nằm dưới `Computer → Server` (theo OS: LINUX/Windows/UNIX/AIX/HPUX/MAC/Solaris + File Server, IBM Mainframe). Máy người dùng dưới `Computer → Workstation`.
- **`computer device`** là CI Type con trực tiếp của `Computer` — đây là object bọc bản ghi khi ghi CI qua API (xem JSON mẫu ở [[servicedesk-cmdb-ci-types]]).
- **Hệ thống nghiệp vụ** khai báo qua class `Systems` (dùng khi gán server ↔ hệ thống, quan hệ CI↔CI).
- **DB:** phân biệt `Application → Database Instance` (instance chạy trên host) vs `Database Servers` (server DB độc lập: MS SQL / Oracle / Oracle RAC / PostgreSQL).
- **Ảo hóa** chỉ có `Docker` / `Docker Container` dưới `Virtualization`.

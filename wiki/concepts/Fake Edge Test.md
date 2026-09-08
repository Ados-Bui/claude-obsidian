---
type: concept
address: c-000009
title: "Fake Edge Test"
complexity: basic
domain: agents
aliases:
  - "Sequence vs Dependency"
  - "Kiểm tra cạnh giả"
created: 2026-08-28
updated: 2026-08-28
tags:
  - concept
  - agents
  - graphs
status: developing
related:
  - "[[Diamond Pattern]]"
  - "[[Node Contract]]"
  - "[[agents-loops-graphs]]"
  - "[[concepts/_index]]"
sources:
  - "[[agents-loops-graphs]]"
---

# Fake Edge Test

Graph trong công việc AI không phải biểu đồ. Nó là bản đồ những việc cần làm và
việc nào phụ thuộc việc nào. Hai thành phần: **node** là một đơn vị công việc
(xem [[Node Contract]]), **edge** là một dependency.

Edge nối hai node khi node sau **thực sự cần thứ node trước tạo ra**, không phải
khi node sau tình cờ đứng sau. Phân biệt này quan trọng hơn vẻ ngoài của nó.

---

## Sequence khác Dependency

- **Sequence** là thứ tự bạn gõ ra. Bạn phát minh ra nó.
- **Dependency** là khi một task thực sự không khởi động được nếu thiếu thứ task
  trước sinh ra. Dependency có sẵn từ trước; graph chỉ làm nó hiện hình.

Phần lớn workflow có cả hai, và phần lớn người không tách chúng.

---

## Thủ tục 5 phút

Chạy trên bất kỳ workflow nào bạn đang dùng:

1. Viết mỗi bước thành một ô.
2. Vẽ mũi tên giữa từng cặp liên tiếp.
3. Với **mỗi** mũi tên, hỏi đúng một câu: *dữ liệu bước này sinh ra có thực sự
   chảy vào bước kế không?*
   - Có → giữ mũi tên. Đó là dependency thật.
   - Không → **xóa mũi tên**. Hai bước đó không liên quan gì nhau và chạy đồng
     thời được.
4. Đọc kết quả: mọi node không có mũi tên vào đều khởi động được ngay. Mọi node
   không có mũi tên ra đều là output cuối.

Gần như workflow nào cũng lộ ra hai tới ba cạnh giả. Mỗi cạnh giả là thời gian
bạn cho không: task nằm xếp hàng chờ công việc mà nó chưa bao giờ cần.

---

## Vì sao test này đáng chạy trước tiên

Nó không đòi hạ tầng, không tốn token, làm bằng giấy được. Và nó là bước bắt buộc
trước khi dựng [[Diamond Pattern]]: bạn không biết cái gì song song hóa được cho
tới khi biết cạnh nào là thật.

Câu hỏi ở bước 3 cũng chính là câu hỏi mà [[Node Contract]] trả lời chính xác
hơn. Nếu node A có `OUT` mà node B không đọc field nào trong đó, cạnh A→B là
cạnh giả. Contract biến câu hỏi phán đoán thành câu hỏi kiểm tra được.

---

## Bẫy

Cạnh giả phổ biến nhất không phải do nhầm mà do **tài nguyên dùng chung ẩn**:
hai node trông độc lập nhưng cùng ghi vào một file, cùng gọi một API có rate
limit, cùng tranh một lock. Xóa cạnh giữa chúng thì đúng về mặt dữ liệu nhưng sai
về mặt thực thi. Kiểm tra tài nguyên dùng chung trước khi tuyên bố hai node độc
lập.

---

## Liên hệ

- [[Diamond Pattern]] — hình xuất hiện sau khi xóa xong cạnh giả
- [[Node Contract]] — biến câu hỏi ở bước 3 thành kiểm tra máy làm được
- Nguồn: [[agents-loops-graphs]]

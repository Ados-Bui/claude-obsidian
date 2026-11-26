# Thiết kế bộ test chấm, đề A

> Olympic Tin học sinh viên 2026 cấp trường, khối Chuyên tin · Người soạn: Khánh Bùi · Ngày: 2026-10-07 · Tài liệu dành cho ban ra đề, không phát cho thí sinh

## 1. Tóm tắt

Bốn bài của đề A đã có bộ test chấm theo từng test: mỗi bài 50 test, mỗi test 2 điểm, tổng 200 test. Mỗi bài sinh lại được bằng một lệnh và cho ra file nén giống hệt nhau ở hai lần chạy. Bộ test được thử với 43 lời giải, gồm lời giải chuẩn, lời giải cho từng subtask và 21 lời giải sai có chủ đích. Cả 43 nhận đúng số điểm đã dự kiến.

Việc thử cho thấy giới hạn 1 giây không đủ cho bài 4. Trên TASOJ, cùng một test của bài 4, lời giải chuẩn chạy ba lần cho ba kết quả: quá 1 giây, 0,456 giây và 1,063 giây. Giới hạn bài 4 đã được nâng lên 2 giây ngày 2026-10-07. Ba bài còn lại giữ 1 giây, lời giải chuẩn dùng nhiều nhất 0,35 giây.

## 2. Bối cảnh và mục tiêu

Cách chấm: mỗi subtask có một danh sách test riêng, điểm của subtask chia đều cho các test đó, chương trình đúng test nào nhận điểm test đó. Điểm mỗi test là số nguyên. TASOJ nhận tối đa 100 test mỗi bài.

Bộ test phải làm được ba việc:

1. Lời giải đúng và đủ nhanh nhận trọn 100 điểm.
2. Lời giải của một subtask thấp lấy trọn điểm subtask đó và không quá 25% điểm của mỗi subtask cao hơn.
3. Mỗi lỗi ghi trong mục "Lỗi thí sinh hay mắc" của đáp án làm mất ít nhất 20% điểm ở mỗi subtask mà lỗi đó có thể lộ ra.

Vì chấm từng test, lời giải sai vẫn giữ điểm ở những test nó làm đúng. Mục tiêu 3 vì vậy đo bằng số điểm mất, không phải bằng việc mất trắng subtask.

## 3. Số liệu

### 3.1. Quy mô bộ test

| Bài | Điểm subtask | Số test | Điểm mỗi test | Tổng test | File nén | Giới hạn 10 MB |
|:-:|:--|:--|:--|:-:|:-:|:-:|
| 1. Phòng máy | 20 / 40 / 40 | 10 / 20 / 20 | 2 / 2 / 2 | 50 | 6,83 MB | Đạt |
| 2. Lò bánh | 24 / 26 / 50 | 12 / 13 / 25 | 2 / 2 / 2 | 50 | 4,37 MB | Đạt |
| 3. Cầu thang đá | 20 / 20 / 20 / 40 | 10 / 10 / 10 / 20 | 2 / 2 / 2 / 2 | 50 | 0,08 MB | Đạt |
| 4. Tuyến huyết mạch | 30 / 20 / 50 | 15 / 10 / 25 | 2 / 2 / 2 | 50 | 9,40 MB | Đạt, sát ngưỡng |

Mỗi test thuộc đúng một subtask: subtask có số thứ tự nhỏ nhất mà test thỏa ràng buộc. Việc này do một chương trình kiểm tra input độc lập quyết định, không do người viết test khai tay. Bộ công cụ sinh test từ chối mọi bài có điểm mỗi test không nguyên, tổng điểm khác 100 hoặc quá 100 test.

Để mỗi test đúng 2 điểm, điểm subtask của bài 2 đổi từ 25 / 25 / 50 thành 24 / 26 / 50 (25 điểm không chia hết cho 2). Đề và đáp án đã sửa theo.

### 3.2. Độ tin cậy của đáp án

| Bài | Khớp lời giải đối chiếu | Khớp lời giải duyệt (test nhỏ) | Ví dụ trong đề | Đối chiếu ngẫu nhiên cũ |
|:-:|:-:|:-:|:-:|:-:|
| 1 | 50/50 | 30/30 | 2/2 | 2004/2004 |
| 2 | 50/50 | 12/12 | 2/2 | 2004/2004 |
| 3 | 50/50 | 10/10 | 2/2 | 2006/2006 |
| 4 | 50/50 | 7/7 | 3/3 | 3004/3004 |

Lời giải đối chiếu của mỗi bài dùng một thuật toán khác lời giải chuẩn: cây phân đoạn (bài 1), tìm kiếm nhị phân lồng theo số bánh (bài 2), quy hoạch động đẩy tới (bài 3), đếm số đường đi ngắn nhất theo ba modulo (bài 4).

### 3.3. Thời gian và bộ nhớ của lời giải chuẩn

Thời gian CPU trên máy cá nhân ở test chậm nhất. Cột quy đổi nhân 7.

| Bài | Máy cá nhân | Quy ra TASOJ | Giới hạn trong đề | Bộ nhớ | Đánh giá |
|:-:|:-:|:-:|:-:|:-:|:--|
| 1 | 0,06 giây | 0,42 giây | 1 giây | 12 MB | Đạt |
| 2 | 0,05 giây | 0,35 giây | 1 giây | 12 MB | Đạt |
| 3 | 0,06 tới 0,10 giây | 0,42 tới 0,70 giây | 1 giây | 51 MB | Theo dõi: có lần đo vượt nửa giới hạn |
| 4 | 0,24 giây | 1,68 giây | 1 giây | 30 MB | Không đạt: vượt giới hạn |

### 3.4. Điểm của từng lời giải

Số trong ô là điểm nhận được ở từng subtask, khớp với dự kiến ở cả 43 dòng. Lời giải bị tính quá giờ khi chạy hơn 2 giây trên máy cá nhân, tương đương hơn 10 giây trên máy chấm.

**Bài 1. Phòng máy**

| Lời giải | S1 (20) | S2 (40) | S3 (40) | Tổng |
|:--|:-:|:-:|:-:|:-:|
| Chuẩn, hai hàng đợi ưu tiên | 20 | 40 | 40 | 100 |
| Đối chiếu, cây phân đoạn | 20 | 40 | 40 | 100 |
| Quét máy, gặp máy rảnh thì dừng | 20 | 40 | 10 | 70 |
| Mỗi sinh viên quét cả M máy | 20 | 40 | 4 | 64 |
| Một `set`, duyệt tuyến tính các máy rảnh | 20 | 40 | 4 | 64 |
| Chỉ xử lý một máy | 20 | 0 | 2 | 22 |
| Máy trả đúng phút tới chưa coi là rảnh | 20 | 32 | 34 | 86 |
| Máy rảnh lấy theo thứ tự trả | 20 | 28 | 34 | 82 |
| Tổng thời gian chờ kiểu `int` | 8 | 32 | 30 | 70 |
| Hòa khi chờ: lấy máy số hiệu lớn nhất | 20 | 30 | 12 | 62 |
| Hòa số lượt: in số hiệu lớn nhất | 20 | 16 | 24 | 60 |
| Chuyển hết máy trả cùng phút sang rảnh | 20 | 22 | 12 | 54 |

**Bài 2. Lò bánh**

| Lời giải | S1 (24) | S2 (26) | S3 (50) | Tổng |
|:--|:-:|:-:|:-:|:-:|
| Chuẩn, nhị phân với công thức chu kỳ | 24 | 26 | 50 | 100 |
| Đối chiếu, nhị phân lồng | 24 | 26 | 50 | 100 |
| Mô phỏng từng chiếc bánh | 24 | 0 | 0 | 24 |
| Nhị phân, bỏ qua quãng nghỉ | 6 | 26 | 6 | 38 |
| Cận trên cố định 10^18 | 24 | 26 | 36 | 86 |
| Cộng dồn không chặn, tràn 64 bit | 20 | 18 | 40 | 78 |
| Tính chu kỳ bằng `double` | 24 | 20 | 32 | 76 |
| Quên `min` với b | 14 | 26 | 24 | 64 |
| Tích a·b tràn 32 bit | 16 | 14 | 34 | 64 |
| Tính quãng nghỉ sau chiếc cuối | 10 | 26 | 14 | 50 |

**Bài 3. Cầu thang đá**

| Lời giải | S1 (20) | S2 (20) | S3 (20) | S4 (40) | Tổng |
|:--|:-:|:-:|:-:|:-:|:-:|
| Chuẩn, O(N·K), bảng tam giác | 20 | 20 | 20 | 40 | 100 |
| Đối chiếu, quy hoạch động đẩy tới | 20 | 20 | 20 | 40 | 100 |
| O(N·K) với bảng `long long` 5001 × 5001 (195 MB) | 20 | 20 | 20 | 40 | 100 |
| Ba vòng lặp, O(N·K²) | 20 | 20 | 20 | 8 | 68 |
| Quay lui | 20 | 2 | 4 | 2 | 28 |
| Coi bậc vỡ là không được bước qua | 12 | 12 | 10 | 10 | 44 |
| Hiệu modulo âm không cộng lại | 20 | 8 | 10 | 2 | 40 |
| Chỉ lấy dư ở kết quả cuối | 20 | 4 | 6 | 2 | 32 |
| Khởi tạo sai bậc 0 | 4 | 2 | 4 | 0 | 10 |

**Bài 4. Tuyến huyết mạch** (thử với giới hạn 2 giây)

| Lời giải | S1 (30) | S2 (20) | S3 (50) | Tổng |
|:--|:-:|:-:|:-:|:-:|
| Chuẩn, Dijkstra hai đầu và tìm cầu | 30 | 20 | 50 | 100 |
| Đối chiếu, đếm đường theo ba modulo | 30 | 20 | 50 | 100 |
| Dijkstra không bỏ mục cũ trong hàng đợi | 30 | 20 | 48 | 98 |
| SPFA thay cho Dijkstra | 30 | 20 | 44 | 94 |
| Bỏ từng tuyến rồi Dijkstra lại | 30 | 0 | 0 | 30 |
| Lần ngược một đường đi ngắn nhất | 10 | 20 | 0 | 30 |
| Tìm cầu, bỏ cạnh ngược theo đỉnh cha | 22 | 20 | 34 | 76 |
| Khoảng cách kiểu `int` | 24 | 6 | 40 | 70 |
| Đếm đường bằng số 64 bit không lấy dư | 24 | 20 | 26 | 70 |
| Tìm cầu trên đồ thị gốc | 16 | 2 | 30 | 48 |
| Bỏ từng tuyến rồi Bellman-Ford | 26 | 0 | 0 | 26 |
| Chỉ kiểm tra một chiều của tuyến | 10 | 4 | 2 | 16 |

## 4. Phân tích

**Quan sát.**

- Mục tiêu 2 đạt ở cả bốn bài. Lời giải subtask thấp lấy nhiều nhất 25% điểm subtask cao hơn (bài 1, lời giải quét có dừng sớm lấy 10/40 ở subtask 3). Các trường hợp còn lại từ 0 tới 20%.
- Mục tiêu 3 không đạt ở ba chỗ. Bài 1 subtask 3: lỗi "máy trả đúng phút tới" và lỗi "máy rảnh lấy theo thứ tự trả" mỗi lỗi chỉ mất 6/40 (15%). Bài 4 subtask 3: Dijkstra không bỏ mục cũ chỉ mất 2/50 (4%) và SPFA mất 6/50 (12%), vì chỉ một tới ba test đủ sức ép chúng quá giờ.
- Bài 4: lời giải chuẩn chậm nhất ở test có một đường ngắn nhất gồm 99999 tuyến kèm 10^5 tuyến tạo các đường dài hơn đúng 1. Lần đo trước khi có bộ test chấm ghi nhận 0,07 giây. Test này chậm hơn 3,4 lần.
- Bài 4, subtask 1: lời giải đúng theo đáp án (bỏ từng tuyến rồi chạy lại Dijkstra) mất 0,27 giây ở N = 1000, M = 2000, quy ra máy chấm khoảng 1,9 giây.
- Bài 4: ba lời giải chậm vẫn quá giờ ở cùng các test khi thử lại với giới hạn 3 giây.
- Bài 3: bảng `long long` 5001 × 5001 dùng 195 MB và được 100 điểm. Đáp án cũ ghi lời giải này vượt giới hạn bộ nhớ.
- Bài 2: lời giải dùng `double` được trọn subtask 1 vì mọi giá trị ở đó dưới 2^53.

**Diễn giải.**

- Giới hạn 1 giây của bài 4 sẽ làm lời giải chuẩn và lời giải subtask 1 hợp lệ bị quá giờ. Đây là lỗi của đề, không phải của bộ test.
- Chấm từng test nhẹ tay với lỗi hòa ở bài 1 và với SPFA ở bài 4: thí sinh mắc các lỗi này vẫn được 82 tới 98 điểm. Nếu ban ra đề muốn phạt nặng hơn thì phải tăng tỉ trọng test bẫy, đổi lại là lời giải đúng nhưng chậm một chút cũng dễ mất điểm hơn.
- Câu về bộ nhớ trong đáp án bài 3 sai với thực tế đo, nên đã được sửa trong bản nguồn của đáp án.

## 5. Rủi ro và vấn đề

| Vấn đề | Mức độ | Ảnh hưởng | Hướng xử lý | Phụ trách |
|---|:-:|---|---|---|
| Thời gian trên máy chấm dao động hơn hai lần giữa các lần chấm | Cao | Bài 4 ở 2 giây có thể vẫn quá giờ khi máy chấm tải nặng | Cân nhắc 3 giây cho bài 4, nộp lại lời giải chuẩn vài lần trước ngày thi | Ban ra đề, Khánh |
| File nén bài 4 là 9,40 MB | Trung bình | Thêm một test lớn là vượt 10 MB | Không thêm test lớn | Khánh |
| SPFA và Dijkstra không bỏ mục cũ gần như không bị phạt ở bài 4 | Trung bình | Được 94 tới 98 điểm | Chấp nhận, hoặc thay bớt test cỡ vừa bằng test giết hai lời giải này | Ban ra đề |
| Hai lỗi hòa ở bài 1 chỉ mất 15% điểm subtask 3 | Thấp | Được 82 tới 86 điểm | Chấp nhận | Ban ra đề |
| Lời giải đếm đường theo một modulo lớn có xác suất sai nhỏ | Thấp | Bộ test không cố ý chặn, đúng chủ trương của đáp án | Không xử lý | Ban ra đề |

## 6. Đề xuất

1. **Nâng bài 4 từ 2 giây lên 3 giây.** Lý do: cùng một test, lời giải chuẩn có lần 0,456 giây, có lần 1,063 giây, tức ở 2 giây chỉ còn dư chưa tới hai lần. Các lời giải chậm vẫn bị chặn ở 3 giây. Người quyết định: ban ra đề. Thời hạn: trước khi in đề.
2. **Giữ 1 giây cho bài 1, 2, 3.** Lời giải chuẩn trên TASOJ dùng nhiều nhất 0,220, 0,352 và 0,346 giây qua hai lần nộp.
3. **Nộp lại lời giải chuẩn của cả bốn bài vài lần trước ngày thi** để biết mức dao động của máy chấm. Người làm: Khánh.

## 7. Bước tiếp theo

- [ ] Ban ra đề chốt giới hạn thời gian bài 4.
- [ ] Nộp các lời giải yếu và lời giải sai lên TASOJ, đối chiếu với bảng ở mục 3.4.
- [ ] Làm bộ test cho đề B bằng cùng bộ công cụ.

## Phụ lục A. Cách dựng và kiểm chứng

Mỗi bài có một chương trình kiểm tra input riêng, đọc lại từng file và soát định dạng (một dấu cách giữa hai số, không dòng thừa) cùng mọi ràng buộc trong đề. Với bài 4, chương trình này tự chạy Dijkstra từ hai đầu, kiểm tra đồ thị liên thông và đếm số đường đi ngắn nhất để xác định test nào thuộc subtask 2.

Bài 4 đổi nhãn nút ngẫu nhiên (giữ nút 1 và nút N), xáo thứ tự tuyến và xáo chiều ghi u, v ở mọi test dựng bằng máy.

Chạy lại từ thư mục bộ đề:

```
python3 de-a/bai1/gen.py        # sinh test, đối chiếu, đóng file nén
python3 ladder.py de-a/bai1 -v  # chạy thang lời giải, in test làm trượt từng lời giải
python3 ladder.py de-a/bai4 --tl 2
```

## Phụ lục B. Danh sách test

Test được đánh số theo thứ tự subtask. Trên TASOJ, mỗi dòng test khai đúng số điểm ở cột Điểm.

### Bài 1. Phòng máy (50 test)

| Test | Subtask | Điểm | Mục đích |
|:-:|:-:|:-:|:--|
| 01 | 1 | 2 | Biên: N = M = 1 |
| 02 | 1 | 2 | M = 1, không ai phải chờ |
| 03 | 1 | 2 | M = 1, máy trả đúng phút người kế tiếp tới |
| 04 | 1 | 2 | M = 1, N = 2000 tới cùng lúc, d = 10^6: tổng chờ 2·10^12, tràn int |
| 05 | 1 | 2 | M = 1, N = 2·10^5 tới cùng lúc, d = 10^6: tổng chờ 2·10^16 |
| 06 | 1 | 2 | M = 1, N = 2·10^5 tới theo đợt, xen quãng vắng |
| 07 | 1 | 2 | M = 1, mọi người tới phút 10^9 |
| 08 | 1 | 2 | M = 1, N = 300, lúc chờ lúc không |
| 09 | 1 | 2 | M = 1, N = 50000, tới dồn, d nhỏ: tổng chờ vượt 2^31 |
| 10 | 1 | 2 | M = 1, N = 10^5, nửa đầu tới phút 0, nửa sau tới thưa |
| 11 | 2 | 2 | Ví dụ 1 trong đề |
| 12 | 2 | 2 | Ví dụ 2 trong đề |
| 13 | 2 | 2 | M > N, cùng tới: máy thừa không ai dùng, hòa số lượt |
| 14 | 2 | 2 | Bẫy hòa khi chờ: hai máy trả cùng phút, chỉ một người chờ |
| 15 | 2 | 2 | Bẫy máy rảnh: các máy trả lệch thứ tự rồi cùng rảnh |
| 16 | 2 | 2 | Bẫy trả máy đúng phút tới: máy số nhỏ vừa trả, máy số lớn đang rảnh |
| 17 | 2 | 2 | Bẫy chuyển hết máy: 50 máy trả cùng phút 1000, 300 người tới trước đó |
| 18 | 2 | 2 | Bẫy chuyển hết máy: 2 máy, xen kẽ nhiều lần |
| 19 | 2 | 2 | Mọi máy phục vụ đúng 50 lượt: in máy số 1 |
| 20 | 2 | 2 | Máy số 7 phục vụ nhiều nhất: sáu máy đầu bận dài |
| 21 | 2 | 2 | Ngẫu nhiên N = 2000, M = 7, d nhỏ, nhiều hòa |
| 22 | 2 | 2 | Ngẫu nhiên N = 2000, M = 45, tới dồn |
| 23 | 2 | 2 | Ngẫu nhiên N = 2000, M = 300, d lớn, tới dồn: tràn int |
| 24 | 2 | 2 | M = 5, N = 2000, hai người mỗi phút, d từ 1 tới 3: máy trả đúng phút có người tới |
| 25 | 2 | 2 | Trần subtask 2: N = M = 2000 tới cùng lúc |
| 26 | 2 | 2 | Trần subtask 2: N = 2000, M = 1999, tới theo đợt |
| 27 | 2 | 2 | M = 2, N = 2000 tới cùng lúc, d = 10^6: tổng chờ 10^12, tràn int |
| 28 | 2 | 2 | M = 3, N = 2000, tới dồn, d gần 10^6: tràn int |
| 29 | 2 | 2 | M = 10, N = 2000, hai đợt, d = 10^6: tràn int, nhiều máy trả cùng phút |
| 30 | 2 | 2 | M = 4, N = 2000, tới sát nhau, d từ 1 tới 2: máy trả đúng phút có người tới |
| 31 | 3 | 2 | N = M = 2·10^5 tới cùng lúc (giết quét O(N·M)) |
| 32 | 3 | 2 | N = 2·10^5, M = 10^5, tới cùng lúc: phòng kín (giết quét có dừng sớm) |
| 33 | 3 | 2 | N = M = 2·10^5, tới thưa, mọi máy luôn rảnh (giết set quét tuyến tính) |
| 34 | 3 | 2 | N = 2·10^5, M = 1000, ngẫu nhiên |
| 35 | 3 | 2 | N = 2·10^5, M = 447, d nhỏ, hàng chờ dài, nhiều hòa |
| 36 | 3 | 2 | N = 2·10^5, M = 30000, d = 10^6, tới dồn: tổng chờ cỡ 5·10^11, phòng kín |
| 37 | 3 | 2 | N = M = 2·10^5, ngẫu nhiên, tới theo đợt |
| 38 | 3 | 2 | N = 2·10^5, M = 199999, s và d lớn nhất |
| 39 | 3 | 2 | Hai pha, M = 10^5: 50000 người tới thưa rồi phòng kín 50000 người chờ |
| 40 | 3 | 2 | Hai pha, M = 80000, d = 1000: nhiều máy trả cùng phút |
| 41 | 3 | 2 | Hai pha, M = 120000, phòng kín ngắn |
| 42 | 3 | 2 | Hai pha, M = 150000, ít người chờ |
| 43 | 3 | 2 | Hai pha, M = 110000, d = 777 |
| 44 | 3 | 2 | Hai pha, M = 99991, d = 1: trả máy liên tục |
| 45 | 3 | 2 | Hai pha, M = 85000, d = 10^6 |
| 46 | 3 | 2 | Hai pha, M = 100003, người chờ tới sau khi phòng kín 3 phút |
| 47 | 3 | 2 | Hai pha, M = 90000, d = 2 |
| 48 | 3 | 2 | N = 10^5, M = 10^5, tới cùng phút 0 rồi 10^5 người tới phút 1 |
| 49 | 3 | 2 | N = 2·10^5, M = 50000, bốn đợt cùng d |
| 50 | 3 | 2 | N = 2·10^5, M = 65536, ngẫu nhiên dồn, d nhỏ |

### Bài 2. Lò bánh (50 test)

| Test | Subtask | Điểm | Mục đích |
|:-:|:-:|:-:|:--|
| 01 | 1 | 2 | Ví dụ 1 trong đề |
| 02 | 1 | 2 | Ví dụ 2 trong đề |
| 03 | 1 | 2 | 10^5 lò, a từ 1 tới 3, b là 1 hoặc 10^9, nghỉ ngắn: bẫy nghỉ sau chiếc cuối, quên min, cộng dồn tràn, tích a·b tràn |
| 04 | 1 | 2 | Một lò, b = 1, a = c = 10^9, M = 10^5: nghỉ sau từng chiếc |
| 05 | 1 | 2 | 70000 lò nhanh nghỉ ngắn và lò có b = 10^9, M = 99999 |
| 06 | 1 | 2 | Biên: N = M = 1, a = 1 |
| 07 | 1 | 2 | Một lò, M chia hết cho b: không tính quãng nghỉ sau chiếc cuối |
| 08 | 1 | 2 | Nhiều lò, bánh cuối là chiếc thứ b của một mẻ |
| 09 | 1 | 2 | Đáp án rơi vào quãng nghỉ của lò nhanh: quên min thì đếm thừa |
| 10 | 1 | 2 | Quãng nghỉ dài hơn nhiều so với mẻ nướng |
| 11 | 1 | 2 | Tích a·b vượt 32 bit, chu kỳ 10^10 + 7 |
| 12 | 1 | 2 | Ngẫu nhiên nhỏ, nhiều chu kỳ |
| 13 | 2 | 2 | C = 0, một lò a = 1, M = 10^9 |
| 14 | 2 | 2 | C = 0, 99991 lò a từ 1 tới 3: cộng dồn không chặn thì tràn |
| 15 | 2 | 2 | C = 0, mọi lò giống nhau a = 7 |
| 16 | 2 | 2 | C = 0, ba lò a nhỏ, M = 10^9 |
| 17 | 2 | 2 | C = 0, một lò a nguyên tố lớn, M = 999999929 |
| 18 | 2 | 2 | C = 0, 1000 lò a tới 10^6, b = 10^9: tích a·b tràn 32 bit |
| 19 | 2 | 2 | C = 0, một lò rất nhanh và một lò rất chậm |
| 20 | 2 | 2 | C = 0, 20000 lò ngẫu nhiên |
| 21 | 2 | 2 | C = 0, một lò a = 10^9, M = 10^9: đáp án 10^18 |
| 22 | 2 | 2 | C = 0, 10^5 lò a = 1: cộng dồn không chặn thì tràn 64 bit |
| 23 | 2 | 2 | C = 0, a trộn rất nhỏ với rất lớn, b = 10^9 |
| 24 | 2 | 2 | C = 0, hai lò a nguyên tố lớn: đáp án cỡ 5·10^17 |
| 25 | 2 | 2 | C = 0, 50000 lò ngẫu nhiên, a lớn |
| 26 | 3 | 2 | Đáp án lớn nhất 1999999999000000000 (giết cận trên 10^18) |
| 27 | 3 | 2 | Một lò b = 2, nghỉ 10^9: đáp án 1,5·10^18 |
| 28 | 3 | 2 | Chu kỳ 5·10^17 + 10^9, đáp án vừa qua 10^18 |
| 29 | 3 | 2 | Một lò a = 6·10^8, b = 1: đáp án 1,6·10^18 |
| 30 | 3 | 2 | Một lò b = 3: đáp án 1,33·10^18 |
| 31 | 3 | 2 | Một lò a = 2, b = 1, nghỉ 10^9: đáp án vừa qua 10^18 |
| 32 | 3 | 2 | Một lò a = 5·10^8, b = 1, M = 999999937: đáp án 1,5·10^18 |
| 33 | 3 | 2 | Chu kỳ lớn nhất 10^18 + 10^9, ba lò |
| 34 | 3 | 2 | Một lò chậm nhất bên cạnh 10 lò gần chậm nhất |
| 35 | 3 | 2 | Nghỉ rất dài, mẻ rất ngắn: N = 10^5, M = 10^9 |
| 36 | 3 | 2 | Một lò nhanh nghỉ nhiều, 60000 lò chậm không nghỉ |
| 37 | 3 | 2 | Ngẫu nhiên chạm trần N = 10^5, M = 10^9 |
| 38 | 3 | 2 | Ngẫu nhiên N = 60000, b nhỏ |
| 39 | 3 | 2 | 10^5 lò a = b = c = 1: cộng dồn không chặn thì tràn |
| 40 | 3 | 2 | 10^5 lò giống nhau (7, 3, 11): cộng dồn không chặn thì tràn |
| 41 | 3 | 2 | 50000 lò (1, 10^9, 10^9): cộng dồn không chặn thì tràn |
| 42 | 3 | 2 | 40000 lò a từ 1 tới 3, b và c từ 1 tới 9: cộng dồn không chặn thì tràn |
| 43 | 3 | 2 | 20000 lò, a tới 10^6, b tới 1000, c tới 10^6 |
| 44 | 3 | 2 | 2000 lò, mọi tham số ngẫu nhiên lớn |
| 45 | 3 | 2 | 5000 lò a nhỏ, b nhỏ, nghỉ rất dài |
| 46 | 3 | 2 | 300 lò, quãng nghỉ vừa, M = 999999937 |
| 47 | 3 | 2 | 50 lò b = 10^9, a từ 3 tới 9, c = 10^9: tích a·b tràn 32 bit |
| 48 | 3 | 2 | Hai lò a nguyên tố lớn, nghỉ 1 và 3 phút: đáp án cỡ 5·10^17 |
| 49 | 3 | 2 | 7 lò, chu kỳ ngắn, M = 5·10^8 |
| 50 | 3 | 2 | 1000 lò, một nửa không nghỉ, một nửa nghỉ 10^9 |

### Bài 3. Cầu thang đá (50 test)

| Test | Subtask | Điểm | Mục đích |
|:-:|:-:|:-:|:--|
| 01 | 1 | 2 | Ví dụ 1 trong đề |
| 02 | 1 | 2 | Ví dụ 2 trong đề |
| 03 | 1 | 2 | Biên: N = K = 1 |
| 04 | 1 | 2 | K = 1, N = 20: đáp án 0 |
| 05 | 1 | 2 | K = 2, N = 20: chỉ còn các dãy 1, 2 xen kẽ |
| 06 | 1 | 2 | N = K = 20, không bậc vỡ: nhiều nhánh quay lui nhất |
| 07 | 1 | 2 | Mọi bậc 1..N-1 vỡ, K = N: đúng một cách |
| 08 | 1 | 2 | Dải vỡ dài K - 1: phải bước qua bằng bước dài nhất |
| 09 | 1 | 2 | Dải vỡ dài K: không tới được |
| 10 | 1 | 2 | Bậc vỡ ghi không theo thứ tự |
| 11 | 2 | 2 | N = 45, K = 45: đáp án bắt đầu vượt 10^9 + 7 |
| 12 | 2 | 2 | N = K = 300, không bậc vỡ |
| 13 | 2 | 2 | N = 300, K = 150 |
| 14 | 2 | 2 | N = 300, K = 2 |
| 15 | 2 | 2 | N = 300, K = 3 |
| 16 | 2 | 2 | N = 300, cứ ba bậc vỡ một |
| 17 | 2 | 2 | N = 300, K = 40, các dải vỡ dài 39 |
| 18 | 2 | 2 | N = 300, K = 40, một dải vỡ dài 40: không tới được |
| 19 | 2 | 2 | N = 300, 60 bậc vỡ ngẫu nhiên |
| 20 | 2 | 2 | N = 299, K = 51, 20 bậc vỡ |
| 21 | 3 | 2 | N = 5000, K = 50, không bậc vỡ |
| 22 | 3 | 2 | N = 5000, K = 1: đáp án 0 |
| 23 | 3 | 2 | N = 5000, K = 2 |
| 24 | 3 | 2 | N = 4999, K = 3 |
| 25 | 3 | 2 | N = 5000, K = 50, 1000 bậc vỡ ngẫu nhiên |
| 26 | 3 | 2 | N = 5000, K = 50, các dải vỡ dài 49 |
| 27 | 3 | 2 | N = 5000, K = 50, một dải vỡ dài 50 gần đích: không tới được |
| 28 | 3 | 2 | N = 4987, K = 49, 300 bậc vỡ |
| 29 | 3 | 2 | N = 5000, K = 50, mọi bậc lẻ vỡ |
| 30 | 3 | 2 | N = 1000, K = 37, 100 bậc vỡ |
| 31 | 4 | 2 | N = K = 5000, không bậc vỡ (giết O(N·K^2)) |
| 32 | 4 | 2 | N = 5000, K = 2500, không bậc vỡ |
| 33 | 4 | 2 | N = 5000, K = 4999 |
| 34 | 4 | 2 | N = 5000, K = 51: vừa qua ngưỡng subtask 3 |
| 35 | 4 | 2 | N = K = 5000, 300 bậc vỡ ngẫu nhiên |
| 36 | 4 | 2 | N = K = 5000, mọi bậc lẻ vỡ |
| 37 | 4 | 2 | N = K = 5000, mọi bậc 1..N-1 vỡ: đúng một cách |
| 38 | 4 | 2 | N = 5000, K = 1000, các dải vỡ dài 999 |
| 39 | 4 | 2 | N = 5000, K = 3000, 2500 bậc vỡ ngẫu nhiên |
| 40 | 4 | 2 | N = 4711, K = 1234, 100 bậc vỡ |
| 41 | 4 | 2 | N = 5000, K = 4000, 50 bậc vỡ |
| 42 | 4 | 2 | N = 4999, K = 2000, không bậc vỡ |
| 43 | 4 | 2 | N = 5000, K = 1500, 10 bậc vỡ |
| 44 | 4 | 2 | N = 5000, K = 3500, cứ bảy bậc vỡ một |
| 45 | 4 | 2 | N = K = 4800, 1000 bậc vỡ |
| 46 | 4 | 2 | N = 5000, K = 1200, các dải vỡ dài 600 |
| 47 | 4 | 2 | N = K = 5000, nửa dưới cầu thang vỡ hết |
| 48 | 4 | 2 | N = 5000, K = 2600, chỉ bậc 1 vỡ |
| 49 | 4 | 2 | N = 4500, K = 4499, 4 bậc vỡ |
| 50 | 4 | 2 | N = 5000, K = 1700, 3000 bậc vỡ ngẫu nhiên |

### Bài 4. Tuyến huyết mạch (50 test)

| Test | Subtask | Điểm | Mục đích |
|:-:|:-:|:-:|:--|
| 01 | 1 | 2 | Ví dụ 1 trong đề |
| 02 | 1 | 2 | Ví dụ 2 trong đề |
| 03 | 1 | 2 | Ví dụ 3 trong đề |
| 04 | 1 | 2 | N = 2, hai tuyến song song khác độ dài |
| 05 | 1 | 2 | Mọi tuyến ghi theo chiều từ xa về gần nút 1 |
| 06 | 1 | 2 | Đường thẳng N = 1000, w = 10^9: quãng đường 10^12 |
| 07 | 1 | 2 | Tuyến huyết mạch có đường vòng dài hơn 1, cầu của đồ thị gốc nằm ngoài đường ngắn nhất |
| 08 | 1 | 2 | Đường thẳng, nửa số tuyến có tuyến song song cùng độ dài |
| 09 | 1 | 2 | Đường thẳng, tuyến song song dài hơn 1 |
| 10 | 1 | 2 | 70 hình thoi xen tuyến đơn: hơn 2^64 đường đi ngắn nhất |
| 11 | 1 | 2 | Chuỗi hình thoi trọng số gần 10^9, xen tuyến đơn |
| 12 | 1 | 2 | Hai nhánh dài bằng nhau, hai tuyến đơn ở hai đầu |
| 13 | 1 | 2 | Mọi nút giữa nối cả nút 1 và nút N: 998 đường hòa, đáp án 0 |
| 14 | 1 | 2 | Ngẫu nhiên N = 40, M = 90, trọng số 1..4, nối gần |
| 15 | 1 | 2 | Trần subtask 1: N = 1000, M = 2000, trọng số 1..3, nối gần |
| 16 | 2 | 2 | Đường thẳng N = 10^5, w = 10^9: DFS sâu, quãng đường 10^14 |
| 17 | 2 | 2 | Đường duy nhất 99999 tuyến, 10^5 tuyến thêm suýt bằng (dài hơn 1) |
| 18 | 2 | 2 | Đường duy nhất 7000 tuyến ẩn trong đồ thị 28000 tuyến |
| 19 | 2 | 2 | Đường duy nhất 10 tuyến, phần còn lại ngẫu nhiên |
| 20 | 2 | 2 | Mọi nút giữa nối cả hai đầu, một đường ngắn hơn 1, N = 12000 |
| 21 | 2 | 2 | Đường duy nhất với tuyến vòng và 6000 nhánh cụt |
| 22 | 2 | 2 | Đường duy nhất 8000 tuyến, 16000 tuyến thêm suýt bằng |
| 23 | 2 | 2 | Đường thẳng N = 10000, tuyến song song dài hơn 1 |
| 24 | 2 | 2 | Đường duy nhất 3000 tuyến ngắn với tuyến vòng và 8000 nhánh cụt |
| 25 | 2 | 2 | Đường duy nhất 3000 tuyến ẩn trong đồ thị 20000 tuyến |
| 26 | 3 | 2 | Chuỗi 11000 hình thoi xen tuyến đơn |
| 27 | 3 | 2 | Chuỗi 6000 hình thoi trọng số gần 10^9, không tuyến đơn: đáp án 0 |
| 28 | 3 | 2 | Hai nhánh 12000 tuyến dài bằng nhau: chu trình lớn trong đồ thị con |
| 29 | 3 | 2 | Đường thẳng N = 20000, mọi tuyến lặp đôi cùng độ dài: đáp án 0 |
| 30 | 3 | 2 | Đường thẳng N = 18000, 60% tuyến lặp đôi cùng độ dài |
| 31 | 3 | 2 | Mọi nút giữa nối cả hai đầu: 14998 đường hòa |
| 32 | 3 | 2 | Dải hẹp trọng số 1..3, N = 20000, M = 40000: rất nhiều đường hòa |
| 33 | 3 | 2 | Lưới 8 x 10000, tuyến dọc dài 1, tuyến ngang ngẫu nhiên lớn |
| 34 | 3 | 2 | Lưới 150 x 150, mọi tuyến dài 1 |
| 35 | 3 | 2 | Nút trung chuyển nhận 60000 lần cập nhật (giết Dijkstra không bỏ mục cũ) |
| 36 | 3 | 2 | Chuỗi 4000 hình thoi trọng số gần 10^9, xen tuyến đơn |
| 37 | 3 | 2 | Chuỗi 5000 hình thoi trọng số nhỏ, không tuyến đơn: đáp án 0 |
| 38 | 3 | 2 | Chuỗi 3000 hình thoi trọng số ngẫu nhiên, cứ hai hình thoi một tuyến đơn |
| 39 | 3 | 2 | Hai nhánh 8000 tuyến dài bằng nhau, trọng số nhỏ |
| 40 | 3 | 2 | Đường thẳng N = 12000, 30% tuyến lặp đôi cùng độ dài |
| 41 | 3 | 2 | Đường thẳng N = 12000, 90% tuyến lặp đôi cùng độ dài |
| 42 | 3 | 2 | Mọi nút giữa nối cả hai đầu: 11998 đường hòa, trọng số nhỏ |
| 43 | 3 | 2 | Dải hẹp trọng số 1..2, N = 15000, M = 30000 |
| 44 | 3 | 2 | Mọi tuyến dài 1, N = 10000, M = 22000, nối trong khoảng 200 nút |
| 45 | 3 | 2 | Lưới 60 x 250, mọi tuyến dài 1 |
| 46 | 3 | 2 | Lưới 4 x 4000, tuyến dọc dài 1, tuyến ngang tới 100 |
| 47 | 3 | 2 | Lưới 30 x 500, trọng số 1..2 |
| 48 | 3 | 2 | Nút trung chuyển nhận 15000 lần cập nhật |
| 49 | 3 | 2 | Dải rất hẹp trọng số 1..3, N = 20000, M = 30000 |
| 50 | 3 | 2 | Xen kẽ tuyến đơn, cặp song song, hình thoi, cặp song song lệch 1: 8000 khối |

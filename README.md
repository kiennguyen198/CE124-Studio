# CE124 Studio · Bàn thực hành điện tử 3D và 2D

**Cre: Nguyễn Trung Kiên**

Mình làm sản phẩm này bằng vibe coding để các bạn khóa sau có thể tự luyện thực hành CE124 ở nhà, làm quen với thiết bị trước khi lên phòng lab và ôn thi thực hành.

Bạn có thể tập cắm dây trên KIT, chọn thang đo trên đồng hồ vạn năng (VOM), cài máy phát sóng, đọc tín hiệu trên máy hiện sóng và tự kiểm tra phiếu đo.

[**Mở bàn thực hành trực tuyến**](https://kiennguyen198.github.io/CE124-Studio/) · [Tải bản ngoại tuyến](https://github.com/kiennguyen198/CE124-Studio/releases/latest) · [Hướng dẫn sử dụng](web/HUONG-DAN.txt) · [Kết quả kiểm thử](Kiem-thu-CE124.md)

![Giao diện bàn thực hành CE124 Studio](Xem-truoc.jpg)

## Học trực tuyến

Mở [CE124 Studio](https://kiennguyen198.github.io/CE124-Studio/) trên Chrome hoặc Edge rồi chọn lab. Bạn có thể thực hành ngay trên trình duyệt mà không cần tải gói ZIP.

## Dùng ngoại tuyến trên máy tính

1. Vào **Releases**, tìm mục **Assets** và tải một trong hai gói bên dưới.
2. Giải nén toàn bộ gói rồi mở `CE124-Lab01-05/index.html` bằng Chrome hoặc Edge. Nếu đã tải mã nguồn, mở `web/index.html`.
3. Chọn lab để bắt đầu. Nếu máy không hỗ trợ WebGL 2 hoặc chạy 3D chậm, chọn **Bàn 2D cho cả 5 lab**.

| Gói tải về | Dung lượng | Nội dung |
| --- | ---: | --- |
| `CE124-Lab01-05-Day-du.zip` | 360 MiB | Đủ 5 lab, ảnh, mạch LTspice và 11 video hướng dẫn |
| `CE124-Lab01-05-Khong-video.zip` | 20 MiB | Đủ 5 lab, ảnh và mạch LTspice |

Cả hai bản chạy ngoại tuyến. Bạn chỉ cần cài LTspice nếu muốn chạy riêng [hai mạch LM358 của Lab 5](web/resources/CE124-Lab5-LM358.zip). Hãy giải nén gói mạch trước khi mở tệp `.asc`.

## Nội dung thực hành

### Lab 1–4 · Đo và ghi kết quả

| Lab | Nội dung chính | Lượt đo |
| --- | --- | ---: |
| 01 | Điện trở, biến trở (POT), tụ điện, diode, BJT và MOSFET | 40 |
| 02 | Diode Zener, Schottky, LED, chỉnh lưu bán kỳ và chỉnh lưu cầu | 45 |
| 03 | Mạch CE1, CE2 và CC, phân cực, đo dòng qua jumper, khuếch đại AC và hai mẫu đề cũ | 70 |
| 04 | Khảo sát JFET, MOSFET và mạch khuếch đại MOSFET | 43 |
| **Tổng** | | **198** |

Mỗi lượt đo tương ứng với một kết quả cần ghi trên phiếu. Ví dụ, đo cùng một diode theo chiều thuận rồi chiều ngược được tính là hai lượt. Mỗi điểm trên đường đặc tuyến cũng tính một lượt. Ngoài ra, mỗi lab có 6 câu tự kiểm tra kiến thức.

### Lab 5 · Ôn thi thực hành op-amp

Bốc một trong **10 thăm thi thử** hoặc tự đặt thông số cho mạch đảo (Hình 1) và mạch không đảo (Hình 2). Bạn sẽ tập dự đoán độ lợi, chỉnh biến trở, cài sóng sin, thử tín hiệu trên CH1, đấu mạch và đọc điện áp đỉnh–đỉnh (Pk-Pk) của hai kênh để ghi độ lợi có dấu.

Cả hai chế độ 2D và 3D dùng chung mô hình mạch, quy tắc kiểm tra dây và cách chấm phiếu.

## Đối chiếu linh kiện

Trong Lab 1–4, bấm **Ảnh thật** dưới KIT để xem cùng một vùng trên ảnh chụp và bản dựng 3D. Chọn **Toàn KIT** để xem vị trí vùng đang luyện. Mục **Ảnh và sơ đồ** vẫn cho phép phóng to ảnh nguồn. Nút **Ẩn dây đo** giữ kết nối và chỉ tạm ẩn phần dây trên hình.

### Đo trên KIT Lab 1

Chọn nhóm ở góc trái để phóng to đúng vùng linh kiện. Các nhãn và danh sách chọn chân đi theo từng nhóm, kể cả khi nhìn toàn bộ KIT.

| Nhóm | Chân | Nội dung |
| --- | --- | --- |
| Điện trở | T1–T12 | Đo R1–R6 theo từng cặp |
| Biến trở | T13–T15 | T14 là con chạy |
| Tụ điện | T16–T21 | Với C2, đặt đỏ vào T19 (+) và đen vào T18 (−) |
| Diode | T22–T25 | Đo thuận và ngược |
| MOSFET | T26–T31 | Đo S–D, G–S, G–D cả hai chiều |
| Transistor BJT | T32–T37 | Đo B–E, B–C, C–E cả hai chiều |

Khi chỉ đổi chiều đo trên cùng cặp, bấm **Đảo que**. Web giữ hai que và yêu cầu đúng cặp, đúng chiều dù VOM có thể hiện OL ở nhiều vị trí. MOSFET dùng mô hình tĩnh, không mô phỏng tích điện cổng.

## Phạm vi và tư liệu

- Hướng dẫn thực hành CE124, sơ đồ Rev 1.1, ảnh KIT 0019, ảnh trong báo cáo và video lớp dùng làm tư liệu đối chiếu. Các video trong bản đầy đủ gồm 2 video Lab 3, 1 video Lab 4 và 8 clip Lab 5.
- Lab 2 mô tả số chân cầu chỉnh lưu theo chữ trên KIT trong ảnh. Đối chiếu lại với board dùng trong buổi học. Hai mẫu thăm Lab 3 dựa trên đề thực hành năm 2025–2026. Những bài luyện còn lại không phải đề chính thức.
- Mô hình gần đúng dùng để tập thao tác. Không dùng số mô phỏng thay cho số đo trên thiết bị thật. Kiểm thử trên trình duyệt chỉ xác nhận logic và giao diện của ứng dụng.
- Trước khi chia sẻ công khai, hãy kiểm tra quyền sử dụng ảnh, video lớp và tài liệu đi kèm.

<details>
<summary><strong>Dành cho người muốn chỉnh sửa và kiểm thử mã nguồn</strong></summary>

## Chỉnh sửa

- `src/index.html` là trang chọn lab. `src/ban.html` và `src/studio.css` định hình giao diện Lab 1–4.
- `src/catalog.js` và `src/model.js` chứa danh sách phép đo và mô hình điện. `src/equipment.js` xử lý kết nối. `src/practice.js`, `src/exam.js` và `src/sheet.js` xử lý tiến độ, thi thử và phiếu.
- `src/world.js`, `src/machines.js`, `src/vom.js`, `src/cables.js` và `src/three-kit.js` dựng bàn 3D. `src/flat.js` và `src/screens.js` dựng bàn 2D.
- `src/artwork.js` và `src/plates.js` vẽ ký hiệu, đường nối và nhãn theo cùng hệ tọa độ với chân đo trong `src/catalog.js`. Linh kiện được dựng trong `src/parts.js` và `src/plate-flat.js`.
- `src/references.js` chứa chú thích và mốc xem video. `src/prep.js` chứa bài tự kiểm tra.
- `src/lab5/` chứa mã Lab 5. `engine/Lab5-original.html` giữ giao diện và ảnh gốc. `build.cjs` thay phần chương trình bằng bản dựng từ mã nguồn này. `src/device-common.js` chứa quy tắc nhập số và xử lý số đo hiện sóng dùng chung.
- `src/lab5/plate5.jpg` và `src/lab5/pads.js` là hình chiếu và tọa độ chân từ KIT 3D. Nếu thay đổi hình học, dựng bản thử rồi chạy `node qa/plate5.cjs` với `DIST=qa/work` và kiểm tra lại cả hai chế độ.
- Giữ nguyên các ảnh trong `web/assets`, các clip trong `web/Video` và gói mô phỏng trong `web/resources`. Các tệp này là đầu vào khi dựng lại. Không cần chạy lại bước xử lý học liệu.

## Dựng và kiểm tra trên máy phát triển

Dùng Node.js với các gói trong package-lock.json. Nếu chưa cài gói, chạy `npm ci`. Các bài kiểm thử trình duyệt dùng Playwright và Google Chrome trên Windows. Sau khi chạy `npm ci`, cài thêm Playwright bằng `npm install --no-save --package-lock=false playwright` nếu muốn chạy kiểm thử trình duyệt. Đóng gói dùng Python 3.

```powershell
node qa/suite.cjs qa
node build.cjs
python -X utf8 qa/package.py
node qa/suite.cjs lite
node qa/suite.cjs full
```

Bộ kiểm thử chỉ cho phép một trình duyệt tự động của CE124 chạy tại một thời điểm. Mặc định, bộ thử đọc tên trình kết xuất WebGL trước khi mở trang. Nếu không xác nhận được tăng tốc phần cứng, bộ thử dừng. Biến môi trường CE124_ONLY_2D=1 tắt WebGL cho các ca thử riêng của bàn 2D. Các cờ thử nghiệm chỉ áp dụng cho trình duyệt do Playwright mở.

Lệnh đầu tạo bản thử trong `qa/work` và chạy các bộ kiểm tra, gồm hai loại VOM, các phép đo, ổn định sau tải lại, giao diện và thao tác trên KIT. Mỗi lượt được ghi vào `qa/audit/<tên bộ>/results.json`. Khi kiểm tra số lượng lớn trên bàn 3D, mã thử cập nhật tọa độ thay cho việc vẽ lại toàn bộ từng khung. Các bài kiểm tra trỏ chuột và giao diện dùng hình thật do trình duyệt vẽ.

Luôn chạy `node build.cjs` không có cờ thử nghiệm trước khi đóng gói. Công cụ đóng gói kiểm tra tệp phụ trợ, CRC và đối chiếu SHA-256 từng tệp sau khi giải nén. Hai lệnh cuối mở chính các thư mục vừa giải nén và thử lại khi dùng ngoại tuyến.

Trên máy Windows đã cài Edge, chạy `node qa/suite.cjs edge` để thử riêng bản phát hành trong `web`. Dùng `py -3.12 -X utf8 qa/verify_media.py` để giải mã cả tiếng và hình của 11 video đã giải nén. Chương trình tìm FFmpeg ở biến môi trường `FFMPEG`, trong PATH hoặc qua gói Python `imageio-ffmpeg`. Sau khi chạy đủ các bộ và đối chiếu LTspice, `python -X utf8 qa/report.py` kiểm tra kết quả và xuất báo cáo cục bộ. Báo cáo có phần ghi nhận riêng của đợt kiểm thử hiện tại, cần rà lại phần đó nếu phát hành bản mới.

Để đối chiếu bảng LM358 trên máy Windows đã cài LTspice, chạy `python -X utf8 qa/ltspice.py`. Chương trình tạo các bản sao trong `qa/audit/lt-run` và kiểm tra 10 cấu hình luyện tập cùng 10 trường hợp đáy sóng chạm 0 V theo lý thuyết. Dùng cờ `--refresh` chỉ khi muốn tạo lại dữ liệu biên trong `src/lab5/spice-edge.js`.

Sau khi sửa hình dạng linh kiện, dựng bản thử bằng `node build.cjs --test --preview` rồi chạy `node qa/kitshots.cjs` với `DIST=qa/work`. Kiểm tra ảnh đối chiếu trong `qa/work/assets/plate1.jpg` đến `plate4.jpg` rồi sao chép bốn ảnh đã duyệt vào `web/assets` để đưa vào bản phát hành. Tệp `src/references.js` xác định các vùng phóng to theo tọa độ KIT.

</details>

Thư viện Three.js đi kèm giấy phép trong [web/THREE-LICENSE.txt](web/THREE-LICENSE.txt).

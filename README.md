# CE124 · Bàn thực hành điện tử

**Cre: Nguyễn Trung Kiên**

Mở [web/index.html](web/index.html) bằng Chrome hoặc Edge, không cần cài đặt hay chạy máy chủ. Đọc [hướng dẫn sử dụng](web/HUONG-DAN.txt) để bắt đầu. Nếu muốn chép sang máy khác, dùng một trong hai gói ZIP trong [GitHub Releases](https://github.com/kiennguyen198/CE124-Studio/releases/latest). Bản không video vẫn kèm ảnh KIT, sơ đồ, ảnh thực hành và các bài mô phỏng.

## Nội dung

| Lab | Nội dung chính | Bài luyện |
| --- | --- | ---: |
| 01 | Điện trở, POT, tụ điện, diode, BJT, MOSFET | 40 |
| 02 | Zener, Schottky, LED, chỉnh lưu bán kỳ và cầu | 45 |
| 03 | CE1, CE2, CC, phân cực, dòng qua jumper, khuếch đại AC, hai mẫu đề cũ | 70 |
| 04 | JFET, khảo sát MOSFET và khuếch đại MOSFET | 43 |
| 05 | Op-amp đảo và không đảo, đo POT hoặc Rf, thử CH1, đọc Pk-Pk | 10 thăm và đề tự chọn |

Lab 1–4 có tổng cộng 198 lượt ghi trên phiếu, bao gồm các điểm khảo sát. Mỗi lab 1–4 có thêm 6 câu tự kiểm tra. Cả bàn 2D và 3D dùng chung bài, mô hình, kiểm tra dây và chấm kết quả. Cả 5 lab có thể chạy ở chế độ 2D khi máy thiếu WebGL 2. Gói LTspice trong web/resources cần giải nén và mở bằng LTspice để chạy.

## Đối chiếu linh kiện

Trong Lab 1–4, bấm **Ảnh thật** dưới KIT để xem cùng một vùng trên ảnh chụp và bản dựng 3D. Chọn **Toàn KIT** để xem vị trí vùng đang luyện. Mục **Ảnh và sơ đồ** vẫn cho phép phóng to ảnh nguồn. Nút **Ẩn dây đo** giữ kết nối và chỉ tạm ẩn phần dây trên hình.

## Đo trên KIT Lab 1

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
- Thư mục web là bản dùng nội bộ. Chỉ đăng công khai ảnh, video lớp và tài liệu khi đã xác nhận quyền chia sẻ. Không chia sẻ thư mục research, các ảnh kiểm thử hay toàn bộ thư mục dự án thay cho bản ZIP.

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

Dùng Node.js với các gói trong package-lock.json. Nếu chưa cài gói, chạy `npm ci`. Các bài kiểm thử trình duyệt dùng Playwright và Google Chrome trên Windows. Đóng gói dùng Python 3.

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

Thư viện Three.js đi kèm giấy phép trong [web/THREE-LICENSE.txt](web/THREE-LICENSE.txt).

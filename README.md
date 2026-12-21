# CE124 Studio · Bàn thực hành điện tử 3D và 2D

**Cre: Nguyễn Trung Kiên**

Mình làm sản phẩm này bằng vibe coding để các bạn khóa sau có thể tự luyện thực hành CE124 ở nhà, làm quen với thiết bị trước khi lên phòng lab và ôn thi thực hành.

Bạn có thể tập cắm dây trên KIT, chọn thang đo trên đồng hồ vạn năng (VOM), cài máy phát sóng, đọc tín hiệu trên máy hiện sóng và tự kiểm tra phiếu đo.

[**Mở bàn thực hành trực tuyến**](https://kiennguyen198.github.io/CE124-Studio/) · [Tải bản ngoại tuyến](https://github.com/kiennguyen198/CE124-Studio/releases/latest) · [Hướng dẫn sử dụng](web/HUONG-DAN.txt) · [Kết quả kiểm thử](Kiem-thu-CE124.md) · [Đối chiếu với KIT và LTspice](Doi-chieu-CE124.md)

![Giao diện bàn thực hành CE124 Studio](Xem-truoc.jpg)

## Học trực tuyến

Mở [CE124 Studio](https://kiennguyen198.github.io/CE124-Studio/) trên Chrome hoặc Edge rồi chọn lab. Bạn có thể thực hành ngay trên trình duyệt mà không cần tải gói ZIP.

## Dùng ngoại tuyến trên máy tính

1. Vào **Releases**, tìm mục **Assets** và tải một trong hai gói bên dưới.
2. Giải nén toàn bộ gói rồi mở `CE124-Lab01-05/index.html` bằng Chrome hoặc Edge. Nếu đã tải mã nguồn, mở `web/index.html`.
3. Chọn lab để bắt đầu. Nếu máy không hỗ trợ WebGL 2 hoặc chạy 3D chậm, chọn **Bàn 2D cho cả 5 lab**.

| Gói tải về | Dung lượng | Nội dung |
| --- | ---: | --- |
| `CE124-Lab01-05-Day-du.zip` | 361,31 MiB | Đủ 5 lab, ảnh, mạch LTspice và 11 video hướng dẫn |
| `CE124-Lab01-05-Khong-video.zip` | 20,76 MiB | Đủ 5 lab, ảnh và mạch LTspice |

Cả hai bản chạy ngoại tuyến. Bạn chỉ cần cài LTspice nếu muốn chạy riêng [hai mạch LM358 của Lab 5](web/resources/CE124-Lab5-LM358.zip). Hãy giải nén gói mạch trước khi mở tệp `.asc`.

**Giữ phiếu đo.** Trình duyệt lưu tiến độ tự luyện trên máy của bạn. Bản ngoại tuyến còn giữ một bản tạm trong tab đang mở để khôi phục nếu trình duyệt trả về kho lưu trống khi tải lại. Bản web và thư mục giải nén không đồng bộ với nhau. Hãy xuất CSV trước khi đóng tab hoặc đổi máy.

## Nội dung thực hành

### Lab 1–4 · Đo và ghi kết quả

| Lab | Nội dung chính | Lượt đo |
| --- | --- | ---: |
| 01 | Điện trở, biến trở (POT), tụ điện, diode, BJT và MOSFET | 40 |
| 02 | Diode Zener, Schottky, LED, chỉnh lưu bán kỳ và chỉnh lưu cầu | 144 |
| 03 | Mạch CE1, CE2 và CC, phân cực, đo dòng qua jumper, khuếch đại AC và hai mẫu đề cũ | 86 |
| 04 | Khảo sát JFET, MOSFET và mạch khuếch đại MOSFET | 102 |
| **Tổng** | | **372** |

Có **43 bài luyện** trong 18 nhóm mạch. Một lượt là một lần ghi phiếu, có thể gồm nhiều đại lượng. Ví dụ, một điểm trên đặc tuyến diode cần ba lượt đo R, V và VD. Mỗi lab còn có 6 câu tự kiểm tra kiến thức.

**Nếu mới bắt đầu**, mở Lab 1, chọn Điện trở và bấm **Xem mẫu**. Chuyển về **Tự luyện**, cắm hai que, chọn thang Ω, đọc số trên đồng hồ và ghi vào phiếu. Nút **Phiếu đo** mở lại các dòng đã ghi và cho tải CSV. Một số dòng cũ chưa đủ dữ liệu ghép điểm sẽ cần đo lại.

- **Lab 2** tính ID từ ba lượt ở cùng POT. Khi chỉnh lưu, đọc Vin tại KIT. Điện trở ra 50 Ω của máy phát làm mức cài đặt và số đo có thể khác nhau. Với cầu toàn kỳ có bài tập hai đầu dò và Math CH1 − CH2.
- **Lab 3** ghép bảng DC và AC theo VCC và POT. Đo dòng qua đúng jumper đã mở, đóng lại trước khi đo điện áp. Có bài khảo sát ảnh hưởng của tần số, POT1 và nguồn phân cực.
- **Lab 4** quét Q2, khảo sát các điểm A–E của JFET và MOSFET. Giữ nguyên POT ở mỗi điểm để so sánh ID đo trực tiếp với VRD/RD.

### Lab 5 · Thực hành và ôn thi op-amp

Bốc một trong **10 thăm thi thử** hoặc tự đặt thông số cho mạch đảo (Hình 1) và mạch không đảo (Hình 2). Tập dự đoán độ lợi, chỉnh biến trở, cài sóng sin, thử tín hiệu trên CH1, đấu mạch và đọc điện áp đỉnh–đỉnh của hai kênh. Kiểm tra hệ số đầu dò trên từng dây và trên máy trước khi ghi độ lợi có dấu.

Ở **Lab 05 · Theo phiếu** có thêm bốn lựa chọn.

| Mở bài | Thao tác |
| --- | --- |
| [Bảng 2 và 4](https://kiennguyen198.github.io/CE124-Studio/lab5.html#hdth) | 6 lượt đặt Rf rồi đo sóng, 4 lượt chỉnh Vout rồi đo lại Rf. Ghi riêng A đo và A tính theo Rf. Khi tín hiệu bị xén ở mức offset theo bài, để trống A đo. |
| [Mạch so sánh](https://kiennguyen198.github.io/CE124-Studio/lab5-extra.html#cmp) | Chỉnh POT3, thử 10 cặp điện áp, xét trường hợp hai ngõ vào bằng nhau. |
| [ADC](https://kiennguyen198.github.io/CE124-Studio/lab5-extra.html#adc) | Tính bốn ngưỡng, quét POT5, đọc năm mã LED theo thứ tự U7–U6–U5, sau đó thử tín hiệu sin. |
| [Cầu Wien](https://kiennguyen198.github.io/CE124-Studio/lab5-extra.html#wien) | Tìm vùng dao động, đọc tần số, cách ly biến trở và đo hai phần POT6. |

Bàn Lab 1–4 và phần khuếch đại Lab 5 có cả 3D và 2D. Ba mạch mở rộng dùng ảnh KIT có điểm bấm và sơ đồ 2D. Có thể luyện cả năm lab ngay cả khi máy chưa cài LTspice.

### Bài nào dùng nhiều giắc nguồn?

| Mạch | Giắc và cách chọn nguồn trên bàn |
| --- | --- |
| Lab 3 · CE1 | J1 cấp 12 V, J2 cấp 5 V. H1 chọn một mức. |
| Lab 3 · CE2 | J3 cấp 12 V, J4 cấp 5 V. H2 chọn một mức. |
| Lab 3 · CC | J6 cấp 12 V, J5 cấp 5 V. H3 chọn một mức. |
| Lab 5 · So sánh | J2 cấp ±12 V cho IC. Thêm J3 khi lấy mốc 5 V, J4 khi lấy mốc 3,3 V. Có thể cần cả ba giắc. |
| Lab 5 · ADC | J5 cấp 12 V cho phần tương tự và J6 cấp 5 V cho bộ mã hóa. Cần bật cả hai nhánh. |
| Lab 5 · Cầu Wien | J7 cấp ±12 V qua một giắc. |

Trong Lab 3, khi cắm cả hai giắc, chỉ nhánh mà H1, H2 hoặc H3 chọn mới cấp điện cho mạch tương ứng. Tắt Output và ngắt các nhánh nguồn trước khi đổi jumper. Xem [quy trình từng bài](web/HUONG-DAN.txt) và kiểm tra ký hiệu in trên KIT của lớp.

**Dễ nhầm nhất là J5 và J6.** Trên mạch CC của Lab 3, J5 là 5 V và J6 là 12 V. Sang ADC của Lab 5, J5 là 12 V và J6 là 5 V. Đọc nhãn nguồn trên đúng bo trước khi cắm.

<details>
<summary><strong>Đã cắm dây mà chưa có số đo? Xem ba ví dụ trên bàn tập</strong></summary>

Chọn ảnh ở cột giữa để xem tình huống thiếu nguồn. Ảnh bên phải cho thấy số đọc khi đã bật đúng nhánh.

| Bài | Trạng thái cần kiểm tra | Sau khi bật đúng nguồn |
| --- | --- | --- |
| [CC, Lab 3](https://kiennguyen198.github.io/CE124-Studio/ban.html?lab=3) | [J5 và J6 đã cắm nhưng chỉ có 5 V, H3 đang chọn 12 V](docs/nguon-cc-nham-nhanh.jpg) | [Bật nhánh 12 V. Đo T34 so với T28 được 7,981 V](docs/nguon-cc-do-vb.jpg) |
| [So sánh, Lab 5](https://kiennguyen198.github.io/CE124-Studio/lab5-extra.html#cmp) | [Đã bật J2 và J3. H2 lấy mốc 3,3 V nhưng J4 còn tắt](docs/nguon-so-sanh-thieu-j4.jpg) | [Bật thêm J4. Đo P13 so với P2 được 3,3 V](docs/nguon-so-sanh-p13.jpg) |
| [ADC, Lab 5](https://kiennguyen198.github.io/CE124-Studio/lab5-extra.html#adc) | [Đã bật J5, còn thiếu J6. Ba đèn xám chưa cho mã hợp lệ](docs/nguon-adc-thieu-j6.jpg) | [Bật thêm J6. Tại 5,04 V, chỉ U6 sáng nên mã U7–U6–U5 là 010](docs/nguon-adc-ma-010.jpg) |

Số đọc trong hình là ví dụ mô phỏng. Ở ADC, hãy phân biệt ba đèn xám khi chưa cấp đủ nguồn với mã `000` khi bộ mã hóa đang hoạt động.

</details>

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
- Số trên web là kết quả mô phỏng. Hãy dùng số tự đo trên KIT khi làm báo cáo. Đặc biệt, biên độ CE2 trong một báo cáo mẫu chênh đáng kể với mô hình. Xem [bảng sai lệch, giả định và nguồn tham khảo](Doi-chieu-CE124.md) trước khi so sánh.
- Trước khi chia sẻ công khai, hãy kiểm tra quyền sử dụng ảnh, video lớp và tài liệu đi kèm.

<details>
<summary><strong>Dành cho người muốn chỉnh sửa và kiểm thử mã nguồn</strong></summary>

## Chỉnh sửa

- `src/index.html` là trang chọn lab. `src/ban.html` và `src/studio.css` định hình giao diện Lab 1–4.
- `src/catalog.js` và `src/model.js` chứa danh sách phép đo và mô hình điện. `src/equipment.js` xử lý kết nối. `src/practice.js`, `src/exam.js` và `src/sheet.js` xử lý tiến độ, thi thử và phiếu.
- `src/progress.js` quản lý bản lưu của trình duyệt và bản dự phòng theo thư mục khi mở từ máy.
- `src/world.js`, `src/machines.js`, `src/vom.js`, `src/cables.js` và `src/three-kit.js` dựng bàn 3D. `src/flat.js` và `src/screens.js` dựng bàn 2D.
- `src/artwork.js` và `src/plates.js` vẽ ký hiệu, đường nối và nhãn theo cùng hệ tọa độ với chân đo trong `src/catalog.js`. Linh kiện được dựng trong `src/parts.js` và `src/plate-flat.js`.
- `src/references.js` chứa chú thích và mốc xem video. `src/prep.js` chứa bài tự kiểm tra.
- `src/lab5/` chứa mã Lab 5. `engine/Lab5-original.html` giữ giao diện và ảnh gốc. `build.cjs` thay phần chương trình bằng bản dựng từ mã nguồn này. `src/device-common.js` chứa quy tắc nhập số và xử lý số đo hiện sóng dùng chung.
- `src/ce2-grid.js` lưu mẫu tín hiệu từ LTspice. `src/bjt-report.js` tạo bảng DC và AC. `src/lab5/amplifier.js` tính giới hạn ngõ ra, `src/lab5/table.js` quản lý hai bảng khuếch đại. Các tệp `src/lab5/extra*` phụ trách so sánh, ADC và cầu Wien.
- `src/lab5/plate5.jpg` và `src/lab5/pads.js` là hình chiếu và tọa độ chân từ KIT 3D. Nếu thay đổi hình học, dựng bản thử rồi chạy `node qa/plate5.cjs` với `DIST=qa/work` và kiểm tra lại cả hai chế độ.
- Giữ nguyên các ảnh trong `web/assets`, các clip trong `web/Video` và gói mô phỏng trong `web/resources`. Các tệp này là đầu vào khi dựng lại. Không cần chạy lại bước xử lý học liệu.

## Dựng và kiểm tra trên máy phát triển

Để dựng web, cài Node.js, mở thư mục gốc của dự án rồi chạy `npm ci` và `node build.cjs`. Mở `web/index.html` để xem kết quả.

Để chạy đủ các bộ kiểm thử bên dưới, dùng bản clone Git có lịch sử tới commit `122224e`. Ca nâng cấp cần đọc lại phiên bản đó để kiểm tra phiếu cũ. Máy kiểm thử dùng Windows, Chrome, Edge, Python 3.12 và Playwright. Cài thêm Playwright sau `npm ci` bằng `npm install --no-save --package-lock=false playwright`. Xem phần cuối mục này nếu muốn chạy thêm LTspice và tạo báo cáo.

```powershell
node qa/suite.cjs qa
node build.cjs
node qa/suite.cjs web
node qa/suite.cjs edge
python -X utf8 qa/package.py
node qa/suite.cjs lite
node qa/suite.cjs full
```

Bộ kiểm thử chỉ cho phép một trình duyệt tự động của CE124 chạy tại một thời điểm. Mặc định, bộ thử đọc tên trình kết xuất WebGL trước khi mở trang. Nếu không xác nhận được tăng tốc phần cứng, bộ thử dừng. Biến môi trường CE124_ONLY_2D=1 tắt WebGL cho các ca thử riêng của bàn 2D. Các cờ thử nghiệm chỉ áp dụng cho trình duyệt do Playwright mở.

Lệnh đầu tạo bản thử trong `qa/work` và chạy các bộ kiểm tra, gồm hai loại VOM, các phép đo, ổn định sau tải lại, giao diện và thao tác trên KIT. Mỗi lượt được ghi vào `qa/audit/v2/<tên bộ>/results.json`. Khi kiểm tra số lượng lớn trên bàn 3D, mã thử cập nhật tọa độ thay cho việc vẽ lại toàn bộ từng khung. Các bài kiểm tra trỏ chuột và giao diện dùng hình thật do trình duyệt vẽ.

Luôn chạy `node build.cjs` không có cờ thử nghiệm trước khi đóng gói. Công cụ đóng gói kiểm tra tệp phụ trợ, CRC và đối chiếu SHA-256 từng tệp sau khi giải nén. Hai lệnh cuối mở chính các thư mục vừa giải nén và thử lại khi dùng ngoại tuyến.

Khi chạy lại sau gián đoạn, thêm `--resume` vào lệnh của bộ tương ứng. Công cụ kiểm tra dấu vân tay của các tệp đầu vào trước khi dùng lại kết quả. Dùng `py -3.12 -X utf8 qa/verify_media.py` để giải mã cả tiếng và hình của 11 video đã giải nén. Chương trình tìm FFmpeg ở biến môi trường `FFMPEG`, trong PATH hoặc qua gói Python `imageio-ffmpeg`. Sau khi chạy đủ các bộ và đối chiếu LTspice, `python -X utf8 qa/report.py` kiểm tra kết quả và xuất báo cáo cục bộ. Có thể kiểm tra riêng bản thử bằng `python -X utf8 qa/report.py --preflight` sau khi đã chạy đối chiếu LTspice.

Để đối chiếu bảng LM358 trên máy Windows đã cài LTspice, chạy `python -X utf8 qa/ltspice.py`. Chương trình tạo các bản sao trong `qa/audit/v2/lt-run` và kiểm tra 10 cấu hình luyện tập cùng 10 trường hợp đáy sóng chạm 0 V theo lý thuyết. Dùng cờ `--refresh` chỉ khi muốn tạo lại dữ liệu biên trong `src/lab5/spice-edge.js`.

Chạy `node qa/realism.cjs` để đối chiếu nhanh với các mốc đã lưu. Thêm `--rows` để xem từng dòng, hoặc `--baseline` để so với mã gốc ở commit `122224e` khi có lịch sử Git. [Cách tạo lại các mốc](Doi-chieu-CE124.md#chay-lai).

Sau khi sửa hình dạng linh kiện, dựng bản thử bằng `node build.cjs --test --preview` rồi chạy `node qa/kitshots.cjs` với `DIST=qa/work`. Kiểm tra ảnh đối chiếu trong `qa/work/assets/plate1.jpg` đến `plate4.jpg` rồi sao chép bốn ảnh đã duyệt vào `web/assets` để đưa vào bản phát hành. Tệp `src/references.js` xác định các vùng phóng to theo tọa độ KIT.

</details>

Thư viện Three.js đi kèm giấy phép trong [web/THREE-LICENSE.txt](web/THREE-LICENSE.txt).

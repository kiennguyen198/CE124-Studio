# CE124 · Kiểm thử Lab 01–05

Bản kiểm tra ngày 21/12/2026 · Cre: Nguyễn Trung Kiên

[Mở web trên máy này](web/index.html) · [Hướng dẫn](web/HUONG-DAN.txt) · [Mã SHA-256](SHA256SUMS.txt)

## Bản đang mở từ Desktop

Shortcut **CE124 - Lab 01-05 3D** trỏ tới trang chủ trong thư mục web. Trong phiên Chrome thử ngoại tuyến, từng lab đã mở và tạo được vùng vẽ 3D trên GPU phần cứng. Trình duyệt báo cùng một thiết bị ở cả 5 lab.

**ANGLE (AMD, AMD Radeon(TM) 780M (0x00001900) Direct3D11 vs_5_0 ps_5_0, D3D11)**

| Lượt thử nối tiếp trên web | Số mẫu | CPU trung bình | CPU cao nhất ghi nhận |
|---|---:|---:|---:|
| [Mở đủ năm lab và trở về trang chủ](qa/audit/gpu-portable.log) | 15 | 14% | 23% |
| [Thao tác và nộp phiếu Lab 1–4](qa/audit/gpu-actions.log) | 19 | 17% | 25% |
| [Lab 5, thăm 8, lưu và khôi phục kết quả](qa/audit/gpu-desk5.log) | 9 | 17% | 27% |

Tải CPU là số đo của cả máy, lấy mẫu cách nhau khoảng một giây. Các số này không cho biết nhiệt độ. Phiên thử dùng hồ sơ Chrome riêng, có thể khác thiết lập tăng tốc đồ họa trong hồ sơ cá nhân.

[Trang chủ](qa/audit/release-home.jpg) · [Đo điện trở ở Lab 1](qa/audit/release-lab1.jpg) · [Máy hiện sóng Lab 5](qa/audit/desk5-3-worksheet.jpg)

## Bản gửi bạn học

Giải nén trọn thư mục rồi mở **CE124-Lab01-05/index.html** bằng Chrome. Bản gọn giữ ảnh, bảng đo và các mạch LTspice. Để xem nhanh trên máy thiếu WebGL 2, chọn **Bàn 2D cho cả 5 lab** ở trang đầu.

| Gói | Dung lượng | Tệp | Video | Nhóm thử sau giải nén |
|---|---:|---:|---:|---:|
| [Đầy đủ](CE124-Lab01-05-Day-du.zip) | 360,29 MiB | 82 | 11 | 14/14 |
| [Không video](CE124-Lab01-05-Khong-video.zip) | 19,73 MiB | 71 | 0 | 11/11 |

Cả hai gói đã qua kiểm tra CRC và đối chiếu SHA-256 từng tệp sau giải nén. Mỗi tệp trong gói đầy đủ khớp với tệp đang dùng trong thư mục web. Khi Chrome ở chế độ ngoại tuyến, mở được năm lab từ trang chủ, quay lại đúng lab vừa dùng và tải được gói LTspice trùng với tệp gốc. Bản không video đã ẩn các nút phát.

## Nội dung đã thử

| Lab | Phạm vi | Kết quả |
|---|---|---:|
| 1 | Điện trở, POT, tụ, diode, BJT và MOSFET. Kiểm tra tâm 37 chân theo nhóm, chiều que và thang đo. | 40/40 lượt |
| 2 | Đặc tuyến diode, chỉnh lưu bán kỳ và toàn kỳ, nối mass, phép trừ hai kênh. | 45/45 lượt |
| 3 | CE1, CE2, CC, phân cực, đo dòng, độ lợi AC và hai mẫu thi CE. | 70/70 lượt |
| 4 | JFET và MOSFET, khảo sát điện áp, điểm làm việc và dạng sóng. | 43/43 lượt |
| 5 | Hai mạch op-amp, POT và Rf, máy phát, thử CH1, đo Pk-Pk, chấm độ lợi có dấu. | 10/10 thăm trên cả hai bàn |

- **Phiếu đo.** Mỗi lượt trong 198 lượt của Lab 1–4 được nộp và kiểm tra CSV trên bàn 2D và 3D, lần lượt với ZOYI VC17B+ và Keysight U1233A. Có 24 câu tự kiểm tra, đã thử trả lời đúng, sửa đáp án và xem lời giải.
- **Thiết bị.** Đã kiểm tra các cặp que, đảo chiều khi đo Ω, chọn sai thang, cắm nhầm chân, khóa POT sau khi nhấc que và mở lại. Thử HiZ, dấu offset, hệ số que và Probe từng kênh, Auto Set, Measure và STOP. Thử sai rồi sửa số liệu, tải lại bài, hết giờ lúc hộp thoại đang mở, chuyển sang bàn mẫu rồi quay lại, trình duyệt chặn lưu và dữ liệu hỏng.
- **Giao diện.** 451 lượt cho 41 bài Lab 1–4, 380 lượt cho trang chủ và các màn hình 2D, 280 lượt cho Lab 5 ở chế độ 3D. Đã kiểm tra nút bị che, tràn ngang, cắt chữ và chiều cao vùng vẽ ở dải rộng 320–1.920 px. Thử thêm đổi hướng, chạm, phím và điều khiển nguồn của máy hiện sóng.
- **Tư liệu.** Kiểm tra 48 lượt xem ảnh ở Lab 1–4 và 8 mục đối chiếu ảnh ở Lab 5. Đã mở 11 video bằng Chrome, thử các mốc phát Lab 3–4 và giải mã toàn bộ hình, tiếng bằng FFmpeg. Tổng cộng 45.156 khung hình trong khoảng 35 phút 53 giây.

### Thử trên bản giải nén

- Đã chọn lần lượt 10 thăm trên bản đầy đủ bằng cách cố định lượt bốc trong phiên kiểm thử. Tất cả thao tác còn lại đi qua các nút và ô nhập của web. Đã thử điền sai dấu offset và chỉnh lệch hệ số Probe trước khi sửa lại. Mỗi thăm đều hoàn thành đủ 7 bước.
- [Thăm 1](qa/audit/exam-1.jpg) đo giữa R1 và P1 được 2,900 kΩ. [Thăm 8](qa/audit/exam-8.jpg) đo giữa P2 và T11 được 400 Ω. Nếu đo cả Rf thì kết quả phải gồm thêm điện trở 100 Ω.
- Trong lần đầu chạy chuỗi thao tác 3D, công cụ thử dừng khi quay về trang chủ. Đã bổ sung bước đợi trang tải xong, kiểm tra riêng qua logo và nút Back rồi chạy lại chuỗi thao tác. Cả 13 lượt quay lại đều khớp lab, 5 lượt mở lại POT giữ nguyên số đã đặt. Nhật ký đầu tiên và kết quả kiểm tra lại được lưu riêng.
- [Mở cả 5 lab trong Edge](qa/audit/edge/portable.log) cũng dùng GPU. Đã kiểm tra thêm chế độ ngoại tuyến, ảnh, video, VOM, máy hiện sóng, thao tác chạm, nộp phiếu và chuyển sang 2D khi WebGL bị tắt.

## Đối chiếu LTspice ở Lab 5

Đã lấy hai sơ đồ từ [gói LM358](web/resources/CE124-Lab5-LM358.zip), chạy LTspice cho từng thăm với hai giá trị offset và so với dữ liệu trên web. Cột A lấy dấu theo loại mạch. Giá trị Vout là điện áp đỉnh–đỉnh. “Chạm đáy” là trường hợp lý thuyết cho Vout nhỏ nhất bằng 0 V. Đây là số liệu mô phỏng.

| Thăm | Hình | Rf (Ω) | Vin (Vpp) | Hz | Offset (V) | Vout (Vpp) | A | Offset chạm đáy (V) | Vout khi chạm đáy (Vpp) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 3000 | 1 | 60 | -1 | 2,9998 | -2,9998 | -0,5 | 2,3944 |
| 2 | 2 | 3000 | 1 | 60 | 1 | 3,9997 | 3,9998 | 0,5 | 3,3945 |
| 3 | 1 | 2000 | 1,5 | 100 | -1,5 | 2,9996 | -1,9998 | -0,75 | 2,3833 |
| 4 | 2 | 1000 | 2 | 500 | 2 | 3,9996 | 1,9998 | 1,0 | 3,3626 |
| 5 | 1 | 4000 | 0,6 | 1000 | -0,6 | 2,3996 | -3,9993 | -0,3 | 1,8005 |
| 6 | 2 | 2000 | 1 | 200 | 1 | 2,9997 | 2,9997 | 0,5 | 2,3832 |
| 7 | 1 | 500 | 2 | 60 | -4 | 0,9999 | -0,4999 | -1,0 | 0,3425 |
| 8 | 2 | 500 | 2 | 1000 | 2 | 2,9997 | 1,4999 | 1,0 | 2,3421 |
| 9 | 1 | 1000 | 2 | 500 | -2 | 1,9996 | -0,9998 | -1,0 | 1,3626 |
| 10 | 2 | 4000 | 0,8 | 100 | 0,8 | 3,9996 | 4,9996 | 0,4 | 3,4013 |

Trong **Thử offset**, đường xanh dùng mô hình giới hạn 0–10,5 V của web. Chấm tím là kết quả chạy sẵn bằng LTspice ở hai mức so sánh của mỗi thăm. Mô hình LM358 có thể xén đáy sớm hơn. Tệp .asc cần LTspice để thay thông số và mô phỏng lại.

## Giới hạn kiểm thử

Các lượt ban đầu trên Windows dùng SwiftShader để vẽ bằng CPU. Sau khi chuyển bộ thử sang GPU, đã xác minh lại trực tiếp vùng vẽ của từng lab, chạy từng lượt riêng và kiểm tra các luồng chính trên bản phát hành. Cảm ứng được giả lập trong trình duyệt. Một phần kiểm tra hàng loạt gọi trực tiếp các hàm xử lý của bàn thử để giảm thời gian dựng hình. Các lượt bấm, kéo, chạm, nộp bài và mở hai gói đã giải nén kiểm tra thêm luồng sử dụng thực tế. Chưa đối chiếu trên KIT thật, điện thoại vật lý hoặc mọi trình duyệt. Số đọc trên web chỉ dùng để luyện tập.

## Dữ liệu đối chiếu

[Nhật ký kiểm thử chính](qa/audit/qa/results.json) · [Lần đầu giải nén](qa/audit/full/results-first.json) · [Kiểm tra lại](qa/audit/full/partial.json) · [10 thăm](qa/audit/full/attempts.log) · [Bản đầy đủ](qa/audit/full/verified.json) · [Bản gọn](qa/audit/lite/verified.json) · [Edge](qa/audit/edge/verified.json) · [LTspice](qa/audit/lt-run/results.json) · [Giải mã video](qa/audit/full-streams.json)

Khi trình duyệt chuyển việc mở ZIP sang trình tải xuống, nhật ký có thể ghi yêu cầu điều hướng tệp bị hủy. Bài kiểm tra đọc trực tiếp tệp LTspice đã tải, đối chiếu từng byte với tệp gốc. Các nhật ký thuộc thư mục phát triển, nằm ngoài gói gửi bạn học. Nếu chia sẻ công khai, cần kiểm tra quyền sử dụng ảnh và video lớp.

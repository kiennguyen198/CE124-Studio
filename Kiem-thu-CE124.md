# CE124 Studio 2.0 · Kết quả kiểm thử

[Mở bàn thực hành](https://kiennguyen198.github.io/CE124-Studio/) · [Hướng dẫn](web/HUONG-DAN.txt) · [Đối chiếu số đo trên KIT và LTspice](Doi-chieu-CE124.md)

## Đánh giá trước khi phát hành

Bản này phù hợp để luyện chọn chân, đổi thang, đấu nguồn, đọc máy và ghi phiếu. **50/50 ca trên bản thử và 16/16 ca trên bản web đã đạt.** Lab 1–4 có 43 bài, tổng cộng 372 lượt ghi cho mỗi tổ hợp đồng hồ và bàn tập. Lab 5 thử riêng các thăm, bảng đo và mạch mở rộng.

- Khi cắm hai giắc trên mạch CC, H3 chọn nhánh cấp điện. Ở cấu hình ban đầu, VB đạt 7,981 V với J6 (12 V) và 3,346 V với J5 (5 V). Ngắt nhánh dự phòng không đổi VB. ADC của Lab 5 cần đồng thời J5 và J6.
- Với D2, độ lệch tuyệt đối trung bình của VD ở năm điểm kiểm tra trên KIT 03 giảm từ 590,40 mV xuống 5,60 mV. Mức lệch lớn nhất còn 11,33 mV.
- **Lưu ý CE2 ở Lab 3.** Vout lệch trung bình 1,109 Vpp so với tám điểm của một báo cáo chưa xác nhận được Vin thực. Khi so với ảnh hiện sóng của nhóm khác có CH1 = 216 mVpp và CH2 = 1,64 Vpp, mô phỏng cho 1,691 hoặc 1,821 Vpp tùy vị trí đặt CH1. Xem [điều kiện đo và nguồn số liệu](Doi-chieu-CE124.md).

Các ca kiểm thử xác nhận hành vi của phần mềm. Số liệu trên KIT do các nhóm thực hành ghi lại. Khi làm báo cáo, hãy dùng kết quả đo trên chính bo của bạn.

## Đi hết các bài

| Lab | Lượt mỗi tổ hợp | Tổng lượt ghi thử |
| --- | ---: | ---: |
| 1 · Linh kiện | 40 | 160 |
| 2 · Diode và chỉnh lưu | 144 | 576 |
| 3 · BJT | 86 | 344 |
| 4 · FET | 102 | 408 |
| **Tổng** | **372** | **1488** |

Ma trận gồm hai VOM ZOYI và Keysight, mỗi loại thử trên bàn 2D và 3D. Chương trình thao tác qua các điều khiển, thử nhập sai, đọc thiết bị, ghi kết quả và kiểm tra tệp CSV. Khi chạy hàng loạt ở 3D, chế độ kiểm thử cập nhật tọa độ thay cho việc vẽ toàn bộ mỗi khung hình. Các ca trỏ chuột, chạm và kiểm tra giao diện được chạy riêng. Các ca WebGL yêu cầu trình kết xuất phần cứng.

- **Lab 1** kiểm tra cặp đo trên 37 điểm theo nhóm linh kiện, cả hai chiều que, thang đo, OL và bù dây.
- **Lab 2** kiểm tra cả ba đại lượng của từng điểm I–V trên D1–D4, lỗi khi thiếu lượt, chiều biến thiên của đặc tuyến và dữ liệu CSV. Với D2, quét thêm 1.001 vị trí từ 100 đến 10.100 Ω tổng. Kiểm tra Vpp sau sụt áp và phép trừ CH1 − CH2 trên cầu.
- **Lab 3** cắm hai giắc, bật nhánh sai, thử đồng thời hai nguồn và chuyển H khi đang cấp điện. Kiểm tra cơ chế cấp nguồn sau khi mở lại trang, ghép bảng DC và AC theo VCC, đo IE tại từng vị trí POT1 rồi đo sóng.
- **Lab 4** kiểm tra các cặp VGS–VDS của Q2, ghép VGS, VDS, VRD, ID cho JFET và MOSFET. Phiếu cũ thiếu thông tin vẫn đọc được, nhưng lượt không đủ để ghép sẽ cần đo lại.
- **Lab 5** hoàn thành 10 thăm khuếch đại ở 2D và 3D. Thử hệ số đầu dò, đo Rf, đổi offset, mất tín hiệu, lưu kết quả và giới hạn thông số tự đặt. Bảng 2 và 4 có 10 dòng, thêm ba trường hợp sát giới hạn hoặc bị xén, kiểm tra lại sau tải trang và xuất CSV.
- **Ba mạch mở rộng 2D** kiểm tra 256 cấu hình bộ so sánh, 5001 vị trí POT5 của ADC và 8 tổ hợp jumper cầu Wien. Kiểm tra sai mã và nguồn thiếu, hiệu chỉnh, sửa giá trị Bảng 6 đã lưu, khóa POT6 và đo Ω sau khi cách ly.
- **Lưu phiếu** kiểm tra tải lại, trở về sau khi hết giờ thi và khôi phục từ tab ngoại tuyến khi kho lưu chính trống. Thử riêng dữ liệu thiết bị hỏng, hàng sai định dạng và trình duyệt chặn lưu. Khi cả hai nơi lưu đều không dùng được, hãy xuất CSV trước khi đóng trang.
- **Hiển thị** kiểm tra 473 trường hợp bố trí KIT, 380 trường hợp 2D và 280 trường hợp 3D ở bản thử, thêm 30 bố cục của mạch mở rộng. Bản phát hành được kiểm lại ở 380 trường hợp bố trí. Đây là các kích thước và trạng thái cửa sổ do trình duyệt mô phỏng.
- **Mô hình điện** vượt qua 1717 so sánh và điều kiện số học của `qa/realism.cjs`. Số này bao gồm nhiều mẫu trong một chu kỳ. Xem [số cấu hình, phép đo và miền hiệu lực](Doi-chieu-CE124.md).

## Lab 5 · Kiểm tra riêng hai sơ đồ LTspice đi kèm

Bảng dùng nguồn áp trực tiếp ở Vin theo sơ đồ .asc. Trên bàn, máy phát có trở kháng ra 50 Ω nên phải đọc lại CH1. Mỗi thăm chạy một lần ở offset gợi ý và một lần ở mốc ±Vin_pp/2. Mỗi lần so 361 điểm dạng sóng với dữ liệu đã lưu. Cột A có dấu theo mạch. Cột cuối giúp nhận ra trường hợp đáy sóng bị giới hạn.

| Thăm | Hình | Rf (Ω) | Vin (Vpp) | f (Hz) | Offset (V) | Vout (Vpp) | A | Offset biên (V) | Vout tại biên (Vpp) |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | 3000 | 1,0 | 60 | -1,00 | 2,9998 | -2,9998 | -0,50 | 2,3944 |
| 2 | 2 | 3000 | 1,0 | 60 | 1,00 | 3,9997 | 3,9998 | 0,50 | 3,3945 |
| 3 | 1 | 2000 | 1,5 | 100 | -1,50 | 2,9996 | -1,9998 | -0,75 | 2,3833 |
| 4 | 2 | 1000 | 2,0 | 500 | 2,00 | 3,9996 | 1,9998 | 1,00 | 3,3626 |
| 5 | 1 | 4000 | 0,6 | 1000 | -0,60 | 2,3996 | -3,9993 | -0,30 | 1,8005 |
| 6 | 2 | 2000 | 1,0 | 200 | 1,00 | 2,9997 | 2,9997 | 0,50 | 2,3832 |
| 7 | 1 | 500 | 2,0 | 60 | -4,00 | 0,9999 | -0,4999 | -1,00 | 0,3425 |
| 8 | 2 | 500 | 2,0 | 1000 | 2,00 | 2,9997 | 1,4999 | 1,00 | 2,3421 |
| 9 | 1 | 1000 | 2,0 | 500 | -2,00 | 1,9996 | -0,9998 | -1,00 | 1,3626 |
| 10 | 2 | 4000 | 0,8 | 100 | 0,80 | 3,9996 | 4,9996 | 0,40 | 3,4013 |

## Kiểm tra hai gói ngoại tuyến

[Tải bản 2.0](https://github.com/kiennguyen198/CE124-Studio/releases/tag/v2.0.0) · [Mã kiểm tra SHA-256](SHA256SUMS.txt)

| Gói | Dung lượng | Số tệp | Trình duyệt thử sau giải nén |
| --- | ---: | ---: | --- |
| Đầy đủ, 11 video | 361,31 MiB | 86 | Microsoft Edge |
| Không video | 20,76 MiB | 75 | Google Chrome |

Đã đối chiếu nội dung gói với bản web, ngắt mạng, mở lần lượt năm lab từ trang chủ và thử tải bộ sơ đồ LTspice cục bộ. Bản web đã đọc được 48 ảnh và thông tin của 11 video. Hai bản ZIP được thử theo các thao tác chính, chưa lặp toàn bộ ma trận trên từng gói hoặc phát hết từng video.

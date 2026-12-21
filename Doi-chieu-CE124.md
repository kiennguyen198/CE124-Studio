# CE124 Studio · Mô hình khớp với KIT đến đâu?

[Mở bàn luyện](https://kiennguyen198.github.io/CE124-Studio/) · [Hướng dẫn](web/HUONG-DAN.txt) · [Kiểm thử bản phát hành](Kiem-thu-CE124.md)

Dùng mô phỏng để tập chọn chân, đấu dây và đọc máy. Khi làm báo cáo, hãy lấy số đo từ chính KIT của bạn. **Chỗ cần lưu ý nhất là biên độ CE2.** Ở tám cấu hình trong một báo cáo, Vout trên bàn tập và số ghi trong báo cáo lệch trung bình 1,109 Vpp. Các giá trị nhỏ hơn nhiều ở bảng đối chiếu LTspice chỉ thể hiện mức khớp giữa hai cách tính.

## Cách đối chiếu

- Thứ tự thao tác bám theo hướng dẫn thực hành CE124 năm 2026, sơ đồ KIT Rev 1.1, ảnh bo và ảnh chụp thiết bị. Các tài liệu có nhiều phiên bản. Bấm **Ảnh thật** và nhìn nhãn trên bo đang dùng trước khi nối dây.
- Số KIT dưới đây được đọc từ báo cáo, ảnh lớp và tài liệu công khai. Đợt kiểm tra phần mềm này không có phép đo mới trên thiết bị vật lý. Chỉ dùng cùng điều kiện đo khi có thể xác định được nguồn, tải và cấu hình. Chỗ thiếu thông tin được ghi riêng.
- MAE là trung bình của trị tuyệt đối từng chênh lệch. Giữ nguyên đơn vị của đại lượng. Khi mức chuẩn gần 0, tỉ lệ phần trăm rất dễ gây hiểu nhầm. Các số đã được làm tròn và chỉ áp dụng cho những điểm đã đối chiếu.
- Cột **Trước** tính lại từ [mã gốc 122224e](https://github.com/kiennguyen198/CE124-Studio/commit/122224e919eed385b17d77134fa92c8c067de5b2) với cùng dữ liệu tham chiếu. Các nhóm điểm dùng để điều chỉnh mô hình được ghi rõ, không dùng làm ước lượng độ chính xác trên mọi KIT.

### So với số liệu báo cáo

| Đại lượng | Số điểm | MAE trước | MAE hiện tại | Chênh lớn nhất hiện tại |
| --- | ---: | ---: | ---: | ---: |
| D1 · VD, cùng nguồn 12,23 V | 7 | 128,69 mV | 2,98 mV | 8,36 mV |
| D2 · VD, KIT 03, 5,131 V | 5 | 590,40 mV | 5,60 mV | 11,33 mV |
| D3 · VD, KIT 03, 5,131 V | 10 | 64,33 mV | 2,49 mV | 3,76 mV |
| D3 · VD, cùng nguồn 5,174 V | 7 | 72,89 mV | 2,24 mV | 8,37 mV |
| D3 · VD, báo cáo KIT 15 | 1 | 89,98 mV | 5,21 mV | 5,21 mV |
| CE2 · IE tĩnh | 8 | 0,0947 mA | 0,0792 mA | 0,1316 mA |
| CE2 · Vout, chưa biết Vin thực | 8 | 1,284 Vpp | **1,109 Vpp** | 2,031 Vpp |
| MOSFET Q2 · VDS quanh vùng chuyển | 6 | 7,449 V | 0,0216 V | 0,0951 V |
| JFET · VDS tại A–E, nhóm đối chiếu khác | 5 | 2,845 V | 0,249 V | 0,479 V |

### So với LTspice

| Điều kiện | Số trường hợp | MAE Vout trước | MAE Vout hiện tại | Chênh lớn nhất hiện tại |
| --- | ---: | ---: | ---: | ---: |
| Chỉnh lưu, cùng mức cài trên máy phát | 8 | 942,63 mV | 0,0031 mV | 0,0108 mV |
| Chỉnh lưu, đã bù tải để đưa Vin về mục tiêu | 8 | — | 0,0046 mV | 0,0165 mV |
| CE1, CE2 và CC | 32 | 248,78 mV | 5,06 mV | 26,02 mV |
| Riêng CE2, POT nằm giữa các mốc nội suy | 12 | — | 0,498 mV | 2,65 mV |
| LM358, 10 thăm ở mức offset gợi ý, máy phát 50 Ω | 10 | — | 0,294 mV | 0,411 mV |
| LM358, toàn bộ cấu hình trong miền hợp lệ | 65 | — | 0,546 mV | 1,70 mV |

Hai nhóm CE2 và LM358 có các hàng là tập con của hàng khác. Trị số giữa hai mô hình có thể rất sát vì cùng đặc tính linh kiện và tham số nguồn. Sai số này không bao gồm dung sai linh kiện, tải que đo, nhiễu hay khác biệt nhiệt độ.

## Lab 1 · Số đọc VOM

Đối chiếu nhóm chân theo [ảnh và phân vùng bo](README.md#đo-trên-kit-lab-1), tài liệu Lab 01 và [một báo cáo thực hành công khai](https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-thanh-pho-ho-chi-minh/cac-thiet-bi-mach-dien-tu/bao-cao-thuc-hanh-mon-cac-thiet-bi-mach-dien-tu-lab01-23520488/144067662?origin=related-document). Chọn thang đo và cặp chân trước khi kết luận từ OL. Khi đo điện trở nhỏ, thử chập que, bù dây bằng REL hoặc NULL rồi đo lại. Ví dụ, R1 trong mô hình là 1,2 Ω, hai dây thêm 0,2 Ω. Khi chưa bù, đồng hồ đọc 1,4 Ω.

**So với một KIT khác.** [Bảng kết quả của KIT 0018](https://www.studocu.vn/vn/document/hutech-university-of-technology/tai-lieu-thiet-bi/bao-cao-thuc-hanh-mon-cac-thiet-bi-mach-dien-tu-lab01-hdth-2026/164314065) có cùng nhóm linh kiện. Bảng dưới lấy mức mô phỏng khi chưa bù dây, dùng số đo ghi trong báo cáo để tính chênh lệch. Các số được làm tròn khác nhau giữa hai bên.

| Linh kiện | Mô phỏng | KIT 0018 | Chênh lệch tuyệt đối |
| --- | ---: | ---: | ---: |
| R1 | 1,4 Ω | 2 Ω | 0,6 Ω |
| R2 | 219,4 Ω | 218 Ω | 1,4 Ω |
| R3 và R4, mỗi con | 1 kΩ | 1 kΩ | 0 Ω ở độ phân giải đã ghi |
| R5 | 0,4 Ω | 0 Ω | 0,4 Ω |
| R6 | 10,11 kΩ | 10 kΩ | 0,11 kΩ |
| C1 | 975 nF | 979 nF | 4 nF |
| C2 | 10,91 µF | 10 µF | 0,91 µF |
| C3 | 28,54 nF | 26 nF | 2,54 nF |

Các trị số mẫu của tụ lấy từ báo cáo KIT 04 trong bộ tài liệu lớp. Đây là ví dụ cho một bộ linh kiện. Với R1 và R5, báo cáo của KIT 0018 chưa cho biết đã bù điện trở dây hay chưa. Khi đo, hãy ghi cả giá trị chập hai que và giá trị đã bù. Đừng suy ra linh kiện hỏng chỉ vì khác số mẫu.

Chế độ diode của MOSFET giả sử cổng đã xả, VGS = 0. Phần mềm không mô tả quá trình nạp và giữ điện tích ở cổng. Chưa có bộ mốc độc lập để ước lượng sai lệch trên nhiều bo cho tất cả linh kiện của Lab 1.

## Lab 2 · Diode và chỉnh lưu

**Đặc tuyến I–V.** Đo R tổng sau khi rút nguồn. Giữ nguyên POT, cấp lại nguồn rồi đo V và VD. Phiếu chỉ ghép các lượt hợp lệ của cùng một điểm. Dòng theo mA bằng 1000 × (V − VD) / R khi R tính bằng Ω.

- Với [bảng đo Lab 02](https://www.scribd.com/document/1051983745/LAB02-Nguyenduc-23520306), ba điểm ở R bằng 107, 1094,3 và 6950 Ω dùng để chỉnh D1. Hai điểm 118,4 và 8080 Ω dùng cho D3. Bảy dòng khác của mỗi diode được giữ lại để đối chiếu VD. Đặt nguồn theo báo cáo khi chạy phép so sánh. Trong bài thường, web dùng nguồn danh định của đề. Dòng được tính theo định luật điện áp, do một số dòng ghi tay không khớp với V, VD và R. Điểm 10,45 kΩ nằm ngoài dải R của bài.
- [Báo cáo trên KIT 15](https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-thanh-pho-ho-chi-minh/cac-thiet-bi-va-mach-dien-tu/bao-cao-thuc-hanh-mach-chinh-luu-kit-15/149412309) cho phép kiểm tra riêng một điểm 1N5819. Với R = 787 Ω và nguồn 5,210 V, báo cáo ghi 0,238 V. Mô hình cho 0,2432 V.
- [Bảng đo của KIT 03](https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-thanh-pho-ho-chi-minh/cac-thiet-bi-mach-va-dien-tu/bao-cao-thuc-hanh-lab02-khao-sat-diode-va-mach-chinh-luu/160479338?origin=related-document) cho thêm 10 điểm để kiểm tra D3 và 8 điểm cho D2 ở nguồn 5,131 V. Cả 10 điểm D3 dùng để đối chiếu. Với D2, ba mốc R = 1 072, 4 062 và 8 150 Ω dùng để nội suy VD theo logarit dòng ngược. Dòng tại mỗi mốc tính từ V, VD và R. Năm điểm còn lại của cùng KIT dùng để kiểm tra. Báo cáo đầu tiên có cảnh báo về D2 nên không lấy đường D2 của báo cáo đó.
- **D2, 1N4728**. Điện áp 3,3 V ứng với dòng thử 76 mA theo [bảng dữ liệu Vishay](https://www.vishay.com/docs/85816/1n4728a.pdf#page=2). Trong phép quét này, dòng thấp hơn nhiều. Web lấy điểm danh định làm mốc cuối để nối tiếp đường cong. Ngoài miền khoảng 0,34–1,99 mA chỉ có ước tính. Không tăng nguồn trên KIT để cố đạt dòng thử. D4 LED vẫn dùng đặc tuyến gần đúng.

**Năm điểm D2 dành cho kiểm tra** với nguồn 5,131 V theo báo cáo. Bàn luyện mặc định cấp 5 V nên kết quả tại cùng R có thể khác.

| R tổng (Ω) | VD báo cáo (V) | VD mô phỏng (V) | Độ lệch (mV) |
| ---: | ---: | ---: | ---: |
| 2 081 | 2,787 | 2,79661 | 9,61 |
| 3 081 | 2,662 | 2,67333 | 11,33 |
| 5 077 | 2,520 | 2,52244 | 2,44 |
| 6 043 | 2,470 | 2,47268 | 2,68 |
| 7 090 | 2,425 | 2,42695 | 1,95 |

**Thử lại trên web.** Mở Lab 2 → Zener 3,3 V → Đo R, nguồn và diode. Tại POT2 = 2 kΩ, R tổng là 2 100 Ω. Ghi lần lượt R, V và VD theo hướng dẫn. Với V = 5 V, web cho VD ≈ 2,776 V và ID ≈ (5 − 2,776) / 2 100 × 1 000 ≈ 1,059 mA. Trên KIT thật hãy thay cả ba số bằng giá trị đo.

**Chỉnh lưu.** Trong Bảng 2.6, Vin là Vpp ở đầu vào KIT. Bảng 2.5 ghi biên độ và không chỉ rõ p-p như Bảng 2.6. Bản luyện chọn Vpp tại KIT cho cả hai bảng, ghi thêm đỉnh và đáy để người học đổi cách biểu diễn. Với sin đối xứng không tải, Vpp = 2Vp. Với tải bán kỳ, hai đỉnh tại KIT có thể lệch nhau.

Máy phát HiZ trong mô hình còn 50 Ω nối tiếp, theo [hướng dẫn SDG6000X](https://siglentna.com/wp-content/uploads/dlm_uploads/2025/09/SDG6000X_UserManual_EN02C.pdf#page=95). Chỉnh lưu dùng tải 100 Ω, sin 50 Hz, offset 0 V và [mô hình 1N4001](https://github.com/aditmekka/LTspice-Library/blob/main/cmp/standard.dio). Cầu có hai diode dẫn mỗi bán kỳ. Bán kỳ đơn có một diode và gần như không tải ở nửa âm. Ở cầu, nếu đặt 12 Vpp thì Vin chỉ còn khoảng 8,998 Vpp. Các mức sau được tính cho bộ tham số này, cần nhìn lại CH1 trên máy thật.

| Vin yêu cầu tại KIT (Vpp) | Cài máy bán kỳ (Vpp) | V tải bán kỳ (Vpp) | Cài máy toàn kỳ (Vpp) | V tải toàn kỳ (Vpp) |
| ---: | ---: | ---: | ---: | ---: |
| 12 | 14,094 | 4,187 | 16,461 | 4,461 |
| 9 | 10,501 | 3,001 | 12,003 | 3,003 |
| 6 | 6,911 | 1,822 | 7,570 | 1,570 |
| 3 | 3,332 | 0,664 | 3,257 | 0,257 |

**Chú ý điểm mass.** Nhãn thực trên KIT mẫu cho T18 (+), T17 (−), đảo số so với PDF Rev 1.1. Bài vi sai chỉ mô phỏng đầu dò cách ly. Với hai đầu dò thông thường có mass chung, trong bài Math, đặt cả hai mass cùng T16, CH1 ở T18, CH2 ở T17 và lấy CH1 − CH2. Tránh kẹp mass thường vào hai nút khác điện thế. Xem [khuyến cáo của Tektronix về đo vi sai và nối đất](https://www.tek.com/en/documents/technical-brief/floating-oscilloscope-measurements-and-operator-protection).

## Lab 3 · BJT và hai giắc nguồn

Trong cùng một mạch, chỉ nguồn được jumper H chọn mới làm thay đổi điểm phân cực. Khi cấp điện cho giắc còn lại mà ngắt nhánh được chọn, mạch vẫn mất phân cực. Nhãn CC dùng theo ảnh bo, J6 ở dưới là 12 V, J5 ở trên là 5 V. Tắt máy phát và hai nhánh nguồn trước khi chuyển H.

| Mạch | Giắc 12 V | Giắc 5 V | Chọn mức | VB mô phỏng 12 V | VB mô phỏng 5 V |
| --- | --- | --- | --- | ---: | ---: |
| CE1 | J1 | J2 | H1 | 2,374 V | 1,002 V |
| CE2 | J3 | J4 | H2 | 2,051 V | 0,869 V |
| CC | J6 | J5 | H3 | 7,981 V | 3,346 V |

Đây là số kiểm tra việc chọn nguồn ở trạng thái ban đầu của từng mạch. Trong từng lần thử trên bàn 2D và 3D, khi tắt riêng nhánh dự phòng, VB giữ nguyên. Đổi H khi còn điện bị chặn. Bật cả hai nhánh không cộng hai điện áp.

**Cách so sánh.** Web coi biên độ sin 0,01 V, 0,1 V và 0,5 V của hướng dẫn là giá trị đỉnh. Ở 10 kHz, lần lượt cài 20 mVpp, 200 mVpp và 1 Vpp. Đọc lại Vin ngay trên mạch, nhất là CE2 do có điện trở nối tiếp đầu vào. Trong bảng DC, so VCE với VC − VE và IE với IC + IB sau khi quy về cùng đơn vị. Bảng AC dùng β theo đề khi ước tính trở kháng. Riêng CC, Ai lấy theo dòng qua tải chia dòng tín hiệu vào toàn mạch. Xem lý thuyết về [mạch emitter chung](https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Semiconductor_Devices_-_Theory_and_Application_%28Fiore%29/07%3A_BJT_Small_Signal_Amplifiers/7.3%3A_Common_Emitter_Amplifier) và [collector chung](https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Semiconductor_Devices_-_Theory_and_Application_%28Fiore%29/07%3A_BJT_Small_Signal_Amplifiers/7.4%3A_Common_Collector_Amplifier).

**Mô hình.** Phần DC giải dòng của transistor theo điều kiện mạch. Phần AC có trở kháng ra 50 Ω của máy phát, tụ ghép, tụ bypass và tải. Với CE2 ở 10 kHz và hai mức 20/200 mVpp, web nội suy các dạng sóng LTspice khi đã ổn định. Lưới có 26 vị trí POT1 mỗi mức nguồn, cách nhau 400 Ω, 192 mẫu mỗi chu kỳ. Trong 14 phép so sánh CE2 có hai phép ở 0 Ω trùng vị trí lấy mẫu. 12 phép ở 1, 2,5, 5 và 7,5 kΩ nằm ngoài các mốc đó. Ngoài miền nội suy, mô hình giải tích chỉ gần đúng.

### Đối chiếu DC ở hai mức nguồn

[Báo cáo Lab 03, Bảng 3, 8 và 13](https://www.scribd.com/document/1047351339/LeAnhTu-24521908-lab3-1) có số đo trên KIT của CE1, CE2 và CC ở cả hai mức nguồn. Mỗi dòng dưới đây so sáu điểm, với POT1 của CE2 đặt 0 Ω. Sáu điểm này dùng để kiểm tra sau khi xây dựng mô hình. Web giữ nguồn danh định 12 V và 5 V. Nhóm đo tại collector của CC được 12,19 V và 5,10 V. Khoảng chênh nguồn cũng góp vào sai lệch.

| Đại lượng | MAE trước | MAE hiện tại | Chênh lớn nhất hiện tại |
| --- | ---: | ---: | ---: |
| IB (µA) | 8,273 | 5,155 | 19,054 |
| IC (mA) | 0,371 | 0,351 | 1,149 |
| IE (mA) | 0,351 | 0,335 | 1,072 |
| VE (V) | 0,206 | 0,190 | 0,512 |
| VB (V) | 0,149 | 0,113 | 0,329 |
| VC (V) | 0,206 | 0,139 | 0,312 |

Chênh lệch dòng base lớn nhất ở CC cấp 12 V. Web cho 66,75 µA và báo cáo ghi 47,7 µA. Nếu tính β DC từ IC/IB ở điểm này, web cho khoảng 229, còn số của nhóm cho khoảng 345. Do đó cần đo riêng IB và IC trên bo của mình. Không thể dùng riêng giá trị β danh định để suy ra chính xác dòng trên từng transistor.

### Đặt CH1 ở T10 hay T11 có ảnh hưởng gì?

[Ảnh đầu trang 13 của một báo cáo Lab 3 khác](https://github.com/xp1708/CE124/blob/9896b52d5ad4eba3c88b51f6f0daaf7ff8033e1a/Tailieu_Lab/Lab03_CE124_BaoCao.pdf#page=13) cho thấy **CH1 = 216 mVpp, CH2 = 1,64 Vpp**. Hai sóng ngược pha. Mạch dùng nguồn 12 V, POT nhỏ nhất và CH2 báo 998 Hz. Trong [sơ đồ ở trang 13](https://github.com/Khoiisme1905/CE124/blob/317dcf74d24b8c112a910ccccdbad98a1f13bf57/Lab3_22520696_DuongAnhKhoi.pdf#page=13), giữa T10 và T11 có R6 và C4. T10 nằm ở đầu vào KIT, T11 ở phía base transistor. Ảnh hiện sóng không cho thấy vị trí que CH1 nên thử cả hai cách đặt.

| Giả định vị trí CH1 | Mức máy phát HiZ để CH1 đọc 216 mVpp | T12 trên web | T12 trong LTspice | Chênh giữa web và CH2 trong ảnh |
| --- | ---: | ---: | ---: | ---: |
| T10 | 217,38 mVpp | 1,691 Vpp | 1,689 Vpp | 0,051 Vpp |
| T11 | 234,14 mVpp | 1,821 Vpp | 1,820 Vpp | 0,181 Vpp |

Để lặp lại phép thử, chọn CE2, đặt POT1 ở 0 Ω và phát sin 998 Hz, offset 0 V. Chỉnh mức phát đến khi **CH1** đọc đúng, sau đó mới so **CH2**. LTspice dùng lại mức máy phát đã tìm trên web, giữ điện trở ra 50 Ω. Hai dòng trên là hai giả thiết cho cùng một tấm ảnh. Chưa thể kết luận nhóm đã đặt que ở T10 chỉ vì chênh ít hơn. Đây cũng là tần số khác bài 10 kHz trong Bảng 11 nên không gộp vào sai lệch tám điểm của bảng.

### Đối chiếu Bảng 11 và từng ảnh hiện sóng

Đơn vị IE là mA, Vout là Vpp. Cột cuối liên kết trực tiếp đến ảnh nguồn đã có trong thư viện lớp. ΔV là khoảng cách giữa hai con trỏ, phụ thuộc vị trí đặt của người đo.

| VCC | POT1 | IE web | IE ghi | Vout web | Vout ghi | ΔV trong ảnh |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 12 V | 1 kΩ | 1,428 | 1,560 | 1,817 | 0,230 | [0,230 V](web/assets/r3-45.jpg) |
| 12 V | 2,5 kΩ | 1,400 | 1,520 | 1,831 | 0,114 | [0,124 V](web/assets/r3-46.jpg) |
| 12 V | 5 kΩ | 1,156 | 1,210 | 1,133 | 1,020 | [1,020 V](web/assets/r3-47.jpg) |
| 12 V | 7,5 kΩ | 0,965 | 0,991 | 0,673 | 0,264 | [0,264 V](web/assets/r3-48.jpg) |
| 5 V | 1 kΩ | 0,234 | 0,307 | 1,527 | 0,210 | [0,210 V](web/assets/r3-49.jpg) |
| 5 V | 2,5 kΩ | 0,232 | 0,306 | 1,858 | 0,254 | [0,254 V](web/assets/r3-50.jpg) |
| 5 V | 5 kΩ | 0,230 | 0,306 | 2,355 | 0,324 | [0,324 V](web/assets/r3-51.jpg) |
| 5 V | 7,5 kΩ | 0,228 | 0,307 | 2,789 | 2,880 | [2,880 V](web/assets/r3-52.jpg) |

Ở 12 V, POT1 = 2,5 kΩ, ảnh ghi 82 mV và −42 mV, tức ΔV = 124 mV. Bảng 11 ghi 114 mV. Để có thể kiểm tra lại phép so sánh, cột **Vout ghi** và thống kê MAE giữ số của bảng. Ảnh chỉ hiện một kênh, chưa xác nhận được Vin thực, vị trí đầu đo và thiết lập đầu dò ở từng lượt. Vì thế các số này chỉ dùng để xem lại, không quyết định điểm.

**Nếu kết quả lệch nhiều**, đọc đồng thời CH1 và CH2, kiểm tra hệ số trên dây và menu từng kênh, kiểm tra điểm lấy tín hiệu trước hoặc sau tụ, ghi VCC, POT1 và IE. Khi sóng đã bị xén, chỉ mô tả dạng sóng và tỉ số Vpp, tránh suy ra độ lợi tuyến tính.

Đã đối chiếu thêm [bài BJT của một nhóm CE124](https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-thanh-pho-ho-chi-minh/cac-thiet-bi-va-mach-dien-tu/ce124-lab3-4-wwww/110260786) về quy trình thay POT và nguồn. Những bảng thiếu Vin thực hoặc vi phạm cân bằng dòng, chẳng hạn trong [một báo cáo Lab 03 khác](https://www.scribd.com/document/1044757643/LAB03), không được dùng để ép mô hình khớp Vout.

## Lab 4 · Khảo sát FET

- **Q2** dùng đặc tuyến của mẫu MOSFET cấp từ nguồn đo 12,49 V với mức cổng thấp hơn số cài khoảng 10 mV. Lấy hai mốc 2,99 và 3,49 V để ước lượng vùng chuyển. Sáu điểm VGS ở 3,09, 3,19, 3,29, 3,39, 3,59 và 3,69 V dùng để đối chiếu. Đây là dữ liệu của cùng một báo cáo. Phép đo Square 1 Hz, duty 99,09% trong bản tập lấy mức cao để xấp xỉ DC. Giá trị trên VOM thật còn tùy cách lấy mẫu.
- **JFET** tính ID từ đường tải và đặc tính truyền. Mẫu lớp cho MAE VDS khoảng 0,090 V ở năm điểm. Trên [bảng đo của nhóm khác](https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin/cac-thiet-bi-mach-dien-tu/ce124-lab4de-bai-de-bai-lab-4/114158968), MAE VDS là 0,249 V và MAE VGS là 3,97 mV. [Một nhóm khác nữa](https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin/cac-thiet-bi-mach-dien-tu/ce124-lab4-nhom11-mo-ta/114269581) ghi VDS tối đa khoảng 8 V. Điểm A–E được lấy theo khoảng biến thiên của từng mẫu, không áp cùng một giá trị POT cho các bo.
- **Q3** có các mốc VGS bám theo bài của nhóm, khác Q2. VDS chênh trung bình 0,159 V trên năm điểm của cùng bộ số liệu. Dải điện áp ngưỡng IRF540N trong [bảng thông số Infineon](https://www.infineon.com/assets/row/public/documents/24/49/infineon-irf540n-datasheet-en.pdf) được xác định ở dòng thử cụ thể. Không dùng một điện áp ngưỡng duy nhất cho mọi transistor.
- Tại một điểm tĩnh, kiểm tra ID theo VRD/RD và VDD ≈ VRD + VDS + VRS. Đo dòng trực tiếp qua jumper đã mở và mắc VOM nối tiếp. Phần AC của FET là mô hình gần đúng, chưa có bộ ảnh đủ hai kênh để đánh giá biên độ như phép đo DC.

## Lab 5 · Khuếch đại, so sánh, ADC và cầu Wien

### Hình 1 và Hình 2

Phân biệt **mức cài máy**, **Vin tại KIT** và **Vout trên CH2**. Trên bàn tập có điện trở ra 50 Ω. Với Hình 1, Ri = 1 kΩ và tín hiệu chưa xén, nếu đặt máy 1 Vpp ở HiZ thì CH1 tại KIT xấp xỉ 0,952 Vpp. Với Rf = 3 kΩ, CH2 xấp xỉ 2,857 Vpp. Lấy dấu theo quan hệ pha, A ≈ −2,857 / 0,952 ≈ −3. Hình 2 có trở kháng vào cao và A lý tưởng bằng 1 + Rf/Ri.

Gói [hai sơ đồ LTspice](web/resources/CE124-Lab5-LM358.zip) dùng nguồn áp trực tiếp ở Vin. Muốn so sánh ngang điều kiện, phân biệt các lần chạy từ sơ đồ gốc với các lần đã thêm 50 Ω trong [bộ đối chiếu tải máy phát](qa/amplifier.py). Sơ đồ gốc được kiểm tra lại với 10 thăm, mỗi thăm có hai trường hợp offset. Trong bộ có điện trở nguồn, 65/71 cấu hình nằm trong miền mô hình. Sáu cấu hình đẩy điện áp **ngay ở chân vào IC** xuống dưới −0,3 V. Khi đó phần mềm cảnh báo, chặn ghi kết quả và chỉ minh họa sóng. Các cấu hình bị chặn vẫn được báo riêng khi chạy kiểm thử. Xem [TI SLOA277B, mục 2.4](https://www.ti.com/lit/an/sloa277b/sloa277b.pdf#page=8).

Ở Bảng 2 và 4, bản luyện dùng mốc offset bằng nửa Vpp có dấu theo sơ đồ. Nếu tại mốc đó sóng bị xén nhưng mức vào còn trong miền mô hình, phiếu cho ghi biên độ với trạng thái **Xén**. Để trống A đo. A tính theo Rf vẫn có thể dùng để đối chiếu. Ở bài thi thử, cần điều chỉnh để tín hiệu nằm trong vùng tuyến tính. Dịch Position hoặc đổi V/div chỉ thay đổi cách quan sát.

### Ba mạch mở rộng trên ảnh KIT

| Bài | Thao tác và điều kiện kiểm tra | Phạm vi |
| --- | --- | --- |
| So sánh | Cấp J2, đặt H1 và H2 về GND, chọn H3 về −12 V và chỉnh POT3. Đổi H3 về GND khi chuyển bài. J3 cấp mốc 5 V, J4 cấp 3,3 V. Ghi 10 cặp điện áp. | Mức bão hòa chỉ ước tính. Gần ngưỡng, chênh lệch rất nhỏ hoặc ngoài dải vào có thể làm kết quả khác nhau giữa các IC. Xem [LM741](https://www.ti.com/lit/ds/symlink/lm741.pdf). |
| ADC | J5 cấp 12 V cho cầu chia và khối tương tự. J6 cấp 5 V cho bộ mã hóa. Đóng HD2 để quét POT5, mở HD2 trước khi chuyển sang đầu vào từ máy phát. | Mô hình so sánh theo ngưỡng lý tưởng. Đối chiếu [LM348](https://www.ti.com/product/LM348), [SN74LS148](https://www.ti.com/lit/ds/symlink/sn74ls148.pdf) và [bài thực hành ADC](https://www.studocu.vn/vn/document/university-of-information-technology/thiet-bi-va-mach-dien-tu/lab05-hdth-tuan-pt-2026-thuc-hanh-mach-khuech-dai-opamp/164229345). |
| Cầu Wien | J7 cấp ±12 V. Đóng HD3, HD4, HD5, chỉnh POT6 tới khi có sóng sin. Ghi tần số, ngắt điện, nhấc đầu dò và tháo ba jumper trước khi đo hai phần của POT6. | Với R = 10 kΩ và C = 10 nF, f = 1/(2πRC) ≈ 1591,55 Hz. Một báo cáo đo 1585 Hz, chênh 6,55 Hz. Thời gian khởi động và biên độ ổn định chỉ minh họa. |

**Cách đọc ADC.** Từ gần 0 V tăng dần, thứ tự đèn là U7, U6, U5, sáng = 1. Tại các ngưỡng lý tưởng 2,4, 4,8, 7,2 và 9,6 V, mã lần lượt chuyển từ 100 qua 011, 010, 001 đến 000. Mẫu lớp ghi nhận năm mã tương ứng tại 0, 2,45, 5, 7,37 và 9,8 V. Đó là các điểm đọc mã, chưa đủ để tính sai số chuyển ngưỡng.

Khi thử ADC bằng sin 12 Vpp, offset +6 V, dải lý tưởng là 0 đến 12 V. Bài 2D dùng nguồn lý tưởng riêng cho yêu cầu này. Trước khi thực hiện ngoài phòng lab, kiểm tra giới hạn biên độ kết hợp offset của đúng máy phát và đo lại ở T15. Không giả định máy nào cũng đạt mức đó. Xem [thông số SDG6000X](https://siglentna.com/wp-content/uploads/dlm_uploads/2020/12/SDG6000XServiceManual_SM0206X-E01C.pdf#page=21).

<a id="chay-lai"></a>
## Chạy lại phép so sánh

Đứng ở thư mục chứa `build.cjs`. Hai lệnh Node.js dùng các bảng số trong `qa/reference-*.json`. Hai lệnh Python kiểm tra riêng 6 điểm phân cực BJT của nhóm đối chiếu. Các lệnh có `--baseline` cần lịch sử Git chứa commit gốc.

```powershell
node qa/realism.cjs --rows
node qa/realism.cjs --baseline
python -X utf8 qa/compare_bjt.py --rows
python -X utf8 qa/compare_ce2.py
python -X utf8 qa/compare_bjt.py --baseline
```

Muốn chạy lại từ mạch, dùng máy Windows có LTspice và Python 3. Các script gọi LTspice tuần tự, đặt một luồng cho bộ giải. Bản ghi hình và video hướng dẫn không cần thiết cho phép so sánh này.

| Lệnh | Đầu ra để kiểm tra |
| --- | --- |
| `python -X utf8 qa/rectifier.py` | `qa/rect-check/comparison.json`, 8 mức cài và 8 mức đã bù |
| `python -X utf8 qa/bjt.py` | `qa/bjt-loaded/compare.json`, 32 trường hợp BJT |
| `python -X utf8 qa/compare_ce2.py --spice` | Hai lần ở 998 Hz, so T12 của web với LTspice khi đặt CH1 tại T10 hoặc T11 |
| `python -X utf8 qa/bjt-trace.py` | `qa/bjt-loaded/ce2-grid.js`, bảng nội suy trước khi đưa vào mã nguồn |
| `python -X utf8 qa/amplifier.py` | `qa/amp-check/comparison.json`, 71 trường hợp có điện trở nguồn |
| `python -X utf8 qa/ltspice.py` | `qa/audit/v2/lt-run/results.json`, kiểm tra lại gói sơ đồ đi kèm |

Để kiểm tra độc lập, so từng đầu ra với tệp tương ứng trong mã nguồn trước khi thay các mốc tham chiếu. Chương trình chạy lại lưới CE2 có dùng bộ nhớ đệm. Tạo thư mục làm việc mới khi thay đổi tham số lưới. [Kết quả kiểm thử bản phát hành](Kiem-thu-CE124.md) ghi riêng kiểm thử phần mềm, bảng LTspice và hai gói tải về.

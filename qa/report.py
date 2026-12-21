"""Validate a complete CE124 Studio release, then produce the public QA note.
Run from the root. No ignored paths or machine-specific logs are linked in the note.
"""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
from zipfile import ZipFile

from compare_bjt import compare as compare_bjt
from compare_ce2 import scenarios as ce2_inputs
from package import lite_copy

root = Path("qa/audit/v2")
dist = "CE124-Lab01-05"
modes = ["qa", "web", "edge", "full", "lite"]
counts = [40, 144, 86, 102]
total = sum(counts)
if not __debug__:
    raise SystemExit("Run with Python assertions enabled")


def read(file):
    return Path(file).read_text(encoding="utf-8-sig")


def digest(file):
    with Path(file).open("rb") as stream:
        h = hashlib.sha256()
        for chunk in iter(lambda: stream.read(2**20), b""):
            h.update(chunk)
        return h.hexdigest()


def num(n, places=2):
    return f"{n:.{places}f}".replace(".", ",")


def suite(mode, flag):
    return subprocess.check_output(["node", "qa/suite.cjs", mode, flag], encoding="utf-8").strip()


def log(mode, test):
    return read(root / mode / (test.replace(":", "_") + ".log"))


def verify_suite(mode):
    folder = root / mode
    tasks = json.loads(suite(mode, "--list"))
    report = json.loads(read(folder / "results.json"))
    assert sorted(a["case"] for a in report) == sorted(tasks), f"Incomplete {mode}"
    assert suite(mode, "--fingerprint") == read(folder / "inputs.sha256"), f"Stale {mode} inputs"
    for item in report:
        name = item["case"]
        assert item["ok"] and item["code"] == 0, (mode, name)
        content = log(mode, name)
        assert content.strip() and "[CE124-QA-STOP]" not in content, (mode, name)
        if "Hardware WebGL:" in content:
            assert not re.search("swiftshader|llvmpipe|software raster", content, re.I), (mode, name)
    if mode != "qa":
        assert "Offline OK, no network requests or console errors" in log(mode, "portable")
        m = re.search(r"total (\d+) images (\d+) videos errors 0", log(mode, "media"))
        assert m and int(m[1]) >= 48 and int(m[2]) == (0 if mode == "lite" else 11), mode
    return len(tasks)


def verify_source():
    n = verify_suite("qa")
    for name in ("walk", "walk:o", "walk:3", "walk:3o"):
        s = log("qa", name)
        for lab, count in enumerate(counts, 1):
            assert f"Lab {lab} {count} of {count} {count} rows" in s, name
        assert f"{total} all CSV files tested. Failures 0" in s
    for name in ("lab5", "lab5:3"):
        assert "All 10 Lab 5 draws passed" in log("qa", name)
    for name in ("offsets", "offsets:3"):
        assert "10 tickets x 2" in log("qa", name)
    for name in ("dual", "dual:3"):
        assert all(k + " VB 12V" in log("qa", name) for k in ("ce1", "ce2", "cc"))
    assert log("qa", "bjtSummary").count("Kirchhoff") == 3
    assert log("qa", "sweep").count("groups, missing reading") == 8
    assert all(f"d{i} 10 groups" in log("qa", "sweep") for i in range(1, 5))
    assert "KIT03/d2 mV 5 " in log("qa", "realism")
    assert "KIT03/d3 mV 10 " in log("qa", "realism")
    assert "PASS 10 AC then RF" in log("qa", "tables")
    assert "30 layouts OK" in log("qa", "extra")
    for label in ("256 comparator", "5001 ADC", "all 8 jumper"):
        assert label in log("qa", "multirail")
    for name, check in [("dialog", "keyboard focus OK"), ("touch", "Passed touch"),
                        ("desk5:st", "restart and custom task bounds OK")]:
        assert check in log("qa", name), name
    layouts = []
    for label, case in [("qa-boards", "bounds:fa"), ("qa-layout-flat", "bounds:f"),
                        ("qa-layout-3d", "bounds:3")]:
        rows = json.loads(read(root / (label + ".json")))
        assert len(rows) > 0 and f"{len(rows)} viewports checked. 0 issues" in log("qa", case)
        for row in rows:
            assert not any(row.get(k) for k in ("doc", "tiny", "cover", "sides", "cut", "clips")) and row["modal"] <= 1, row
        layouts.append(len(rows))
    lt = json.loads(read(root / "lt-run/results.json"))
    assert len(lt["results"]) == len(lt["clipped"]) == 10
    table = []
    for j, (a, b) in enumerate(zip(lt["results"], lt["clipped"]), 1):
        assert a["index"] == j and a["trace"] == b["trace"] == 361
        assert a["maxErr"] < .0001 and max(a["traceErrors"]) < .005
        assert all(a[k] == b[k] for k in ("k", "r", "v", "f"))
        assert abs(b["o"]) == b["v"] / 2
        table.append(f"| {j} | {a['k']} | {a['r']} | {num(a['v'], 1)} | {a['f']} | {num(a['o'], 2)} | "
                     f"{num(a['measure']['vout_pp'], 4)} | {num(a['measure']['a'], 4)} | "
                     f"{num(b['o'], 2)} | {num(b['values'][1], 4)} |")
    metric = re.search(r"PASS (\d+) comparisons and constraints", log("qa", "realism"))
    assert metric
    return n, layouts, "\n".join(table), metric[1]


def verify_archive(mode, short, videos):
    name = Path(f"{dist}-{short}.zip")
    folder = Path(f"qa/unzip-{mode}")
    base = folder / dist
    expect = {p.relative_to("web").as_posix() for p in Path("web").rglob("*")
              if p.is_file() and (videos or not p.as_posix().startswith("web/Video/"))}
    actual = {p.relative_to(base).as_posix() for p in base.rglob("*") if p.is_file()}
    assert actual == expect, actual ^ expect
    with ZipFile(name) as z:
        files = z.namelist()
        assert len(files) == len(set(files)) == len(expect)
        assert set(files) == {f"{dist}/{f}" for f in expect}
        assert sum(f.endswith(".mp4") for f in files) == videos
        assert z.testzip() is None
        for f in sorted(expect):
            val = digest(base / f)
            assert hashlib.sha256(z.read(f"{dist}/{f}")).hexdigest() == val, f
            source = Path("web") / f
            expected = digest(source) if videos else hashlib.sha256(lite_copy(f, source.read_bytes())).hexdigest()
            assert val == expected, f
    return name, len(files), digest(name)


def verify_samples():
    # A local rerun must agree with the tables used by the web build. A
    # lightweight test checkout is also valid without regenerating the tables.
    files = [
        ("qa/bjt-loaded/ce2-grid.js", "src/ce2-grid.js"),
        ("qa/bjt-loaded/compare.json", "qa/reference-bjt.json"),
        ("qa/amp-check/comparison.json", "qa/reference-amp.json"),
        ("qa/rect-check/comparison.json", "qa/reference-rect.json"),
    ]
    for src, dst in files:
        if Path(src).is_file():
            assert read(src) == read(dst), f"Review LTspice results in {src}"
    numbers = log("qa", "realism")
    assert "Guarded outside input range 6 of 71" in numbers
    assert "Lab 1 · pair tests" in log("qa", "pairs")
    assert log("qa", "tables").count("Bench edges and reload") == 3
    assert "Electrical checks" in log("qa", "science")
    assert "Upgrade OK" in log("qa", "upgrade")
    assert "All 10 Lab 5" in log("qa", "lab5:3")


def verify_streams():
    data = json.loads(read(root / "full-streams.json"))
    movies = sorted((Path("web") / "Video").glob("*.mp4"))
    assert len(data) == len(movies) == 11
    assert [row["name"] for row in data] == [p.name for p in movies]
    assert all(row["sha256"] == digest(movie) for row, movie in zip(data, movies)), "Video changed since decode"
    assert all(row["frames"] > 1 and row["seconds"] > 0 for row in data)
    return sum(row["frames"] for row in data), sum(row["seconds"] for row in data)


def release():
    n, layout, table, metric = verify_source()
    verify_samples()
    dc = compare_bjt()
    t10, t11 = ce2_inputs()
    assert len(dc) == 6 and all(d["count"] == 6 for d in dc.values())
    dc_text = "\n".join(f"| {k} | {num(d['mae'], 3)} | {num(d['maximum'], 3)} |" for k, d in dc.items())
    print("Verified source", n, "suites,", sum(layout), "layouts,", metric, "model comparisons")
    if "--preflight" in sys.argv:
        return
    tests = dict(qa=n)
    tests.update({mode: verify_suite(mode) for mode in modes[1:]})
    web_rows = json.loads(read(root / "web-layout-flat.json"))
    assert len(web_rows) and f"{len(web_rows)} viewports checked. 0 issues" in log("web", "bounds:f")
    frames, seconds = verify_streams()
    archives = [
        verify_archive("full", "Day-du", 11),
        verify_archive("lite", "Khong-video", 0),
    ]
    assets = []
    for path, count, checksum in archives:
        mib = num(path.stat().st_size / 2**20)
        assets.append(f"| [{path.name}](https://github.com/kiennguyen198/CE124-Studio/releases/download/v2.0.0/{path.name}) | {count} | {mib} MiB |")
    checksums = "".join(f"{h.upper()}  {name.name}\n" for name, _, h in archives)
    body = f"""# CE124 Studio v2.0.0 · Kết quả kiểm thử

[Mở trang thực hành](https://kiennguyen198.github.io/CE124-Studio/) · [Cách sử dụng](web/HUONG-DAN.txt) · [Đối chiếu mạch với KIT và LTspice](Doi-chieu-CE124.md)

## Kết quả phát hành

Đạt **{sum(tests.values())}/{sum(tests.values())} ca** trên năm bộ kiểm thử. Cùng một kịch bản trên hai bản đóng gói hoặc hai trình duyệt được tính thành hai ca. Phần kiểm thử tự động đánh giá phần mềm. Sai lệch với các báo cáo thực tế được ghi riêng trong [bảng đối chiếu](Doi-chieu-CE124.md), đặc biệt với Vout của CE2.

| Bộ kiểm thử | Ca đạt | Nội dung |
| --- | ---: | --- |
| Bản thử Chrome | {n} | Ma trận phép đo, đấu dây, nguồn, lưu và mở lại, CSV, hiển thị, mô hình điện |
| Bản phát hành Chrome | {tests['web']} | Mở từ thư mục web, hiển thị 2D và 3D, ảnh, video và thao tác |
| Bản phát hành Edge | {tests['edge']} | Mở ngoại tuyến, cảm ứng giả lập, thao tác, phiếu và tài nguyên |
| ZIP đầy đủ sau giải nén | {tests['full']} | Mở từ tệp, kiểm tra thiết bị, phiếu, thử lại và trình phát |
| ZIP gọn sau giải nén | {tests['lite']} | Thao tác ngoại tuyến, không tải video |

## Đi hết các bài

| Lab | Lượt mỗi tổ hợp | Tổng lượt ghi thử |
| --- | ---: | ---: |
| 1 · Linh kiện | {counts[0]} | {counts[0]*4} |
| 2 · Diode và chỉnh lưu | {counts[1]} | {counts[1]*4} |
| 3 · BJT | {counts[2]} | {counts[2]*4} |
| 4 · FET | {counts[3]} | {counts[3]*4} |
| **Tổng** | **{total}** | **{total*4}** |

Ma trận gồm hai VOM ZOYI và Keysight, mỗi loại thử trên bàn 2D và 3D. Chương trình thao tác qua các điều khiển, thử nhập sai, đọc thiết bị, ghi kết quả và kiểm tra tệp CSV. Khi chạy hàng loạt ở 3D, chế độ kiểm thử cập nhật tọa độ thay cho việc vẽ toàn bộ mỗi khung hình. Các ca trỏ chuột, chạm và kiểm tra giao diện được chạy riêng. Các ca WebGL yêu cầu trình kết xuất phần cứng.

- **Lab 1** kiểm tra cặp đo trên 37 điểm theo nhóm linh kiện, cả hai chiều que, thang đo, OL và bù dây.
- **Lab 2** kiểm tra cả ba đại lượng của từng điểm I–V trên D1–D4, lỗi khi thiếu lượt, chiều biến thiên của đặc tuyến và dữ liệu CSV. Với D2, quét thêm 1.001 vị trí từ 100 đến 10.100 Ω tổng. Kiểm tra Vpp sau sụt áp và phép trừ CH1 − CH2 trên cầu.
- **Lab 3** cắm hai giắc, bật nhánh sai, thử đồng thời hai nguồn và chuyển H khi đang cấp điện. Kiểm tra cơ chế cấp nguồn sau khi mở lại trang, ghép bảng DC và AC theo VCC, đo IE tại từng vị trí POT1 rồi đo sóng.
- **Lab 4** kiểm tra các cặp VGS–VDS của Q2, ghép VGS, VDS, VRD, ID cho JFET và MOSFET. Phiếu cũ thiếu thông tin vẫn đọc được, nhưng lượt không đủ để ghép sẽ cần đo lại.
- **Lab 5** hoàn thành 10 thăm khuếch đại ở 2D và 3D. Thử hệ số đầu dò, đo Rf, đổi offset, mất tín hiệu, lưu kết quả và giới hạn thông số tự đặt. Bảng 2 và 4 có 10 dòng, thêm ba trường hợp sát giới hạn hoặc bị xén, kiểm tra lại sau tải trang và xuất CSV.
- **Ba mạch mở rộng 2D** kiểm tra 256 cấu hình bộ so sánh, 5001 vị trí POT5 của ADC và 8 tổ hợp jumper cầu Wien. Kiểm tra sai mã và nguồn thiếu, hiệu chỉnh, sửa giá trị Bảng 6 đã lưu, khóa POT6 và đo Ω sau khi cách ly.
- **Lưu phiếu** kiểm tra tải lại, trở về sau khi hết giờ thi và khôi phục từ tab ngoại tuyến khi kho lưu chính trống. Thử riêng dữ liệu thiết bị hỏng, hàng sai định dạng và trình duyệt chặn lưu. Khi cả hai nơi lưu đều không dùng được, hãy xuất CSV trước khi đóng trang.
- **Hiển thị** kiểm tra {layout[0]} trường hợp bố trí KIT, {layout[1]} trường hợp 2D và {layout[2]} trường hợp 3D ở bản thử, thêm 30 bố cục của mạch mở rộng. Bản phát hành được kiểm lại ở {len(web_rows)} trường hợp bố trí. Đây là các kích thước và trạng thái cửa sổ do trình duyệt mô phỏng.
- **Mô hình điện** vượt qua {metric} so sánh và điều kiện số học của `qa/realism.cjs`. Số này bao gồm nhiều mẫu trong một chu kỳ. Xem [số cấu hình, phép đo và miền hiệu lực](Doi-chieu-CE124.md).

## Lab 3 · So với một bộ số đo trên KIT

[Đối chiếu sáu điểm phân cực](qa/compare_bjt.py) của CE1, CE2 và CC với các Bảng 3, 8 và 13 trong [báo cáo Lab 3](https://www.scribd.com/document/1047351339/LeAnhTu-24521908-lab3-1). Mỗi đại lượng có sáu giá trị. Cột MAE lấy trung bình trị tuyệt đối của các chênh lệch. Nguồn trong mô phỏng ở mức danh định. Số liệu này chưa cho biết sai số trên các bo khác hoặc khi đo xoay chiều.

| Đại lượng | MAE | Chênh lệch lớn nhất |
| --- | ---: | ---: |
{dc_text}

**CE2, kiểm tra riêng ở 998 Hz.** Ảnh ở [trang 13](https://github.com/xp1708/CE124/blob/9896b52d5ad4eba3c88b51f6f0daaf7ff8033e1a/Tailieu_Lab/Lab03_CE124_BaoCao.pdf#page=13) ghi CH1 216 mVpp và CH2 1,64 Vpp. Giữ số đọc CH1 ở 216 mVpp, [mã đối chiếu](qa/compare_ce2.py) cho ra {num(t10['vo'], 3)} Vpp nếu CH1 ở T10 và {num(t11['vo'], 3)} Vpp nếu ở T11. Chưa biết chân CH1 trong ảnh. Đây là hai cách kiểm tra một ảnh duy nhất. Xem [đối chiếu CE2](Doi-chieu-CE124.md) để phân biệt với Bảng 11 ở 10 kHz.

## Lab 5 · Kiểm tra riêng hai sơ đồ LTspice đi kèm

Bảng dùng nguồn áp trực tiếp ở Vin theo sơ đồ .asc. Trên bàn, máy phát có trở kháng ra 50 Ω nên phải đọc lại CH1. Mỗi thăm chạy một lần ở offset gợi ý và một lần ở mốc ±Vin_pp/2. Mỗi lần so 361 điểm dạng sóng với dữ liệu đã lưu. Cột A có dấu theo mạch. Cột cuối giúp nhận ra trường hợp đáy sóng bị giới hạn.

| Thăm | Hình | Rf (Ω) | Vin (Vpp) | f (Hz) | Offset (V) | Vout (Vpp) | A | Offset biên (V) | Vout tại biên (Vpp) |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
{table}

## Gói ngoại tuyến

| Tệp | Số tệp bên trong | Dung lượng |
| --- | ---: | ---: |
{chr(10).join(assets)}

Đã kiểm tra danh sách tệp, CRC và SHA-256 sau khi giải nén. Hai gói dùng cùng mã mô phỏng, bản gọn bỏ 11 video và điều chỉnh các mục liên quan trong giao diện và hướng dẫn. Đã giải mã đủ hình và tiếng của 11 video trong gói đầy đủ, tổng cộng {frames} khung hình và {num(seconds)} giây. [Tệp SHA-256](SHA256SUMS.txt) dùng để kiểm tra gói tải về.

Xem [cách chạy lại](README.md#dựng-và-kiểm-tra-trên-máy-phát-triển). Báo cáo được tạo bằng `python -X utf8 qa/report.py`. Công cụ đối chiếu dấu vân tay tệp đầu vào, yêu cầu đủ các ca đã định và dừng nếu thiếu kết quả.
"""
    Path("SHA256SUMS.txt").write_text(checksums, encoding="ascii", newline="\n")
    Path("Kiem-thu-CE124.md").write_text(body, encoding="utf8", newline="\n")
    print("Verified", tests, "total", sum(tests.values()))
    print(checksums)


if __name__ == "__main__":
    release()

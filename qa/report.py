"""Build the handover note only after the source and both extracted releases pass."""
from pathlib import Path
from zipfile import ZipFile
import hashlib, json, re, sys
from datetime import datetime
root=Path('qa/audit')
def read(p):
    return p.read_text(encoding='utf-8-sig',errors='replace')
def data(key):
    return json.loads(read(root/(key+'.json')))
def log(mode,test):
    return read(root/mode/(test.replace(':','_')+'.log'))
def num(x,d=1):
    return ('%.*f'%(d,x)).replace('.',',')
def count(n):
    return f'{n:,}'.replace(',','.')
def digest(p):
    with p.open('rb') as stream:return hashlib.file_digest(stream,'sha256').hexdigest().upper()
def check(mode):
    res=data(mode+'/results')
    assert res
    initial={x['case']:x for x in res}
    last=dict(initial)
    # Retain the first run. A failed case can only be superseded by a later successful run.
    follow=root/mode/'partial.json'
    if mode in ('full','lite','edge') and follow.exists() and follow.stat().st_mtime>(root/mode/'results.json').stat().st_mtime:
        for x in data(mode+'/partial'):last[x['case']]=x
    assert all(i['ok'] and i['code']==0 and len(log(mode,i['case']))>0 for i in last.values()),mode
    if mode=='full':
        logs=log('full','attempts')
        assert logs.count('PASS thăm ')==10 and 'Submitted via UI all 10 tickets' in logs
        assert all('Home + resume OK' in log('full',s) for s in ['return','return:3'])
        assert 'Lab4 complete []' in log('full','actions:3')
        if 'attempts' not in last:
            last['attempts']={'case':'attempts','ok':True,'log':'qa/audit/full/attempts.log'}
    if mode in ['lite','full','edge']:
        status=dict(first_attempts=len(initial),first_failures=[k for k,x in initial.items() if not x['ok']],passed=len(last),checks=list(last.values()))
        (root/mode/'verified.json').write_text(json.dumps(status,ensure_ascii=False,indent=2),encoding='utf8')
    return set(last)
base=check('qa')
assert len(base)>=35
for extra,mark in [('dialog','keyboard focus OK'),('offsets','10 tickets x 2'),('offsets:3','10 tickets x 2'),('touch','Passed touch'),('desk5:st','restart and custom task bounds OK'),('bounds:fa','451 viewports checked. 0 issues')]:
    assert mark in log('qa',extra),extra
    base.add(extra)
for name in ['walk','walk:o','walk:3','walk:3o']:
    s=log('qa',name)
    for i,l in enumerate([40,45,70,43],1):
        assert f'Lab {i} {l} of {l}' in s
    assert '198 all CSV files tested. Failures 0' in s
for test in ['lab5','lab5:3']:
    assert 'All 10 Lab 5 draws passed' in log('qa',test)
for name,expected in [('qa-boards',451),('qa-layout-flat',380),('qa-layout-3d',280)]:
    boxes=data(name)
    assert len(boxes)==expected
    for box in boxes:
        assert not any(box[k] for k in ['doc','tiny','cover','sides','cut','clips']) and box['modal']<=1,box
lt=data('lt-run/results')
assert len(lt['results'])==len(lt['clipped'])==10
assert all(row['maxErr']<=.0001 and max(row['traceErrors'])<.005 for row in lt['results'])
lt_text=[]
for i,(a,b) in enumerate(zip(lt['results'],lt['clipped']),1):
    assert all(a[x]==b[x] for x in ('k','r','v','f'))
    assert b['values'][1]<a['values'][1]
    lt_text.append(f"| {i} | {a['k']} | {a['r']} | {str(a['v']).replace('.',',')} | {a['f']} | {str(a['o']).replace('.',',')} | {num(a['measure']['vout_pp'],4)} | {num(a['measure']['a'],4)} | {str(b['o']).replace('.',',')} | {num(b['values'][1],4)} |")
rows='\n'.join(lt_text)
if '--preflight' in sys.argv:
    print('Source checks verified',len(base),'LTspice rows',len(lt_text));sys.exit(0)
release_list=[];hashes=[]
for tag,short,videos in [('full','Day-du',11),('lite','Khong-video',0)]:
    checks=check(tag)
    assert checks.issuperset({'portable','media','edge','actions','actions:3','full','desk5','desk5:3','touch','dialog','offsets'})
    assert 'no network requests or console errors' in log(tag,'portable')
    assert f'48 images {videos} videos errors 0' in log(tag,'media')
    fn=Path('CE124-Lab01-05-'+short+'.zip')
    with ZipFile(fn) as z:
        names=z.namelist()
        assert len(names)==71+videos and sum(n.endswith('.mp4') for n in names)==videos
        assert len(names)==len(set(names)) and not z.testzip()
        for n in names:
            file=Path('qa/unzip-'+tag)/n
            assert file.is_file() and hashlib.sha256(z.read(n)).hexdigest()==digest(file).lower()
            if tag=='full':
                assert digest(file)==digest(Path('web')/Path(n).relative_to('CE124-Lab01-05')),n
    release_list.append(f"| [{'Đầy đủ' if videos else 'Không video'}]({fn}) | {num(fn.stat().st_size/1048576,2)} MiB | {len(names)} | {videos} | {len(checks)}/{len(checks)} |")
    hashes.append(digest(fn)+'  '+fn.name)
links='\n'.join(release_list)
gpu_stats=[]
for name,label,expected in [('portable','Mở đủ năm lab và trở về trang chủ','Offline OK, no network requests or console errors'),('actions','Thao tác và nộp phiếu Lab 1–4','Lab4 complete []'),('desk5','Lab 5, thăm 8, lưu và khôi phục kết quả','restart and custom task bounds OK')]:
    text=read(root/f'gpu-{name}.log')
    assert expected in text and '[CE124-QA-STOP]' not in text
    assert 'Hardware WebGL:' in text and not re.search('swiftshader|llvmpipe|software raster',text,re.I)
    if name=='portable':
        matches=re.findall(r'Lab (\d) rendered on (.+) \d+x\d+',text)
        assert [j for j,_ in matches]==list('12345')
        adapter=matches[0][1]
        assert all(g==adapter for _,g in matches)
    samples,avg,peak=map(int,re.search(r'System CPU samples .*? (\d+) average (\d+) peak (\d+)',text).groups())
    gpu_stats.append(f'| [{label}](qa/audit/gpu-{name}.log) | {samples} | {avg}% | {peak}% |')
gpu_table='\n'.join(gpu_stats)
edge=check('edge')
assert edge.issuperset({'portable','media','touch','dialog','edge','actions','desk5:st'})
edge_browser=log('edge','portable')
assert 'Microsoft Edge' in edge_browser and 'Offline OK' in edge_browser
edge_devices=re.findall(r'Lab (\d) rendered on (.+) \d+x\d+',edge_browser)
assert [n for n,_ in edge_devices]==list('12345')
assert not re.search('swiftshader|llvmpipe|software raster',edge_browser,re.I)
all_media=data('full-streams')
assert len(all_media)==11 and len({x['name'] for x in all_media})==11
frames=sum(i['frames'] for i in all_media)
runtime=round(sum(i['seconds'] for i in all_media))
clock=f'{runtime//60} phút {runtime%60} giây'
date=datetime.now().strftime('%d/%m/%Y')
Path('SHA256SUMS.txt').write_text('\n'.join(hashes)+'\n',encoding='ascii')
result=f"""# CE124 · Kiểm thử Lab 01–05

Bản kiểm tra ngày {date} · Cre: Nguyễn Trung Kiên

[Mở web trên máy này](web/index.html) · [Hướng dẫn](web/HUONG-DAN.txt) · [Mã SHA-256](SHA256SUMS.txt)

## Bản đang mở từ Desktop

Shortcut **CE124 - Lab 01-05 3D** trỏ tới trang chủ trong thư mục web. Trong phiên Chrome thử ngoại tuyến, từng lab đã mở và tạo được vùng vẽ 3D trên GPU phần cứng. Trình duyệt báo cùng một thiết bị ở cả 5 lab.

**{adapter}**

| Lượt thử nối tiếp trên web | Số mẫu | CPU trung bình | CPU cao nhất ghi nhận |
|---|---:|---:|---:|
{gpu_table}

Tải CPU là số đo của cả máy, lấy mẫu cách nhau khoảng một giây. Các số này không cho biết nhiệt độ. Phiên thử dùng hồ sơ Chrome riêng, có thể khác thiết lập tăng tốc đồ họa trong hồ sơ cá nhân.

[Trang chủ](qa/audit/release-home.jpg) · [Đo điện trở ở Lab 1](qa/audit/release-lab1.jpg) · [Máy hiện sóng Lab 5](qa/audit/desk5-3-worksheet.jpg)

## Bản gửi bạn học

Giải nén trọn thư mục rồi mở **CE124-Lab01-05/index.html** bằng Chrome. Bản gọn giữ ảnh, bảng đo và các mạch LTspice. Để xem nhanh trên máy thiếu WebGL 2, chọn **Bàn 2D cho cả 5 lab** ở trang đầu.

| Gói | Dung lượng | Tệp | Video | Nhóm thử sau giải nén |
|---|---:|---:|---:|---:|
{links}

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
- **Tư liệu.** Kiểm tra 48 lượt xem ảnh ở Lab 1–4 và 8 mục đối chiếu ảnh ở Lab 5. Đã mở 11 video bằng Chrome, thử các mốc phát Lab 3–4 và giải mã toàn bộ hình, tiếng bằng FFmpeg. Tổng cộng {count(frames)} khung hình trong khoảng {clock}.

### Thử trên bản giải nén

- Đã chọn lần lượt 10 thăm trên bản đầy đủ bằng cách cố định lượt bốc trong phiên kiểm thử. Tất cả thao tác còn lại đi qua các nút và ô nhập của web. Đã thử điền sai dấu offset và chỉnh lệch hệ số Probe trước khi sửa lại. Mỗi thăm đều hoàn thành đủ 7 bước.
- [Thăm 1](qa/audit/exam-1.jpg) đo giữa R1 và P1 được 2,900 kΩ. [Thăm 8](qa/audit/exam-8.jpg) đo giữa P2 và T11 được 400 Ω. Nếu đo cả Rf thì kết quả phải gồm thêm điện trở 100 Ω.
- Trong lần đầu chạy chuỗi thao tác 3D, công cụ thử dừng khi quay về trang chủ. Đã bổ sung bước đợi trang tải xong, kiểm tra riêng qua logo và nút Back rồi chạy lại chuỗi thao tác. Cả 13 lượt quay lại đều khớp lab, 5 lượt mở lại POT giữ nguyên số đã đặt. Nhật ký đầu tiên và kết quả kiểm tra lại được lưu riêng.
- [Mở cả 5 lab trong Edge](qa/audit/edge/portable.log) cũng dùng GPU. Đã kiểm tra thêm chế độ ngoại tuyến, ảnh, video, VOM, máy hiện sóng, thao tác chạm, nộp phiếu và chuyển sang 2D khi WebGL bị tắt.

## Đối chiếu LTspice ở Lab 5

Đã lấy hai sơ đồ từ [gói LM358](web/resources/CE124-Lab5-LM358.zip), chạy LTspice cho từng thăm với hai giá trị offset và so với dữ liệu trên web. Cột A lấy dấu theo loại mạch. Giá trị Vout là điện áp đỉnh–đỉnh. “Chạm đáy” là trường hợp lý thuyết cho Vout nhỏ nhất bằng 0 V. Đây là số liệu mô phỏng.

| Thăm | Hình | Rf (Ω) | Vin (Vpp) | Hz | Offset (V) | Vout (Vpp) | A | Offset chạm đáy (V) | Vout khi chạm đáy (Vpp) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
{rows}

Trong **Thử offset**, đường xanh dùng mô hình giới hạn 0–10,5 V của web. Chấm tím là kết quả chạy sẵn bằng LTspice ở hai mức so sánh của mỗi thăm. Mô hình LM358 có thể xén đáy sớm hơn. Tệp .asc cần LTspice để thay thông số và mô phỏng lại.

## Giới hạn kiểm thử

Các lượt ban đầu trên Windows dùng SwiftShader để vẽ bằng CPU. Sau khi chuyển bộ thử sang GPU, đã xác minh lại trực tiếp vùng vẽ của từng lab, chạy từng lượt riêng và kiểm tra các luồng chính trên bản phát hành. Cảm ứng được giả lập trong trình duyệt. Một phần kiểm tra hàng loạt gọi trực tiếp các hàm xử lý của bàn thử để giảm thời gian dựng hình. Các lượt bấm, kéo, chạm, nộp bài và mở hai gói đã giải nén kiểm tra thêm luồng sử dụng thực tế. Chưa đối chiếu trên KIT thật, điện thoại vật lý hoặc mọi trình duyệt. Số đọc trên web chỉ dùng để luyện tập.

## Dữ liệu đối chiếu

[Nhật ký kiểm thử chính](qa/audit/qa/results.json) · [Lần đầu giải nén](qa/audit/full/results-first.json) · [Kiểm tra lại](qa/audit/full/partial.json) · [10 thăm](qa/audit/full/attempts.log) · [Bản đầy đủ](qa/audit/full/verified.json) · [Bản gọn](qa/audit/lite/verified.json) · [Edge](qa/audit/edge/verified.json) · [LTspice](qa/audit/lt-run/results.json) · [Giải mã video](qa/audit/full-streams.json)

Khi trình duyệt chuyển việc mở ZIP sang trình tải xuống, nhật ký có thể ghi yêu cầu điều hướng tệp bị hủy. Bài kiểm tra đọc trực tiếp tệp LTspice đã tải, đối chiếu từng byte với tệp gốc. Các nhật ký thuộc thư mục phát triển, nằm ngoài gói gửi bạn học. Nếu chia sẻ công khai, cần kiểm tra quyền sử dụng ảnh và video lớp.
"""
Path('Kiem-thu-CE124.md').write_text(result,encoding='utf-8',newline='\n')
print('Report verified.',links,'Video',clock,'Frames',frames)

"""Pack only the portable, already-built website. Run from project root."""
from pathlib import Path
from zipfile import ZipFile, ZIP_STORED, ZIP_DEFLATED
import sys
import re
import hashlib

site = Path("web")
name = "CE124-Lab01-05"
def replace_once(data, find, repl):
    assert data.count(find)==1, find
    return data.replace(find, repl)

def lite_copy(path,data):
    if path=='js/config.js':
        return replace_once(data,b'window.withVideos=true;',b'window.withVideos=false;')
    if path=='index.html':
        return replace_once(data,b'const withVideos=true;',b'const withVideos=false;')
    if path=='lab5.html':
        assert b'</style>' in data
        return data.replace(b'</style>',b'#lessonClips,#videoStart,#movieFrame{display:none!important}</style>',1)
    if path=='HUONG-DAN.txt':
        text=data.decode('utf-8')
        begin=text.index('• Bản đầy đủ')
        end=text.index('• Lab 5 dùng lại')
        return (text[:begin]+'• Bản gọn giữ ảnh và mô phỏng của cả năm lab. Dùng bản đầy đủ để xem video.\n'+text[end:]).encode('utf-8')
    return data

def check(name,data):
    if name.endswith(('.html','.js','.css')):
        assert b'labQA' not in data and b'window.lab=' not in data and b'plate5:()' not in data, 'This is a QA build, run node build.cjs first'
        assert not re.search(rb'Users[\\/]+24520|[Dd]:[\\/]+CE124',data)
    assert Path(name).suffix in ('.js','.txt','.css','.html','.mp4','.zip','.jpg','.png','.svg')
    assert len(data)>0

def pack(lite=False):
    filename=Path(name+('-Khong-video' if lite else '-Day-du')+'.zip')
    out=Path("qa") / ('unzip-lite' if lite else 'unzip-full')
    expected={}
    videos=0
    with ZipFile(filename.with_suffix('.tmp'), 'w',compression=ZIP_DEFLATED,compresslevel=8) as z:
        for f in sorted(site.rglob('*')):
            if not f.is_file():continue
            rel=f.relative_to(site).as_posix()
            if lite and rel.startswith('Video/'):continue
            data=f.read_bytes()
            if lite:data=lite_copy(rel,data)
            check(rel,data)
            packed_name=name+'/'+rel
            if f.suffix=='.mp4':videos+=1
            mode=ZIP_STORED if f.suffix in ('.mp4','.jpg','.png','.zip') else ZIP_DEFLATED
            z.writestr(packed_name,data,compress_type=mode)
            expected[packed_name]=hashlib.sha256(data).digest()
    assert videos==(0 if lite else 11)
    assert name+'/index.html' in expected
    with ZipFile(filename.with_suffix('.tmp')) as z:
        assert z.testzip() is None
        assert set(z.namelist())==set(expected)
        z.extractall(out)
    actual={p.relative_to(out).as_posix() for p in (out/name).rglob('*') if p.is_file()}
    assert actual==set(expected),actual.symmetric_difference(expected)
    for rel,digest in expected.items():
        assert hashlib.sha256((out/rel).read_bytes()).digest()==digest,rel
    filename.with_suffix('.tmp').replace(filename)
    print(filename, len(expected), "files",videos,"mp4", round(filename.stat().st_size/(1024*1024),2),'MiB', "CRC and extracted content verified",flush=True)

if __name__=='__main__':
    with ZipFile(site/'resources'/'CE124-Lab5-LM358.zip') as z:
        assert z.testzip() is None
        assert len([s for s in z.namelist() if s.endswith('.asc')])==2
    pack(True)
    pack(False)


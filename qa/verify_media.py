"""Decode every video and audio stream in the extracted full release. Optional Python 3.12 + imageio-ffmpeg."""
import hashlib, json, subprocess as sp, os, shutil
from pathlib import Path
exe=os.environ.get("FFMPEG") or shutil.which("ffmpeg")
if not exe:
    from imageio_ffmpeg import get_ffmpeg_exe
    exe=get_ffmpeg_exe()
base=Path("qa/unzip-full/CE124-Lab01-05")
movies=sorted((base/'Video').glob("*.mp4"))
assert len(movies)==11
out=Path('qa/audit/v2/full-streams.json')
out.parent.mkdir(parents=True,exist_ok=True)
rows=[]
for movie in movies:
    args=[exe,'-hide_banner','-nostdin','-v','error','-xerror','-progress','pipe:1','-nostats','-threads','1','-i',str(movie),'-map','0:v:0','-map','0:a:0','-threads','1','-f','null','-']
    r=sp.run(args,capture_output=True,text=True,encoding='utf-8',errors='replace',creationflags=getattr(sp,"CREATE_NO_WINDOW",0)|getattr(sp,"BELOW_NORMAL_PRIORITY_CLASS",0),timeout=360)
    a=dict(line.split('=',1) for line in r.stdout.splitlines() if '=' in line)
    print(movie.name,'frames',a.get('frame'),'time',a.get('out_time'),r.returncode,'errors',len(r.stderr),flush=True)
    assert r.returncode==0 and a.get('progress')=='end' and not r.stderr.strip(),r.stderr[:900]
    frames=int(a['frame']);secs=int(a['out_time_us'])/1000000
    assert frames>1 and secs>0
    with movie.open("rb") as stream:
        sha256 = hashlib.file_digest(stream, "sha256").hexdigest()
    rows.append(dict(name=movie.name,frames=frames,seconds=secs,sha256=sha256))
    out.write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
print('Verified full audio and video:',len(rows),sum(r['frames'] for r in rows),'frames',round(sum(r['seconds'] for r in rows),2),'seconds')

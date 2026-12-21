"""Optional Windows verification. Use only the two trusted schematics distributed with CE124 Studio."""
import json, struct, os, re, sys
from pathlib import Path
from bisect import bisect_left
from subprocess import run, CREATE_NO_WINDOW, STARTUPINFO, STARTF_USESHOWWINDOW, SW_HIDE
from zipfile import ZipFile

exe=Path(os.environ['LOCALAPPDATA']) / 'Programs/ADI/LTspice/LTspice.exe'
assert exe.is_file()
archive=Path('web/resources/CE124-Lab5-LM358.zip')
source=Path('src/lab5/spice.js').read_text(encoding='utf-8-sig')
cases=json.loads(source.split('=',1)[1].strip().rstrip(';'))
out=Path('qa/audit/v2/lt-run').resolve()
out.mkdir(exist_ok=True,parents=True)

def trace(path, ref, f):
    header, buf=path.read_bytes().split('Binary:\n'.encode('utf-16-le'),1)
    s=header.decode('utf-16-le').lower()
    assert 'real forward nocompression' in s
    assert all(x in s for x in ('1\tv(vin)', '2\tv(vout)'))
    points=list(struct.iter_unpack('<dff',buf))
    assert len(points)==int(re.search(r'no\. points:\s+(\d+)',s)[1])
    times=[abs(q[0]) for q in points]
    def read(t):
        k=min(max(1,bisect_left(times,t)),len(times)-1)
        return points[k-1][2]+(points[k][2]-points[k-1][2])*(t-times[k-1])/(times[k]-times[k-1])
    if ref is None:
        return [round(read((1+j/360)/f),6) for j in range(361)]
    return [max(abs(read((i+j/360)/f)-x) for j,x in enumerate(ref)) for i in range(3)]

def measure(case,index,clip=False):
    d=out/(('edge-' if clip else 'ticket-')+'%02d'%index)
    d.mkdir(exist_ok=True)
    with ZipFile(archive) as z:
        z.extractall(d)
    lib=d/'Lab5.inc'
    lib.write_bytes(lib.read_bytes().replace(b'.options method=', b'.options threads=1 method='))
    k,r,v,f,o=[case[key] for key in ['k','r','v','f','o']]
    if clip:o=(-1 if k==1 else 1)*v/2
    asc=d/('Hinh1_Dao.asc' if k==1 else 'Hinh2_KhongDao.asc')
    raw=asc.read_bytes()
    cmd=f'Rf={r} Vin_Vpp={v} Freq_Hz={f} Offset_V={o}'.encode('ascii')
    new,count=re.subn(rb'(?<=!\.param )Rf=[^\r\n]+',cmd,raw)
    assert count==1
    if index>2 or clip: asc.write_bytes(new)
    for suffix in ['.log','.raw','.net']:
        asc.with_suffix(suffix).unlink(missing_ok=True)
    hidden=STARTUPINFO()
    hidden.dwFlags |= STARTF_USESHOWWINDOW
    hidden.wShowWindow=SW_HIDE
    run([str(exe),'-b',asc.name],cwd=d,check=True,timeout=65,startupinfo=hidden,creationflags=CREATE_NO_WINDOW)
    log=asc.with_suffix('.log').read_text(encoding='utf-8',errors='replace')
    assert 'Maximum thread count: 1' in log
    data={}
    for key in ('vin_pp','vout_pp','a','vout_min','vout_max'):
        match=re.search('^'+key+r':[^\n]*?=([+\-.\dEe]+)',log,re.I|re.M)
        assert match,(index,log[-650:])
        data[key]=float(match[1])
    assert abs(data['a']-(-1 if k==1 else 1)*data['vout_pp']/data['vin_pp'])<1e-6
    if clip:
        if index==1:assert data['vout_pp']<2.8 and data['vout_min']>.05
        print('Touch lower limit',index,'offset',o,'Pk-Pk',data['vout_pp'],'min',data['vout_min'],flush=True)
        points=trace(asc.with_suffix('.raw'),None,f)
        assert abs((max(points)-min(points))-data['vout_pp'])<.003
        return dict(k=k,r=r,v=v,f=f,o=o,values=[data[x] if x!='a' else abs(data[x]) for x in ('vin_pp','vout_pp','a','vout_min','vout_max')],trace=points)
    expected=case['values'].copy()
    if k==1:expected[2]*=-1
    maxerr=max(abs(a-b) for a,b in zip(data.values(),expected))
    errors=trace(asc.with_suffix('.raw'),case['trace'],f)
    print(index,'A',data['a'],'Vpp',data['vout_pp'],'max .meas delta %.4g'%maxerr,'max voltage sample delta (V) per cycle',*(round(x,7) for x in errors),flush=True)
    return {**case,'trace':len(case['trace']),'measure':data,'maxErr':maxerr,'traceErrors':errors,'index':index}

assert len(cases)==10
data=[measure(case,i) for i,case in enumerate(cases,1)]
edges=[measure(case,i,True) for i,case in enumerate(cases,1)]
edgefile=Path('src/lab5/spice-edge.js')
rendered='// One cycle per ticket sampled from LTspice with |offset| = Vin_pp/2. Regenerate with qa/ltspice.py.\nconst edgeData='+json.dumps(edges,separators=(',',':'))+';\n'
if '--refresh' in sys.argv:
    edgefile.write_text(rendered,encoding='utf-8',newline='\n')
else:
    previous=json.loads(edgefile.read_text(encoding='utf8').split('const edgeData=',1)[1].strip().rstrip(';'))
    assert len(previous)==len(edges)
    for s,t in zip(previous,edges):
        assert all(s[x]==t[x] for x in ('k','v','r','o','f'))
        assert max(abs(v-w) for v,w in zip(s['trace'],t['trace']))<.005
        assert max(abs(v-w) for v,w in zip(s['values'],t['values']))<.0001
clipped=[{**c,'trace':len(c['trace'])} for c in edges]
(out/'results.json').write_text(json.dumps({'results':data,'clipped':clipped},indent=2),encoding='utf8')
assert all(x['maxErr']<.0001 and max(x['traceErrors'])<.005 for x in data)
print('LTspice OK',len(data),'matched,',sum(x['trace'] for x in data),'reference points plus 10 boundary cases')

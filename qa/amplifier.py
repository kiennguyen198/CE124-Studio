"""Batch-check the real bench variant (50-ohm generator, no 50-ohm shunt).
The .asc files shipped for theory still have an ideal source.
"""
import json, re, subprocess, time
from pathlib import Path
from zipfile import ZipFile
from bjt import exe
out=Path('qa/amp-check').resolve()
out.mkdir(exist_ok=True)
with ZipFile('web/resources/CE124-Lab5-LM358.zip') as z:
    for name in ['Lab5.inc','lmx58_lm2904.lib']:
        (out/name).write_bytes(z.read(name).replace(b'.options method=', b'.options threads=1 method='))

def run(index,k,r,v,f,o,tag):
    sign=-1 if k==1 else 1
    name=f'amp-{index}-{k}-{r}'
    deck=out/(name+'.cir')
    deck.write_text(f"""* CE124 - amplifier with a 50 ohm generator
VCC VCC 0 12
Bsig generator 0 V=signal_in(time)
Rsig generator Vin 50
Ri N {'Vin' if k==1 else '0'} 1k
Rfeedback Vout N {r}
Xop {'0' if k==1 else 'Vin'} N VCC 0 Vout LM358
.param Rf={r} Vin_Vpp={v} Freq_Hz={f} Offset_V={o} GainSign={sign}
.include Lab5.inc
.tran 0 {{Tstop}} {{Tstart}} {{Tmax}} startup
.end
""",encoding='ascii')
    log=deck.with_suffix('.log')
    log.unlink(missing_ok=True)
    flags=subprocess.STARTUPINFO()
    flags.dwFlags|=subprocess.STARTF_USESHOWWINDOW
    flags.wShowWindow=subprocess.SW_HIDE
    subprocess.run([str(exe),'-b',deck.name],cwd=out,timeout=25,check=True,startupinfo=flags,creationflags=subprocess.CREATE_NO_WINDOW|subprocess.BELOW_NORMAL_PRIORITY_CLASS)
    raw=log.read_text(encoding='utf8',errors='replace')
    row=dict(k=k,r=r,v=v,f=f,o=o,tag=tag)
    for key in ['vin_pp','vout_pp','vout_min','vout_max']:
        m=re.search('^'+key+r':[^\n]*?=([+\-.\dEe]+)',raw,re.M|re.I)
        assert m,(name,raw[-650:])
        row[key]=round(float(m[1]),8)
    assert 'Maximum thread count: 1' in raw
    print(name,tag,row['vin_pp'],row['vout_pp'],row['vout_min'],row['vout_max'],flush=True)
    time.sleep(.15)
    return row

def main():
    cases=json.loads(Path('src/lab5/spice.js').read_text(encoding='utf8').split('=',1)[1].strip().rstrip(';'))
    records=[]
    for tag in ['regular','lower']:
        for case in cases:
            k,r,v,f,o=[case[s] for s in 'krvfo']
            records.append(run(len(records),k,r,v,f,o if tag=='regular' else (-1 if k==1 else 1)*v/2,tag))
    for k in [1,2]:
        for r in [100,500,1000,1500,2000,3000,4000,5000]:
            gain=(r/1050 if k==1 else 1+r/1000)
            g=min(9,11.6/gain)
            records.append(run(len(records),k,r,min(2,g*.55),60,(-1 if k==1 else 1)*g,'upper'))
    for k,r,v,o in [(1,1000,1,-.5),(1,2700,1,-.95),(2,820,2,1.5),(1,680,4,-3.5),(1,1200,6,-4),(2,1500,2,2.15),(2,750,4,2.9)]:
        records.append(run(len(records),k,r,v,60,o,'extra'))
    # Operating points independent of the standard tickets. Probe the lower
    # rail under heavy feedback load, overdrive and four new high-side loads.
    for r,o in [(100,-7.5),(125,-7.5),(150,-7.5),(175,-7.5),(200,-6),(250,-4),(300,-3),(500,-1.6),(1000,-.9),(2000,-.6),(3000,-.45),(5000,-.38)]:
        records.append(run(len(records),1,r,.5,60,o,'knee'))
    for r in [310,820,2700,4600]:
        records.append(run(len(records),2,r,1,120,10.3/(1+r/1000),'loaded'))
    for r in [1500,3000,5000]:
        for high in [10.2,10.7,11,11.4]:
            records.append(run(len(records),1,r,1,60,.5-high*1050/r,'overdrive'))
    (out/'comparison.json').write_text(json.dumps(records,indent=2)+'\n',encoding='utf8')

if __name__=='__main__':main()

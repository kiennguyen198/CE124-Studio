"""Independent 50 Hz transient reference for the two 100-ohm rectifiers."""
import json, re, subprocess, time
from pathlib import Path
from bjt import exe
out=Path('qa/rect-check').resolve()
out.mkdir(exist_ok=True)
# 1N4001 values from the Diodes Inc model. DC solver in JS excludes diffusion.
def run(bridge,vpp):
    name=('bridge-' if bridge else 'half-')+str(vpp)
    deck=out/(name+'.cir')
    diodes='D1 In P Si\nD2 0 P Si\nD3 N In Si\nD4 N 0 Si\nRL P N 100\nRdc N 0 1G' if bridge else 'D1 In P Si\nRL P 0 100'
    vd='V(P,N)' if bridge else 'V(P)'
    deck.write_text(f"""* CE124 100 ohm load, HiZ setting
Vg emf 0 SINE(0 {vpp/2} 50)
Rs emf In 50
{diodes}
.model Si D(Is=14.11n N=1.984 Rs=33.89m Ikf=94.81 Cjo=25.89p M=.44 Vj=.3245 Fc=.5 Bv=75 Ibv=10u Tt=5.7u)
.options threads=1 method=gear plotwinsize=0
.tran 0 60m 20m 5u
.meas tran vinpp PP V(In)
.meas tran outpp PP {vd}
.meas tran vmax MAX {vd}
.meas tran vmin MIN {vd}
.meas tran meanout AVG {vd}
.end
""",encoding='ascii')
    log=deck.with_suffix('.log')
    log.unlink(missing_ok=True)
    flags=subprocess.STARTUPINFO()
    flags.dwFlags|=subprocess.STARTF_USESHOWWINDOW
    flags.wShowWindow=subprocess.SW_HIDE
    subprocess.run([str(exe),'-b',deck.name],cwd=out,timeout=15,check=True,startupinfo=flags,creationflags=subprocess.CREATE_NO_WINDOW|subprocess.BELOW_NORMAL_PRIORITY_CLASS)
    raw=log.read_text(encoding='utf8',errors='replace')
    row=dict(bridge=bridge,vpp=vpp)
    for key in ['vinpp','outpp','vmax','vmin','meanout']:
        m=re.search('^'+key+r':[^\n]*?=([+\-.\dEe]+)',raw,re.M|re.I)
        assert m,(name,raw[-650:])
        row[key]=round(float(m[1]),8)
    assert 'Maximum thread count: 1' in raw
    print(name,row['vinpp'],row['outpp'],row['vmin'],flush=True)
    time.sleep(.2)
    return row

data=[run(full,vpp) for full in [False,True] for vpp in [3,6,9,12]]
# Independent transient check for the settings rounded to 1 mV by the bench.
for bridge,settings in [(False,[3.332,6.911,10.501,14.094]),(True,[3.257,7.570,12.003,16.461])]:
    for target,vpp in zip([3,6,9,12],settings):
        row=run(bridge,vpp)
        assert abs(row['vinpp']-target)<.002
        data.append(dict(row,target=target))
(out/'comparison.json').write_text(json.dumps(data,indent=2)+'\n',encoding='utf8')

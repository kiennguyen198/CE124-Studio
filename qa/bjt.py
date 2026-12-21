"""Regenerate the Lab 3 comparison using the local LTspice batch runner.
No materials or account data leave the PC. Each run uses one logical CPU.
"""
import json, os, re, subprocess, time
from pathlib import Path
out=Path('qa/bjt-loaded').resolve()
exe=Path(os.environ['LOCALAPPDATA'])/'Programs/ADI/LTspice/LTspice.exe'
params={'ce1':(47000,12000,3300,1000,10000,150),'ce2':(47000,10000,4700,940,47000,150),'cc':(18000,51000,0,470,470,200)}

def solve(kind,v,p,f,pp,cycles=None):
    rt,rb,rc,re_,rl,bf=params[kind]
    cc,ce2=kind=='cc',kind=='ce2'
    collector='Vcc' if cc else 'C'
    target='E' if cc else 'C'
    emitter='Re E X 470\nRe2 X 0 470\nCb X 0 100u' if ce2 else 'Re E 0 '+str(re_)+('' if cc else '\nCb E 0 10u')
    # Use an explicit 50 Ω source even with HiZ display on the generator.
    # Keep the DC operating point. Run transient for at least 40 periods.
    periods=cycles or min(1000,max(40,round(.06*f)))
    asc=f"""* CE124 KIT 0019 equivalent, lab 3
Vs Vcc 0 {v}
Rsource emf gen 50
Vg emf 0 SINE(0 {pp/2} {f} {1/f})
{('Rs gen A 560' if ce2 else '')}
Ci {'A' if ce2 else 'gen'} B {'1u' if cc else '10u'}
Rt Vcc B {rt}
Rb B 0 {rb}
{('Rc Vcc C '+str(rc+p)) if not cc else ''}
Q1 {collector} B E kit1815
{emitter}
Co {target} Vo 10u
Rl Vo 0 {rl}
.model kit1815 NPN(Is=2.04f Xti=3 Eg=1.11 Vaf=6 Bf={bf} Ikf=20m Xtb=1.5 Br=3.377 Rc=1 Cjc=1p Mjc=.3333 Vjc=.75 Fc=.5 Cje=25p Mje=.3333 Vje=.75 Tr=450n Tf=20n)
.options threads=1 method=gear plotwinsize=0
.save V(B) V(E) V(Vo) V({collector})
.tran 0 {periods/f} {(periods-3)/f} {1/(f*120)}
.meas tran basepp PP V(B)
.meas tran outpp PP V(Vo)
.meas tran vceavg AVG V({collector},E)
.meas tran vmax MAX V(Vo)
.meas tran vmin MIN V(Vo)
.end
"""
    file=out/f'{kind}-{v}-{p}-{f}-{pp}.cir'
    file.write_text(asc,encoding='ascii')
    log=file.with_suffix('.log')
    log.unlink(missing_ok=True)
    flags=subprocess.STARTUPINFO()
    flags.dwFlags|=subprocess.STARTF_USESHOWWINDOW
    flags.wShowWindow=subprocess.SW_HIDE
    subprocess.run([str(exe),'-alt','-b',file.name],cwd=out,timeout=12,check=True,startupinfo=flags,creationflags=subprocess.CREATE_NO_WINDOW|subprocess.BELOW_NORMAL_PRIORITY_CLASS)
    raw=log.read_text(encoding='utf8',errors='replace')
    rec=dict(kind=kind,v=v,p=p,f=f,pp=pp)
    for k in ['basepp','outpp','vceavg','vmax','vmin']:
        m=re.search('^'+k+r':[^\n]*?=([+\-.\dEe]+)',raw,re.M|re.I)
        assert m,(file.name,raw[-500:])
        rec[k]=round(float(m[1]),8)
    assert 'Maximum thread count: 1' in raw
    print(file.name,rec['basepp'],rec['outpp'],rec['vceavg'],flush=True)
    time.sleep(.2)
    return rec

def main():
    out.mkdir(exist_ok=True)
    data=[]
    for v in [12,5]:
        for p in [0,1000,2500,5000,7500]:
            data.append(solve('ce2',v,p,10000,.2,3200))
        data.append(solve('cc',v,0,10000,1))
        for f in [100,300,500,1000,5000,10000,15000,20000]:
            data.append(solve('ce1',v,0,f,.02))
    for p in [1000,2500,5000,7500]:
        data.append(solve('ce2',12,p,10000,.02,3200))
    (out/'compare.json').write_text(json.dumps(data,indent=2)+'\n',encoding='utf8')

if __name__=='__main__':main()

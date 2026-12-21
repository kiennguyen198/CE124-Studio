"""Place the same CH1 reading at two possible CE2 nodes, without fitting to CH2.

The photograph on p. 13 of https://github.com/xp1708/CE124/blob/9896b52d5ad4eba3c88b51f6f0daaf7ff8033e1a/Tailieu_Lab/Lab03_CE124_BaoCao.pdf
identifies POT minimum and 12 V, but the point touched by CH1 isn't visible.
Run from the repository root. Only Python 3 and Node are needed.
"""
import argparse
import json
import math
import subprocess

VIN = 0.216
VOUT = 1.64
FREQ = 998
RUN = r"""
const fs=require('node:fs');
const read=k=>fs.readFileSync('src/'+k+'.js','utf8');
const wave=read('devices').match(/^function wave\(.*$/m)[0];
const src=['catalog','ce2-grid','model','device-common'].map(read).join('\n');
const {mapOf,network,stats,getSpectrum}=Function(src+'\n'+wave+'\nreturn {mapOf,network,stats,getSpectrum}')();
const c=mapOf('ce2'), [vin,f]=JSON.parse(fs.readFileSync(0,'utf8'));
const b=network(c,12,0,f);
const run=v=>getSpectrum(c,b,{v,f,w:'Sine',p:0,o:0,hi:true},true,true);
const rows=[10,11].map(pin=>{
 let lo=0,hi=0.5;
 for(let j=0;j<28;j++){
  const mid=(lo+hi)/2;
  if(stats(run(mid).trace[pin],f).pp<vin)lo=mid;
  else hi=mid;
 }
 const dial=(lo+hi)/2, a=run(dial);
 const input=stats(a.trace[pin],f),output=stats(a.trace[12],f);
 let covariance=0;
 for(let i=0;i<512;i++)
  covariance+=(input.fn(i/512)-input.mean)*(output.fn(i/512)-output.mean);
 return {pin,dial,vin:input.pp,vo:output.pp,clip:a.clip,inverted:covariance<0};
});
console.log(JSON.stringify(rows));
"""


def scenarios():
    data = subprocess.check_output(["node", "-e", RUN], input=json.dumps([VIN, FREQ]).encode("ascii"))
    rows = json.loads(data)
    if [row["pin"] for row in rows] != [10, 11]:
        raise ValueError("Missing input scenario")
    for row in rows:
        if (not math.isclose(row["vin"], VIN, abs_tol=1e-7)
                or not math.isfinite(row["vo"]) or row["vo"] <= 0
                or row["clip"] or not row["inverted"]):
            raise ValueError(row)
        row["difference"] = abs(row["vo"] - VOUT)
    return rows


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--spice", action="store_true", help="Recheck both generator settings in LTspice on Windows")
    args = parser.parse_args()
    if args.spice:
        from bjt import out, solve
        out.mkdir(parents=True, exist_ok=True)
    print("Photo", FREQ, "Hz, CH1", VIN, "Vpp, CH2", VOUT, "Vpp")
    for r in scenarios():
        print(f"T{r['pin']} input, HiZ {r['dial']:.6f} Vpp, T12 {r['vo']:.6f} Vpp, "
              f"difference {r['difference']:.6f} Vpp")

        if args.spice:
            sim = solve("ce2", 12, 0, FREQ, round(r["dial"], 8), 200)
            print(f"LTspice T11 {sim['basepp']:.6f} Vpp, T12 {sim['outpp']:.6f} Vpp, "
                  f"difference from web {1000 * abs(sim['outpp'] - r['vo']):.3f} mVpp")

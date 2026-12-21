"""Check the six basic Lab 3 bias points against a separate class report.

Run at the repository root using Python 3 and Node.js. The program reads only
the circuit functions. No numbered observation is ever passed to the solver.
"""
import argparse
import json
import math
import statistics
import subprocess

# Tables 3, 8, 13 (KIT, DC), not the LTspice or theoretical tables.
# https://www.scribd.com/document/1047351339/LeAnhTu-24521908-lab3-1
# Supply labels are nominal. The report shows 12.19 and 5.10 V at CC's
# collector. Keep the web's nominal supply and include the gap in the errors.
KEYS = ("IB (µA)", "IC (mA)", "IE (mA)", "VE (V)", "VB (V)", "VC (V)")
READINGS = {
    ("ce1", 12): (5.2, 1.77, 1.78, 1.784, 2.435, 6.48),
    ("ce1", 5):  (1.3, .41, .42, .420, 1.037, 3.83),
    ("ce2", 12): (4.7, 1.56, 1.56, 1.460, 2.120, 4.94),
    ("ce2", 5):  (.9, .30, .30, .289, .900, 3.72),
    ("cc", 12):  (47.7, 16.44, 16.43, 7.730, 8.310, 12.19),
    ("cc", 5):   (18.4, 6.12, 6.12, 2.880, 3.500, 5.10),
}
RUN = r"""
const fs = require('node:fs'), cp = require('node:child_process');
const old = process.argv[1] === 'original';
const read = name => old ? cp.execFileSync('git',['show','122224e:src/'+name+'.js'],{encoding:'utf8'})
                         : fs.readFileSync('src/'+name+'.js','utf8');
const code = ['catalog',...old ? [] : ['ce2-grid'],'model','device-common'].map(read).join('\n');
const {network,mapOf} = Function(code+'\nreturn {network,mapOf}')();
const points = JSON.parse(fs.readFileSync(0,'utf8'));
console.log(JSON.stringify(points.map(([id,s])=>network(mapOf(id),s,0,10000).row)));
"""


def compare(original=False, verbose=False):
    raw = subprocess.check_output(
        ["node", "-e", RUN, "original" if original else "current"],
        input=json.dumps(list(READINGS)).encode("ascii"),
    )
    rows = json.loads(raw)
    if len(rows) != len(READINGS):
        raise ValueError("Expected one row per circuit and supply")
    deltas = {k: [] for k in KEYS}
    for row, (point, expected) in zip(rows, READINGS.items()):
        values = [row[k] for k in KEYS]
        if not all(math.isfinite(v) for v in values):
            raise ValueError((point, values))
        if verbose:
            print(*point, "web", *(round(v, 5) for v in values), "KIT", *expected)
        for k, actual, ref in zip(KEYS, values, expected):
            deltas[k].append(abs(actual - ref))
    return {k: dict(count=len(v), mae=statistics.mean(v), maximum=max(v)) for k, v in deltas.items()}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--baseline", action="store_true", help="Read model code from Git revision 122224e")
    parser.add_argument("--rows", action="store_true", help="Show each point beside its reference")
    args = parser.parse_args()
    print("122224e" if args.baseline else "Current", *KEYS)
    for key, stats in compare(args.baseline, args.rows).items():
        print(key, stats["count"], "MAE", round(stats["mae"], 6), "max", round(stats["maximum"], 6))

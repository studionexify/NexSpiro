// Per-layer volume of one feature, reference vs ours (a compact run-length listing): npx vite-node tools/compare/featlayers.ts n4max tower "sparse infill"
import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
import { parseGcode } from './compare';
import { ours } from './ours';

const [pk, part, feat, sup] = process.argv.slice(2);
const ref = parseGcode(gunzipSync(readFileSync(`tests/golden/ref/orca-2.3.2/${pk}-${part}${sup ? '-support' : ''}.gcode.gz`)).toString('utf8'));
const mine = ours(pk, part, !!sup).stats;
const per = (st: typeof ref) => {
  const m = new Map<number, number>();
  for (const s of st.segs) if (s.feature === feat) m.set(s.layer, (m.get(s.layer) ?? 0) + s.e * 2.4053);
  return m;
};
const a = per(ref), b = per(mine);
const N = Math.max(...[...a.keys(), ...b.keys()]) + 1;
let la = 0, lb = 0, ta = 0, tb = 0;
const rows: string[] = [];
for (let l = 0; l < N; l++) {
  const x = a.get(l) ?? 0, y = b.get(l) ?? 0;
  if (x > 0) la++; if (y > 0) lb++; ta += x; tb += y;
  if (Math.abs(x - y) > 0.25 * Math.max(x, y, 0.01) && rows.length < 40) rows.push(`${l}: orca ${x.toFixed(2)} ours ${y.toFixed(2)}`);
}
console.log(`layers with ${feat}: orca ${la} ours ${lb}; total orca ${ta.toFixed(1)} ours ${tb.toFixed(1)}`);
console.log(rows.join('\n'));

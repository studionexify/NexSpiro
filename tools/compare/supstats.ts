// Per-layer support statistics of the reference and our output: npx vite-node tools/compare/supstats.ts a1
import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
import { parseGcode } from './compare';
import { ours } from './ours';

const pk = process.argv[2] ?? 'a1';
const ref = parseGcode(gunzipSync(readFileSync(`tests/golden/ref/orca-2.3.2/${pk}-bridge-support.gcode.gz`)).toString('utf8'));
const mine = ours(pk, 'bridge', true).stats;
const per = (st: typeof ref, feat: string) => {
  const m = new Map<number, { n: number; len: number; vol: number; x0: number; x1: number; y0: number; y1: number }>();
  for (const s of st.segs) {
    if (s.feature !== feat) continue;
    const r = m.get(s.layer) ?? { n: 0, len: 0, vol: 0, x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 };
    r.n++; r.len += Math.hypot(s.x1 - s.x0, s.y1 - s.y0); r.vol += s.e;
    r.x0 = Math.min(r.x0, s.x0, s.x1); r.x1 = Math.max(r.x1, s.x0, s.x1); r.y0 = Math.min(r.y0, s.y0, s.y1); r.y1 = Math.max(r.y1, s.y0, s.y1);
    m.set(s.layer, r);
  }
  return m;
};
for (const feat of ['support', 'support interface']) {
  const a = per(ref, feat), b = per(mine, feat);
  const layers = [...new Set([...a.keys(), ...b.keys()])].sort((x, y) => x - y);
  console.log(`== ${feat}: layer | orca len/n bbox | ours len/n bbox`);
  const f = (r?: { n: number; len: number; x0: number; x1: number; y0: number; y1: number }) => r ? `${r.len.toFixed(0)}/${r.n} [${r.x0.toFixed(0)}..${r.x1.toFixed(0)}, ${r.y0.toFixed(0)}..${r.y1.toFixed(0)}]` : '-';
  for (const l of layers) if (l % 4 === 0 || !a.get(l) || !b.get(l)) console.log(l, '|', f(a.get(l)), '|', f(b.get(l)));
}

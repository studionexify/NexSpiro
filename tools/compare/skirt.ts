// Skirt / brim length and extent, reference vs ours: npx vite-node tools/compare/skirt.ts n4max bridge
import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
import { parseGcode } from './compare';
import { ours } from './ours';

const [pk, part, sup] = process.argv.slice(2);
const ref = parseGcode(gunzipSync(readFileSync(`tests/golden/ref/orca-2.3.2/${pk}-${part}${sup ? '-support' : ''}.gcode.gz`)).toString('utf8'));
const mine = ours(pk, part, !!sup).stats;
for (const [name, st] of [['orca', ref], ['ours', mine]] as const) {
  for (const feat of ['skirt']) {
    const byL = new Map<number, { len: number; n: number; x0: number; x1: number; y0: number; y1: number }>();
    for (const s of st.segs) if (s.feature === feat && s.layer < 3) {
      const r = byL.get(s.layer) ?? { len: 0, n: 0, x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 };
      r.len += Math.hypot(s.x1 - s.x0, s.y1 - s.y0); r.n++;
      r.x0 = Math.min(r.x0, s.x0, s.x1); r.x1 = Math.max(r.x1, s.x0, s.x1); r.y0 = Math.min(r.y0, s.y0, s.y1); r.y1 = Math.max(r.y1, s.y0, s.y1);
      byL.set(s.layer, r);
    }
    for (const [l, r] of byL) console.log(name, feat, 'layer', l, `len ${r.len.toFixed(1)} n ${r.n} x ${r.x0.toFixed(1)}..${r.x1.toFixed(1)} y ${r.y0.toFixed(1)}..${r.y1.toFixed(1)}`);
  }
}

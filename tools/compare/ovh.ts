// Layers carrying "overhang wall" extrusion in our output (and the reference): npx vite-node tools/compare/ovh.ts a1 vase
import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
import { parseGcode } from './compare';
import { ours } from './ours';

const [pk, part] = process.argv.slice(2);
const ref = parseGcode(gunzipSync(readFileSync(`tests/golden/ref/orca-2.3.2/${pk}-${part}.gcode.gz`)).toString('utf8'));
const mine = ours(pk, part, false).stats;
const per = (st: typeof ref) => {
  const m = new Map<number, number>();
  for (const s of st.segs) if (s.feature === 'overhang wall') m.set(s.layer, (m.get(s.layer) ?? 0) + s.e * 2.4053);
  return m;
};
const a = per(ref), b = per(mine);
const ls = [...new Set([...a.keys(), ...b.keys()])].sort((x, y) => x - y);
console.log('layer | orca mm3 | ours mm3');
for (const l of ls) console.log(l, (a.get(l) ?? 0).toFixed(2), (b.get(l) ?? 0).toFixed(2));

// Prints the support extrusion paths of one layer, grouped into connected polylines: npx vite-node tools/compare/suplayer.ts a1 20 [ours]
import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
import { parseGcode } from './compare';
import { ours } from './ours';

const [pk, layerS, who] = process.argv.slice(2);
const L = Number(layerS);
const st = who === 'ours' ? ours(pk, 'bridge', true).stats : parseGcode(gunzipSync(readFileSync(`tests/golden/ref/orca-2.3.2/${pk}-bridge-support.gcode.gz`)).toString('utf8'));
const segs = st.segs.filter((s) => s.layer === L && s.feature.startsWith('support'));
const lines: { f: string; pts: [number, number][]; e: number }[] = [];
for (const s of segs) {
  const last = lines[lines.length - 1];
  if (last && last.f === s.feature && Math.hypot(last.pts[last.pts.length - 1][0] - s.x0, last.pts[last.pts.length - 1][1] - s.y0) < 0.01) { last.pts.push([s.x1, s.y1]); last.e += s.e; } else lines.push({ f: s.feature, pts: [[s.x0, s.y0], [s.x1, s.y1]], e: s.e });
}
for (const l of lines) {
  const xs = l.pts.map((p) => p[0]), ys = l.pts.map((p) => p[1]);
  let len = 0; for (let i = 1; i < l.pts.length; i++) len += Math.hypot(l.pts[i][0] - l.pts[i - 1][0], l.pts[i][1] - l.pts[i - 1][1]);
  const closed = Math.hypot(l.pts[0][0] - l.pts[l.pts.length - 1][0], l.pts[0][1] - l.pts[l.pts.length - 1][1]) < 0.05;
  console.log(l.f, `n=${l.pts.length} len=${len.toFixed(1)} ${closed ? 'closed' : 'open'} bbox x ${Math.min(...xs).toFixed(1)}..${Math.max(...xs).toFixed(1)} y ${Math.min(...ys).toFixed(1)}..${Math.max(...ys).toFixed(1)} w=${(l.e * 2.4053 / len / 0.2).toFixed(3)}`);
}

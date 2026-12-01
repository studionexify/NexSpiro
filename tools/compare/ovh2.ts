// Wall segments of one layer with feature, grouped by feature runs: npx vite-node tools/compare/ovh2.ts a1 bridge 50
import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
import { parseGcode } from './compare';
import { ours } from './ours';

const [pk, part, layerS] = process.argv.slice(2);
const L = Number(layerS);
for (const who of ['orca', 'ours']) {
  const st = who === 'orca' ? parseGcode(gunzipSync(readFileSync(`tests/golden/ref/orca-2.3.2/${pk}-${part}.gcode.gz`)).toString('utf8')) : ours(pk, part, false).stats;
  console.log('==', who);
  let cur = '', len = 0, vol = 0, first = '';
  const flush = () => { if (cur) console.log(cur.padEnd(18), len.toFixed(1).padStart(7), (vol * 2.4053).toFixed(2).padStart(6), first); cur = ''; len = 0; vol = 0; };
  for (const s of st.segs) {
    if (s.layer !== L || !/wall/.test(s.feature)) continue;
    if (s.feature !== cur) { flush(); cur = s.feature; first = `${s.x0.toFixed(1)},${s.y0.toFixed(1)}`; }
    len += Math.hypot(s.x1 - s.x0, s.y1 - s.y0); vol += s.e;
  }
  flush();
}

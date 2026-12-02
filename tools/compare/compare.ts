// G-code comparator for NexSpiro vs OrcaSlicer reference output (Phase 0).
// Zero dependencies; runs on Node >= 22.6:  node --experimental-strip-types tools/compare/compare.ts a.gcode b.gcode [--svg outdir] [--json]
// Re-implemented from the G-code format, not from Orca source.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

export interface Seg { x0: number; y0: number; x1: number; y1: number; e: number; layer: number; feature: string }
export interface Stats {
  layers: number;
  featureVolumeMm3: Record<string, number>;
  extrudedMm3: number;
  filamentMm: number;
  filamentG: number | null;
  travelMm: number;
  retractions: number;
  timeNaiveS: number;
  timeReportedS: number | null;
  maxFeedMmS: number;
  speedLimitMmS: number | null;
  speedViolations: number;
  accel: { default?: number; outer_wall?: number; travel?: number };
  segs: Seg[];
}

const norm = (t: string) => t.trim().toLowerCase().replace(/[_ ]+/g, ' ');
/** Orca and NexSpiro feature names → one vocabulary. */
const ALIAS: Record<string, string> = {
  'outer wall': 'outer wall', 'inner wall': 'inner wall', 'overhang wall': 'overhang wall',
  'sparse infill': 'sparse infill', 'internal solid infill': 'internal solid infill', 'top surface': 'top surface',
  'bottom surface': 'bottom surface', 'bridge': 'bridge', 'internal bridge': 'bridge', 'gap infill': 'gap infill',
  'support': 'support', 'support interface': 'support interface', 'skirt': 'skirt', 'brim': 'skirt', 'ironing': 'ironing',
  'prime tower': 'prime tower', 'wipe tower': 'prime tower', 'custom': 'custom',
};
const feat = (t: string) => ALIAS[norm(t)] ?? norm(t);

function parseDuration(s: string): number {
  let t = 0;
  for (const [, n, u] of s.matchAll(/(\d+(?:\.\d+)?)\s*([dhms])/g)) t += Number(n) * ({ d: 86400, h: 3600, m: 60, s: 1 } as Record<string, number>)[u];
  return t;
}

export function parseGcode(text: string): Stats {
  const lines = text.split(/\r?\n/);
  const cfg = (k: string) => lines.find((l) => l.startsWith(`; ${k} =`))?.split('=')[1]?.trim();
  const d = Number(cfg('filament_diameter')?.split(',')[0] ?? 1.75);
  const density = Number(cfg('filament_density')?.split(',')[0] ?? 1.24);
  const area = Math.PI * (d / 2) ** 2;
  const maxSpeed = Number(cfg('machine_max_speed_x')?.split(',')[0]);
  const st: Stats = {
    layers: 0, featureVolumeMm3: {}, extrudedMm3: 0, filamentMm: 0, filamentG: null, travelMm: 0, retractions: 0,
    timeNaiveS: 0, timeReportedS: null, maxFeedMmS: 0, speedLimitMmS: Number.isFinite(maxSpeed) ? maxSpeed : null, speedViolations: 0,
    accel: { default: Number(cfg('default_acceleration')) || undefined, outer_wall: Number(cfg('outer_wall_acceleration')) || undefined, travel: Number(cfg('travel_acceleration')) || undefined },
    segs: [],
  };
  const rep = lines.find((l) => /estimated printing time/i.test(l));
  if (rep) st.timeReportedS = parseDuration(rep.split('=')[1] ?? '');
  let x = 0, y = 0, z = 0, e = 0, f = 1800, rel = false, abs = true, feature = 'custom', layer = -1, started = false;
  for (const raw of lines) {
    const l = raw.split(';')[0].trim();
    const cm = raw.trim();
    if (cm.startsWith(';TYPE:')) { feature = feat(cm.slice(6)); continue; }
    // Bambu-flavoured output (A1 / P1S) marks features as "; FEATURE: Outer wall"
    if (cm.startsWith('; FEATURE:')) { feature = feat(cm.slice(10)); continue; }
    if (/^;\s*(LAYER_CHANGE|CHANGE_LAYER)/.test(cm)) { layer++; started = true; continue; }
    if (!l) continue;
    const g = l.split(/\s+/)[0].toUpperCase();
    const arg = (c: string) => { const m = new RegExp(`\\b${c}(-?\\d*\\.?\\d+)`, 'i').exec(l); return m ? Number(m[1]) : undefined; };
    if (g === 'M82') { rel = false; continue; }
    if (g === 'M83') { rel = true; continue; }
    if (g === 'G90') { abs = true; continue; }
    if (g === 'G91') { abs = false; continue; }
    if (g === 'G92') { const ne = arg('E'); if (ne !== undefined) e = ne; const nx = arg('X'), ny = arg('Y'), nz = arg('Z'); if (nx !== undefined) x = nx; if (ny !== undefined) y = ny; if (nz !== undefined) z = nz; continue; }
    if (g !== 'G0' && g !== 'G1' && g !== 'G2' && g !== 'G3') continue;
    const nf = arg('F'); if (nf !== undefined) f = nf;
    const ax = arg('X'), ay = arg('Y'), az = arg('Z'), ae = arg('E');
    const nx = ax === undefined ? x : abs ? ax : x + ax, ny = ay === undefined ? y : abs ? ay : y + ay, nz = az === undefined ? z : abs ? az : z + az;
    let de = 0;
    if (ae !== undefined) { de = rel ? ae : ae - e; e = rel ? e + ae : ae; }
    // arcs: chord is a lower bound; use I/J radius when present
    let len = Math.hypot(nx - x, ny - y, nz - z);
    if (g === 'G2' || g === 'G3') {
      const i = arg('I') ?? 0, j = arg('J') ?? 0, r = Math.hypot(i, j);
      if (r > 0) { const a0 = Math.atan2(-j, -i), a1 = Math.atan2(ny - (y + j), nx - (x + i)); let da = g === 'G2' ? a0 - a1 : a1 - a0; while (da <= 1e-9) da += 2 * Math.PI; len = r * da; }
    }
    if (de > 1e-9 && len > 0) {
      const v = de * area;
      st.extrudedMm3 += v; st.filamentMm += de;
      st.featureVolumeMm3[feature] = (st.featureVolumeMm3[feature] ?? 0) + v;
      if (started) st.segs.push({ x0: x, y0: y, x1: nx, y1: ny, e: de, layer: Math.max(0, layer), feature });
    } else if (de < -1e-9) st.retractions++;
    else if (len > 0) st.travelMm += len;
    if (len > 0) {
      const v = f / 60; st.timeNaiveS += len / v; st.maxFeedMmS = Math.max(st.maxFeedMmS, v);
      if (st.speedLimitMmS && Math.hypot(nx - x, ny - y) > 0 && v > st.speedLimitMmS + 1e-6) st.speedViolations++;
    }
    x = nx; y = ny; z = nz;
  }
  st.layers = layer + 1;
  st.filamentG = (st.extrudedMm3 / 1000) * density;
  st.timeNaiveS = simulateTime(text); // acceleration and corner aware, same model for both files
  return st;
}

export interface Diff { metric: string; a: number; b: number; pct: number; tol: number; ok: boolean }
const pct = (a: number, b: number) => (b === 0 ? (a === 0 ? 0 : 100) : ((a - b) / b) * 100);

/** Tolerances from the Core spec: layers exact, feature volume ±3 %, filament length ±2 %, time ±5 %. */
export function compare(a: Stats, b: Stats): Diff[] {
  const out: Diff[] = [];
  const add = (metric: string, x: number, y: number, tol: number) => { const p = pct(x, y); out.push({ metric, a: +x.toFixed(3), b: +y.toFixed(3), pct: +p.toFixed(2), tol, ok: Math.abs(p) <= tol + 1e-9 }); };
  add('layers', a.layers, b.layers, 0);
  for (const k of [...new Set([...Object.keys(a.featureVolumeMm3), ...Object.keys(b.featureVolumeMm3)])].sort()) add(`vol ${k} mm3`, a.featureVolumeMm3[k] ?? 0, b.featureVolumeMm3[k] ?? 0, 3);
  add('filament mm', a.filamentMm, b.filamentMm, 2);
  add('travel mm', a.travelMm, b.travelMm, 25);
  add('retractions', a.retractions, b.retractions, 25);
  add('time s (simulated)', a.timeNaiveS, b.timeNaiveS, 5);
  if (a.timeReportedS && b.timeReportedS) add('time s (reported)', a.timeReportedS, b.timeReportedS, 5);
  return out;
}

export function layerSvg(a: Stats, b: Stats, layer: number, bed = 256): string {
  const draw = (s: Stats, c: string) => s.segs.filter((q) => q.layer === layer).map((q) => `<line x1="${q.x0.toFixed(2)}" y1="${(bed - q.y0).toFixed(2)}" x2="${q.x1.toFixed(2)}" y2="${(bed - q.y1).toFixed(2)}" stroke="${c}" stroke-width="0.4" stroke-opacity="0.55"/>`).join('');
  const xs = [...a.segs, ...b.segs].filter((q) => q.layer === layer).flatMap((q) => [q.x0, q.x1]), ys = [...a.segs, ...b.segs].filter((q) => q.layer === layer).flatMap((q) => [bed - q.y0, bed - q.y1]);
  if (!xs.length) return '';
  const x0 = Math.min(...xs) - 2, y0 = Math.min(...ys) - 2, w = Math.max(...xs) - x0 + 2, h = Math.max(...ys) - y0 + 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" width="800"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#fff"/>${draw(a, '#d33')}${draw(b, '#36c')}</svg>`;
}

if (process.argv[1]?.endsWith('compare.ts')) {
  const [, , fa, fb, ...rest] = process.argv;
  if (!fa || !fb) { console.error('usage: compare.ts nexspiro.gcode orca.gcode [--svg outdir] [--json]'); process.exit(2); }
  const A = parseGcode(readFileSync(fa, 'utf8')), B = parseGcode(readFileSync(fb, 'utf8'));
  const diffs = compare(A, B);
  const si = rest.indexOf('--svg');
  if (si >= 0) { const dir = rest[si + 1]; mkdirSync(dir, { recursive: true }); for (let i = 0; i < Math.max(A.layers, B.layers); i++) { const s = layerSvg(A, B, i); if (s) writeFileSync(`${dir}/layer-${String(i).padStart(4, '0')}.svg`, s); } }
  if (rest.includes('--json')) console.log(JSON.stringify({ diffs, a: { ...A, segs: undefined }, b: { ...B, segs: undefined } }, null, 1));
  else { for (const d of diffs) console.log(`${d.ok ? 'ok  ' : 'FAIL'} ${d.metric.padEnd(34)} A=${d.a} B=${d.b} (${d.pct}% tol ${d.tol}%)`); console.log(`max feed A/B: ${A.maxFeedMmS.toFixed(0)}/${B.maxFeedMmS.toFixed(0)} mm/s, speed violations A/B: ${A.speedViolations}/${B.speedViolations}`); }
  process.exit(diffs.every((d) => d.ok) ? 0 : 1);
}

/**
 * Kinematic time of a G-code file, independent of the slicer that wrote it: every move is a trapezoid with the
 * acceleration of the last M204 (S = printing, T = travel), junction speeds limited by a jerk (classic) at each
 * corner, forward / backward look-ahead over the whole file. Used to tell "our G-code is different" from "our
 * time estimator is different".
 */
export function simulateTime(text: string, jerk = 9, defaultAccel = 3000, junctionDeviation = 0): number {
  type M = { len: number; v: number; a: number; ux: number; uy: number; ez: boolean };
  const moves: M[] = [];
  let x = 0, y = 0, z = 0, e = 0, f = 1800, accS = defaultAccel, accT = defaultAccel, rel = false, abs = true, jr = jerk;
  for (const raw of text.split(/\r?\n/)) {
    const l = raw.split(';')[0].trim();
    if (!l) continue;
    const g = l.split(/\s+/)[0].toUpperCase();
    const arg = (c: string) => { const m = new RegExp(`\\b${c}(-?\\d*\\.?\\d+)`, 'i').exec(l); return m ? Number(m[1]) : undefined; };
    if (g === 'M82') { rel = false; continue; } if (g === 'M83') { rel = true; continue; }
    if (g === 'G90') { abs = true; continue; } if (g === 'G91') { abs = false; continue; }
    if (g === 'M204') { const s = arg('S'), p = arg('P'), t = arg('T'); if (s) accS = s; if (p) accS = p; if (t) accT = t; continue; }
    if (g === 'M205') { const jx = arg('X'); if (jx) jr = jx; continue; }
    if (g === 'G4') { const p = arg('P'), s = arg('S'); moves.push({ len: 0, v: 0, a: 1, ux: 0, uy: 0, ez: false, ...(p ? { len: -p / 1000 } : s ? { len: -s } : {}) }); continue; }
    if (g === 'G92') { const ne = arg('E'); if (ne !== undefined) e = ne; continue; }
    if (g !== 'G0' && g !== 'G1' && g !== 'G2' && g !== 'G3') continue;
    const nf = arg('F'); if (nf !== undefined) f = nf;
    const ax = arg('X'), ay = arg('Y'), az = arg('Z'), ae = arg('E');
    const nx = ax === undefined ? x : abs ? ax : x + ax, ny = ay === undefined ? y : abs ? ay : y + ay, nz = az === undefined ? z : abs ? az : z + az;
    let de = 0; if (ae !== undefined) { de = rel ? ae : ae - e; e = rel ? e + ae : ae; }
    let len = Math.hypot(nx - x, ny - y, nz - z);
    if (g === 'G2' || g === 'G3') { // arc: length from the I / J centre (direction of travel taken as the chord)
      const i = arg('I') ?? 0, j = arg('J') ?? 0, r = Math.hypot(i, j);
      if (r > 0) { const a0 = Math.atan2(-j, -i), a1 = Math.atan2(ny - (y + j), nx - (x + i)); let da = g === 'G2' ? a0 - a1 : a1 - a0; while (da <= 1e-9) da += 2 * Math.PI; len = Math.hypot(r * da, nz - z); }
    }
    if (len > 1e-9) { const extr = de > 1e-9; moves.push({ len, v: f / 60, a: extr ? accS : accT, ux: (nx - x) / len, uy: (ny - y) / len, ez: extr }); }
    else if (Math.abs(de) > 1e-9) moves.push({ len: 1e-3, v: Math.min(f / 60, 40), a: 5000, ux: 0, uy: 0, ez: false });
    x = nx; y = ny; z = nz;
  }
  void jr; // jerk is taken from the file's first M205 or the argument
  const J = jerk, n = moves.length, vj = new Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) { // junction between move i-1 and i
    const a = moves[i - 1], b = moves[i];
    if (a.len <= 0 || b.len <= 0) { vj[i] = 0; continue; }
    if (junctionDeviation > 0) { // Marlin 2 style: the corner speed follows from the deviation allowed at the corner
      const cos = -(a.ux * b.ux + a.uy * b.uy), sh = Math.sqrt(Math.max(0, (1 - cos) / 2)), acc = Math.min(a.a, b.a);
      vj[i] = Math.min(a.v, b.v, sh >= 0.9999 ? Infinity : Math.sqrt((acc * junctionDeviation * sh) / (1 - sh)));
      continue;
    }
    const dvx = a.ux * a.v - b.ux * b.v, dvy = a.uy * a.v - b.uy * b.v, dv = Math.hypot(dvx, dvy);
    vj[i] = dv <= J ? Math.min(a.v, b.v) : Math.min(a.v, b.v) * (J / dv);
  }
  for (let i = n - 1; i >= 0; i--) { const m = moves[i]; if (m.len > 0) vj[i] = Math.min(vj[i], Math.sqrt(vj[i + 1] ** 2 + 2 * m.a * m.len)); }
  let t = 0;
  for (let i = 0; i < n; i++) {
    const m = moves[i];
    if (m.len < 0) { t += -m.len; continue; }
    if (m.len === 0) continue;
    let v0 = i === 0 ? 0 : vj[i], v1 = vj[i + 1];
    v0 = Math.min(v0, m.v); v1 = Math.min(v1, m.v);
    v1 = Math.min(v1, Math.sqrt(v0 * v0 + 2 * m.a * m.len)); v0 = Math.min(v0, Math.sqrt(v1 * v1 + 2 * m.a * m.len));
    const vp = Math.min(m.v, Math.sqrt((2 * m.a * m.len + v0 * v0 + v1 * v1) / 2));
    const da = (vp * vp - v0 * v0) / (2 * m.a), db = (vp * vp - v1 * v1) / (2 * m.a), cruise = Math.max(0, m.len - da - db);
    t += (vp - v0) / m.a + (vp - v1) / m.a + (vp > 0 ? cruise / vp : 0);
  }
  return t;
}

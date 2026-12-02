// Stage 7: surface & sparse infill pattern generators. Output: open/closed polylines in mm.
import { bounds, clipLines, exToPaths, offset, SCALE, toExPolygons, toInt } from './clipper';
import type { Path, Paths, Polyline2 } from './types';
import { archimedeanFill, crossHatchFill, cubicFill, hilbertFill, honeycomb3dFill, honeycombFill, octagramFill, triHexagonFill } from './patterns';

function rotatePaths(paths: Paths, ang: number): Paths {
  const c = Math.cos(ang), s = Math.sin(ang);
  return paths.map((p) => p.map((q) => ({ X: Math.round(q.X * c - q.Y * s), Y: Math.round(q.X * s + q.Y * c) })));
}

const toPoly = (p: Path, closed: boolean): Polyline2 => {
  const pts: number[] = [];
  for (const q of p) pts.push(q.X / SCALE, q.Y / SCALE);
  return { pts, closed };
};

/**
 * Parallel lines at `angleDeg` with centre spacing `spacing` (mm), clipped to region.
 * monotonic=true keeps every line in the same direction (no zig-zag), as for top skins.
 */
export function linesFill(region: Paths, spacing: number, angleDeg: number, monotonic = false, phase = 0, link = false, fit = false): Polyline2[] {
  if (!region.length || spacing <= 0) return [];
  const ang = (angleDeg * Math.PI) / 180;
  const rot = rotatePaths(region, -ang);
  const b = bounds(rot);
  if (!isFinite(b.minX)) return [];
  let sp = toInt(spacing);
  const lines: Paths = [];
  // linked (OrcaSlicer-style) fills put a line through the middle of the region instead of aligning to the global grid
  let start = link ? (b.minY + b.maxY) / 2 - Math.ceil((b.maxY - b.minY) / 2 / sp) * sp + Math.round(phase * sp) : Math.floor(b.minY / sp) * sp + Math.round(phase * sp) + sp / 2;
  let flowMul = 1;
  if (fit) {
    // OrcaSlicer 2.3.2 solid surfaces: the line count is floor(extent / spacing) over the (slightly grown) extent perpendicular to the lines,
    // the spacing is stretched to fill it, lines sit in the middle of each interval, and the flow follows the stretched spacing
    const W = b.maxY - b.minY + 2 * toInt(FIT_GROW);
    const n = Math.floor(W / sp + 1e-9);
    if (n >= 1) {
      const s2 = W / n;
      flowMul = s2 / sp;
      sp = s2;
      start = (b.minY + b.maxY) / 2 - W / 2 + s2 / 2;
    }
  }
  for (let y = start; y < b.maxY; y += sp) {
    lines.push([{ X: b.minX - 10, Y: Math.round(y) }, { X: b.maxX + 10, Y: Math.round(y) }]);
  }
  const clipped = clipLines(lines, rot);
  // normalise direction (+X), sort by scanline then x
  for (const p of clipped) if (p[0].X > p[p.length - 1].X) p.reverse();
  clipped.sort((a, b2) => (a[0].Y - b2[0].Y) || (a[0].X - b2[0].X));
  if (!monotonic) {
    let row = 0, lastY = NaN;
    for (const p of clipped) {
      if (p[0].Y !== lastY) { row++; lastY = p[0].Y; }
      if (row % 2 === 0) p.reverse();
    }
  }
  if (link && !monotonic) return rotatePaths(linkRows(clipped, sp, rot), ang).map((q) => withFlow(toPoly(q, false), flowMul));
  return rotatePaths(clipped, ang).map((p) => withFlow(toPoly(p, false), flowMul));
}

/** Neighbouring zig-zag lines joined by a short extruded link along the boundary (OrcaSlicer-style). */
function linkRows(clipped: Paths, sp: number, rot: Paths): Paths {
  const grown = offset(rot, 0.03);
  const maxLink = sp * 2.1;
  const out: Paths = [];
  for (const p of clipped) {
    const last = out[out.length - 1];
    if (last) {
      const a = last[last.length - 1], b0 = p[0], d = Math.hypot(b0.X - a.X, b0.Y - a.Y);
      if (d > 0 && d <= maxLink) {
        const inside = clipLines([[a, b0]], grown).reduce((n, q) => n + Math.hypot(q[q.length - 1].X - q[0].X, q[q.length - 1].Y - q[0].Y), 0);
        if (inside >= d * 0.98) { last.push(...p); continue; }
      }
    }
    out.push([...p]);
  }
  return out;
}

/**
 * Cross-hatch transition layer (OrcaSlicer 2.3.2, measured): lines at `angleDeg` spaced `spacing`, each bent into a trapezoid wave of
 * amplitude flat/2 that has flats of length `flat` and 45-degree-ish ramps of length spacing - flat; line k is the wave shifted by k * spacing
 * along the line. `acrossFrame` makes the lines run perpendicular to `angleDeg` (the other cross-hatch direction). Lines are linked along the boundary.
 */
export function waveLinesFill(region: Paths, spacing: number, angleDeg: number, flat: number, acrossFrame: boolean): Polyline2[] {
  if (!region.length || spacing <= 0) return [];
  const ang = (angleDeg * Math.PI) / 180;
  const rot = rotatePaths(region, -ang);
  const b = bounds(rot);
  if (!isFinite(b.minX)) return [];
  const sp = spacing, A = flat / 2;
  const cx = (b.minX + b.maxX) / 2 / SCALE, cy = (b.minY + b.maxY) / 2 / SCALE;
  // coordinates along the lines (p) and across them (q), relative to the centre of the region
  const [pLo, pHi, qLo, qHi] = acrossFrame ? [b.minY / SCALE - cy, b.maxY / SCALE - cy, b.minX / SCALE - cx, b.maxX / SCALE - cx] : [b.minX / SCALE - cx, b.maxX / SCALE - cx, b.minY / SCALE - cy, b.maxY / SCALE - cy];
  const ramp = (sp - flat) / 2;
  const rows: Paths = [];
  const kMax = Math.ceil((Math.max(Math.abs(qLo), Math.abs(qHi)) + sp + A) / sp);
  for (let k = -kMax; k <= kMax; k++) {
    // corners of the wave in w = p - k * sp: ramps centred on j * sp (even j rise from -1 to +1, odd j fall)
    const pts: [number, number][] = [];
    const j0 = Math.floor((pLo - k * sp) / sp) - 1, j1 = Math.ceil((pHi - k * sp) / sp) + 1;
    for (let j = j0; j <= j1; j++) {
      const up = ((j % 2) + 2) % 2 === 0;
      pts.push([j * sp - ramp, up ? -A : A], [j * sp + ramp, up ? A : -A]);
    }
    const line: Path = pts.map(([w, t]) => {
      const p = w + k * sp, q = k * sp + t;
      const X = acrossFrame ? q : p, Y = acrossFrame ? p : q;
      return { X: Math.round((cx + X) * SCALE), Y: Math.round((cy + Y) * SCALE) };
    });
    const pieces = clipLines([line], rot);
    if (!pieces.length) continue;
    // order pieces along the line, alternate direction row by row
    const key = (pc: Path) => (acrossFrame ? pc[0].Y : pc[0].X);
    pieces.sort((a2, b2) => key(a2) - key(b2));
    const fwd = (pc: Path) => (acrossFrame ? pc[0].Y <= pc[pc.length - 1].Y : pc[0].X <= pc[pc.length - 1].X);
    for (const pc of pieces) if (!fwd(pc)) pc.reverse();
    if (((k % 2) + 2) % 2 === 1) { pieces.reverse(); for (const pc of pieces) pc.reverse(); } // even lines run forward, odd ones back
    for (const pc of pieces) rows.push(pc);
  }
  return rotatePaths(linkRows(rows, toInt(sp), rot), ang).map((q) => toPoly(q, false));
}

/** Each side of the fill area is taken this much (mm) larger when Orca-style solid fills work out their line count (fitted to the reference G-code, 0.019 mm). */
const FIT_GROW = 0.019;
const withFlow = (p: Polyline2, m: number): Polyline2 => { if (Math.abs(m - 1) > 1e-9) p.flowMul = m; return p; };

/** Concentric loops shrinking inward by `spacing`. */
export function concentricFill(region: Paths, spacing: number, firstInset: number, centreRings = false): Polyline2[] {
  const out: Polyline2[] = [];
  // a ring thinner than the loop spacing allows (outer edge and hole edge nearly coincide) is one loop down its middle, as OrcaSlicer prints it:
  // the contour eroded by half the ring's thickness (found by bisection: the deepest erosion that still leaves something)
  const centreLoops = (ps: Paths, maxHalf: number) => {
    for (const e of toExPolygons(ps)) {
      if (!e.holes.length) { out.push(toPoly(e.contour, true)); continue; }
      let lo = 0, hi = maxHalf;
      for (let k = 0; k < 8; k++) { const m = (lo + hi) / 2; if (offset(exToPaths(e), -m).length) lo = m; else hi = m; }
      for (const c of offset([e.contour], -lo)) out.push(toPoly(c, true));
    }
  };
  let cur = offset(region, -firstInset);
  if (!cur.length) { if (centreRings) centreLoops(region.length && toExPolygons(region).some((e) => e.holes.length) ? region : [], firstInset); return out; }
  let guard = 0;
  while (cur.length && guard++ < 2000) {
    const next = offset(cur, -spacing);
    if (centreRings && !next.length && !offset(cur, -spacing * 0.25).length && toExPolygons(cur).some((e) => e.holes.length)) { centreLoops(cur, spacing * 0.25); break; }
    for (const p of cur) out.push(toPoly(p, true));
    cur = next;
  }
  return out;
}

/**
 * Gyroid: iso-lines of sin(x)cos(y)+sin(y)cos(z)+sin(z)cos(x)=0 at this layer's z,
 * extracted with marching squares and clipped to the region.
 */
/** `zFactor` > 1 tightens the wave along Z (gyroid Z-buckling bias optimisation). */
export function gyroidFill(region: Paths, spacing: number, z: number, zFactor = 1): Polyline2[] {
  if (!region.length) return [];
  const b = bounds(region);
  const minX = b.minX / SCALE, minY = b.minY / SCALE, maxX = b.maxX / SCALE, maxY = b.maxY / SCALE;
  const period = spacing * 2; // two walls per period ⇒ mean wall spacing ≈ spacing
  const k = (2 * Math.PI) / period;
  const step = period / 16;
  const nx = Math.ceil((maxX - minX) / step) + 2, ny = Math.ceil((maxY - minY) / step) + 2;
  const sz = Math.sin(z * k * zFactor), cz = Math.cos(z * k * zFactor);
  const f = (x: number, y: number) => {
    const X = x * k, Y = y * k;
    return Math.sin(X) * Math.cos(Y) + Math.sin(Y) * cz + sz * Math.cos(X);
  };
  const grid = new Float64Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) grid[j * nx + i] = f(minX + i * step, minY + j * step);

  // marching squares → segments keyed by edge id for chaining
  const pX = new Map<number, number>(), pY = new Map<number, number>();
  const hKey = (i: number, j: number) => (j * nx + i) * 2; // edge (i,j)-(i+1,j)
  const vKey = (i: number, j: number) => (j * nx + i) * 2 + 1; // edge (i,j)-(i,j+1)
  const edgePt = (key: number) => {
    if (pX.has(key)) return;
    const cell = key >> 1, i = cell % nx, j = Math.floor(cell / nx);
    const a = grid[j * nx + i];
    let x: number, y: number;
    if ((key & 1) === 0) { const c = grid[j * nx + i + 1]; const t = a / (a - c); x = minX + (i + t) * step; y = minY + j * step; }
    else { const c = grid[(j + 1) * nx + i]; const t = a / (a - c); x = minX + i * step; y = minY + (j + t) * step; }
    pX.set(key, x); pY.set(key, y);
  };
  const segs: number[] = [];
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v0 = grid[j * nx + i], v1 = grid[j * nx + i + 1], v2 = grid[(j + 1) * nx + i + 1], v3 = grid[(j + 1) * nx + i];
    const e: number[] = [];
    if ((v0 > 0) !== (v1 > 0)) e.push(hKey(i, j));
    if ((v1 > 0) !== (v2 > 0)) e.push(vKey(i + 1, j));
    if ((v3 > 0) !== (v2 > 0)) e.push(hKey(i, j + 1));
    if ((v0 > 0) !== (v3 > 0)) e.push(vKey(i, j));
    for (const k2 of e) edgePt(k2);
    if (e.length === 2) segs.push(e[0], e[1]);
    else if (e.length === 4) segs.push(e[0], e[1], e[2], e[3]);
  }
  // chain
  const adj = new Map<number, number[]>();
  for (let s = 0; s < segs.length / 2; s++) for (const k2 of [segs[s * 2], segs[s * 2 + 1]]) {
    const l = adj.get(k2); if (l) l.push(s); else adj.set(k2, [s]);
  }
  const used = new Uint8Array(segs.length / 2);
  const lines: Paths = [];
  const walk = (s0: number, from: number, to: number) => {
    const keys = [from, to];
    let cur = to;
    for (;;) {
      const c = adj.get(cur); let n = -1;
      if (c) for (const s of c) if (!used[s]) { n = s; break; }
      if (n < 0) break;
      used[n] = 1;
      cur = segs[n * 2] === cur ? segs[n * 2 + 1] : segs[n * 2];
      keys.push(cur);
    }
    return keys;
  };
  for (let s = 0; s < used.length; s++) {
    if (used[s]) continue;
    used[s] = 1;
    const fwd = walk(s, segs[s * 2], segs[s * 2 + 1]);
    const back = walk(s, fwd[1], fwd[0]).slice(2).reverse();
    const keys = [...back, ...fwd];
    lines.push(keys.map((k2) => ({ X: toInt(pX.get(k2)!), Y: toInt(pY.get(k2)!) })));
  }
  return clipLines(lines, region).map((p) => toPoly(p, false));
}

export type SparsePattern =
  | 'rectilinear' | 'aligned_rectilinear' | 'grid' | 'triangles' | 'gyroid' | 'concentric' | 'line' | 'cubic' | 'tri-hexagon'
  | 'honeycomb' | 'adaptivecubic' | '3dhoneycomb' | 'hilbertcurve' | 'archimedeanchords' | 'octagramspiral' | 'supportcubic' | 'lightning' | 'crosshatch'
  | 'zigzag' | 'crosszag' | 'lockedzag' | 'lateral-lattice' | '2dlattice' | 'lateral-honeycomb';

/** Patterns whose lines are joined along the inner wall by the sparse infill anchors. */
export const ANCHORED_PATTERNS = new Set<SparsePattern>(['rectilinear', 'aligned_rectilinear', 'grid', 'triangles', 'gyroid', 'cubic', 'tri-hexagon', 'honeycomb', '3dhoneycomb', 'adaptivecubic', 'supportcubic', 'crosshatch',
  'zigzag', 'crosszag', 'lockedzag', 'lateral-lattice', '2dlattice', 'lateral-honeycomb']);

/**
 * Sparse infill lines for one region. Adaptive / support cubic and lightning need neighbouring layers and are
 * produced by the slicer (it passes the cubic spacing it wants here as `pattern: 'cubic'`).
 */
export function sparseFill(region: Paths, pattern: SparsePattern, width: number, density: number, layer: number, z: number, baseAngle: number, orca = false, layerH = 0): Polyline2[] {
  if (density <= 0) return [];
  const s = width / Math.min(1, density);
  switch (pattern) {
    case 'grid': return [...linesFill(region, s * 2, baseAngle), ...linesFill(region, s * 2, baseAngle + 90)];
    case 'triangles': return [0, 60, 120].flatMap((a) => linesFill(region, s * 3, baseAngle + a));
    case 'tri-hexagon': return triHexagonFill(region, s, baseAngle);
    case 'cubic': case 'adaptivecubic': case 'supportcubic': return cubicFill(region, s, z, baseAngle);
    case 'gyroid': return gyroidFill(region, s, z);
    case 'concentric': return concentricFill(region, s, s / 2);
    case 'aligned_rectilinear': return linesFill(region, s, baseAngle);
    case 'line': return linesFill(region, s, baseAngle + (layer % 2 ? 90 : 0));
    case 'honeycomb': return honeycombFill(region, width, density, baseAngle);
    case '3dhoneycomb': return honeycomb3dFill(region, s, z, baseAngle);
    case 'hilbertcurve': return hilbertFill(region, s);
    case 'archimedeanchords': return archimedeanFill(region, s);
    case 'octagramspiral': return octagramFill(region, s);
    // OrcaSlicer 2.3.2: measured line spacing 2.931 mm at 15 % / 0.45 mm (2.3 % tighter than width / density), lines linked along the boundary
    case 'crosshatch': return crossHatchFill(region, orca ? s * 0.977 : s, z, baseAngle, orca, orca ? layerH : 0);
    default: return linesFill(region, s, baseAngle + (layer % 2 ? 90 : 0));
  }
}

/**
 * Solid surface fill (top, bottom, internal solid, sub-top) with spacing `spacing`.
 * `angle` alternates per layer for zig-zag patterns; `alignedAngle` is used by aligned patterns.
 */
export function surfaceFill(region: Paths, pattern: string, spacing: number, angle: number, alignedAngle: number, orca = false, minLen = 0): Polyline2[] {
  if (orca && (pattern === 'monotonic' || pattern === 'monotonicline' || pattern === 'aligned_rectilinear' || !['concentric', 'hilbertcurve', 'archimedeanchords', 'octagramspiral'].includes(pattern))) {
    // OrcaSlicer 2.3.2: each surface is filled on its own with a fitted line spacing; "Monotonic" lines are linked into one zig-zag path
    const out: Polyline2[] = [];
    for (const ex of toExPolygons(region)) {
      const r = exToPaths(ex);
      const lines = pattern === 'monotonic' ? linesFill(r, spacing, angle, false, 0, true, true)
        : pattern === 'aligned_rectilinear' ? linesFill(r, spacing, alignedAngle, false, 0, false, true)
        : linesFill(r, spacing, angle, pattern === 'monotonicline', 0, false, true);
      for (const l of lines) if (minLen <= 0 || l.closed || l.pts.length > 4 || Math.hypot(l.pts[2] - l.pts[0], l.pts[3] - l.pts[1]) >= minLen) out.push(l);
    }
    return out;
  }
  switch (pattern) {
    case 'concentric': return concentricFill(region, spacing, spacing / 2);
    case 'aligned_rectilinear': return linesFill(region, spacing, alignedAngle);
    case 'monotonic': return linesFill(region, spacing, angle, true);
    case 'monotonicline': return linesFill(region, spacing, angle, true);
    case 'hilbertcurve': return hilbertFill(region, spacing);
    case 'archimedeanchords': return archimedeanFill(region, spacing);
    case 'octagramspiral': return octagramFill(region, spacing);
    default: return linesFill(region, spacing, angle);
  }
}

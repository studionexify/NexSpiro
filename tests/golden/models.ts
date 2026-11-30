// The 12-model golden corpus (procedural, deterministic). Triangle soups in mm, placed around (128,128) so every bed fits them.
import { box, cone, cylinder, tee } from '../fixtures';

export interface GoldenModel {
  id: string;
  title: string;
  /** one soup per object (multi-body / multi-colour parts have several) */
  bodies: Float32Array[];
  /** filament slot per body (0-based) */
  filaments: number[];
  overrides?: Record<string, number | boolean | string>;
  /** printers that run it; default all four */
  only?: string[];
  /** generated in memory only (too large to commit) */
  large?: boolean;
}

const cat = (...a: Float32Array[]) => { const o = new Float32Array(a.reduce((n, x) => n + x.length, 0)); let k = 0; for (const x of a) { o.set(x, k); k += x.length; } return o; };

/** Closed solid of revolution r(z), capped top and bottom. */
function revolve(cx: number, cy: number, h: number, r: (t: number) => number, steps = 80, seg = 72): Float32Array {
  const out: number[] = [];
  const P = (t: number, a: number) => [cx + r(t) * Math.cos(a), cy + r(t) * Math.sin(a), t * h];
  for (let i = 0; i < steps; i++) for (let j = 0; j < seg; j++) {
    const t0 = i / steps, t1 = (i + 1) / steps, a0 = (j / seg) * 2 * Math.PI, a1 = ((j + 1) / seg) * 2 * Math.PI;
    const p00 = P(t0, a0), p01 = P(t0, a1), p10 = P(t1, a0), p11 = P(t1, a1);
    out.push(...p00, ...p01, ...p11, ...p00, ...p11, ...p10);
  }
  for (let j = 0; j < seg; j++) {
    const a0 = (j / seg) * 2 * Math.PI, a1 = ((j + 1) / seg) * 2 * Math.PI;
    out.push(cx, cy, 0, ...P(0, a1), ...P(0, a0));
    out.push(cx, cy, h, ...P(1, a0), ...P(1, a1));
  }
  return new Float32Array(out);
}

/** UV sphere with ~ 2·rings·seg triangles. */
export function sphere(cx: number, cy: number, cz: number, R: number, rings: number, seg: number): Float32Array {
  const out = new Float32Array(rings * seg * 2 * 9);
  let k = 0;
  const P = (i: number, j: number) => { const th = (i / rings) * Math.PI, ph = (j / seg) * 2 * Math.PI; return [cx + R * Math.sin(th) * Math.cos(ph), cy + R * Math.sin(th) * Math.sin(ph), cz - R * Math.cos(th)]; };
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) {
    const a = P(i, j), b = P(i, j + 1), c = P(i + 1, j + 1), d = P(i + 1, j);
    for (const p of [a, c, b, a, d, c]) { out[k++] = p[0]; out[k++] = p[1]; out[k++] = p[2]; }
  }
  return out;
}

const C = 128;
export const MODELS: GoldenModel[] = [
  { id: 'cube', title: 'Calibration cube 20 mm', bodies: [box(C - 10, C - 10, 0, 20, 20, 20)], filaments: [0] },
  { id: 'thin-walls', title: 'Thin walls 0.3–0.8 mm (frame + fins)', filaments: [0], bodies: [cat(
    box(C - 15, C - 15, 0, 30, 0.8, 20), box(C - 15, C + 14.2, 0, 30, 0.8, 20), box(C - 15, C - 15, 0, 0.8, 30, 20), box(C + 14.2, C - 15, 0, 0.8, 30, 20),
    box(C - 8, C - 2, 0, 16, 0.3, 15), box(C - 8, C + 3, 0, 16, 0.5, 15))] },
  { id: 'overhang-bridge', title: 'Bridge span 30 mm + overhang slab', filaments: [0], bodies: [cat(box(C - 20, C - 5, 0, 5, 10, 15), box(C + 15, C - 5, 0, 5, 10, 15), box(C - 20, C - 5, 15, 40, 10, 3), tee(C, C + 30))] },
  { id: 'tall-tower', title: 'Tall thin tower 8 mm x 140 mm', filaments: [0], bodies: [cylinder(C, C, 4, 140, 48)] },
  { id: 'vase', title: 'Curved organic vase (revolved)', filaments: [0], bodies: [revolve(C, C, 90, (t) => 22 + 10 * Math.sin(t * Math.PI * 3) * (1 - 0.3 * t) + 6 * t)] },
  { id: 'multi-body', title: 'Three separate bodies', filaments: [0, 0, 0], bodies: [box(C - 40, C - 10, 0, 20, 20, 15), cylinder(C, C, 12, 25, 64), cone(C + 45, C, 12, 4, 30, 64)] },
  { id: 'flat-plate', title: 'Large flat plate (fills the Neptune 4 Max bed)', filaments: [0], only: ['elegoo-neptune4max'], bodies: [box(30, 30, 0, 360, 360, 2)] },
  { id: 'emboss', title: 'Plate with raised 5x5 emboss dots', filaments: [0], bodies: [cat(box(C - 30, C - 30, 0, 60, 60, 3), ...Array.from({ length: 25 }, (_, i) => cylinder(C - 24 + (i % 5) * 12, C - 24 + Math.floor(i / 5) * 12, 3, 1.2, 24).map((v, k) => (k % 3 === 2 ? v + 3 : v)) as Float32Array))] },
  { id: 'tree-support', title: 'Mushroom needing tree support', filaments: [0], overrides: { enable_support: true, support_type: 'tree(auto)', support_style: 'tree_slim' }, bodies: [cone(C, C, 3, 24, 28, 64)] },
  { id: 'two-colour', title: 'Two-colour part (2 bodies)', filaments: [0, 1], only: ['bbl-a1', 'bbl-p1s', 'snapmaker-u1'], bodies: [box(C - 22, C - 10, 0, 20, 20, 20), box(C + 2, C - 10, 0, 20, 20, 20)] },
  { id: 'four-colour', title: 'Four-colour part (4 bodies, U1 heads)', filaments: [0, 1, 2, 3], only: ['bbl-a1', 'bbl-p1s', 'snapmaker-u1'], bodies: [cylinder(C - 30, C, 9, 20, 48), cylinder(C - 10, C, 9, 20, 48), cylinder(C + 10, C, 9, 20, 48), cylinder(C + 30, C, 9, 20, 48)] },
  { id: 'stress-1m', title: '1M-triangle sphere (stress)', filaments: [0], large: true, bodies: [sphere(C, C, 38, 38, 500, 1000)] },
];

// Phase 0 baseline: slices the golden corpus on the 4 Core printers, records pass/fail, crashes, wall time and memory.
// Gated: GOLDEN=1 npx vitest run tests/golden/baseline.test.ts   (GOLDEN_SKIP_LARGE=1 skips the 1M-triangle model)
// Writes tests/golden/out/ (gitignored): <printer>/<model>.gcode and baseline.json; models/*.stl for the OrcaSlicer CLI.
import { describe, it } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { weld } from '../../src/engine/mesh';
import { resolveConfig } from '../../src/profiles/resolve';
import { MODELS } from './models';
import { parseGcode } from '../../tools/compare/compare';

const PRINTERS = ['bbl-a1', 'bbl-p1s', 'snapmaker-u1', 'elegoo-neptune4max'];
const OUT = new URL('./out/', import.meta.url).pathname;
const MODELS_DIR = new URL('./models/', import.meta.url).pathname;

function stl(soup: Float32Array): Buffer {
  const n = soup.length / 9, b = Buffer.alloc(84 + n * 50);
  b.writeUInt32LE(n, 80);
  for (let t = 0; t < n; t++) { const o = 84 + t * 50; for (let k = 0; k < 9; k++) b.writeFloatLE(soup[t * 9 + k], o + 12 + k * 4); }
  return b;
}

const volumeOf = (soups: Float32Array[]) => soups.reduce((v, s) => { let t = 0; for (let i = 0; i < s.length; i += 9) t += (s[i] * (s[i + 4] * s[i + 8] - s[i + 5] * s[i + 7]) - s[i + 1] * (s[i + 3] * s[i + 8] - s[i + 5] * s[i + 6]) + s[i + 2] * (s[i + 3] * s[i + 7] - s[i + 4] * s[i + 6])) / 6; return v + Math.abs(t); }, 0);
/** Cheap G-code lint: bounds, temps, tools. */
function lint(g: string, bed: [number, number, number]) {
  const issues: string[] = [];
  let x = 0, y = 0, z = 0, oob = 0, inPrint = false;
  for (const l of g.split('\n')) {
    if (/^;\s*(LAYER_CHANGE|CHANGE_LAYER)/.test(l)) inPrint = true;
    const c = l.split(';')[0].trim();
    if (!/^G[0-3]\b/.test(c)) continue;
    const ax = /X(-?[\d.]+)/.exec(c), ay = /Y(-?[\d.]+)/.exec(c), az = /Z(-?[\d.]+)/.exec(c);
    if (ax) x = +ax[1]; if (ay) y = +ay[1]; if (az) z = +az[1];
    // only printing moves count: vendor start / purge / flush-to-chute moves legitimately leave the bed
    if (inPrint && (ax || ay) && /\bE-?[\d.]*[1-9]/.test(c) && !/\bE-/.test(c) && (x < -1 || y < -1 || x > bed[0] + 1 || y > bed[1] + 1 || z > bed[2] + 1)) oob++;
  }
  if (oob) issues.push(`${oob} moves outside the bed`);
  const on = (g.match(/^M(104|109) S[1-9]/gm) ?? []).length, off = (g.match(/^M(104|109) S0\b/gm) ?? []).length;
  if (!on) issues.push('no hotend temperature set'); if (!off && !/M104 S0|M104 S\[0\]|PRINT_END|M140 S0/.test(g)) issues.push('no hotend off at end');
  if (/NaN|undefined|\[[a-z_]+\]/.test(g.split('; CONFIG_BLOCK_START')[0].replace(/;.*$/gm, ''))) issues.push('unresolved placeholder or NaN in body');
  return { issues, tools: [...new Set(g.match(/^T\d+/gm) ?? [])].filter((t) => t !== 'T1000' && t !== 'T255').sort().join(','), m600: (g.match(/^M600/gm) ?? []).length };
}
const rows: Record<string, unknown>[] = [];
describe.skipIf(!process.env.GOLDEN)('golden baseline', () => {
  mkdirSync(MODELS_DIR, { recursive: true });
  for (const m of MODELS) {
    if (m.large && process.env.GOLDEN_SKIP_LARGE) continue;
    if (process.env.GOLDEN_ONLY && process.env.GOLDEN_ONLY !== m.id) continue;
    // one STL per body for the Orca CLI (large one stays out of git: see .gitignore)
    m.bodies.forEach((b, i) => writeFileSync(`${MODELS_DIR}${m.id}${m.bodies.length > 1 ? `-${i}` : ''}.stl`, stl(b)));
    for (const printerId of PRINTERS) {
      if (m.only && !m.only.includes(printerId)) continue;
      it(`${printerId} / ${m.id}`, () => {
        const row: Record<string, unknown> = { printer: printerId, model: m.id };
        const t0 = performance.now();
        try {
          const cfg = resolveConfig({ printerId, plate: 'textured_pei_plate' as never, filamentId: 'generic-pla', presetId: '0.20', overrides: (m.overrides ?? {}) as never });
          const a = slotFromConfig(cfg);
          const nf = Math.max(...m.filaments) + 1;
          const filaments = Array.from({ length: nf }, (_, k) => ({ ...a, color: ['#ffffff', '#cc2222', '#2266cc', '#22aa44'][k] }));
          const meshes = m.bodies.map((b, i) => ({ id: `b${i}`, name: `${m.id}-${i}`, filament: m.filaments[i], ...weld(b) } as any));
          const t1 = performance.now();
          const out = slice(meshes, cfg, () => {}, { filaments });
          const t2 = performance.now();
          mkdirSync(`${OUT}${printerId}`, { recursive: true });
          writeFileSync(`${OUT}${printerId}/${m.id}.gcode`, out.gcode);
          const s = parseGcode(out.gcode);
          const bedP = { x: Number(cfg.bed_x), y: Number(cfg.bed_y), z: Number(cfg.bed_z) };
          const L = lint(out.gcode, [bedP.x, bedP.y, bedP.z]);
          const modelMm3 = volumeOf(m.bodies);
          const bodyMm3 = Object.entries(s.featureVolumeMm3).filter(([k]) => !['custom', 'skirt', 'support', 'support interface', 'prime tower'].includes(k)).reduce((a, [, v]) => a + v, 0);
          Object.assign(row, {
            lint: L.issues, tools: L.tools, m600: L.m600, modelMm3: Math.round(modelMm3), printedMm3: Math.round(bodyMm3), fillRatio: +(bodyMm3 / modelMm3).toFixed(2),
            status: out.stats.filamentMm > 0 ? 'ok' : 'empty', warnings: out.warnings, prepMs: Math.round(t1 - t0), sliceMs: Math.round(t2 - t1),
            rssMb: Math.round(process.memoryUsage().rss / 2 ** 20), heapMb: Math.round(process.memoryUsage().heapUsed / 2 ** 20),
            layers: s.layers, filamentMm: Math.round(s.filamentMm), timeNaiveS: Math.round(s.timeNaiveS), reportedS: out.stats.timeSeconds, speedViolations: s.speedViolations, volumes: s.featureVolumeMm3,
          });
        } catch (e: any) { Object.assign(row, { status: 'crash', error: String(e?.message ?? e).slice(0, 300) }); }
        rows.push(row);
        writeFileSync(`${OUT}baseline${process.env.GOLDEN_ONLY ? "-" + process.env.GOLDEN_ONLY : ""}.json`, JSON.stringify(rows, null, 1));
      }, 1_800_000);
    }
  }
});

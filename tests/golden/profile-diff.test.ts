// Phase 0: NexSpiro's resolved settings vs OrcaSlicer's flattened process/filament/machine profile for the same printer
// (tests/golden/ref/profiles, from tools/orca-ref/resolve.mjs). Categorised as PROFILE bugs in docs/BASELINE.md.
import { describe, it } from 'vitest';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { profileFlags, resolveConfig } from '../../src/profiles/resolve';
profileFlags.orcaBase = true;

const DIR = new URL('./ref/profiles/', import.meta.url).pathname;
const OUT = new URL('./out/', import.meta.url).pathname;
const IDS = ['bbl-a1', 'bbl-p1s', 'snapmaker-u1', 'elegoo-neptune4max'];
const flat = (v: unknown): string => (Array.isArray(v) ? String(v[0]) : String(v));
const num = (s: string) => (/^-?\d+(\.\d+)?%?$/.test(s.trim()) ? Number(s.replace('%', '')) : NaN);
const same = (a: unknown, b: unknown) => {
  const x = flat(a).trim().toLowerCase(), y = flat(b).trim().toLowerCase();
  if (x === y) return true;
  const nx = num(x), ny = num(y);
  if (!Number.isNaN(nx) && !Number.isNaN(ny)) return Math.abs(nx - ny) < 1e-6;
  if ((x === 'true' || x === '1') && (y === 'true' || y === '1')) return true;
  if ((x === 'false' || x === '0') && (y === 'false' || y === '0')) return true;
  return false;
};
describe.skipIf(!process.env.GOLDEN)('profile diff vs Orca', () => {
  it('writes out/profile-diff.json', () => {
    const report: Record<string, unknown> = {};
    for (const id of IDS) {
      const cfg = resolveConfig({ printerId: id, plate: 'textured_pei_plate' as never, filamentId: 'generic-pla', presetId: '0.20', overrides: {} as never }) as Record<string, unknown>;
      const res: Record<string, unknown> = {};
      for (const kind of ['process', 'machine', 'filament']) {
        const orca = JSON.parse(readFileSync(`${DIR}${id}.${kind}.json`, 'utf8')) as Record<string, unknown>;
        const skip = /gcode|^name$|^from$|^instantiation$|^setting_id$|^version$|compatible|^printer_|^inherits|_notes$|^type$|^default_|^filament_id$|^filament_settings_id|^print_settings_id|^printer_settings_id|thumbnail|^bed_exclude|^printable_area|^extruder_offset|^nozzle_type|^auxiliary|^support_chamber/;
        const differ: [string, string, string][] = []; let same_n = 0, missing = 0;
        for (const [k, v] of Object.entries(orca)) {
          if (skip.test(k) || typeof v === 'object' && !Array.isArray(v)) continue;
          if (!(k in cfg)) { missing++; differ.push([k, flat(v), '(not in NexSpiro)']); continue; }
          if (same(cfg[k], v)) same_n++; else differ.push([k, flat(v), flat(cfg[k])]);
        }
        res[kind] = { orcaKeys: Object.keys(orca).length, equal: same_n, differ: differ.length, notInNexSpiro: missing, diffs: differ };
      }
      report[id] = res;
    }
    mkdirSync(OUT, { recursive: true });
    writeFileSync(`${OUT}profile-diff.json`, JSON.stringify(report, null, 1));
  });
});

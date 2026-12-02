// Phase 3 / Gate D: every Core printer × every process preset, and every printer × every filament, slices and lints clean.
// Fast subset runs in the normal suite (cube); MATRIX_FULL=1 adds the bridge, vase and tree-support models.
import { describe, expect, it } from 'vitest';
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { weld } from '../../src/engine/mesh';
import { resolveConfig } from '../../src/profiles/resolve';
import { PRINTERS } from '../../src/profiles/printers';
import { FILAMENTS } from '../../src/profiles/filaments';
import { PROCESS_PRESETS } from '../../src/profiles/settings';
import { MODELS } from '../golden/models';
import { lint } from '../golden/lint';
import { profileFlags } from '../../src/profiles/resolve';
profileFlags.orcaBase = true; // test what the app ships

const IDS = ['bbl-a1', 'bbl-p1s', 'snapmaker-u1', 'elegoo-neptune4max'];
const MODEL_IDS = process.env.MATRIX_FULL ? ['cube', 'overhang-bridge', 'vase', 'tree-support'] : ['cube'];

function run(printerId: string, presetId: string, filamentId: string, modelId: string) {
  const m = MODELS.find((x) => x.id === modelId)!;
  const p = PRINTERS.find((x) => x.id === printerId)!;
  const cfg = resolveConfig({ printerId, plate: p.plates[0].type, filamentId, presetId, overrides: (m.overrides ?? {}) as never });
  const slot = slotFromConfig(cfg);
  const meshes = m.bodies.map((b, i) => ({ id: `b${i}`, name: `${m.id}-${i}`, filament: 0, ...weld(b) } as never));
  const out = slice(meshes, cfg, () => {}, { filaments: [{ ...slot, color: '#ffffff' }] });
  const L = lint(out.gcode, [Number(cfg.bed_x), Number(cfg.bed_y), Number(cfg.bed_z)]);
  return { out, L };
}

describe('Phase 3 printer matrix', () => {
  it('has exactly the four Core printers', () => expect(PRINTERS.map((p) => p.id).sort()).toEqual([...IDS].sort()));
  for (const id of IDS) for (const modelId of MODEL_IDS) {
    for (const pr of PROCESS_PRESETS) {
      it(`${id} / process ${pr.id} / ${modelId}`, () => {
        const { out, L } = run(id, pr.id, 'generic-pla', modelId);
        expect(out.stats.filamentMm).toBeGreaterThan(0);
        expect(L.issues).toEqual([]);
      }, 120000);
    }
  }
  for (const id of IDS) {
    for (const f of FILAMENTS) {
      it(`${id} / filament ${f.id} / cube`, () => {
        const { out, L } = run(id, '0.20', f.id, 'cube');
        expect(out.stats.filamentMm).toBeGreaterThan(0);
        expect(L.issues).toEqual([]);
      }, 120000);
    }
  }
});

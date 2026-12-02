// Core v0.3 safety net: G-code for the 4 target machines must stay byte-identical while optional modules are removed.
// Hashes in core-snapshot.json were captured on v0.2-final, then regenerated once when the Patternex-only setting
// `mmu_paint_depth` was dropped from the schema (verified by diff: that single `; mmu_paint_depth = 1.5` config-block
// comment is the ONLY difference to v0.2-final output; every move is identical). Regenerate only on purpose: UPDATE_CORE_SNAPSHOT=1.
// Phase 3: rebaselined ON PURPOSE. The 0.20 preset is now each printer's Orca "0.20 Standard"; changed values per printer are listed in docs/PHASE3_PROCESS_CHANGES.md.
import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { weld } from '../../src/engine/mesh';
import { resolveConfig } from '../../src/profiles/resolve';
import { box, cylinder, tee } from '../fixtures';
import { profileFlags } from '../../src/profiles/resolve';

// two snapshots: the engine on the pre-parity defaults (core-snapshot.json, the v0.2 guard) and on what the app ships (core-snapshot.orca.json: Orca's 0.20 Standard values)
const FILES = { legacy: new URL('./core-snapshot.json', import.meta.url), orca: new URL('./core-snapshot.orca.json', import.meta.url) };
const PRINTERS = ['bbl-a1', 'bbl-p1s', 'snapmaker-u1', 'elegoo-neptune4max'];
const MODELS: Record<string, () => Float32Array> = {
  cube: () => box(110, 110, 0, 20, 20, 20),
  tee: () => tee(120, 120),
  cyl: () => cylinder(120, 120, 12, 15, 48),
};
const strip = (g: string) => g.replace(/^; (?:generated|HEADER_BLOCK|total estimated|estimated printing time)[^\n]*\n/gim, '');

function run(printerId: string, model: string): string {
  const cfg = resolveConfig({ printerId, plate: 'textured_pei_plate' as never, filamentId: 'generic-pla', presetId: '0.20', overrides: {} as never });
  const out = slice([{ id: 'm', name: model, ...weld(MODELS[model]()) } as any], cfg, () => {}, { filaments: [slotFromConfig(cfg)], layerActions: [] });
  return createHash('sha256').update(strip(out.gcode)).digest('hex');
}

for (const mode of ['legacy', 'orca'] as const) describe(`core snapshot, ${mode} defaults (byte-identical G-code on the 4 target machines)`, () => {
  const FILE = FILES[mode];
  const current: Record<string, string> = {};
  for (const p of PRINTERS) for (const m of Object.keys(MODELS)) {
    it(`${p} / ${m}`, () => {
      profileFlags.orcaBase = mode === 'orca';
      const h = run(p, m);
      current[`${p}/${m}`] = h;
      if (process.env.UPDATE_CORE_SNAPSHOT || !existsSync(FILE)) return;
      expect(h).toBe(JSON.parse(readFileSync(FILE, 'utf8'))[`${p}/${m}`]);
    });
  }
  it('writes snapshot when asked', () => {
    if (process.env.UPDATE_CORE_SNAPSHOT) writeFileSync(FILE, JSON.stringify(current, null, 1));
  });
});

// Phase 5 / Gate F stability: repeat runs give byte-identical G-code, and repeated slicing does not grow the heap.
import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import v8 from 'node:v8';
import vm from 'node:vm';
// a forced collection makes the heap number mean "live memory" instead of "garbage not yet collected"
v8.setFlagsFromString('--expose-gc');
const gc = vm.runInNewContext('gc') as () => void;
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { weld } from '../../src/engine/mesh';
import { profileFlags, resolveConfig } from '../../src/profiles/resolve';
import { MODELS } from '../golden/models';

profileFlags.orcaBase = true;
const strip = (g: string) => g.replace(/^; (?:generated|HEADER_BLOCK|total estimated|estimated printing time)[^\n]*\n/gim, '');
const once = (printerId: string, modelId: string) => {
  const m = MODELS.find((x) => x.id === modelId)!;
  const cfg = resolveConfig({ printerId, plate: 'textured_pei_plate' as never, filamentId: 'generic-pla', presetId: '0.20', overrides: (m.overrides ?? {}) as never });
  const out = slice(m.bodies.map((b, i) => ({ id: `b${i}`, name: modelId, filament: 0, ...weld(b) } as never)), cfg, () => {}, { filaments: [slotFromConfig(cfg)] });
  return createHash('sha256').update(strip(out.gcode)).digest('hex');
};

describe('stability', () => {
  for (const printer of ['bbl-a1', 'bbl-p1s', 'snapmaker-u1', 'elegoo-neptune4max']) for (const model of ['cube', 'multi-body', 'tree-support']) {
    it(`${printer} / ${model}: three runs, one hash`, () => {
      const a = once(printer, model);
      expect(once(printer, model)).toBe(a);
      expect(once(printer, model)).toBe(a);
    }, 120000);
  }
  it('50 slices do not grow the heap by more than 60 MB', () => {
    once('bbl-a1', 'cube'); gc();
    const h0 = process.memoryUsage().heapUsed;
    for (let i = 0; i < 50; i++) once('bbl-a1', 'cube');
    gc();
    const grown = (process.memoryUsage().heapUsed - h0) / 2 ** 20;
    expect(grown).toBeLessThan(60);
  }, 300000);
});

// Gate for the worker-pool refactor: parallel slicing must give the same bytes as the single-threaded slice.
import { describe, expect, it, afterAll } from 'vitest';
import { createHash } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildSync } from 'esbuild';
import { slice, SliceAborted } from '../../packages/core-engine';
import { sliceParallel } from '../../packages/core-engine/parallel';
import { nodeShardRunner } from '../../packages/core-engine/nodeShardRunner';
import { slotFromConfig } from '../../src/engine/slicer';
import { weld } from '../../src/engine/mesh';
import { profileFlags, resolveConfig } from '../../src/profiles/resolve';
import { MODELS } from '../golden/models';

profileFlags.orcaBase = true;
const file = join(mkdtempSync(join(tmpdir(), 'nxs-w-')), 'worker.cjs');
buildSync({ entryPoints: ['packages/core-engine/nodeShardWorker.ts'], bundle: true, platform: 'node', format: 'cjs', outfile: file, logLevel: 'silent' });
const runner = nodeShardRunner(file);
afterAll(() => runner.close());
const strip = (g: string) => g.replace(/^; (?:generated|HEADER_BLOCK|total estimated|estimated printing time)[^\n]*\n/gim, '');
const sha = (g: string) => createHash('sha256').update(strip(g)).digest('hex');
const setup = (printerId: string, modelId: string) => {
  const m = MODELS.find((x) => x.id === modelId)!;
  const cfg = resolveConfig({ printerId, plate: 'textured_pei_plate' as never, filamentId: 'generic-pla', presetId: '0.20', overrides: (m.overrides ?? {}) as never });
  const meshes = m.bodies.map((b, i) => ({ id: `b${i}`, name: modelId, filament: m.filaments[i] ?? 0, ...weld(b) } as never));
  return { meshes, cfg };
};

describe('parallel slicing is byte-identical', () => {
  for (const [printer, model] of [['bbl-a1', 'vase'], ['bbl-p1s', 'tall-tower'], ['snapmaker-u1', 'multi-body'], ['elegoo-neptune4max', 'emboss'], ['bbl-a1', 'tree-support'], ['bbl-a1', 'cube'], ['snapmaker-u1', 'four-colour']] as const) {
    for (const threads of [2, 3, 4]) {
      it(`${printer} / ${model} / ${threads} threads`, async () => {
        const { meshes, cfg } = setup(printer, model);
        const one = slice(meshes, cfg);
        const many = await sliceParallel(meshes, cfg, runner, { threads, opts: { filaments: [slotFromConfig(cfg)] } });
        expect(sha(many.gcode)).toBe(sha(one.gcode));
        expect(many.stats.layerCount).toBe(one.stats.layerCount);
        expect(many.warnings).toEqual(one.warnings);
      }, 120000);
    }
  }
  it('cancels before starting', async () => {
    const { meshes, cfg } = setup('bbl-a1', 'cube'); const c = new AbortController(); c.abort();
    await expect(sliceParallel(meshes, cfg, runner, { threads: 2, signal: c.signal })).rejects.toThrow(SliceAborted);
  });
});

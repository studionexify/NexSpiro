// @nexspiro/core-engine: the pure slicing seam. No React, DOM, Three.js or Electron below this line.
// slice(meshes, resolvedConfig, options) -> { gcode, stats, layers }, with progress and cancel via AbortSignal.
import { slice as sliceSync, slotFromConfig } from '../../src/engine/slicer';
import type { Config } from '../../src/profiles/settings';
import type { MeshInput, SliceOptions, SliceOutput } from '../../src/engine/types';

export { resolveConfig } from '../../src/profiles/resolve';
export { slotFromConfig };
export type { Config, MeshInput, SliceOptions, SliceOutput };

export interface CoreSliceOptions extends SliceOptions {
  signal?: AbortSignal;
  onProgress?: (stage: string, pct: number) => void;
}
export class SliceAborted extends Error { constructor() { super('Slice cancelled'); this.name = 'AbortError'; } }

/** Cancel is checked on every progress tick (several per layer), so it takes effect within one layer. */
export function slice(meshes: MeshInput[], cfg: Config, o: CoreSliceOptions = {}): SliceOutput {
  const { signal, onProgress, ...opts } = o;
  if (signal?.aborted) throw new SliceAborted();
  const out = sliceSync(meshes, cfg, (stage, pct) => { if (signal?.aborted) throw new SliceAborted(); onProgress?.(stage, pct); }, { filaments: [slotFromConfig(cfg)], ...opts });
  return out;
}

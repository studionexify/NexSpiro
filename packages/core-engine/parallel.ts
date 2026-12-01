// Parallel slicing across threads. Stage 4 (perimeters) is independent per layer, so n shards each compute a slice
// of the layers; the main thread then runs the normal slice with those results plugged in. Output is byte-identical
// to the single-threaded slice (tests/core/parallel.test.ts compares the SHA-256).
import { slice as sliceSync, slotFromConfig, PerimeterShardDone, type PerimeterLayer } from '../../src/engine/slicer';
import type { Config } from '../../src/profiles/settings';
import type { MeshInput, SliceOptions, SliceOutput } from '../../src/engine/types';
import { SliceAborted } from './index';

export interface ShardJob { meshes: MeshInput[]; cfg: Config; opts: SliceOptions; shard: [number, number] }
export interface ShardResult { layers: PerimeterLayer[]; warnings: string[] }

/** Runs a job on a worker thread. `close` ends the pool. */
export interface ShardRunner { run(job: ShardJob): Promise<ShardResult>; close(): void }

/** The work of one shard; shared by every runner (Node worker_threads, a browser Worker). */
export function runShard(job: ShardJob): ShardResult {
  let out: ShardResult | null = null;
  try { sliceSync(job.meshes, job.cfg, () => {}, { ...job.opts, perimeters: { shard: job.shard, capture: (r) => { out = r; } } }); }
  catch (e) { if (!(e instanceof PerimeterShardDone)) throw e; }
  if (!out) throw new Error('shard produced no perimeters (nothing to slice?)');
  return out;
}

export async function sliceParallel(meshes: MeshInput[], cfg: Config, runner: ShardRunner, o: { threads: number; signal?: AbortSignal; opts?: SliceOptions; onProgress?: (stage: string, pct: number) => void } ): Promise<SliceOutput> {
  const opts: SliceOptions = { filaments: [slotFromConfig(cfg)], ...o.opts };
  const n = Math.max(1, Math.floor(o.threads));
  const lift = (): void => { if (o.signal?.aborted) throw new SliceAborted(); };
  lift();
  if (n === 1) return sliceSync(meshes, cfg, (s, p) => { lift(); o.onProgress?.(s, p); }, opts);
  o.onProgress?.('Generating perimeters', 0.2);
  const parts = await Promise.all(Array.from({ length: n }, (_, k) => runner.run({ meshes, cfg, opts, shard: [k, n] })));
  lift();
  const layers = parts.flatMap((p) => p.layers);
  const warnings = [...new Set(parts.flatMap((p) => p.warnings))];
  const out = sliceSync(meshes, cfg, (s, p) => { lift(); o.onProgress?.(s, p); }, { ...opts, perimeters: { results: layers } });
  const extra = warnings.filter((w) => !out.warnings.includes(w));
  return extra.length ? { ...out, warnings: [...out.warnings, ...extra] } : out;
}

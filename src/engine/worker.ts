// Web Worker entry: runs the slicer off the UI thread.
import { slice } from './slicer';
import { sliceParallel } from '../../packages/core-engine/parallel';
import { browserShardRunner } from './browserShardRunner';
import type { MeshInput, SliceOptions, SliceOutput } from './types';
import type { Config } from '../profiles/settings';

/** `pool`: run the perimeter stage on `threads` sub-workers started from `url` (any failure falls back to one thread). */
type Msg = { id: number; meshes: MeshInput[]; cfg: Config; opts?: SliceOptions; pool?: { url: string; threads: number } };

self.onmessage = async (ev: MessageEvent<Msg>) => {
  const { id, meshes, cfg, opts, pool } = ev.data;
  let stage = '';
  const post = (st: string, pct: number) => { stage = st; (self as any).postMessage({ id, type: 'progress', stage: st, pct }); };
  try {
    let out: SliceOutput | null = null;
    if (pool && pool.threads > 1 && !opts?.program && typeof Worker !== 'undefined') {
      const runner = browserShardRunner(pool.url);
      let last = 0;
      try {
        // the final pass replays the cheap early stages: keep the bar from going backwards
        out = await sliceParallel(meshes, cfg, runner, { threads: pool.threads, opts, onProgress: (st, p) => { if (p >= last) { last = p; post(st, p); } } });
      } catch (e) { console.warn('parallel slicing failed, slicing on one thread', e); out = null; }
      finally { runner.close(); }
    }
    if (!out) out = slice(meshes, cfg, post, opts);
    (self as any).postMessage({ id, type: 'done', out }, [out.moves.buffer, out.moveFeatures.buffer, ...(out.moveAux ? [out.moveAux.buffer] : []), ...(out.moveLines ? [out.moveLines.buffer] : []), ...(out.moveWave ? [out.moveWave.buffer] : []), ...(out.pauses ? [out.pauses.buffer] : [])]);
  } catch (e: any) {
    // the stage tells a bug report where the pipeline stopped; the stack goes to the worker console
    console.error(e);
    const msg = e?.message ?? String(e);
    (self as any).postMessage({ id, type: 'error', message: stage && !msg.includes(stage) ? `${msg} (while ${stage.toLowerCase()})` : msg });
  }
};

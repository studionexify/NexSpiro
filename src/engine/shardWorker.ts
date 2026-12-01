// Web Worker entry for the slicer's sub-workers: computes one shard of stage 4 (perimeters) for the slicer worker.
import { runShard, type ShardJob } from '../../packages/core-engine/parallel';

self.onmessage = (ev: MessageEvent<ShardJob>) => {
  try { (self as any).postMessage({ ok: true, r: runShard(ev.data) }); }
  catch (e: any) { (self as any).postMessage({ ok: false, error: String(e?.stack ?? e) }); }
};

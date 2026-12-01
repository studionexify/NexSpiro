// Browser runner for packages/core-engine/parallel.ts: one Web Worker per shard, started from `url` (the shard worker script).
import type { ShardJob, ShardResult, ShardRunner } from '../../packages/core-engine/parallel';

export function browserShardRunner(url: string | URL): ShardRunner {
  const live = new Set<Worker>();
  return {
    run: (job: ShardJob) => new Promise<ShardResult>((resolve, reject) => {
      let w: Worker;
      try { w = new Worker(url, { type: 'module' }); } catch (e) { reject(e); return; }
      live.add(w);
      const end = () => { live.delete(w); w.terminate(); };
      w.onmessage = (ev: MessageEvent<{ ok: true; r: ShardResult } | { ok: false; error: string }>) => { end(); ev.data.ok ? resolve(ev.data.r) : reject(new Error(ev.data.error)); };
      w.onerror = (e) => { e.preventDefault?.(); end(); reject(new Error(e.message || 'shard worker failed to start')); };
      w.onmessageerror = () => { end(); reject(new Error('shard result could not be read')); };
      try { w.postMessage(job); } catch (e) { end(); reject(e); }
    }),
    close() { for (const w of live) w.terminate(); live.clear(); },
  };
}

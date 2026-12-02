// Node runner for parallel slicing: a pool of worker_threads. `workerFile` is a bundled JS file built from nodeShardWorker.ts.
import { Worker } from 'node:worker_threads';
import type { ShardJob, ShardResult, ShardRunner } from './parallel';

export function nodeShardRunner(workerFile: string): ShardRunner {
  const live = new Set<Worker>();
  return {
    run: (job: ShardJob) => new Promise<ShardResult>((resolve, reject) => {
      const w = new Worker(workerFile); live.add(w);
      w.once('message', (m: { ok: true; r: ShardResult } | { ok: false; error: string }) => { live.delete(w); void w.terminate(); m.ok ? resolve(m.r) : reject(new Error(m.error)); });
      w.once('error', (e) => { live.delete(w); reject(e); });
      w.postMessage(job);
    }),
    close() { for (const w of live) void w.terminate(); live.clear(); },
  };
}

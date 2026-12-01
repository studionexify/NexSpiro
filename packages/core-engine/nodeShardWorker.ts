import { parentPort } from 'node:worker_threads';
import { runShard, type ShardJob } from './parallel';
parentPort!.on('message', (job: ShardJob) => {
  try { parentPort!.postMessage({ ok: true, r: runShard(job) }); }
  catch (e: any) { parentPort!.postMessage({ ok: false, error: String(e?.stack ?? e) }); }
});

// Headless slicer: nexspiro-slice model.3mf --printer p1s --process 0.20 --out job.gcode.3mf
// Runs the pure engine in Node (no DOM, no Three.js, no Electron). Run it with: npm run slice -- <args>
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { loadModelFile } from '../../src/io/load';
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { buildGcode3mf } from '../../src/io/gcode3mf';
import { resolveConfig } from '../../src/profiles/resolve';
import { PRINTERS, printerById } from '../../src/profiles/printers';
import { PROCESS_PRESETS } from '../../src/profiles/settings';
import { FILAMENTS } from '../../src/profiles/filaments';
import { buildSync } from 'esbuild';
import { cpus, tmpdir } from 'node:os';
import { join } from 'node:path';
import { sliceParallel } from '../../packages/core-engine/parallel';
import { nodeShardRunner } from '../../packages/core-engine/nodeShardRunner';
import type { MeshInput } from '../../src/engine/types';

const ALIAS: Record<string, string> = { a1: 'bbl-a1', p1s: 'bbl-p1s', u1: 'snapmaker-u1', n4max: 'elegoo-neptune4max', neptune4max: 'elegoo-neptune4max' };
const USAGE = `nexspiro-slice <model.stl|3mf|obj> --printer <a1|p1s|u1|n4max> [--process 0.20] [--filament <id>] [--plate <type>] [--set key=value ...] [--threads n] --out <file.gcode|file.gcode.3mf>`;

function args(argv: string[]) {
  const o: { file?: string; sets: string[]; [k: string]: unknown } = { sets: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') { console.log(USAGE); process.exit(0); }
    if (a === '--set') o.sets.push(argv[++i]);
    else if (a.startsWith('--')) o[a.slice(2)] = argv[++i];
    else o.file = a;
  }
  return o;
}
const fail = (m: string): never => { console.error(`error: ${m}\n${USAGE}`); process.exit(2); };

const a = args(process.argv.slice(2));
if (!a.file || !a.printer || !a.out) fail('model, --printer and --out are required');
const printerId = ALIAS[String(a.printer).toLowerCase()] ?? String(a.printer);
if (!PRINTERS.some((p) => p.id === printerId)) fail(`unknown printer "${a.printer}". Known: ${PRINTERS.map((p) => p.id).join(', ')}`);
const preset = String(a.process ?? '0.20');
if (!PROCESS_PRESETS.some((p) => p.id === preset)) fail(`unknown process "${preset}". Known: ${PROCESS_PRESETS.map((p) => p.id).join(', ')}`);
const filamentId = String(a.filament ?? 'generic-pla');
if (!FILAMENTS.some((f) => f.id === filamentId)) fail(`unknown filament "${filamentId}"`);
const overrides: Record<string, number | boolean | string> = {};
for (const kv of a.sets) {
  const [k, ...v] = kv.split('='); const s = v.join('=');
  overrides[k] = s === 'true' ? true : s === 'false' ? false : s !== '' && !isNaN(Number(s)) ? Number(s) : s;
}

const p = printerById(printerId);
const cfg = resolveConfig({ printerId, plate: (a.plate ?? 'textured_pei_plate') as never, filamentId, presetId: preset, overrides: overrides as never });
const buf = readFileSync(a.file);
const models = await loadModelFile(basename(a.file), buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer);
if (!models.length) fail('no solid in the file');
const meshes: MeshInput[] = models.map((m, i) => {
  // plate position from the file when it has one, else the bed centre
  const [cx, cy] = m.local ? [m.local[0], m.local[1]] : [p.bed.x / 2, p.bed.y / 2];
  const v = new Float32Array(m.mesh.vertices);
  for (let k = 0; k < v.length; k += 3) { v[k] += cx; v[k + 1] += cy; }
  return { id: `o${i}`, name: m.name, filament: m.filament ?? 0, vertices: v, indices: m.mesh.indices };
});
const t0 = performance.now();
let last = '';
const threads = Math.max(1, Math.floor(Number(a.threads ?? Math.min(2, cpus().length))) || 1);
const prog = (stage: string, pct: number) => { if (process.stderr.isTTY && stage !== last) { last = stage; process.stderr.write(`\r${stage} ${Math.round(pct)}%   `); } };
const filaments = [slotFromConfig(cfg)];
let out;
if (threads > 1) {
  const worker = join(tmpdir(), `nexspiro-shard-${process.pid}.cjs`);
  buildSync({ entryPoints: [new URL('../../packages/core-engine/nodeShardWorker.ts', import.meta.url).pathname], bundle: true, platform: 'node', format: 'cjs', outfile: worker, logLevel: 'silent' });
  const runner = nodeShardRunner(worker);
  try { out = await sliceParallel(meshes, cfg, runner, { threads, opts: { filaments }, onProgress: prog }); } finally { runner.close(); }
} else out = slice(meshes, cfg, prog, { filaments });
const dt = ((performance.now() - t0) / 1000).toFixed(2);
for (const w of out.warnings) console.error(`warning: ${w}`);
const outPath = String(a.out);
if (outPath.endsWith('.3mf')) {
  const f = FILAMENTS.find((x) => x.id === filamentId)!;
  const bytes = await buildGcode3mf([{ gcode: out.gcode, stats: out.stats, objects: meshes.map((m, i) => ({ id: i + 1, name: m.name })), filaments: [{ type: f.type, color: '#FFFFFF' }], supportUsed: cfg.enable_support === true }], cfg, p.printerModelId ?? '', p.nozzle);
  writeFileSync(outPath, bytes);
} else writeFileSync(outPath, out.gcode);
console.error(`\nsliced in ${dt}s → ${outPath} (${out.stats.layerCount} layers, ${(out.stats.timeSeconds / 60).toFixed(0)} min, ${out.stats.filamentGrams.toFixed(1)} g)`);

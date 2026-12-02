// Flattens OrcaSlicer vendor profile JSON (`inherits` chains) into standalone files the Orca CLI can load with --load-settings.
// Reads profile *values* only (allowed for internal use; see docs/PROVENANCE.md). Usage:
//   node tools/orca-ref/resolve.mjs <OrcaSlicer checkout>/resources/profiles <outdir>
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const [root, out] = process.argv.slice(2);
if (!root || !out) { console.error('usage: resolve.mjs <resources/profiles> <outdir>'); process.exit(2); }

const index = new Map(); // name -> {file, json}
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.json') && !/_cover|^BBL\.json$/.test(f)) { try { const j = JSON.parse(readFileSync(p, 'utf8')); if (j.name) index.set(j.name, { file: p, json: j }); } catch { /* not a profile */ } } } };
walk(root);

const flat = (name, seen = new Set()) => {
  const e = index.get(name);
  if (!e) throw new Error(`profile not found: ${name}`);
  if (seen.has(name)) throw new Error(`inherits loop at ${name}`);
  seen.add(name);
  const base = e.json.inherits ? flat(e.json.inherits, seen) : {};
  const { inherits, ...mine } = e.json;
  return { ...base, ...mine };
};

// matched sets for the four Core printers (0.20 mm Standard, PLA, 0.4 nozzle)
const SETS = {
  'bbl-a1': { machine: 'Bambu Lab A1 0.4 nozzle', process: '0.20mm Standard @BBL A1', filament: 'Bambu PLA Basic @BBL A1' },
  'bbl-p1s': { machine: 'Bambu Lab P1S 0.4 nozzle', process: '0.20mm Standard @BBL X1C', filament: 'Bambu PLA Basic @BBL P1S 0.4 nozzle' },
  'snapmaker-u1': { machine: 'Snapmaker U1 (0.4 nozzle)', process: '0.20 Standard @Snapmaker U1 (0.4 nozzle)', filament: 'Generic PLA @U1 0.4 nozzle' },
  'elegoo-neptune4max': { machine: 'Elegoo Neptune 4 Max 0.4 nozzle', process: '0.20mm Standard @Elegoo N4Max 0.4 nozzle', filament: 'Elegoo PLA @EN4 Series' },
};
mkdirSync(out, { recursive: true });
const report = {};
for (const [id, s] of Object.entries(SETS)) {
  report[id] = {};
  for (const [kind, name] of Object.entries(s)) {
    try {
      const j = flat(name); j.name = name;
      const file = join(out, `${id}.${kind}.json`);
      writeFileSync(file, JSON.stringify(j, null, 1));
      report[id][kind] = { name, source: index.get(name).file.replace(root, 'resources/profiles'), keys: Object.keys(j).length };
    } catch (e) { report[id][kind] = { name, error: e.message }; }
  }
}
writeFileSync(join(out, 'PROFILE_SETS.json'), JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));

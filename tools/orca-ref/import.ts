// Phase 3: import Orca vendor presets (process + filament) for the 4 Core printers into committed data files.
//   npx vite-node tools/orca-ref/import.ts <OrcaSlicer checkout>      (checkout pinned to the commit in docs/PROVENANCE.md)
// Reads profile JSON *values* only (no Orca source). Flattens `inherits`, takes the first extruder-variant entry
// ("Direct Drive Standard"), types every value against the NexSpiro registry and keeps only values that differ from the registry default.
// Writes src/profiles/vendor/presets/<printer>.json and docs/PRESET_IMPORT.md (unmapped keys, enum failures).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';
import { SETTINGS_REGISTRY } from '../../src/profiles/registry';

const root = process.argv[2];
if (!root) { console.error('usage: import.ts <OrcaSlicer checkout>'); process.exit(2); }
const commit = execSync('git rev-parse HEAD', { cwd: root }).toString().trim();
const ROOT = join(import.meta.dirname, '../..');

type J = Record<string, unknown>;
const index = new Map<string, { file: string; json: J }>();
const walk = (d: string) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.json')) { try { const j = JSON.parse(readFileSync(p, 'utf8')); if (typeof j.name === 'string' && j.type !== undefined) index.set(j.name, { file: p, json: j }); } catch { /* not a profile */ } } } };
for (const v of ['BBL', 'Snapmaker', 'Elegoo', 'OrcaFilamentLibrary']) walk(join(root, 'resources/profiles', v));
const flat = (name: string, seen = new Set<string>()): J => {
  const e = index.get(name); if (!e) throw new Error(`profile not found: ${name}`);
  if (seen.has(name)) throw new Error(`inherits loop ${name}`); seen.add(name);
  const { inherits, ...mine } = e.json as J;
  return { ...(inherits ? flat(String(inherits), seen) : {}), ...mine };
};
const fileOf = (name: string) => index.get(name)!.file.replace(root + '/', '');

const PRINTERS: Record<string, string> = {
  'bbl-a1': 'Bambu Lab A1 0.4 nozzle', 'bbl-p1s': 'Bambu Lab P1S 0.4 nozzle',
  'snapmaker-u1': 'Snapmaker U1 (0.4 nozzle)', 'elegoo-neptune4max': 'Elegoo Neptune 4 Max (0.4 nozzle)',
};
const MATERIALS = new Set(['PLA', 'PETG', 'ABS', 'ASA', 'TPU']);
// Orca spells some enum values differently from NexSpiro; every alias is explicit, anything else is a hard failure.
const ZHOP: Record<string, string> = { 'Auto Lift': 'auto', 'Normal Lift': 'normal', 'Slope Lift': 'slope', 'Spiral Lift': 'spiral' };
const ENUM_ALIASES: Record<string, Record<string, string>> = {
  filament_z_hop_types: ZHOP, z_hop_types: ZHOP,
  print_sequence: { 'by layer': 'by_layer', 'by object': 'by_object' },
  // docs/parity/options.md: Orca EnsureVerticalShellThickness::evstAll = NexSpiro "enabled"; moderate / critical-only have no NexSpiro equivalent (hard failure)
  ensure_vertical_shell_thickness: { ensure_all: 'enabled', none: 'disabled' },
  support_type: { 'normal(auto)': 'normal_auto', 'tree(auto)': 'tree_auto', 'normal(manual)': 'normal_manual', 'tree(manual)': 'tree_manual' },
  ironing_type: { 'no ironing': 'no_ironing' },
  sparse_infill_pattern: { alignedrectilinear: 'aligned_rectilinear' },
  wall_sequence: { 'inner wall/outer wall': 'inner_outer', 'outer wall/inner wall': 'outer_inner', 'inner-outer-inner wall': 'inner_outer_inner' },
};

const byKey = new Map<string, (typeof SETTINGS_REGISTRY)[number]>();
for (const e of SETTINGS_REGISTRY) if (!byKey.has(e.key)) byKey.set(e.key, e);
const issues: string[] = [];
const first = (v: unknown) => (Array.isArray(v) ? v[0] : v);

function coerce(key: string, raw: unknown, ctx: string): number | boolean | string | undefined {
  const e = byKey.get(key); if (!e) return undefined;
  const v = first(raw);
  if (v === undefined || v === 'nil') return undefined;
  const s = String(v);
  switch (e.type) {
    case 'bool': return s === '1' || s === 'true';
    case 'int': case 'float': { const n = Number(s); if (!Number.isFinite(n)) { issues.push(`${ctx}: ${key}=${s} not numeric`); return undefined; } return n; }
    case 'percent': return Number(s.replace('%', ''));
    case 'floatOrPercent': return s.endsWith('%') ? s : Number(s);
    default: return s;
  }
}
const enumOk = (key: string, v: unknown) => { const o = byKey.get(key)?.options; return !o || o.some((x) => x.value === v); };
// registry option lists are on the ParamDef, not the entry; fetch from the tables
import { PROCESS_PARAMS } from '../../src/profiles/settings';
import { FILAMENT_PARAMS } from '../../src/profiles/filamentParams';
const optsOf = new Map<string, string[]>();
for (const d of [...PROCESS_PARAMS, ...FILAMENT_PARAMS]) if (d.options) optsOf.set(d.key, d.options.map((o) => o.value));

function convert(j: J, scope: 'process' | 'filament', ctx: string) {
  const values: Record<string, number | boolean | string> = {}; const unmapped: string[] = [];
  for (const [k, raw] of Object.entries(j)) {
    const e = byKey.get(k);
    if (!e || e.scope !== scope) { unmapped.push(k); continue; }
    let v = coerce(k, raw, ctx); if (v === undefined) continue;
    const opts = optsOf.get(k);
    if (opts && typeof v === 'string') {
      v = ENUM_ALIASES[k]?.[v] ?? v;
      if (!opts.includes(v)) { issues.push(`${ctx}: ${k}="${v}" not in [${opts.join('|')}]`); continue; }
    }
    if (v !== e.default) values[k] = v;
  }
  return { values, unmapped };
}

const out: Record<string, unknown> = {}; let md = `# Orca preset import (generated)\n\nSource: SoftFever/OrcaSlicer @ \`${commit}\`. Generated by \`tools/orca-ref/import.ts\`. Values differing from NexSpiro registry defaults only; first extruder variant (standard flow) taken from per-variant arrays.\n\n`;
for (const [id, machine] of Object.entries(PRINTERS)) {
  const processes: unknown[] = [], filaments: unknown[] = []; const unm = new Set<string>();
  for (const [name, e] of index) {
    const j = e.json; if (j.instantiation !== 'true') continue;
    const compat = (flat(name).compatible_printers as string[] | undefined) ?? [];
    if (!compat.includes(machine)) continue;
    const fp = e.file.replace(root + '/', '');
    if (fp.includes('/process/')) {
      const m = name.match(/^(\d\.\d\d)(?:mm)? (.+?) @/); if (!m) continue;
      const f = flat(name); const { values, unmapped } = convert(f, 'process', `${id}/${name}`); unmapped.forEach((k) => unm.add(k));
      processes.push({ id: `${m[1]} ${m[2]}`, name, layer_height: Number(m[1]), source: fp, values });
    } else if (fp.includes('/filament/')) {
      if (/support/i.test(name) || (fp.includes('/BBL/') && !/^(Bambu|Generic) /.test(name))) continue;
      const f = flat(name); const t = String(first(f.filament_type)); if (!MATERIALS.has(t)) continue;
      const { values, unmapped } = convert(f, 'filament', `${id}/${name}`); unmapped.forEach((k) => unm.add(k));
      filaments.push({ id: name.replace(/ @.*$/, ''), name, type: t, source: fp, values });
    }
  }
  processes.sort((a: any, b: any) => a.layer_height - b.layer_height || a.name.localeCompare(b.name));
  filaments.sort((a: any, b: any) => a.name.localeCompare(b.name));
  out[id] = { machine, orcaCommit: commit, process: processes, filament: filaments };
  mkdirSync(join(ROOT, 'src/profiles/vendor/presets'), { recursive: true });
  writeFileSync(join(ROOT, `src/profiles/vendor/presets/${id}.json`), JSON.stringify(out[id]) + '\n');
  md += `## ${id} — ${machine}\n\n- process presets: ${processes.length}\n- filament presets (PLA/PETG/ABS/ASA/TPU): ${filaments.length}\n- Orca keys not in the NexSpiro registry for these presets (${unm.size}): ${[...unm].sort().map((k) => `\`${k}\``).join(', ')}\n\n`;
}
md += `## Import issues (${issues.length})\n\n${issues.map((i) => `- ${i}`).join('\n') || 'none'}\n`;
writeFileSync(join(ROOT, 'docs/PRESET_IMPORT.md'), md);
console.log(Object.entries(out).map(([k, v]: any) => `${k}: ${v.process.length} process, ${v.filament.length} filament`).join('\n'), `\nissues: ${issues.length}`);

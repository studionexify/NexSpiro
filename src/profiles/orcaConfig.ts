// Orca / Bambu Studio project-config bridge (Phase 2): read and write the flat key→string JSON that Orca keeps in a project's
// Metadata/project_settings.config and in preset files, flatten `inherits` chains, honour `compatible_printers`, and validate.
// Written from the file format (a JSON object of strings and string arrays), not from Orca source (AGPL-3.0).
import { PROCESS_PARAMS, type Config, type ConfigValue, type ParamDef } from './settings';
import { FILAMENT_PARAMS } from './filamentParams';
import { MACHINE_PARAMS } from './machineParams';

export type OrcaValue = string | string[];
export type OrcaJson = Record<string, OrcaValue | undefined>;

const PROCESS = new Map(PROCESS_PARAMS.map((p) => [p.key, p]));
const FILAMENT = new Map(FILAMENT_PARAMS.map((p) => [p.key, p]));
const MACHINE = new Map(MACHINE_PARAMS.map((p) => [p.key, p]));

export interface OrcaImport {
  process: Config;
  filament: Config;
  machine: Config;
  /** Keys present in the file that NexSpiro has no setting for (kept verbatim for round-trip). */
  unknown: Record<string, OrcaValue>;
  /** Known keys whose value could not be read: [key, raw value]. */
  invalid: [string, OrcaValue][];
  meta: { name?: string; inherits?: string; from?: string; printerModel?: string; compatiblePrinters: string[] };
}

const first = (v: OrcaValue): string => (Array.isArray(v) ? (v[0] ?? '') : v);

/** One Orca string into a typed value for this parameter; undefined when it cannot be read. */
export function parseValue(def: ParamDef, raw: string): ConfigValue | undefined {
  const t = raw.trim();
  switch (def.type) {
    case 'bool': return t === '1' || t === 'true' ? true : t === '0' || t === 'false' ? false : undefined;
    case 'int': case 'float': case 'percent': {
      const n = Number(t.replace(/%$/, ''));
      return t !== '' && Number.isFinite(n) ? n : undefined;
    }
    case 'floatOrPercent': return /^-?\d+(\.\d+)?%$/.test(t) ? t : /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : undefined;
    case 'enum': return def.options?.some((o) => o.value === t) ? t : undefined;
    default: return raw;
  }
}

/** A typed value as Orca writes it: booleans "0"/"1", numbers plain, percentages with the sign. */
export function formatValue(def: ParamDef | undefined, v: ConfigValue): string {
  if (typeof v === 'boolean') return v ? '1' : '0';
  if (typeof v === 'number') return def?.type === 'percent' ? `${v}%` : String(v);
  return v;
}

export function fromOrca(json: OrcaJson): OrcaImport {
  const out: OrcaImport = { process: {}, filament: {}, machine: {}, unknown: {}, invalid: [], meta: { compatiblePrinters: [] } };
  for (const [k, raw] of Object.entries(json)) {
    if (raw === undefined) continue;
    if (k === 'name') { out.meta.name = first(raw); continue; }
    if (k === 'inherits') { out.meta.inherits = first(raw) || undefined; continue; }
    if (k === 'from') { out.meta.from = first(raw); continue; }
    if (k === 'printer_model') { out.meta.printerModel = first(raw) || undefined; continue; }
    if (k === 'compatible_printers') { out.meta.compatiblePrinters = Array.isArray(raw) ? raw.filter(Boolean) : raw ? [raw] : []; continue; }
    const target: [Map<string, ParamDef>, Config] | null = PROCESS.has(k) ? [PROCESS, out.process] : FILAMENT.has(k) ? [FILAMENT, out.filament] : MACHINE.has(k) ? [MACHINE, out.machine] : null;
    if (!target) { out.unknown[k] = raw; continue; }
    const def = target[0].get(k)!;
    const v = parseValue(def, first(raw)); // per-extruder arrays: extruder 1 (the rest are kept in `unknown`-free form by Phase 3)
    if (v === undefined) out.invalid.push([k, raw]); else target[1][k] = v;
  }
  return out;
}

/** The inverse: everything NexSpiro knows as Orca strings; arrays for per-extruder keys when `extruders` > 1. */
export function toOrca(cfg: { process?: Config; filament?: Config; machine?: Config; unknown?: Record<string, OrcaValue>; meta?: Partial<OrcaImport['meta']> }): OrcaJson {
  const o: OrcaJson = { ...(cfg.unknown ?? {}) };
  for (const [src, defs] of [[cfg.process, PROCESS], [cfg.filament, FILAMENT], [cfg.machine, MACHINE]] as const) {
    if (!src) continue;
    for (const [k, v] of Object.entries(src)) o[k] = formatValue(defs.get(k), v);
  }
  const m = cfg.meta;
  if (m?.name) o.name = m.name;
  if (m?.inherits) o.inherits = m.inherits;
  if (m?.from) o.from = m.from;
  if (m?.printerModel) o.printer_model = m.printerModel;
  if (m?.compatiblePrinters?.length) o.compatible_printers = m.compatiblePrinters;
  return o;
}

/** Flatten an Orca `inherits` chain: the parent's values first, the child's on top. Cycles and missing parents are reported, not thrown. */
export function flattenInherits(name: string, lookup: (n: string) => OrcaJson | undefined, maxDepth = 16): { values: OrcaJson; chain: string[]; error?: string } {
  const chain: string[] = [];
  const seen = new Set<string>();
  const layers: OrcaJson[] = [];
  let cur: string | undefined = name, error: string | undefined;
  while (cur && chain.length < maxDepth) {
    if (seen.has(cur)) { error = `inherits cycle at "${cur}"`; break; }
    seen.add(cur);
    const j = lookup(cur);
    if (!j) { error = `preset "${cur}" not found`; break; }
    chain.push(cur); layers.push(j);
    const p = j.inherits;
    cur = p === undefined ? undefined : first(p) || undefined;
  }
  if (cur && chain.length >= maxDepth && !error) error = 'inherits chain too deep';
  const values: OrcaJson = {};
  for (const l of layers.reverse()) Object.assign(values, l);
  delete values.inherits;
  return { values, chain, error };
}

/** Orca rule: an empty compatible_printers list fits every printer; otherwise the printer's preset name must be listed. */
export const compatibleWith = (compatiblePrinters: string[], printerName: string): boolean => !compatiblePrinters.length || compatiblePrinters.includes(printerName);

export interface Issue { level: 'error' | 'warning'; key: string; message: string }

/** Cross-setting checks (our own wording). Errors block slicing; warnings explain a setting that will be ignored or clamped. */
export function validate(c: Config): Issue[] {
  const n = (k: string, d = 0) => (typeof c[k] === 'number' ? (c[k] as number) : d);
  const b = (k: string) => c[k] === true;
  const nozzle = n('nozzle_diameter', 0.4);
  const out: Issue[] = [];
  const add = (level: Issue['level'], key: string, message: string) => out.push({ level, key, message });
  const lh = n('layer_height', 0.2);
  if (lh <= 0) add('error', 'layer_height', 'Layer height must be greater than zero.');
  else if (lh > nozzle) add('error', 'layer_height', `Layer height (${lh} mm) cannot exceed the nozzle diameter (${nozzle} mm).`);
  const ilh = n('initial_layer_print_height', lh);
  if (ilh > nozzle) add('error', 'initial_layer_print_height', `First layer height (${ilh} mm) cannot exceed the nozzle diameter (${nozzle} mm).`);
  if (n('line_width') > nozzle * 2) add('warning', 'line_width', 'Line width above twice the nozzle diameter prints poorly.');
  if (b('spiral_mode')) {
    if (n('wall_loops', 1) !== 1) add('warning', 'wall_loops', 'Spiral vase mode prints one wall; the wall count is ignored.');
    if (b('enable_support')) add('warning', 'enable_support', 'Spiral vase mode cannot print supports; they are ignored.');
    if (n('sparse_infill_density') > 0) add('warning', 'sparse_infill_density', 'Spiral vase mode prints hollow; infill is ignored.');
  }
  if (b('enable_prime_tower') && b('spiral_mode')) add('error', 'enable_prime_tower', 'A prime tower cannot be used with spiral vase mode.');
  if (b('ooze_prevention') && n('standby_temperature_delta') === 0) add('warning', 'standby_temperature_delta', 'Ooze prevention without a standby temperature drop does nothing.');
  if (n('top_shell_layers') < 0 || n('bottom_shell_layers') < 0) add('error', 'top_shell_layers', 'Shell layer counts cannot be negative.');
  return out;
}

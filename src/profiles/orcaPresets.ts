// Per-printer system presets imported from OrcaSlicer's vendor profiles (tools/orca-ref/import.ts, see docs/PROVENANCE.md).
// Each preset stores only the values that differ from the registry defaults; the source Orca file is recorded per preset.
import type { Config } from './settings';
import type { FilamentProfile } from './filaments';
import { REGISTRY_BY_KEY } from './registry';
import a1 from './vendor/presets/bbl-a1.json';
import p1s from './vendor/presets/bbl-p1s.json';
import u1 from './vendor/presets/snapmaker-u1.json';
import n4max from './vendor/presets/elegoo-neptune4max.json';

interface Raw { machine: string; orcaCommit: string; process: { id: string; name: string; layer_height: number; source: string; values: Config }[]; filament: { id: string; name: string; type: string; source: string; values: Config }[] }
const RAW: Record<string, Raw> = { 'bbl-a1': a1 as unknown as Raw, 'bbl-p1s': p1s as unknown as Raw, 'snapmaker-u1': u1 as unknown as Raw, 'elegoo-neptune4max': n4max as unknown as Raw };

export interface ProcessPreset { id: string; name: string; values: Config; source: string }
/** Stable ids from v0.2 (layer height → class name); each printer maps them to its own Orca preset of that name or height. */
const LEGACY: [string, string][] = [['0.08', 'Extra Fine'], ['0.12', 'Fine'], ['0.16', 'Optimal'], ['0.20', 'Standard'], ['0.24', 'Draft'], ['0.28', 'Extra Draft']];

const PROCESS: Record<string, ProcessPreset[]> = {};
for (const [pid, raw] of Object.entries(RAW)) {
  const list: ProcessPreset[] = []; const used = new Set<string>();
  for (const [h, cls] of LEGACY) {
    const hit = raw.process.find((p) => p.id === `${h} ${cls}`) ?? raw.process.find((p) => p.layer_height === Number(h) && !used.has(p.id));
    if (hit) { used.add(hit.id); list.push({ id: h, name: `${h}mm ${hit.id.slice(5)}`, values: { ...hit.values, layer_height: hit.layer_height }, source: hit.source }); }
  }
  for (const p of raw.process) if (!used.has(p.id)) list.push({ id: p.id, name: `${p.layer_height.toFixed(2)}mm ${p.id.slice(5)}`, values: { ...p.values, layer_height: p.layer_height }, source: p.source });
  PROCESS[pid] = list.sort((a, b) => Number(a.id.slice(0, 4)) - Number(b.id.slice(0, 4)) || a.name.localeCompare(b.name));
}
export const processPresetsFor = (printerId: string): ProcessPreset[] => PROCESS[printerId] ?? [];
export const processPresetFor = (printerId: string, presetId: string): ProcessPreset | undefined => {
  const l = processPresetsFor(printerId); return l.find((p) => p.id === presetId) ?? l.find((p) => p.id === '0.20') ?? l[0];
};

const def = (k: string) => REGISTRY_BY_KEY[k]?.default;
const n = (v: Config, k: string) => Number(v[k] ?? def(k) ?? 0);
const PLATE: [keyof FilamentProfile['bedTemp'], string][] = [['cool_plate', 'cool_plate_temp'], ['engineering_plate', 'eng_plate_temp'], ['high_temp_plate', 'hot_plate_temp'], ['textured_pei_plate', 'textured_plate_temp'], ['supertack_plate', 'supertack_plate_temp'], ['textured_cool_plate', 'textured_cool_plate_temp']];
const TOP_KEYS = new Set(['filament_type', 'filament_diameter', 'filament_density', 'filament_cost', 'filament_flow_ratio', 'nozzle_temperature', 'nozzle_temperature_initial_layer', 'fan_min_speed', 'fan_max_speed', 'close_fan_the_first_x_layers', 'slow_down_layer_time', 'slow_down_min_speed', 'filament_max_volumetric_speed', ...PLATE.flatMap(([, k]) => [k, `${k}_initial_layer`])]);

export type OrcaFilament = FilamentProfile & { printerId: string; source: string };
export const ORCA_FILAMENTS: OrcaFilament[] = Object.entries(RAW).flatMap(([pid, raw]) => raw.filament.map((f): OrcaFilament => {
  const v = f.values;
  const bedTemp: FilamentProfile['bedTemp'] = {};
  for (const [pt, k] of PLATE) bedTemp[pt] = n(v, k);
  const rest: Config = {};
  for (const [k, x] of Object.entries(v)) if (!TOP_KEYS.has(k)) rest[k] = x;
  // per-plate initial-layer temperatures are not part of FilamentProfile; keep them as settings
  for (const [, k] of PLATE) if (v[`${k}_initial_layer`] !== undefined) rest[`${k}_initial_layer`] = v[`${k}_initial_layer`];
  return {
    id: `${pid}:${f.id}`, name: f.id, type: f.type, color: '#cccccc', printerId: pid, source: f.source,
    diameter: n(v, 'filament_diameter') || 1.75, density: n(v, 'filament_density'), cost: n(v, 'filament_cost'),
    nozzleTemp: n(v, 'nozzle_temperature'), nozzleTempInitial: n(v, 'nozzle_temperature_initial_layer') || n(v, 'nozzle_temperature'),
    bedTemp, fanMin: n(v, 'fan_min_speed'), fanMax: n(v, 'fan_max_speed'), fanOffFirstLayers: n(v, 'close_fan_the_first_x_layers'),
    slowDownLayerTime: n(v, 'slow_down_layer_time'), slowDownMinSpeed: n(v, 'slow_down_min_speed'), maxVolumetricSpeed: n(v, 'filament_max_volumetric_speed'),
    flowRatio: n(v, 'filament_flow_ratio'), settings: rest,
  };
}));

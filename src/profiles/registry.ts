// Orca-compatible settings registry: one entry per setting, built from the three param tables
// plus generated engine-coverage status (tools/settings/coverage.ts). Keys are Orca's, verbatim.
import { PROCESS_PARAMS, GLOBAL_ONLY_KEYS, type ParamDef, type ParamType, type ConfigValue } from './settings';
import { MACHINE_PARAMS } from './machineParams';
import { FILAMENT_PARAMS } from './filamentParams';
import { SETTING_STATUS } from './settingStatus.generated';

export type SettingScope = 'printer' | 'filament' | 'process';
export type SettingStatus = 'implemented' | 'partial' | 'ignored';
/** NexSpiro has Simple + Advanced; Orca's "expert" tier is not used yet. */
export type UiMode = 'simple' | 'advanced' | 'expert';

export interface SettingEntry {
  key: string; type: ParamType; default: ConfigValue; min?: number; max?: number; unit?: string;
  scope: SettingScope; uiMode: UiMode; tab: string; group: string; label: string; tooltip: string;
  dependsOn: ParamDef['disabledWhen'];
  /** May be overridden per object / part / layer range. */
  perObject: boolean;
  status: SettingStatus; implementedIn: string; testId: string; note?: string;
}

const mk = (scope: SettingScope, d: ParamDef): SettingEntry => {
  const st = SETTING_STATUS[d.key];
  return {
    key: d.key, type: d.type, default: d.def, min: d.min, max: d.max, unit: d.unit, scope,
    uiMode: d.advanced ? 'advanced' : 'simple', tab: d.tab, group: d.group, label: d.label, tooltip: d.tip,
    dependsOn: d.disabledWhen, perObject: scope === 'process' && !GLOBAL_ONLY_KEYS.has(d.key),
    status: st?.status ?? 'ignored', implementedIn: st?.implementedIn ?? '', testId: st?.testId ?? '', note: st?.note,
  };
};

export const SETTINGS_REGISTRY: SettingEntry[] = [
  ...PROCESS_PARAMS.map((d) => mk('process', d)),
  ...FILAMENT_PARAMS.map((d) => mk('filament', d)),
  ...MACHINE_PARAMS.map((d) => mk('printer', d)),
];
export const REGISTRY_BY_KEY: Record<string, SettingEntry> = Object.fromEntries(SETTINGS_REGISTRY.map((e) => [e.key, e]));
/** Settings the UI must badge ("accepted but not fully applied"). */
export const isBadged = (key: string): SettingEntry | undefined => { const e = REGISTRY_BY_KEY[key]; return e && e.status !== 'implemented' ? e : undefined; };

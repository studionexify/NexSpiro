// Generates src/profiles/orcaProcessBase.json: per printer, the process values of Orca's own "0.20mm Standard" preset
// (inherits flattened by tools/orca-ref/resolve.mjs, committed in tests/golden/ref/profiles) for every setting NexSpiro has.
// GEN_ORCA_BASE=1 npx vitest run tests/golden/gen-orca-base.test.ts
import { describe, it } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { PROCESS_DEFAULTS, PROCESS_PARAMS } from '../../src/profiles/settings';
import { parseValue } from '../../src/profiles/orcaConfig';

const DIR = new URL('./ref/profiles/', import.meta.url).pathname;
const IDS = ['bbl-a1', 'bbl-p1s', 'snapmaker-u1', 'elegoo-neptune4max'];
const SKIP = /gcode|^name$|^from$|^instantiation$|^setting_id$|^version$|compatible|^printer_|^inherits|_notes$|^type$|^print_settings_id|thumbna|filename_format|^nozzle_diameter$|^layer_height$|^bottom_solid_infill_flow_ratio$|^(wall|sparse_infill|solid_infill)_filament$/; // flow ratio 1.2 contradicts the locked volumetric-conservation assertion (docs/CORE_PHASE3_REPORT.md); feature filament '1' is Orca's default, not a forced extruder

const ALIAS: Record<string, Record<string, string>> = {
  ensure_vertical_shell_thickness: { '1': 'enabled', '0': 'disabled', '2': 'partial', ensure_all: 'enabled' },
  timelapse_type: { '0': 'traditional', '1': 'smooth' },
  wall_sequence: { 'inner wall/outer wall': 'inner_outer', 'outer wall/inner wall': 'outer_inner', 'inner-outer-inner wall': 'inner_outer_inner' },
};
describe.skipIf(!process.env.GEN_ORCA_BASE)('generate orca process base', () => {
  it('writes src/profiles/orcaProcessBase.json', () => {
    const out: Record<string, Record<string, number | boolean | string>> = {};
    for (const id of IDS) {
      const orca = JSON.parse(readFileSync(`${DIR}${id}.process.json`, 'utf8')) as Record<string, unknown>;
      const o: Record<string, number | boolean | string> = {};
      for (const def of PROCESS_PARAMS) {
        const raw = orca[def.key];
        if (raw === undefined || SKIP.test(def.key) || (typeof raw === 'object' && !Array.isArray(raw))) continue;
        const s = String(Array.isArray(raw) ? raw[0] : raw);
        const byLabel = def.options?.find((x) => x.label.toLowerCase() === s.toLowerCase())?.value;
        const v = parseValue(def, ALIAS[def.key]?.[s.toLowerCase()] ?? byLabel ?? s) ?? parseValue(def, s.replace(/ /g, '_'));
        if (v === undefined) { console.log('unreadable', id, def.key, s); continue; }
        if (String(v) !== String(PROCESS_DEFAULTS[def.key])) o[def.key] = v;
      }
      // Orca's "only_one_wall_top" is NexSpiro's top_one_wall_type (1 = all top surfaces, 0 = not applied)
      if (orca.only_one_wall_top !== undefined) { const v = String(orca.only_one_wall_top) === '1' ? 'all_top' : 'not_apply'; if (v !== String(PROCESS_DEFAULTS.top_one_wall_type)) o.top_one_wall_type = v; }
      out[id] = o;
    }
    writeFileSync(new URL('../../src/profiles/orcaProcessBase.json', import.meta.url).pathname, JSON.stringify(out, null, 1) + '\n');
    console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Object.keys(v).length])));
  });
});

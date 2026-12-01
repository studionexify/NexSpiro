// Generates src/profiles/orcaMachineBase.json: Orca's numeric machine limits (acceleration / speed / jerk caps, nozzle volume, clearances,
// timings) per Core printer, for every machine key NexSpiro has. Printer-specific values already set in printers.ts win over these.
// GEN_ORCA_BASE=1 npx vitest run tests/golden/gen-orca-machine.test.ts
import { describe, it } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { MACHINE_DEFAULTS, MACHINE_PARAMS } from '../../src/profiles/machineParams';
import { parseValue } from '../../src/profiles/orcaConfig';

const DIR = new URL('./ref/profiles/', import.meta.url).pathname;
const IDS = ['bbl-a1', 'bbl-p1s', 'snapmaker-u1', 'elegoo-neptune4max'];
const SKIP = /gcode|^name$|^from$|^inherits|^printer_|compatible|thumbna|^bed_|^printable_|^nozzle_diameter$|^head_wrap|^hotend_|_notes$|^host_type|^extruder_colour$|^z_hop_types$|^retract_lift_enforce$/;
describe.skipIf(!process.env.GEN_ORCA_BASE)('generate orca machine base', () => {
  it('writes src/profiles/orcaMachineBase.json', () => {
    const out: Record<string, Record<string, number | boolean | string>> = {};
    for (const id of IDS) {
      const orca = JSON.parse(readFileSync(`${DIR}${id}.machine.json`, 'utf8')) as Record<string, unknown>;
      const o: Record<string, number | boolean | string> = {};
      for (const def of MACHINE_PARAMS) {
        const raw = orca[def.key];
        if (raw === undefined || SKIP.test(def.key) || def.type === 'text' || (typeof raw === 'object' && !Array.isArray(raw))) continue;
        const s = String(Array.isArray(raw) ? raw[0] : raw);
        if (s === 'nil' || s === 'undefined') continue;
        const v = parseValue(def, s);
        if (v === undefined) { console.log('unreadable', id, def.key, s); continue; }
        if (String(v) !== String(MACHINE_DEFAULTS[def.key])) o[def.key] = v;
      }
      out[id] = o;
    }
    writeFileSync(new URL('../../src/profiles/orcaMachineBase.json', import.meta.url).pathname, JSON.stringify(out, null, 1) + '\n');
    console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Object.keys(v).length])), out['bbl-a1']);
  });
});

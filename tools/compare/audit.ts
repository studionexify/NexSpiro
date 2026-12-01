import { readFileSync } from 'fs';
import { profileFlags, resolveConfig } from '../../src/profiles/resolve';
import { PRINTERS } from './ours';
profileFlags.orcaBase = true;
for (const pk of Object.keys(PRINTERS)) {
  const P = PRINTERS[pk];
  const cfg = resolveConfig({ printerId: P.id, plate: 'textured_pei_plate' as never, filamentId: P.filament, presetId: '0.20', overrides: {} as never }) as Record<string, unknown>;
  const ref = JSON.parse(readFileSync(`tests/golden/ref/orca-2.3.2/settings/${pk}.project_settings.json`, 'utf8')) as Record<string, unknown>;
  const out: string[] = [];
  for (const k of Object.keys(ref)) {
    if (!(k in cfg)) continue;
    let r = ref[k]; if (Array.isArray(r)) r = r[0];
    const o = cfg[k];
    const rs = String(r).replace('%', ''), os = String(o);
    const rn = Number(rs), on = Number(os);
    const same = Number.isFinite(rn) && Number.isFinite(on) && rs !== '' ? Math.abs(rn - on) < 1e-6 : (rs === os || (rs === '1' && os === 'true') || (rs === '0' && os === 'false'));
    if (!same && rs.length < 40 && os.length < 40 && !k.includes("gcode")) out.push(`${k}: ours=${os} orca=${rs}`);
  }
  console.log(`== ${pk} (${out.length})`); console.log(out.join('\n'));
}

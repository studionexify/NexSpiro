// Settings coverage report (Phase 2). Not a pass/fail test: `COVERAGE=1 npx vitest run tests/settings/coverage.test.ts`
// regenerates docs/SETTINGS_COVERAGE.md and src/profiles/settingStatus.json.
//
// Universe = every key in the flattened Orca vendor profiles of the 4 Core printers (what Orca itself sets for these machines;
// tests/golden/ref/profiles, pinned in docs/PROVENANCE.md) ∪ every key in NexSpiro's registries. It is NOT all ~600 Orca keys:
// the Orca application's own defaults for keys no vendor profile sets are not in this repo.
// Status by static scan: `implemented` = the key name appears in engine / slicing code; `ignored` = registered (has a UI row) but
// nothing in the engine reads it; `missing` = Orca sets it for our machines but NexSpiro has no registry entry.
// `partial` is only ever set by hand in docs/settings-status-overrides.json (static scan cannot tell).
import { describe, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { OBJECT_KEYS, PROCESS_PARAMS, type ParamDef } from '../../src/profiles/settings';
import { FILAMENT_OVERRIDE_KEYS, FILAMENT_PARAMS } from '../../src/profiles/filamentParams';
import { MACHINE_PARAMS } from '../../src/profiles/machineParams';

const root = path.resolve(__dirname, '../..');
const PRINTERS = ['bbl-a1', 'bbl-p1s', 'snapmaker-u1', 'elegoo-neptune4max'] as const;
const kinds = ['process', 'filament', 'machine'] as const;

const walk = (d: string, out: string[] = []) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p, out); else if (/\.(ts|tsx)$/.test(f)) out.push(p); } return out; };
const codeFiles = [...walk(path.join(root, 'src/engine')), ...['ops', 'slicing', 'actions', 'objectOps', 'store'].map((n) => path.join(root, `src/state/${n}.ts`)), ...['resolve', 'changer', 'flush', 'mixing'].map((n) => path.join(root, `src/profiles/${n}.ts`))].filter(fs.existsSync);
// the engine's real readers; slicerOptionKinds.ts (a list of option kinds) and templateVars.ts (a template variable) only name a key
const PASS = ['slicerOptionKinds.ts', 'templateVars.ts'];
const src = new Map(codeFiles.map((f) => [path.relative(root, f), fs.readFileSync(f, 'utf8')]));
const codeReal = [...src].filter(([f]) => !PASS.some((x) => f.endsWith(x))).map(([, t]) => t).join('\n');
const codePass = [...src].filter(([f]) => PASS.some((x) => f.endsWith(x))).map(([, t]) => t).join('\n');
const re = (k: string) => new RegExp(`(?<![A-Za-z0-9_])${k}(?![A-Za-z0-9_])`);
const word = (k: string) => re(k).test(codeReal);
const wordPass = (k: string) => re(k).test(codePass);
const testFiles = walk(path.join(root, 'tests')).filter((f) => !f.includes('golden/ref') && !f.endsWith('coverage.test.ts'));
const testText = new Map(testFiles.map((f) => [path.relative(root, f), fs.readFileSync(f, 'utf8')]));
const implementedIn = (k: string) => [...src].filter(([f, t]) => !PASS.some((x) => f.endsWith(x)) && re(k).test(t)).map(([f]) => f);
const testIdOf = (k: string) => [...testText].find(([, t]) => re(k).test(t))?.[0];
const dependsOnOf = (fn: unknown) => [...new Set([...String(fn ?? '').matchAll(/\bc\.([A-Za-z0-9_]+)/g)].map((m) => m[1]))];
// filament_<k> override slots are folded into <k> by profiles/resolve.ts (built with a template string, so the scan cannot see the name)
const used = (k: string) => word(k) || (k.startsWith('filament_') && (FILAMENT_OVERRIDE_KEYS as readonly string[]).includes(k.slice(9)) && word(k.slice(9)));

// the 60 settings most likely to be touched on our 4 machines (by how often a print operator changes them), ordered by priority
const TOP60 = ['layer_height', 'initial_layer_print_height', 'wall_loops', 'top_shell_layers', 'bottom_shell_layers', 'sparse_infill_density', 'sparse_infill_pattern', 'enable_support', 'support_type', 'support_style',
  'support_threshold_angle', 'support_on_build_plate_only', 'support_top_z_distance', 'support_interface_top_layers', 'brim_type', 'brim_width', 'skirt_loops', 'seam_position', 'outer_wall_speed', 'inner_wall_speed',
  'sparse_infill_speed', 'top_surface_speed', 'initial_layer_speed', 'travel_speed', 'default_acceleration', 'outer_wall_acceleration', 'initial_layer_acceleration', 'wall_generator', 'detect_thin_wall', 'ironing_type',
  'line_width', 'outer_wall_line_width', 'ensure_vertical_shell_thickness', 'reduce_infill_retraction', 'reduce_crossing_wall', 'retraction_length', 'retraction_speed', 'z_hop', 'wipe', 'spiral_mode',
  'enable_prime_tower', 'prime_tower_width', 'flush_volumes_matrix', 'enable_arc_fitting', 'slow_down_layer_time', 'fan_min_speed', 'fan_max_speed', 'overhang_fan_speed', 'close_fan_the_first_x_layers', 'nozzle_temperature',
  'nozzle_temperature_initial_layer', 'hot_plate_temp', 'textured_plate_temp', 'filament_max_volumetric_speed', 'pressure_advance', 'enable_pressure_advance', 'filament_flow_ratio', 'filament_density', 'filament_cost', 'xy_hole_compensation'];

describe('settings coverage', () => {
  it.skipIf(!process.env.COVERAGE)('writes docs/SETTINGS_COVERAGE.md', () => {
    const overrides: Record<string, string | { alias: string }> = fs.existsSync(path.join(root, 'docs/settings-status-overrides.json')) ? JSON.parse(fs.readFileSync(path.join(root, 'docs/settings-status-overrides.json'), 'utf8')) : {};
    const reg = new Map<string, { kind: string; tab: string; group: string; label: string; advanced: boolean; def: unknown; hidden: boolean; p: ParamDef }>();
    const objectKeys = new Set(OBJECT_KEYS);
    for (const p of PROCESS_PARAMS) reg.set(p.key, { kind: 'process', tab: p.tab, group: p.group, label: p.label, advanced: !!p.advanced, def: p.def, hidden: !!p.hidden, p });
    for (const p of FILAMENT_PARAMS) reg.set(p.key, { kind: 'filament', tab: p.tab, group: p.group, label: p.label, advanced: !!p.advanced, def: p.def, hidden: !!p.hidden, p });
    for (const p of MACHINE_PARAMS) reg.set(p.key, { kind: 'machine', tab: p.tab, group: p.group, label: p.label, advanced: !!p.advanced, def: p.def, hidden: !!p.hidden, p });

    const orca = new Map<string, { kind: string; vals: Record<string, unknown> }>();
    for (const id of PRINTERS) for (const kind of kinds) {
      const j = JSON.parse(fs.readFileSync(path.join(root, `tests/golden/ref/profiles/${id}.${kind}.json`), 'utf8'));
      for (const [k, v] of Object.entries(j)) { if (['name', 'type', 'from', 'instantiation', 'setting_id', 'version', 'inherits', 'compatible_printers', 'compatible_printers_condition', 'print_settings_id', 'filament_settings_id', 'printer_settings_id', 'printer_model', 'printer_variant', 'filament_vendor', 'filament_type', 'default_filament_colour', 'filament_id', 'printer_technology', 'thumbnails', 'thumbnails_format', 'bed_model', 'bed_texture', 'default_print_profile', 'hotend_model', 'family', 'scan_first_layer', 'host_type', 'print_host', 'printhost_apikey', 'printhost_cafile'].includes(k)) continue;
        const e = orca.get(k) ?? { kind, vals: {} }; e.vals[id] = v; orca.set(k, e); }
    }
    const all = new Set([...orca.keys(), ...reg.keys()]);
    type Row = { key: string; status: 'implemented' | 'partial' | 'ignored' | 'missing' | 'hidden'; scope?: string; uiMode?: string; dependsOn?: string[]; implementedIn?: string[]; testId?: string; hidden?: boolean; exposed: boolean; kind: string; tab: string; group: string; orca: boolean; vals?: Record<string, unknown>; label?: string };
    const rows: Row[] = [];
    for (const key of [...all].sort()) {
      const r = reg.get(key), o = orca.get(key);
      let status: Row['status'] = !r ? 'missing' : r.hidden ? 'hidden' : used(key) ? 'implemented' : wordPass(key) ? 'partial' : 'ignored';
      const ov = overrides[key];
      if (ov && typeof ov === 'object') { const t = rows.find((x) => x.key === ov.alias) ?? (reg.has(ov.alias) ? { status: used(ov.alias) ? 'implemented' : 'ignored' } : undefined); if (t) status = t.status as Row['status']; }
      else if (ov && r) status = ov as Row['status'];
      const p = r?.p;
      rows.push({ key, status, exposed: !!r && !r.hidden, scope: p?.scope ?? (r && r.kind === 'process' && objectKeys.has(key) ? 'object' : r?.kind), uiMode: p?.uiMode ?? (r?.advanced ? 'advanced' : 'basic'), dependsOn: p?.dependsOn ?? dependsOnOf(p?.disabledWhen), implementedIn: p?.implementedIn ?? implementedIn(key), testId: p?.testId ?? testIdOf(key), kind: r?.kind ?? o!.kind, tab: r?.tab ?? '—', group: r?.group ?? '—', orca: !!o, vals: o?.vals, label: r?.label ?? (ov && typeof ov === 'object' ? `renamed → ${ov.alias}` : undefined) });
    }
    const count = (f: (r: Row) => boolean) => rows.filter(f).length;
    const pct = (n: number, d: number) => (d ? `${Math.round((100 * n) / d)}%` : '—');
    const L: string[] = ['# Settings coverage', '', '_Generated by `COVERAGE=1 npx vitest run tests/settings/coverage.test.ts`. Do not edit by hand; use `docs/settings-status-overrides.json` to force a status._', '',
      '**Universe:** every key in the flattened Orca vendor profiles of the 4 Core printers (A1, P1S, U1, Neptune 4 Max; pinned in `docs/PROVENANCE.md`) plus every key in NexSpiro\'s registries. This is **not** all of Orca\'s ~600 keys: keys no vendor profile sets are not in this repo. The statuses come from a static scan (name appears in engine/slicing code) and are therefore an **upper bound** for `implemented`.', '',
      '## Summary', '', '| | keys | implemented | partial | ignored | hidden | missing |', '|---|---|---|---|---|---|---|'];
    for (const kind of [...kinds, 'all'] as const) {
      const sub = (r: Row) => kind === 'all' || r.kind === kind;
      L.push(`| ${kind} | ${count(sub)} | ${count((r) => sub(r) && r.status === 'implemented')} (${pct(count((r) => sub(r) && r.status === 'implemented'), count(sub))}) | ${count((r) => sub(r) && r.status === 'partial')} | ${count((r) => sub(r) && r.status === 'ignored')} | ${count((r) => sub(r) && r.status === 'hidden')} | ${count((r) => sub(r) && r.status === 'missing')} |`);
    }
    const ex = rows.filter((r) => r.exposed), exImpl = ex.filter((r) => r.status === 'implemented').length;
    const hid = rows.filter((r) => r.status === 'hidden');
    const orcaMissingMachine = rows.filter((r) => r.status === 'missing' && r.kind === 'machine').length;
    L.push('', '## Exposed in the UI', '',
      `- Settings with a row in the UI (registered, not hidden): **${ex.length}**`,
      `- Of those, **implemented** (an engine file reads the key): **${exImpl} (${pct(exImpl, ex.length)})**`,
      `- **partial** (only a template variable or a pass-through, no engine behaviour; badged in the UI): ${ex.filter((r) => r.status === 'partial').length}`,
      `- **ignored** (nothing reads it; badged in the UI): ${ex.filter((r) => r.status === 'ignored').length}`,
      `- Hidden (engine no longer reads it, kept only so saved presets and the G-code config block stay identical): ${hid.length}`,
      `- Orca machine keys with no UI row: ${orcaMissingMachine}. They describe the printer itself (bed shape, extruder identity, firmware, nozzle type) and come from the printer profile; they are informational, not user settings, and not counted above.`,
      '- `implemented` is an upper bound: it means a name match in engine code, not that a test proves the behaviour. Per-key scope / uiMode / dependsOn / implementedIn / testId are in `docs/settings-registry.json`.', '');
    L.push('', `Orca sets ${orca.size} keys on our 4 machines; NexSpiro registers ${reg.size}. Of Orca's ${orca.size}: ${count((r) => r.orca && r.status === 'implemented')} implemented, ${count((r) => r.orca && r.status === 'partial')} partial, ${count((r) => r.orca && r.status === 'ignored')} registered but ignored, ${count((r) => r.orca && r.status === 'missing')} missing.`, '');
    L.push('## Top 60 settings for our 4 machines', '', 'Ordered by how likely an operator is to touch them. `ignored` / `missing` here are the gaps to close first (Phase 4 fixes behaviour; Phase 2 adds the registry entry + badge).', '', '| # | key | status | page | label |', '|---|---|---|---|---|');
    TOP60.forEach((k, i) => { const r = rows.find((x) => x.key === k); L.push(`| ${i + 1} | \`${k}\` | ${r ? r.status : 'missing'} | ${r ? `${r.kind} / ${r.tab}` : '—'} | ${r?.label ?? ''} |`); });
    const byTab = new Map<string, Row[]>();
    for (const r of rows) { const t = `${r.kind} / ${r.tab}`; (byTab.get(t) ?? byTab.set(t, []).get(t)!).push(r); }
    L.push('', '## By page', '');
    for (const [t, rs] of [...byTab.entries()].sort()) {
      L.push(`### ${t} — ${rs.length} keys: ${rs.filter((r) => r.status === 'implemented').length} implemented, ${rs.filter((r) => r.status === 'partial').length} partial, ${rs.filter((r) => r.status === 'ignored').length} ignored, ${rs.filter((r) => r.status === 'missing').length} missing`, '');
      for (const s of ['ignored', 'missing', 'partial', 'hidden'] as const) { const x = rs.filter((r) => r.status === s); if (x.length) L.push(`- **${s}:** ${x.map((r) => `\`${r.key}\``).join(', ')}`); }
      L.push('');
    }
    fs.writeFileSync(path.join(root, 'docs/SETTINGS_COVERAGE.md'), L.join('\n'));
    fs.writeFileSync(path.join(root, 'docs/settings-registry.json'), JSON.stringify(Object.fromEntries(rows.filter((r) => r.exposed || r.status === 'hidden').map((r) => [r.key, { scope: r.scope, uiMode: r.uiMode, status: r.status, dependsOn: r.dependsOn?.length ? r.dependsOn : undefined, implementedIn: r.implementedIn?.length ? r.implementedIn : undefined, testId: r.testId }])), null, 1));
    fs.writeFileSync(path.join(root, 'src/profiles/settingStatus.json'), JSON.stringify(Object.fromEntries(rows.filter((r) => r.status === 'ignored' || r.status === 'partial').map((r) => [r.key, r.status])), null, 0));
    console.log(L.slice(0, 14).join('\n'));
  });
});

// Parity run: slices the 4 reference parts on the 4 printers and compares them with the OrcaSlicer 2.3.2 G-code in
// tests/golden/ref/orca-2.3.2. Writes docs/PARITY_TABLE.md. Run: npx vite-node tools/compare/parity.ts
import { gunzipSync } from 'node:zlib';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { weld } from '../../src/engine/mesh';
import { profileFlags, resolveConfig } from '../../src/profiles/resolve';
import { MODELS } from '../../tests/golden/models';
import { compare, parseGcode, type Diff, type Stats } from './compare';

profileFlags.orcaBase = true;
const REF = 'tests/golden/ref/orca-2.3.2';
const PRINTERS: Record<string, { id: string; filament: string; supType: string }> = {
  a1: { id: 'bbl-a1', filament: 'bbl-pla-basic-a1', supType: 'tree(auto)' },
  p1s: { id: 'bbl-p1s', filament: 'bbl-pla-basic-p1s', supType: 'tree(auto)' },
  u1: { id: 'snapmaker-u1', filament: 'snapmaker-pla-u1', supType: 'normal(auto)' },
  n4max: { id: 'elegoo-neptune4max', filament: 'elegoo-pla-n4', supType: 'normal(auto)' },
};
const PARTS: Record<string, string> = { cube: 'cube', bridge: 'overhang-bridge', tower: 'tall-tower', vase: 'vase' };
const strip = (g: string) => g;

export function ours(pk: string, part: string, support: boolean): { text: string; stats: Stats } {
  const P = PRINTERS[pk], m = MODELS.find((x) => x.id === PARTS[part])!;
  const overrides: Record<string, unknown> = support ? { enable_support: true, support_type: P.supType } : {};
  const cfg = resolveConfig({ printerId: P.id, plate: 'textured_pei_plate' as never, filamentId: P.filament, presetId: '0.20', overrides: overrides as never });
  const meshes = m.bodies.map((b, i) => ({ id: `b${i}`, name: part, filament: 0, ...weld(b) } as never));
  const out = slice(meshes, cfg, () => {}, { filaments: [slotFromConfig(cfg)] });
  return { text: out.gcode, stats: parseGcode(strip(out.gcode)) };
}

{
  const rows: string[] = [];
  const bad: Record<string, number> = {};
  let total = 0, okc = 0;
  const detail: string[] = [];
  for (const pk of Object.keys(PRINTERS)) for (const part of Object.keys(PARTS)) for (const sup of [false, true]) {
    if (sup && part !== 'bridge') continue;
    const f = `${REF}/${pk}-${part}${sup ? '-support' : ''}.gcode.gz`;
    if (!existsSync(f)) continue;
    const ref = parseGcode(gunzipSync(readFileSync(f)).toString('utf8'));
    const o = ours(pk, part, sup).stats;
    const d: Diff[] = compare(o, ref);
    const name = `${pk} / ${part}${sup ? ' + support' : ''}`;
    const fails = d.filter((x) => !x.ok);
    total += d.length; okc += d.length - fails.length;
    for (const x of fails) bad[x.metric] = (bad[x.metric] ?? 0) + 1;
    const g = (m: string) => d.find((x) => x.metric === m)!;
    rows.push(`| ${name} | ${o.layers}/${ref.layers} | ${g('filament mm').pct}% | ${(d.find((x) => x.metric === 'time s (reported)') ?? g('time s (naive)')).pct}% | ${d.length - fails.length}/${d.length} |`);
    detail.push(`### ${name}\n| metric | NexSpiro | Orca | diff % | tol % |\n|---|---|---|---|---|\n${d.map((x) => `| ${x.ok ? '' : '**'}${x.metric}${x.ok ? '' : '**'} | ${x.a} | ${x.b} | ${x.pct} | ${x.tol} |`).join('\n')}\n`);
  }
  const md = `# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)\n\nReference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: \`npx vite-node tools/compare/parity.ts\`.\n\n**${okc} of ${total} metrics within tolerance (${((100 * okc) / total).toFixed(0)} %).**\n\n| case | layers (ours/Orca) | filament length | time | metrics in tolerance |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n## Most frequent failures\n${Object.entries(bad).sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${v} cases`).join('\n')}\n\n## Detail\n${detail.join('\n')}`;
  writeFileSync('docs/PARITY_TABLE.md', md);
  console.log(md.split('\n').slice(0, 40).join('\n'));
}

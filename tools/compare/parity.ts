// Parity run: slices the 4 reference parts on the 4 printers and compares them with the OrcaSlicer 2.3.2 G-code in
// tests/golden/ref/orca-2.3.2. Writes docs/PARITY_TABLE.md. Run: npx vite-node tools/compare/parity.ts
import { gunzipSync } from 'node:zlib';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { compare, parseGcode, type Diff } from './compare';
import { ours, PRINTERS } from './ours';

const REF = 'tests/golden/ref/orca-2.3.2';
{
  const rows: string[] = [];
  const bad: Record<string, number> = {};
  let total = 0, okc = 0;
  const detail: string[] = [];
  for (const pk of Object.keys(PRINTERS)) for (const part of ['cube', 'bridge', 'tower', 'vase']) for (const sup of [false, true]) {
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
    rows.push(`| ${name} | ${o.layers}/${ref.layers} | ${g('filament mm').pct}% | ${g('time s (simulated)').pct}% | ${d.length - fails.length}/${d.length} |`);
    detail.push(`### ${name}\n| metric | NexSpiro | Orca | diff % | tol % |\n|---|---|---|---|---|\n${d.map((x) => `| ${x.ok ? '' : '**'}${x.metric}${x.ok ? '' : '**'} | ${x.a} | ${x.b} | ${x.pct} | ${x.tol} |`).join('\n')}\n`);
  }
  const md = `# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)\n\nReference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: \`npx vite-node tools/compare/parity.ts\`.\n\n**${okc} of ${total} metrics within tolerance (${((100 * okc) / total).toFixed(0)} %).**\n\n| case | layers (ours/Orca) | filament length | time (simulated) | metrics in tolerance |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n## Most frequent failures\n${Object.entries(bad).sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${v} cases`).join('\n')}\n\n## Detail\n${detail.join('\n')}`;
  writeFileSync('docs/PARITY_TABLE.md', md);
  console.log(md.split('\n').slice(0, 40).join('\n'));
}

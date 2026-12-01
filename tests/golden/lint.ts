// Cheap G-code lint shared by the golden baseline and the Phase 3 printer matrix.
/** Cheap G-code lint: bounds, temps, tools. */
export function lint(g: string, bed: [number, number, number]) {
  const issues: string[] = [];
  let x = 0, y = 0, z = 0, oob = 0, inPrint = false;
  for (const l of g.split('\n')) {
    if (/^;\s*(LAYER_CHANGE|CHANGE_LAYER)/.test(l)) inPrint = true;
    const c = l.split(';')[0].trim();
    if (!/^G[0-3]\b/.test(c)) continue;
    const ax = /X(-?[\d.]+)/.exec(c), ay = /Y(-?[\d.]+)/.exec(c), az = /Z(-?[\d.]+)/.exec(c);
    if (ax) x = +ax[1]; if (ay) y = +ay[1]; if (az) z = +az[1];
    // only printing moves count: vendor start / purge / flush-to-chute moves legitimately leave the bed
    if (inPrint && (ax || ay) && /\bE-?[\d.]*[1-9]/.test(c) && !/\bE-/.test(c) && (x < -1 || y < -1 || x > bed[0] + 1 || y > bed[1] + 1 || z > bed[2] + 1)) oob++;
  }
  if (oob) issues.push(`${oob} moves outside the bed`);
  const on = (g.match(/^M(104|109) S[1-9]/gm) ?? []).length, off = (g.match(/^M(104|109) S0\b/gm) ?? []).length;
  if (!on) issues.push('no hotend temperature set'); if (!off && !/M104 S0|M104 S\[0\]|PRINT_END|M140 S0/.test(g)) issues.push('no hotend off at end');
  if (/NaN|undefined|\[[a-z_]+\]/.test(g.split('; CONFIG_BLOCK_START')[0].replace(/;.*$/gm, ''))) issues.push('unresolved placeholder or NaN in body');
  return { issues, tools: [...new Set(g.match(/^T\d+/gm) ?? [])].filter((t) => t !== 'T1000' && t !== 'T255').sort().join(','), m600: (g.match(/^M600/gm) ?? []).length };
}

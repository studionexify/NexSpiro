// Re-cover of behaviour whose tests were deleted with the removed hardware: Snapmaker U1 tool changes (T0..T3) and Klipper
// EXCLUDE_OBJECT tags (U1 and Neptune 4 Max are both Klipper). Written fresh against the shipped engine (Orca base on).
import { describe, expect, it } from 'vitest';
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { weld } from '../../src/engine/mesh';
import { resolveConfig, profileFlags } from '../../src/profiles/resolve';
import { PRINTERS } from '../../src/profiles/printers';
import { box } from '../fixtures';
profileFlags.orcaBase = true;

function run(printerId: string, nFil: number, nObj: number, filamentOf: (k: number) => number, overrides: Record<string, unknown> = {}, h = 2.4) {
  const p = PRINTERS.find((x) => x.id === printerId)!;
  const cfg = resolveConfig({ printerId, plate: p.plates[0].type, filamentId: 'generic-pla', presetId: '0.20', overrides: overrides as never });
  const slot = slotFromConfig(cfg);
  const colors = ['#ffffff', '#cc2222', '#2244cc', '#22aa44'];
  const filaments = Array.from({ length: nFil }, (_, k) => ({ ...slot, color: colors[k] }));
  const meshes = Array.from({ length: nObj }, (_, k) => ({ id: `b${k}`, name: `b${k}`, filament: filamentOf(k), ...weld(box(90 + (k % 2) * 40, 90 + Math.floor(k / 2) * 40, 0, 12, 12, h)) } as never));
  return slice(meshes, cfg, () => {}, { filaments });
}
const toolSeq = (g: string) => [...g.matchAll(/^T(\d+)\b/gm)].map((m) => +m[1]);
const count = (g: string, re: RegExp) => (g.match(re) ?? []).length;

describe('Snapmaker U1 tool changes', () => {
  const out = run('snapmaker-u1', 4, 4, (k) => k);
  it('selects T0..T3', () => {
    expect([...new Set(toolSeq(out.gcode))].sort()).toEqual([0, 1, 2, 3]);
  });
  it('tool-change count in stats is positive and not above the T switches in the G-code', () => {
    const seq = toolSeq(out.gcode);
    let changes = 0;
    for (let i = 1; i < seq.length; i++) if (seq[i] !== seq[i - 1]) changes++;
    expect(out.stats.toolChanges).toBeGreaterThan(0);
    expect(out.stats.toolChanges).toBeLessThanOrEqual(changes);
  });
  it('a single-filament print has no tool change', () => {
    const one = run('snapmaker-u1', 1, 1, () => 0);
    expect(one.stats.toolChanges).toBe(0);
  });
  it('two filaments: only T0 and T1 appear', () => {
    const two = run('snapmaker-u1', 2, 2, (k) => k);
    expect([...new Set(toolSeq(two.gcode))].sort()).toEqual([0, 1]);
    expect(two.stats.toolChanges).toBeGreaterThan(0);
  });
});

describe('Klipper EXCLUDE_OBJECT', () => {
  for (const id of ['snapmaker-u1', 'elegoo-neptune4max']) {
    it(`${id}: DEFINE / START / END for every object on a multi-object plate`, () => {
      const out = run(id, 1, 3, () => 0);
      expect(count(out.gcode, /^EXCLUDE_OBJECT_DEFINE NAME=/gm)).toBe(3);
      const starts = count(out.gcode, /^EXCLUDE_OBJECT_START NAME=/gm), ends = count(out.gcode, /^EXCLUDE_OBJECT_END NAME=/gm);
      expect(starts).toBeGreaterThanOrEqual(3);
      expect(ends).toBe(starts);
      expect(out.gcode.indexOf('EXCLUDE_OBJECT_DEFINE')).toBeLessThan(out.gcode.indexOf('EXCLUDE_OBJECT_START'));
      for (const m of out.gcode.matchAll(/^EXCLUDE_OBJECT_DEFINE NAME=(\S+)/gm)) expect(out.gcode).toContain(`EXCLUDE_OBJECT_START NAME=${m[1]}`);
    });
  }
  it('exclude_object off writes no tags', () => {
    const out = run('elegoo-neptune4max', 1, 2, () => 0, { exclude_object: false });
    expect(out.gcode).not.toContain('EXCLUDE_OBJECT');
  });
  it('Bambu printers do not write Klipper tags', () => {
    const out = run('bbl-a1', 1, 2, () => 0);
    expect(out.gcode).not.toContain('EXCLUDE_OBJECT_DEFINE');
  });
});

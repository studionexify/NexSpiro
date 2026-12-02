// Filament units (one nozzle, a swap and a flush per colour change) on every kind of printer: Bambu AMS and
// the Creality CFS / Anycubic ACE Pro flush into a purge chute, the MMU3 and Klipper units (ERCF, BoxTurtle)
// have no chute and flush onto the prime tower. Checked with two boxes in two filaments: a change every layer.
import { describe, expect, it } from 'vitest';
import { slice, slotFromConfig } from '../src/engine/slicer';
import { weld } from '../src/engine/mesh';
import { resolveConfig } from '../src/profiles/resolve';
import { printerById, PRINTERS } from '../src/profiles/printers';
import { changerOf, flushesIntoTower, purgeTarget, slotCount } from '../src/profiles/changer';
import type { Config } from '../src/profiles/settings';
import type { MeshInput } from '../src/engine/types';
import { bambuFlushes, box, cylinder } from './fixtures';

// Core v0.3 ships only A1 / P1S / U1 / Neptune 4 Max: third-party filament units (Prusa MMU, Creality CFS, Anycubic ACE) are archived in legacy/.
const UNITS: { id: string; purge: 'chute' | 'tower'; slots: number }[] = [];

/** The unit runs NexSpiro's own change G-code (the maker's profile has none); else the maker's (OrcaSlicer: Creality CFS,
 *  Anycubic Kobra S1 ACE), which leaves the purge to the tower or to the firmware's change command over its chute. */
const ownChange = (id: string) => /NexSpiro filament change/.test(String(printerById(id).machine.change_filament_gcode));

const cfg = (printerId: string, machine: Config = {}, o: Config = {}) =>
  resolveConfig({ printerId, plate: 'textured_pei_plate', filamentId: 'generic-pla', presetId: '0.20', overrides: o as never, machineOverrides: machine });
const part = (x: number, f: number): MeshInput => ({ id: `b${f}`, name: `b${f}`, ...weld(box(x, 60, 0, 12, 12, 4)), filament: f });

/** Two (or more) 4 mm boxes side by side, one filament each: a filament change on every layer. */
function run(printerId: string, machine: Config = {}, n = 2) {
  const c = cfg(printerId, machine);
  const a = slotFromConfig(c);
  const filaments = Array.from({ length: n }, (_, k) => ({ ...a, name: `PLA ${k + 1}`, color: ['#ffffff', '#cc2222', '#111111', '#2244cc', '#22aa44', '#ffcc00'][k % 6] }));
  const meshes = Array.from({ length: n }, (_, k) => part(60 + k * 22, k));
  return slice(meshes, c, () => {}, { filaments });
}
const towerMm = (g: string) => {
  let on = false, e = 0;
  for (const l of g.split('\n')) {
    if (l.startsWith(';TYPE:')) on = l === ';TYPE:prime tower';
    const m = on && /^G1 .*E(-?[\d.]+)/.exec(l);
    if (m && Number(m[1]) > 0) e += Number(m[1]);
  }
  return e;
};
const flushes = (g: string) => [...g.matchAll(/^G1 E(-?[\d.]+) F(?:240|300) ; flush/gm)].map((m) => Number(m[1]));

describe('filament units', () => {

  for (const u of UNITS) it(`${u.id}: two colours, every layer`, () => {
    const out = run(u.id);
    const g = out.gcode;
    expect(g).not.toMatch(/NaN|Infinity|\[next_extruder\]|\[previous_extruder\]|\[flush_length\]|\[wipe_tower_[xy]\]|\[new_filament_temp\]/);
    expect(out.stats.toolChanges).toBeGreaterThan(10);
    expect(g).toMatch(/^T1\b/m);
    expect(out.warnings.some((w) => /slots/.test(w))).toBe(false);
    if (!ownChange(u.id)) {
      // the maker's change G-code: OrcaSlicer writes the T command after it; the tower or the firmware takes the flush
      const other = run(u.id, { purge_target: u.purge === 'tower' ? 'chute' : 'tower' });
      if (u.purge === 'tower') expect(towerMm(g)).toBeGreaterThan(towerMm(other.gcode) * 2.5);
      else expect(towerMm(other.gcode)).toBeGreaterThan(towerMm(g) * 2.5);
      return;
    }
    const fl = flushes(g);
    expect(fl.length).toBeGreaterThan(10);
    if (u.purge === 'tower') {
      // the tower takes the flush: the change G-code purges nothing, the tower holds prime + flush per change
      expect(fl.every((e) => e === 0)).toBe(true);
      expect(g).toMatch(/^G1 X[\d.]+ Y[\d.]+ F9000 ; over the prime tower/m);
      const chute = run(u.id, { purge_target: 'chute' });
      expect(flushes(chute.gcode).every((e) => e > 5)).toBe(true);
      expect(towerMm(g)).toBeGreaterThan(towerMm(chute.gcode) * 2.5);
    } else {
      expect(fl.every((e) => e > 5)).toBe(true);
      expect(towerMm(g)).toBeGreaterThan(0);
      const tower = run(u.id, { purge_target: 'tower' });
      expect(flushes(tower.gcode).every((e) => e === 0)).toBe(true);
      expect(towerMm(tower.gcode)).toBeGreaterThan(towerMm(g) * 2.5);
    }
    // the time estimate counts every change
    const quick = run(u.id, { filament_change_time: 0 });
    const dt = out.stats.timeSeconds - quick.stats.timeSeconds;
    expect(dt).toBeGreaterThan(out.stats.toolChanges * Number(printerById(u.id).machine.filament_change_time) * 0.9);
  });



  it('Bambu: the chute flush and the tower are as before', () => {
    // Bambu Studio's X1 Carbon change G-code: the purge is in its FLUSH blocks
    const out = run('bbl-x1c');
    const g = out.gcode;
    const fl = bambuFlushes(g);
    expect(fl.length).toBe(out.stats.toolChanges + 1); // the first load goes through the AMS too
    expect(fl[0]).toBe(0); // the first load: nothing to flush yet
    expect(fl.slice(1).every((e) => e > 50)).toBe(true); // 280 mm³ of 1.75 mm filament
    expect(g).toMatch(/^M620 S1A/m);
    // stating the chute changes nothing but the config line
    const chute = run('bbl-x1c', { purge_target: 'chute' }).gcode;
    const strip = (s: string) => s.split('\n').filter((l) => !l.startsWith('; purge_target')).join('\n');
    expect(strip(chute)).toBe(strip(g));
    // the band holds the prime volume only (45 mm³ on a 35 mm tower at 0.2 mm: 6.4 mm deep)
    expect(towerMm(g)).toBeGreaterThan(0);
    const tower = run('bbl-x1c', { purge_target: 'tower' });
    expect(towerMm(tower.gcode)).toBeGreaterThan(towerMm(g) * 2.5);
    // no purge left in the change G-code: only the refill of the 2 mm toolchange retraction
    expect(bambuFlushes(tower.gcode).every((e) => e <= Number(cfg('bbl-x1c').retract_length_toolchange) + 1e-6)).toBe(true);
  });
});

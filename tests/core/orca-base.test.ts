// What the app ships for "0.20 Standard": Orca's own values for the settings NexSpiro has (src/profiles/orcaProcessBase.json).
import { describe, expect, it } from 'vitest';
import { profileFlags, resolveConfig } from '../../src/profiles/resolve';
import { printerById } from '../../src/profiles/printers';
import orcaBase from '../../src/profiles/orcaProcessBase.json';

profileFlags.orcaBase = true;
const cfg = (printerId: string, presetId = '0.20') => resolveConfig({ printerId, plate: 'textured_pei_plate' as never, filamentId: 'generic-pla', presetId, overrides: {} as never });

describe('Orca process base', () => {
  for (const id of Object.keys(orcaBase)) {
    it(`${id}: every generated value reaches the resolved config`, () => {
      const c = cfg(id);
      for (const [k, v] of Object.entries((orcaBase as Record<string, Record<string, unknown>>)[id])) {
        if (k === 'initial_layer_print_height') continue; // clamped to the nozzle window
        if (k in printerById(id).processOverrides) continue; // a tuned printer value wins (listed in docs/CORE_PHASE3_REPORT.md)
        expect([k, c[k]]).toEqual([k, v]);
      }
    });
  }
  it('Bambu A1 Standard (Orca 2.3.2): 2 walls, crosshatch infill, classic walls', () => {
    const c = cfg('bbl-a1');
    expect(c.wall_loops).toBe(2); expect(c.sparse_infill_pattern).toBe('crosshatch'); expect(c.wall_generator).toBe('classic');
  });
  it('layer-height presets still win over the base', () => {
    expect(cfg('bbl-a1', '0.12').layer_height).toBe(0.12);
    expect(cfg('bbl-a1', '0.28').layer_height).toBe(0.28);
  });
  it('never carries the flow ratio that contradicts the volumetric-conservation assertion', () => {
    for (const id of Object.keys(orcaBase)) expect((orcaBase as Record<string, Record<string, unknown>>)[id].bottom_solid_infill_flow_ratio).toBeUndefined();
  });
});

// Slices one reference part the way the parity run does (Orca-matched profile, 0.20 mm Standard, PLA).
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { weld } from '../../src/engine/mesh';
import { profileFlags, resolveConfig } from '../../src/profiles/resolve';
import { MODELS } from '../../tests/golden/models';
import { parseGcode, type Stats } from './compare';

profileFlags.orcaBase = true;
export const PRINTERS: Record<string, { id: string; filament: string; supType: string }> = {
  a1: { id: 'bbl-a1', filament: 'bbl-pla-basic-a1', supType: 'tree(auto)' },
  p1s: { id: 'bbl-p1s', filament: 'bbl-pla-basic-p1s', supType: 'tree(auto)' },
  u1: { id: 'snapmaker-u1', filament: 'snapmaker-pla-u1', supType: 'normal(auto)' },
  n4max: { id: 'elegoo-neptune4max', filament: 'elegoo-pla-n4', supType: 'normal(auto)' },
};
export const PARTS: Record<string, string> = { cube: 'cube', bridge: 'overhang-bridge', tower: 'tall-tower', vase: 'vase' };

export function ours(pk: string, part: string, support: boolean): { text: string; stats: Stats } {
  const P = PRINTERS[pk], m = MODELS.find((x) => x.id === PARTS[part])!;
  const overrides: Record<string, unknown> = support ? { enable_support: true, support_type: P.supType } : {};
  const cfg = resolveConfig({ printerId: P.id, plate: 'textured_pei_plate' as never, filamentId: P.filament, presetId: '0.20', overrides: overrides as never });
  const meshes = m.bodies.map((b, i) => ({ id: `b${i}`, name: part, filament: 0, ...weld(b) } as never));
  const out = slice(meshes, cfg, () => {}, { filaments: [slotFromConfig(cfg)] });
  return { text: out.gcode, stats: parseGcode(out.gcode) };
}




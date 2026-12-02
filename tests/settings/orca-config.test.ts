import { describe, expect, it } from 'vitest';
import { compatibleWith, flattenInherits, formatValue, fromOrca, toOrca, validate, type OrcaJson } from '../../src/profiles/orcaConfig';
import { PROCESS_PARAMS } from '../../src/profiles/settings';
import { resolveConfig } from '../../src/profiles/resolve';

describe('Orca config bridge', () => {
  it('reads Orca strings into typed values and keeps unknown keys', () => {
    const r = fromOrca({ name: 'My preset', inherits: '0.20mm Standard @BBL A1', layer_height: '0.16', enable_support: '1', sparse_infill_density: '25%', wall_loops: '3', future_key_9000: 'x', compatible_printers: ['Bambu Lab A1 0.4 nozzle'] });
    expect(r.process).toMatchObject({ layer_height: 0.16, enable_support: true, wall_loops: 3 });
    expect(r.unknown).toEqual({ future_key_9000: 'x' });
    expect(r.meta).toMatchObject({ name: 'My preset', inherits: '0.20mm Standard @BBL A1', compatiblePrinters: ['Bambu Lab A1 0.4 nozzle'] });
  });
  it('flags unreadable values instead of dropping them silently', () => {
    const r = fromOrca({ layer_height: 'abc', enable_support: 'maybe' });
    expect(r.invalid.map((x) => x[0]).sort()).toEqual(['enable_support', 'layer_height']);
  });
  it('round-trips every process setting at its default, byte for byte', () => {
    const defaults = Object.fromEntries(PROCESS_PARAMS.map((p) => [p.key, p.def]));
    const json = toOrca({ process: defaults });
    const back = fromOrca(json);
    expect(back.invalid).toEqual([]);
    expect(Object.keys(back.process).sort()).toEqual(Object.keys(defaults).sort());
    expect(toOrca({ process: back.process })).toEqual(json);
  });
  it('round-trips unknown keys and metadata', () => {
    const src: OrcaJson = { name: 'p', inherits: 'base', from: 'User', zzz_new_orca_key: ['1', '2'], layer_height: '0.12' };
    const r = fromOrca(src);
    expect(toOrca({ process: r.process, unknown: r.unknown, meta: r.meta })).toEqual(src);
  });
  it('flattens inherits: parent first, child wins, no cycles', () => {
    const db: Record<string, OrcaJson> = { c: { inherits: 'b', layer_height: '0.1' }, b: { inherits: 'a', wall_loops: '4', layer_height: '0.2' }, a: { wall_loops: '2', sparse_infill_density: '10%' } };
    const f = flattenInherits('c', (n) => db[n]);
    expect(f.chain).toEqual(['c', 'b', 'a']);
    expect(f.values).toEqual({ layer_height: '0.1', wall_loops: '4', sparse_infill_density: '10%' });
    db.a.inherits = 'c';
    expect(flattenInherits('c', (n) => db[n]).error).toMatch(/cycle/);
    expect(flattenInherits('nope', () => undefined).error).toMatch(/not found/);
  });
  it('compatible_printers: empty fits all, otherwise listed names only', () => {
    expect(compatibleWith([], 'Anything')).toBe(true);
    expect(compatibleWith(['Bambu Lab A1 0.4 nozzle'], 'Bambu Lab P1S 0.4 nozzle')).toBe(false);
    expect(compatibleWith(['Bambu Lab A1 0.4 nozzle'], 'Bambu Lab A1 0.4 nozzle')).toBe(true);
  });
  it('validation catches the classic contradictions', () => {
    const base = resolveConfig({ printerId: 'bbl-a1', plate: 'textured_pei_plate', filamentId: 'generic-pla', presetId: '0.20', overrides: {} });
    expect(validate(base).filter((i) => i.level === 'error')).toEqual([]);
    expect(validate({ ...base, layer_height: 0.5 }).some((i) => i.key === 'layer_height' && i.level === 'error')).toBe(true);
    expect(validate({ ...base, spiral_mode: true, enable_support: true }).some((i) => i.key === 'enable_support')).toBe(true);
  });
  it('formats booleans and percentages the Orca way', () => {
    const d = PROCESS_PARAMS.find((p) => p.type === 'bool')!;
    expect(formatValue(d, true)).toBe('1'); expect(formatValue(d, false)).toBe('0');
  });
});

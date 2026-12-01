// The engine seam stays pure: nothing under src/engine or packages/core-engine reaches React, DOM, Three.js or Electron.
import { describe, expect, it } from 'vitest';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { slice, SliceAborted, resolveConfig } from '../../packages/core-engine';
import { weld } from '../../src/engine/mesh';
import { MODELS } from '../golden/models';

describe('core-engine package', () => {
  it('its import closure has no UI, DOM, Three.js or Electron module', () => {
    const seen = new Set<string>(), bad: string[] = [];
    const visit = (f: string) => {
      if (seen.has(f)) return; seen.add(f);
      const src = readFileSync(f, 'utf8');
      for (const m of src.matchAll(/(?:from|import)\s+'([^']+)'/g)) {
        const spec = m[1];
        if (spec.startsWith('.')) { const base = join(f, '..', spec); const hit = [base + '.ts', join(base, 'index.ts'), base].find((c) => { try { return statSync(c).isFile(); } catch { return false; } }); if (hit?.endsWith('.ts')) visit(hit); }
        else if (/^(react|three|electron|zustand)/.test(spec)) bad.push(`${f}: ${spec}`);
      }
    };
    visit('packages/core-engine/index.ts');
    expect(seen.size).toBeGreaterThan(20);
    expect(bad).toEqual([]);
  });
  const m = MODELS.find((x) => x.id === 'cube')!;
  const cfg = resolveConfig({ printerId: 'bbl-a1', plate: 'textured_pei_plate' as never, filamentId: 'generic-pla', presetId: '0.20', overrides: {} });
  const meshes = () => m.bodies.map((b, i) => ({ id: `b${i}`, name: 'cube', filament: 0, ...weld(b) } as never));
  it('slices and reports layers', () => { const o = slice(meshes(), cfg); expect(o.layers.length).toBeGreaterThan(50); expect(o.gcode.length).toBeGreaterThan(1000); });
  it('cancels through an AbortSignal, before and during the slice', () => {
    const c = new AbortController(); c.abort();
    expect(() => slice(meshes(), cfg, { signal: c.signal })).toThrow(SliceAborted);
    const c2 = new AbortController(); let n = 0;
    expect(() => slice(meshes(), cfg, { signal: c2.signal, onProgress: () => { if (++n === 3) c2.abort(); } })).toThrow(SliceAborted);
  });
});

import { EDITION } from '../../src/edition';
describe('edition', () => { it('is core', () => expect(EDITION).toBe('core')); });

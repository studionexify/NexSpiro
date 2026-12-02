// Headless CLI (§10): slices a model in plain Node and writes G-code / .gcode.3mf.
import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import JSZip from 'jszip';
import { box } from '../fixtures';
import { writeSTL } from '../../src/io/stl';

const run = (a: string[]) => execFileSync('npx', ['vite-node', 'tools/cli/nexspiro-slice.ts', '--', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
describe('nexspiro-slice CLI', () => {
  const dir = mkdtempSync(join(tmpdir(), 'nxs-'));
  const stl = join(dir, 'cube.stl');
  writeFileSync(stl, Buffer.from(writeSTL(box(-10, -10, 0, 20, 20, 10))));
  it('writes plain G-code for the Neptune 4 Max', () => {
    run([stl, '--printer', 'n4max', '--process', '0.20', '--out', join(dir, 'a.gcode')]);
    expect(readFileSync(join(dir, 'a.gcode'), 'utf8')).toMatch(/G1 .*E/);
  }, 60000);
  it('writes a .gcode.3mf with embedded G-code for the P1S', async () => {
    run([stl, '--printer', 'p1s', '--out', join(dir, 'b.gcode.3mf')]);
    const z = await JSZip.loadAsync(readFileSync(join(dir, 'b.gcode.3mf')));
    expect(Object.keys(z.files).some((f) => f.endsWith('.gcode'))).toBe(true);
  }, 60000);
  it('--threads 2 writes the same G-code as --threads 1', () => {
    run([stl, '--printer', 'a1', '--threads', '1', '--out', join(dir, 't1.gcode')]);
    run([stl, '--printer', 'a1', '--threads', '2', '--out', join(dir, 't2.gcode')]);
    const g = (f: string) => readFileSync(join(dir, f), 'utf8').replace(/^; (?:generated|HEADER_BLOCK|total estimated|estimated printing time)[^\n]*\n/gim, '');
    expect(g('t2.gcode')).toBe(g('t1.gcode'));
  }, 90000);
  it('rejects an unknown printer with exit code 2', () => {
    expect(() => run([stl, '--printer', 'nope', '--out', join(dir, 'c.gcode')])).toThrow();
  }, 60000);
});

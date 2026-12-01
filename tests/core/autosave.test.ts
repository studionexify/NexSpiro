import { describe, expect, it, vi } from 'vitest';
import { makeAutosaver, type Snapshot, type SnapshotStore } from '../../src/state/autosave';

const mem = () => { let v: Snapshot | null = null; const s: SnapshotStore & { puts: number } = { puts: 0, get: async () => v, put: async (x) => { v = x; s.puts++; }, clear: async () => { v = null; } }; return s; };
describe('autosave', () => {
  it('writes once after a burst of edits', async () => {
    vi.useFakeTimers();
    const st = mem(); const a = makeAutosaver(st, async () => new Uint8Array([1, 2, 3]), () => true, 100);
    a.touch(); a.touch(); a.touch();
    await vi.advanceTimersByTimeAsync(150);
    expect(st.puts).toBe(1);
    expect(new Uint8Array((await st.get())!.bytes)).toEqual(new Uint8Array([1, 2, 3]));
    vi.useRealTimers();
  });
  it('clears the snapshot when the plate is empty and survives a failing build', async () => {
    const st = mem(); await st.put({ at: 1, bytes: new ArrayBuffer(1) });
    await makeAutosaver(st, async () => new Uint8Array(), () => false).flush();
    expect(await st.get()).toBeNull();
    await expect(makeAutosaver(st, async () => { throw new Error('x'); }, () => true).flush()).resolves.toBeUndefined();
  });
});

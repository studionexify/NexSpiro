// Autosave and crash recovery: the scene is written to IndexedDB (as a normal project file) a few seconds after
// the last edit, cleared on an explicit save, and offered back on the next start if the plate is empty.
import { useStore } from './store';
import { buildProject, loadProject, saveProject } from './project';

const DB = 'nexspiro-autosave', STORE = 'kv', KEY = 'latest';
export const AUTOSAVE_DELAY_MS = 4000;
export interface Snapshot { at: number; bytes: ArrayBuffer }

export interface SnapshotStore { get(): Promise<Snapshot | null>; put(s: Snapshot): Promise<void>; clear(): Promise<void> }

export function idbStore(): SnapshotStore | null {
  if (typeof indexedDB === 'undefined') return null;
  const open = () => new Promise<IDBDatabase>((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const tx = async <T,>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) => {
    const db = await open();
    return new Promise<T>((res, rej) => { const r = f(db.transaction(STORE, mode).objectStore(STORE)); r.onsuccess = () => { db.close(); res(r.result); }; r.onerror = () => { db.close(); rej(r.error); }; });
  };
  return {
    get: async () => ((await tx('readonly', (s) => s.get(KEY))) as Snapshot | undefined) ?? null,
    put: async (v) => { await tx('readwrite', (s) => s.put(v, KEY)); },
    clear: async () => { await tx('readwrite', (s) => s.delete(KEY)); },
  };
}

/** Debounced writer: `touch()` after every edit; only the last edit in a burst is written. Errors never reach the user. */
export function makeAutosaver(store: SnapshotStore, build: () => Promise<Uint8Array>, hasContent: () => boolean, delay = AUTOSAVE_DELAY_MS) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  const flush = async () => {
    timer = null;
    try {
      if (!hasContent()) { await store.clear(); return; }
      const b = await build();
      await store.put({ at: Date.now(), bytes: b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer });
    } catch { /* storage full or blocked: autosave is best effort */ }
  };
  return { touch() { if (timer) clearTimeout(timer); timer = setTimeout(flush, delay); }, flush, cancel() { if (timer) clearTimeout(timer); timer = null; } };
}

let started = false;
export async function startAutosave() {
  if (started) return; started = true;
  const store = idbStore(); if (!store) return;
  // recovery first, while the plate is still empty
  try {
    const snap = await store.get();
    if (snap && !useStore.getState().objects.length && window.confirm(`Restore the unsaved project from ${new Date(snap.at).toLocaleString()}?`)) await loadProject(snap.bytes);
  } catch { await store.clear().catch(() => {}); }
  const saver = makeAutosaver(store, buildProject, () => useStore.getState().objects.length > 0);
  useStore.subscribe((s, p) => { if (s.objects !== p.objects || s.overrides !== p.overrides || s.plates !== p.plates || s.filaments !== p.filaments) saver.touch(); });
  window.addEventListener('beforeunload', () => { void saver.flush(); });
  window.addEventListener('nexspiro:saved', () => { saver.cancel(); void store.clear(); });
}

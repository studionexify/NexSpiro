// STEP / IGES / BREP import: tessellated by OpenCascade in a worker (occtWorker.ts).

export interface RawMesh { name: string; color?: [number, number, number]; positions: Float32Array; indices: Uint32Array; /** B-rep face id per triangle (CAD imports). */ faces?: Uint32Array }

let worker: Worker | null = null, seq = 0;
const pending = new Map<number, { resolve: (m: RawMesh[]) => void; reject: (e: Error) => void }>();

function cadWorker(): Worker {
  if (worker) return worker;
  worker = new Worker(new URL('./occtWorker.ts', import.meta.url), { type: 'module' });
  worker.onmessage = (e: MessageEvent<{ id: number; ok: boolean; meshes?: RawMesh[]; error?: string }>) => {
    const p = pending.get(e.data.id);
    if (!p) return;
    pending.delete(e.data.id);
    if (e.data.ok) p.resolve(e.data.meshes!); else p.reject(new Error(e.data.error));
  };
  worker.onerror = (e) => { for (const p of pending.values()) p.reject(new Error(e.message || 'CAD worker failed')); pending.clear(); worker?.terminate(); worker = null; };
  return worker;
}

/** Tessellate a B-rep CAD file off the main thread. */
export function tessellateCad(name: string, data: ArrayBuffer, deflection = 0.001): Promise<RawMesh[]> {
  const ext = name.toLowerCase().split('.').pop() ?? '';
  const kind = ext === 'step' || ext === 'stp' ? 'step' : ext === 'iges' || ext === 'igs' ? 'iges' : 'brep';
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    cadWorker().postMessage({ id, kind, data, deflection }, [data]);
  });
}

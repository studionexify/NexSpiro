# Phase 5 report (performance and stability)

## Done
- **Profiled** the engine with `node --cpu-prof` on the vase (11.7k tris, 449 layers) and the 1M-triangle sphere (379 layers), A1 profile, 0.20 mm.
- **Fixed one justified hotspot:** the vendor G-code template variable table was rebuilt for every layer-change template (about 9 % of a vase slice). It is now built once per config and filament set. Vase slice: 4.6 s to 3.7 s. Output is unchanged (suite hashes identical).
- **Headless CLI:** `npm run slice -- model.stl --printer p1s --process 0.20 --out job.gcode.3mf` (tools/cli/nexspiro-slice.ts, tested in tests/core/cli.test.ts). It runs the engine in plain Node.
- **Determinism and leak tests** already in tests/core/stability.test.ts (3 runs, one SHA-256; 50 slices, heap growth under 60 MB).
- Job checklist: docs/FIRST_PRINT_CHECKLIST.md.

## Added in the follow-up
- **Autosave and recovery:** `src/state/autosave.ts` writes the project to IndexedDB 4 s after the last edit, clears it on an explicit save, and offers a restore on the next start when the plate is empty. Debounce and failure handling are tested; the IndexedDB path and the restore prompt are untested in a real browser or Electron window.
- **Engine package seam:** `packages/core-engine/index.ts` exposes `slice(meshes, config, { signal, onProgress })` with cancel through `AbortSignal` (checked on every progress tick). A test walks its import closure and fails on any React, Three.js, Electron or Zustand import.
- **`NEXSPIRO_EDITION=core`:** `src/edition.ts` plus a Vite define. Only `core` exists.

## Worker pool (perimeter stage)
- **What:** stage 4 (perimeters) is independent per layer. `packages/core-engine/parallel.ts` runs it in n shards on worker threads, then the normal slice runs with those results plugged in. CLI: `--threads n` (default 2).
- **Gate:** `tests/core/parallel.test.ts` compares the SHA-256 of the G-code, the layer count and the warnings against the single-threaded slice: 7 printer/model pairs × 2, 3 and 4 threads (21 cases), all identical. The existing snapshot tests (legacy and Orca defaults) are unchanged.
- **Measured here (4 cores, A1, 0.20):**

| Model | 1 thread | 2 | 4 | 8 |
|---|---|---|---|---|
| Vase, 11.7k tris | 3.4 s | 2.3 s | 2.3 s | 3.7 s |
| Sphere, 1M tris | 6.4 s | 4.0 s | 4.2 s | 6.0 s |

- **Result:** about 1.5× with 2 threads. More threads do not help: every shard repeats the mesh slicing and receives a copy of the meshes, and the main thread still runs stages 5 to 7 alone. The 2× target is not reached.
- **Browser app (done, `Phase 5 pool`):** `src/engine/shardWorker.ts` is the sub-worker entry (`runShard`), `src/engine/browserShardRunner.ts` starts one Web Worker per shard, and `src/engine/worker.ts` runs `sliceParallel` when `src/state/slicing.ts` sends `pool: { url, threads }`. The pool is used for `min(2, hardwareConcurrency - 1)` threads when the model is at least 150 layers tall (height / layer height, no calibration program). Any error (a shard that cannot start, a failed clone, a thrown slice) is caught in the worker and the plate is sliced on one thread. The shard script goes through `src/workers.ts` (`WORKERS.shard`, `workerUrl()`), so the deploy-safe blob preload covers it. Cancel terminates the slicer worker, which terminates its sub-workers; progress never goes backwards (the final pass replays stages 1-3).
- **Browser check (headless Chromium 4 cores, software GL, production build via `vite preview`):** the pool starts two nested workers, the slice completes (599 layers, G-code and preview shown), Esc cancels mid-slice with the "Slicing cancelled" toast. Worker time for a 120 mm twisted prism (4000 facets/ring): 26.9 s and 33.4 s with the pool, 29.2 s and 31.7 s single-threaded. That is no measurable gain: the 4 cores are shared with the page's software renderer, and perimeters are only about 7 % of a warm slice (below). The fallback path was exercised by reading and by the single-thread runs (`hardwareConcurrency` forced to 1), not by forcing a shard failure. Byte-identity is gated by `tests/core/parallel.test.ts` (Node worker_threads), not in the browser.
- **Stage 5 (classification): not parallelised, on purpose.** Warm slices of the vase and tall tower spend about 3 % in "Classifying surfaces" and 3-5 % in perimeters; 50 % is infill and toolpaths and 30 % G-code writing (cold JIT inflates the early stages to 15-20 %, which is why the 1.5x in Node does not carry over to a warm worker). The surface loop reads layers i-1 and i+1, and the second loop reads `regions[i-1].sparse` (floating shells, internal bridges), so it is sequential. A parallel version would need a second round trip that clones every layer's polygons to the shards for under 3 % of the time. Not worth the risk to byte-identity.
- **The next real lever** is stage 6 (infill and toolpaths, per layer but order-dependent for travel and seam state) and G-code writing.

## Hotspots (self time)
| Share | Function | Note |
|---|---|---|
| 12-13 % | garbage collector | many short-lived polygon arrays |
| 9-10 % | ClipperBase.AddPath | clipper-lib (JS port) |
| 5-6 % | Clipper.ProcessEdgesAtTopOfScanbeam | clipper-lib |
| 5-6 % | Clipper.BuildIntersectList | clipper-lib |
| 10.5 % (1M tris) | weld (mesh.ts) | once per import, not per slice |
| 5 % (1M tris) | sliceMesh (slice.ts) | triangle-plane intersection |
| 3-4 % | Clipper.ExecuteInternal | clipper-lib |
| ~9 % before fix | renderVendor + baseTemplateVars | fixed above |

Clipper (JS) is about 35 % of a slice. A WASM clipper or fewer boolean calls is the only large lever.

## Cheap win added with the pool
- `renderVendor` (src/engine/templateVars.ts) copied the cached base variable table (a few hundred entries) for every layer-change template; it was 13.7 % self time on a warm vase slice. It now layers the extras on the table with `Object.create`, so lookups fall through. Warm vase slice about 1.0 s to 0.85-0.95 s; `renderVendor` left the top of the profile (GC becomes the top entry). Output bytes unchanged.

## Not done, with reason
- **2x faster, 40 % less RAM:** not reached and not claimed. 1M triangles slice in about 6.7 s at 556 MB RSS here, but there is no Phase 0 baseline from a reference machine to compare against. The one fix gives about 18 % on a vase.
- **Per-layer worker pool, incremental re-slice, preview LOD / GPU instancing, streaming G-code emit:** not started. Each needs a design decision (worker pool vs WASM Clipper first) and real-GPU / real-tablet measurement I cannot take here.
- **Main-thread blocks > 50 ms:** not measured (needs a browser trace on real hardware).

## Decisions
1. Next lever: WASM Clipper (largest single share) or a worker pool? Recommendation: worker pool per layer batch, because Clipper is already ported and the pool also helps the 1M case.
2. Autosave format: project 3MF in IndexedDB every 30 s. Recommendation: yes.

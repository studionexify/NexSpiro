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

## Not done, with reason
- **2x faster, 40 % less RAM:** not reached and not claimed. 1M triangles slice in about 6.7 s at 556 MB RSS here, but there is no Phase 0 baseline from a reference machine to compare against. The one fix gives about 18 % on a vase.
- **Per-layer worker pool, incremental re-slice, preview LOD / GPU instancing, streaming G-code emit:** not started. Each needs a design decision (worker pool vs WASM Clipper first) and real-GPU / real-tablet measurement I cannot take here.
- **Main-thread blocks > 50 ms:** not measured (needs a browser trace on real hardware).

## Decisions
1. Next lever: WASM Clipper (largest single share) or a worker pool? Recommendation: worker pool per layer batch, because Clipper is already ported and the pool also helps the 1M case.
2. Autosave format: project 3MF in IndexedDB every 30 s. Recommendation: yes.

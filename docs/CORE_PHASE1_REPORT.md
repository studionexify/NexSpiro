# NexSpiro Core v0.3 — Phase 1 report (strip to Core)

Branch: `claude/funny-curie-fcqe37` (the spec's `core-v0.3` could not be pushed from this session). Tag `v0.2-final` marks the last v0.2 commit.

## Done
- Plugins (Motionex, Patternex, Hanex, Bulnex, Plantex, Lumonex, Clickex, Flenex), Renex, the Advanced engine (Physics Core, Intent Cards, Zone Inspector, node graph), the BASIC/ADVANCED switch, Advanced paint, the Edges tool, "Toolpath view / Thick thread" quick preview, the "Wave area" preview and the plugin step/machine-sync prompts are removed from the build. Sources sit in `src/_removed/` and `tests/_removed/` (excluded from `tsc` and vitest) until you sign off, then they get deleted.
- Slicer (`engine/slicer.ts`): all plugin/advanced hooks cut. `SliceOptions.plugins/advanced`, `SliceOutput.pluginReports/advanced`, `stats.repeat` gone.
- Printers: only **Bambu A1, Bambu P1S, Snapmaker U1, Elegoo Neptune 4 Max** load. All other vendor JSON + the old `printers.ts` are archived in `legacy/` (not loaded).
- STEP/IGES import kept (worker moved to `src/io/cad/`) pending your decision.
- Dependencies dropped: `bwip-js`, `opentype.js`, `@types/opentype.js`, `three-gpu-pathtracer`.
- Old projects still open: plugin-only fields in a saved `.3mf` are ignored on load.

## Proof Basic output is unchanged
`tests/core/core-snapshot.test.ts` hashes G-code for 4 printers × 3 meshes (cube, tee, cylinder). Diffed against `v0.2-final`: the only difference is one removed config-block comment (`; mmu_paint_depth = 1.5`, a Patternex-only setting). Every move is byte-identical.

## Metrics
| | v0.2.9 | Core |
|---|---|---|
| `dist/` size | 19 MB, 105 files | 13 MB, 95 files |
| main JS bundle | 5.22 MB (1.54 MB gzip) | 1.8 MB |
| tests | 1618 pass / 8 fail (baseline run was disturbed mid-run) | 1160 pass, 32 skipped, 0 fail |
| reverse-verifier `mathAssertions.ts` | — | untouched |
Browser smoke test (Playwright, production build): import STL → slice in worker → 100 layers, 6m48s, 3.2 g, no console errors.

## Not done / honest gaps
- **Orca parity is not started.** Phases 0 (golden corpus vs OrcaSlicer CLI), 2 (settings registry), 3 (printer profile audit) and 4 (engine parity) need the Orca CLI and reference models; the container has neither.
- 32 tests are `it.skip` because they exercised removed printers (generic-marlin, Prusa MMU, Creality CFS, Anycubic ACE, X1C, ...). Restore them against the four Core printers in Phase 3.
- `src/state/meshTools.ts` still holds the Edges-tool helpers (chamfer/fillet/crease pick); the tool is unreachable. `ColorMixing`, `interlock`, `holders` stay (U1 needs them).
- Unverified in the Artifact sandbox: workers, wasm and module scripts served from the artifact origin. LAN/Moonraker send is Electron-only.

## Decisions for you
1. Keep STEP/IGES import (+7.3 MB wasm)? Recommend: keep for now.
2. Push/rename to `core-v0.3`? Recommend: yes, once you approve the strip.
3. Provide OrcaSlicer CLI path + version, sample models, printer access so Phase 0 can start.

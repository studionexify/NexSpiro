# Core backlog (found outside the current phase)
- Delete `src/_removed/`, `tests/_removed/` after sign-off.
- Remove Edges-tool helpers from `state/meshTools.ts` and `engine/facesets.ts` if nothing else uses them.
- Restore the 32 skipped tests on the 4 Core printers.
- `README.md` and `NEXSPIRO_OVERVIEW.md` still describe plugins, Advanced mode and 44+ printers.
- `electron/` main process unchanged; check nothing there references removed modules at runtime (build is green).
- `scripts/e2e/collision.mjs` targets the removed Motionex collision check.
- `workflows/release.yml`, `pages.yml`: confirm they build the Core edition only.
- **ENGINE defect, no longer reproducing (found by tests/profile-matrix.test.ts; the preset values that triggered it came from Orca 8ce5eb7 and are gone since the v2.3.2 re-import; root cause never identified, so treat the infill stage as unproven on that combination):** Snapmaker U1, preset `0.08mm High Quality` (gyroid infill + `top_shell_thickness` 0.8 + `top_shell_layers` 9 at 0.08 mm) runs out of memory (8 GB) in "Generating infill & toolpaths" around layer 66 even on a 20 mm cube. Resetting either `sparse_infill_pattern` or `top_shell_thickness` to its default removes it. Not reproducible on the A1 with the same three values, so a U1-specific interaction. Test is `it.skip` with the reason in `KNOWN_DEFECTS`. Fix in Phase 4 (infill).
- Phase 2 items still open: Orca-style three-column UI, simple/advanced/expert toggle, UI badges for partial/ignored settings, `.3mf` project-config round-trip, validation layer, `inherits` loader for user presets (the importer flattens `inherits` for vendor presets only).
- Phase 1 item still open: `packages/core-engine` (pure engine package + headless CLI).
- Orca BBL start/end G-code: in Orca @8ce5eb7 the flattened A1/P1S machine profiles have an empty `machine_start_gcode`; Bambu Studio's templates are used. Decide the source (see NEEDS_MACHINE_CHECK).
- 76 tests are skipped (32 were removed-printer tests from Phase 1; the rest are `GOLDEN`-gated or file-gated). Not restored in Phase 3; recount and restore in Phase 4.

## Phase 1 follow-ups (done)
- `src/_removed/`, `tests/_removed/` deleted (353 files). Unreferenced leftovers removed: `src/ui/studio/`, `src/ui/kit/`, `src/ui/assets/Thumbs.tsx`, `src/ui/Live3D.tsx`.
- Phone code removed: `PhoneArrows`, the right-column sheet/scrim mode, every `max-width: 767px` CSS block, `ph-*` classes. CSS for the removed studios/plugins pruned (`styles.css` 93→58 KB, `density.css` 23→10 KB, `shell.css` 35→24 KB; built CSS 175→123 KB).
- Phones are blocked by `src/ui/DeviceGate.tsx`; tablets run in landscape only.
- Skipped tests: 27 un-skipped. 6 pass retargeted at Core printers (Neptune 4 Max, P1S, U1). 21 deleted because they tested removed hardware or Marlin/Prusa MMU behaviour no Core printer uses (MMU ramming/cooling/unload, filament units/chute, Marlin jerk, junction deviation, air filtration).
- 5 more skipped parity tests were retargeted at the P1S / Neptune and pass.

## Open from this pass
- Re-cover on Core printers, if Phase 3/4 wants them: U1 tool change over the wipe tower, exclude-object / line numbers on Klipper, intra-layer object order (nearest next), custom filament sequence.
- Engine code for the removed hardware is still in `slicer.ts`, `wipeTower.ts`, `toolmap.ts` (MMU ramming/cooling, filament units, Marlin machine limits). Not touched: removing it changes no Core output but is a larger refactor; do it under Phase 4 with the snapshot as the guard.
- `core-v0.3` tag/branch push is blocked by session rules.

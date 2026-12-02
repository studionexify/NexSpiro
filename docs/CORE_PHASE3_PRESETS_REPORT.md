# NexSpiro Core v0.3 — Phase 3 report (printer profiles) → GATE D

Orca reference: `SoftFever/OrcaSlicer @ 8ce5eb7b12c202400c16200154f881222c053c0f` (a development commit after v2.5.3, **not a release**).

## Done
- `tools/orca-ref/import.ts` imports Orca vendor presets (flattening `inherits`) into `src/profiles/vendor/presets/<printer>.json`. Every value is typed against the settings registry. Orca enum spellings are mapped through an explicit alias table. Any value not in NexSpiro's option list is a hard failure: the last run has 0 import issues. Each preset records its Orca source file (`verified-from`). Keys NexSpiro does not expose are listed per printer in `docs/PRESET_IMPORT.md`.
- Process presets are now per printer: `processPresetsFor(printerId)` in `src/profiles/orcaPresets.ts`. The ids `0.08`…`0.28` stay stable, so saved projects and user presets still resolve. Orca's other classes (High Quality, Strength, Quality, Support, Benchy…) appear under their own ids.
- Filament presets are now per printer (PLA / PETG / ABS / ASA / TPU, first-party and Generic only on Bambu): `filamentsFor(printerId)`. The generic NexSpiro filaments stay first for every printer.
- `docs/PRINTER_MATRIX.md` compares each printer with its Orca machine profile (bed, origin, height, nozzle, offsets, retraction, limits, templates). `docs/PHASE3_PROCESS_CHANGES.md` lists every resolved value that changed per printer. `docs/NEEDS_MACHINE_CHECK.md` lists the items to confirm on the machines.
- `tests/profile-matrix.test.ts` slices a cube for every printer × every Orca process preset, and for every Orca filament preset at 0.20 mm: 240 tests, 239 pass, 1 skipped (a known engine defect, below). It lints finite numbers, unexpanded placeholders, extrusion within the bed, temperatures and feedrates.
- **Correction to my Phase 0 work:** Orca offers the `@BBL X1C` process presets for the P1S, not `@BBL P1P`. The reference set was regenerated, and `docs/BASELINE.md` and `docs/PROVENANCE.md` carry the note.

## Profile matrix
| printer | process presets | filament presets | machine data source |
|---|---|---|---|
| Bambu A1 | 10 | 19 PLA, 6 PETG, 2 ABS, 2 ASA, 4 TPU | Bambu Studio @355d71e |
| Bambu P1S | 10 (X1C set) | same | Bambu Studio @355d71e |
| Snapmaker U1 | 14 | 52 PLA, 11 PETG, 3 ABS, 2 ASA, 7 TPU | Snapmaker @1e201f6 |
| Elegoo Neptune 4 Max | 6 | 14 PLA, 8 PETG, 1 ABS, 2 ASA, 2 TPU | OrcaSlicer @d762767 |

Not every layer-height step exists for every printer; the Neptune 4 Max has no 0.08 preset in Orca, and nothing is invented for it.

## Metrics
- Matrix: 239 pass, 1 skipped. Full suite: see the commit message and the run below.
- `tests/core/core-snapshot.json` was rebaselined on purpose, because the 0.20 default now comes from Orca. Changed values: A1 26, P1S 23, N4Max 10, U1 14 (`docs/PHASE3_PROCESS_CHANGES.md`). The P1S and A1 now match Orca's `wall_loops`, `sparse_infill_pattern` and first-layer height, which the Phase 0 baseline flagged.
- The coverage doc is regenerated; the new files are excluded from the "implemented" scan.

## Not done
- A1/P1S start/end/change G-code is still Bambu Studio's; Orca's flattened BBL profiles carry an empty start G-code. U1 templates are older than Orca's. Neither was switched without a machine check.
- `extruder_offset` is not modelled (P1S 0×2, N4Max −1.5×2). I did not guess whether Orca applies it on a single-extruder machine.
- U1 tower-interface / pre-heat / side-scrape keys are not applied and not exposed (the UI badge for ignored settings does not exist yet). They belong to Phase 4 multi-material.
- Machine limits: NexSpiro keeps its own limit keys; Orca's per-variant limit arrays were not imported. Retraction, bed, height and nozzle were compared (matrix).
- LAN send (Bambu MQTT/FTPS, Moonraker) and the `.gcode.3mf` writer already exist; I did not re-verify them in this phase.
- Not restored: the 76 skipped tests (recount in Phase 4).
- Phase 1/2 leftovers (`packages/core-engine`, the Orca-style UI, `.3mf` round-trip, validation) are in `docs/CORE_BACKLOG.md`.

## ENGINE defect found
Snapmaker U1, preset `0.08mm High Quality`, runs out of memory (8 GB) in "Generating infill & toolpaths" on a 20 mm cube. Gyroid infill plus `top_shell_thickness` 0.8 at 0.08 mm layers triggers it; resetting either one fixes it. It does not reproduce on the A1. This is skipped in the matrix and logged in the backlog.

## Decisions for you
1. **Orca version.** I pinned a development commit. Tell me the release you install, and I will re-import against that tag (the CLI's built-in defaults fill the keys the profiles omit). Recommendation: the latest release tag, v2.5.3 or newer.
2. **A1/P1S start G-code source.** Keep Bambu Studio's (known-good, current) or move to Orca's. Recommendation: keep it until the Orca reference run shows a difference.
3. **U1 start/end macros.** Orca's U1 profile is newer than the Snapmaker one in the repo. Recommendation: switch to Orca's after a dry run on the machine, since the end macro differs.

## Risks
- The Orca reference run still has not happened, so engine parity is unmeasured.
- The U1 memory blow-up shows the engine can fail hard on a valid preset. A worker-crash guard belongs in Phase 5.
- P1S presets come from the X1C profile family, which is what Orca selects for a P1S.

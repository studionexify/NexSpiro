# Core cleanup (after Phase 5)

## Removed
- `src/engine/wipeTower.ts`: `mmuUnload`, `mmuLoad`, `parseRamming`, `eMove`, `loadMoveX` (about 110 lines). This was the MMU3 / ERCF style unload (ramming, cooling tube, stamping, parking) and load.
- `src/engine/slicer.ts`: the call sites of those functions (about 12 lines) and the `unloaded` flag.
- Why safe: the sequence only ran for a filament unit that flushes into the prime tower and has `enable_filament_ramming` on. None of the 4 printers does (Bambu use a chute, U1 is a tool changer, Neptune has no unit). Core snapshots (legacy and orca) stay byte-identical.
- `tests/parity-mmu.test.ts`: dropped the `parseRamming` import and the old MMU wording. Tower geometry tests stay.

## Hidden, not deleted
- 17 settings are now `hidden: true` in the registries and not shown in the UI: `enable_filament_ramming`, `cooling_tube_retraction`, `cooling_tube_length`, `parking_pos_retraction`, `extra_loading_move`, `high_current_on_filament_swap`, `filament_loading_speed(_start)`, `filament_unloading_speed(_start)`, `filament_toolchange_delay`, `filament_cooling_moves`, `filament_cooling_initial_speed`, `filament_cooling_final_speed`, `filament_stamping_loading_speed`, `filament_stamping_distance`, `filament_ramming_parameters`.
- Why not deleted: the G-code config block lists every registry key, so deleting them changes the output bytes and breaks the snapshots.
- `tests/settings-wiring.test.ts` skips hidden keys.

## Kept on purpose
- Tool changer ramming (`multitoolRam`, `filament_multitool_ramming*`): U1 can use it.
- Prime tower purge target `tower`: still selectable; only the MMU sequence went.
- Template variables in `src/engine/templateVars.ts`: Orca start / change G-code of the 4 printers can name them; no safe way to prove one unused.
- Marlin machine limits path (`emit_machine_limits_to_gcode`): a one-line flavor check, no cost, left alone.

## Added
- `tests/core/toolchange-exclude.test.ts` (8 tests): U1 T0..T3 tool changes, tool-change count in stats, Klipper `EXCLUDE_OBJECT_DEFINE / START / END` on U1 and Neptune, none when off or on Bambu.
- Registry fields `scope`, `uiMode`, `dependsOn`, `implementedIn`, `testId`, `hidden` on `ParamDef`. The coverage generator derives them; output is `docs/settings-registry.json`.
- `defaultFilamentId(printerId)` in `src/profiles/filaments.ts`: first start uses the vendor PLA of the saved printer (P1S by default).

## Settings coverage
- The scan now ignores files that only name a key (`slicerOptionKinds.ts`, `templateVars.ts`). A key found only there is `partial`.
- Before: 583 of 654 keys implemented (89%); every UI setting counted as implemented.
- After: 558 of 561 UI settings implemented (99%); 3 partial (`filament_vendor`, `filament_notes`, `printer_notes`: stored and usable in templates, no engine effect); 17 hidden; 52 Orca machine keys have no UI row (printer identity, informational).
- Whole universe: 547 of 654 (84%).

## Skipped
- Read-only display of the 52 machine keys: the UI has no read-only row type, and they have no registry entry. Adding both is more than a small change.
- Printer switch in the UI does not change the filament; only the first-start default uses the vendor PLA.
- Flaky: `tests/core/stability.test.ts` heap test (61.8 MB vs 60 MB limit) failed once in a loaded full run before any change.

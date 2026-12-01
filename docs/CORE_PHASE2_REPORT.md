# Phase 2 report — Orca settings model (to GATE C)

## Done / not done
- **Done (Gate C scope):** coverage report generated from code, not by hand: `docs/SETTINGS_COVERAGE.md` (`COVERAGE=1 npx vitest run tests/settings/coverage.test.ts`). Top-60 list with status is inside it. A registry row now shows a "not applied" / "partial" badge when a setting is registered but unused (`src/profiles/settingStatus.json`, currently empty = nothing to badge).
- **Not done (waits for your Gate C answer):** the other Phase 2 bullets — Orca `inherits`-chain loader for user presets, Orca `.3mf` project-config round-trip test with real Orca files, validation layer with Orca's warning wording, `compatible_printers` filtering, registry fields `scope / uiMode / dependsOn / implementedIn / testId`. No engine code touched.

## Metrics
- Orca keys set by the vendor profiles of our 4 machines: **385** (process 218 / filament 81 / machine 123 before de-dup). NexSpiro registers **578**.
- Of the 654-key union: **583 implemented (89%)**, 0 partial, 0 registered-but-ignored, **71 missing** (process 9, filament 10, machine 52).
- Top 60: **59 implemented, 1 missing** (`flush_volumes_matrix`).
- All keys already use Orca's names; five old names are mapped as renames (`only_one_wall_top`→`top_one_wall_type`, `infill_anchor[_max]`→`sparse_infill_anchor[_max]`, `wall_infill_order`→`wall_sequence`, `reduce_infill_retraction`→`reduce_infill_retraction_mode`).

## How far to trust the numbers
- "Implemented" = the key name appears in engine / slicing code. That is an **upper bound**: it proves the engine reads the key, not that it behaves like Orca. Behaviour is Phase 4's job (compare against Orca G-code, still blocked on the Orca reference run).
- "Partial" is 0 only because nobody has reviewed each key yet; it is set by hand in `docs/settings-status-overrides.json`.
- The universe is not Orca's full ~600 keys: keys no vendor profile sets are not in this repo (Orca's own source defaults are not available and we do not copy Orca source).

## Findings
- `flush_volumes_matrix` is missing: NexSpiro models purge per extruder (`wiping_volumes_extruders`), Orca/Bambu use a from→to matrix. This matters for **U1** and **A1/P1S + AMS** colour changes. Needs a data-model change (Phase 3).
- 52 missing machine keys are mostly hardware facts held in `printers.ts` instead of the registry (`gcode_flavor`, `extruder_offset`, `bed_exclude_area`, `bed_mesh_min/max`, long-retraction keys). Not a behaviour gap, but they are not editable or round-tripped as Orca keys.

## Decisions (max 3)
1. **Matrix model:** switch purge to Orca's `flush_volumes_matrix` now (recommended; needed for correct colour-change purge on U1/AMS) or keep per-extruder and convert on 3MF import.
2. **Missing machine keys:** register them as read-only Orca keys sourced from `printers.ts` (recommended, makes 3MF round-trip lossless) vs leave in `printers.ts`.
3. **Order:** do the Orca 3MF round-trip test next (recommended; needs 2–3 real Orca-authored 3MFs from you) before the validation layer.

## Risks
- Round-trip fidelity cannot be proven without real Orca/Bambu 3MFs.
- Coverage % will drop once `partial` is reviewed key by key.

## Files
- New: `tests/settings/coverage.test.ts`, `docs/SETTINGS_COVERAGE.md`, `docs/settings-status-overrides.json`, `src/profiles/settingStatus.json`, this report. Edited: `src/ui/ParamRow.tsx`, `src/ui/skin.css`.

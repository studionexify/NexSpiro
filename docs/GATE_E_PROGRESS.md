# Phase 4 (engine parity): progress toward Gate E

Reference: Orca 2.3.2 exports in `tests/golden/ref/orca-2.3.2` (docs/PARITY_TABLE.md, 294 metrics, 81 % in tolerance).

## Gate A answer (escape hatch, spec §11)
Strict rule: a (printer, model) pair fails if layers, any feature volume (±3 %) or time (±5 %) is out. **15 of 20 pairs fail.** By cause:

| cluster | pairs | size | class | note |
|---|---|---|---|---|
| support + support interface volume (tree support) | 4 (a1, p1s, u1, n4max "bridge + support") | A1/P1S −43 % / −60 %, N4Max −11 % / −19 %, U1 +5 % / −21 % | **fundamental** (different tree algorithm) | drives the filament, time and retraction misses in the same 4 pairs (Orca makes ~10k retractions on A1, we make ~1.6k) |
| internal solid infill, vase | 4 (every printer) | −19 % to −21 % each | fixable (one systematic cause, same on all printers) | |
| internal solid infill, tower and bridge | 5 | −5 % to −12 %, N4Max +5 % | fixable | |
| bottom surface, tower | 4 | −4 % to −6 % | fixable | |
| bridge volume | 5 | −3.4 % to −3.8 % (limit 3 %) | fixable, marginal | |
| skirt | 1 | +5 % | fixable | |
| time only | a1 cube +5.4 %, a1 tower +6.8 %, p1s tower −14 % | | fixable (estimator) | |

Fundamental share: 4 of 20 pairs = **20 % (< 40 %)**. The §11 sidecar comparison is **not triggered**. The one hard item is tree support parity; the rest is tuning. This table is the user-visible answer to "fundamental or fixable".

## Orca-mode test findings (new)
The unit tests run on legacy defaults (`tests/setup-legacy-defaults.ts`) while the app ships Orca's base. `NEXSPIRO_ORCA_TESTS=1` now runs them on Orca's base. Result on the 11 suites that failed before the merge: 37 failures.

- **Reverse-verifier (locked `mathAssertions.ts`, untouched): 18/18 in legacy mode, 6/18 in Orca mode.**
  - Fixed in the harness (`tests/reverse-verifier/runner.ts`, not the locked file, same tolerances): `internal bridge` moves are round beads (the slicer lays them with `thick_internal_bridges`, Orca default on), but the harness only treated plain `bridge` as round, so every internal bridge looked 21.46 % (= 1 − π/4) under-extruded. 18 → 12 failures.
  - **Still failing in Orca mode (12):**
    1. Vase spiral: first loop ramps flow from `spiral_starting_flow_ratio` 0 (Orca default) so the locked volume assertion sees up to 95 % "under-extrusion" there, and the start transition is flagged by c0-continuity ("travel jump 1.06 mm inside continuous span"). This is Orca-correct modulation against a locked physical-law check: **your call** (keep the locked check and ship spiral ramps off, or accept an exception for the ramp loop).
    2. Short segments (≈0.4–2.5 mm) of `bottom surface` and `internal solid infill` over-extrude by 2–46 % against their declared bead. Real, unexplained, and in the shipping path: root cause not yet found.
- **Other Orca-mode failures:** settings-wiring 6, parity-walls 5, geometry-edges 4 ("models that print nothing say so" see the start-G-code purge as extrusion; the test premise, not the slicer, looks wrong), nozzle 2 (A1/P1S with another nozzle give a line width of 0.45 where the test expects ≥ 0.5), phase2 1 (tree supports), parity-options 1. Not triaged.

## Next, in this order (print-blocking first)
1. Short-segment over-extrusion (above, item 2): find the cause.
2. Vase spiral: your decision on the ramp.
3. U1 `0.08mm High Quality` out-of-memory (docs/CORE_BACKLOG.md): re-check in Orca mode on the merged tree.
4. Internal solid infill (vase −19 % everywhere, tower), then bridge (−3.5 %), bottom surface, skirt.
5. Tree support: re-implement from the G-code behaviour (render one support layer from the Orca reference first). No Orca source is read (AGPL).
6. Time estimator last: its misses follow the volume misses.
7. Phase 3 cleanup: re-import presets against tag v2.3.2 (checkout fetched), and read `print_settings_id` in `orca-2.3.2/settings/p1s.project_settings.json` to settle the P1S X1C-vs-P1P question.

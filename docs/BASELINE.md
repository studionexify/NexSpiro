# NexSpiro Core — Phase 0 baseline

Status: **partial**. NexSpiro side is measured. The OrcaSlicer reference side is **not**: the Orca release binary cannot be downloaded in this environment (GitHub release assets are blocked), so no `tests/golden/ref/*.gcode` exists yet. Everything below that needs a reference is marked *pending Orca*.

## What is in place
- `tests/golden/models.ts`: 12-model corpus (procedural, deterministic). STL export to `tests/golden/models/` for the Orca CLI (the 1M-triangle STL stays out of git).
- `tests/golden/baseline.test.ts` (`GOLDEN=1`): slices every model on the 4 printers, lints G-code (bounds of printing moves, temperatures, unresolved placeholders, tools), records time/memory.
- `tools/compare/compare.ts`: per-feature extrusion volume, layers, travel, retractions, filament, naive + reported time, speed violations, per-layer SVG overlay; tolerances from the spec. Self-tested NexSpiro-vs-NexSpiro only.
- `tools/orca-ref/resolve.mjs` + `README.md`: flattens Orca vendor profiles (inherits resolved) into standalone files and lists the exact Orca CLI commands. Resolved sets for all 4 printers are in `tests/golden/ref/profiles/` (Orca `resources/profiles` @ `8ce5eb7b`, BBL 02.08.00.16, Snapmaker 02.04.00.23, Elegoo 02.04.00.15).
- `tests/golden/profile-diff.test.ts`: NexSpiro settings vs those Orca profiles.

## Slice results (NexSpiro, Node, single thread)
| model | layers | printed/model volume | A1 | P1S | U1 | N4 Max |
|---|---|---|---|---|---|---|
| cube | 100 | 0.32 | ✓ 438 ms | ✓ 322 ms | ✓ 294 ms | ✓ 236 ms |
| thin-walls | 100 | 0.9 | ✓ 330 ms | ✓ 273 ms | ✓ 237 ms | ✓ 218 ms |
| overhang-bridge | 90 | 0.55 | ✓ 317 ms | ✓ 286 ms | ✓ 325 ms | ✓ 278 ms |
| tall-tower | 700 | 0.46 | ✓ 2441 ms | ✓ 1860 ms | ✓ 1766 ms | ✓ 1668 ms |
| vase | 450 | 0.21 | ✓ 4242 ms | ✓ 1592 ms | ✓ 1467 ms | ✓ 1991 ms |
| multi-body | 150 | 0.32 | ✓ 1723 ms | ✓ 711 ms | ✓ 612 ms | ✓ 564 ms |
| flat-plate | 10 | 0.87 | n/a | n/a | n/a | ✓ 326 ms |
| emboss | 21 | 0.62 | ✓ 568 ms | ✓ 229 ms | ✓ 236 ms | ✓ 241 ms |
| tree-support | 140 | 0.29 | ✓ 1542 ms | ✓ 611 ms | ✓ 404 ms | ✓ 795 ms |
| two-colour | 100 | 0.33 | ✓ 697 ms | ✓ 616 ms | ✓ 551 ms | n/a |
| four-colour | 100 | 0.35 | ✓ 1570 ms | ✓ 1149 ms | ✓ 1352 ms | n/a |
| stress-1m | 380 | 0.2 | ✓ 7776 ms | ✓ 3137 ms | ✓ 2746 ms | ✓ 3788 ms |

- 43 slices (39 + 4 for the 1M model), **0 crashes, 0 lint findings**. Not "correct": no reference yet.
- Printed volume / model volume is plausible for 20 % infill. One check that matters is missing until Orca output exists.
- Performance (Node): median slice 568 ms, worst non-stress 4.2 s (vase, A1). 1M-triangle sphere: prep 1.4 s + slice 2.7–7.8 s, peak RSS 507–751 MB. A sphere is a cheap shape (no support, no thin features): a real 1M-triangle model will be slower.
- Browser (Chromium, software GL, production build): import 11k-tri vase 0.9 s; import 1M-tri STL 5.2 s with a **2.5 s main-thread long task**; slice end-to-end 3.9 s / 6.9 s (worker); preview ~60 fps. The long-task numbers after slicing (16–24 s) exceed wall time and are a measurement artifact: **unreliable**, re-measure with a real GPU. Project-open time not measured yet.

## Profile baseline vs Orca (category PROFILE)
| printer | process equal / differ | filament equal / differ | machine equal / differ |
|---|---|---|---|
| bbl-a1 | 114 / 71 | 21 / 44 | 25 / 38 |
| bbl-p1s | 119 / 68 | 25 / 43 | 24 / 44 |
| snapmaker-u1 | 87 / 26 | 24 / 38 | 22 / 41 |
| elegoo-neptune4max | 126 / 61 | 22 / 38 | 23 / 32 |

"differ" is inflated by spelling differences (`no ironing` vs `no_ironing`, `enabled` vs `1`) and by Orca keys NexSpiro does not have (counted in "differ", shown as "(not in NexSpiro)" in `out/profile-diff.json`). Real, behaviour-changing differences on the P1S 0.20 Standard set:

| key | Orca | NexSpiro |
|---|---|---|
| `initial_layer_print_height` | 0.3 | 0.2 |
| `role_based_wipe_speed` | 1 | false |
| `wipe_on_loops` | 1 | false |
| `enable_arc_fitting` | 0 | true |
| `precise_outer_wall` | 1 | false |
| `wall_generator` | arachne | classic |
| `thick_bridges` | 1 | false |
| `reduce_crossing_wall` | 1 | false |
| `wall_loops` | 3 | 2 |
| `sparse_infill_pattern` | cubic | grid |

So NexSpiro's "0.20 Standard" is not Orca's: fewer walls, different infill, no Arachne by default. That alone moves every per-feature volume more than the ±3 % tolerance. This is fixable data work (Phase 2/3), not an engine fundamental.

## Bug inventory (ranked by "blocks a real print on my 4 machines")
| # | cat | finding | blocks a print? |
|---|---|---|---|
| 1 | PROFILE | Default process values differ from Orca's matched profiles (walls, infill pattern, wall generator, first-layer height, bridges, arc fitting...) | no, prints differ from Orca, not wrong |
| 2 | PROFILE | 30–44 Orca machine/filament keys per printer have no NexSpiro counterpart or another value (see profile-diff.json) | unknown until reviewed |
| 3 | ENGINE | Unknown: no Orca reference yet (wall gaps, seams, supports, bridges unverified) | unknown |
| 4 | PERF | 1M-triangle STL import blocks the UI thread 2.5 s | no |
| 5 | TEST | 32 tests skipped for removed printers | no |
| 6 | UI | Not audited in Phase 0 | n/a |
| 7 | IO | Orca `.3mf` project round-trip untested (Phase 2) | n/a |

## GATE A
- Fundamental vs fixable: **cannot be answered honestly yet**. Everything measured so far is fixable data or performance. Whether the TS engine's walls, supports and bridges match Orca needs the reference run; the 40 % threshold is untested.
- Decision rule I propose: after the reference run, fail a (model, printer) pair if any of layer count, per-feature volume (±3 %) or time (±5 %) is out *after* the process values are aligned. If more than 40 % of pairs still fail for engine reasons (not profile), take the §11 escape hatch.
- §11 pre-brief: Orca CLI as a server/desktop sidecar gives parity by construction. Costs: AGPL-3.0 obligations if the sidecar is distributed or served to others (internal use on your own machines is the low-risk case; a hosted multi-user service needs a source-offer decision), slower instant preview, and a binary to ship per OS. Not implemented.

## Needed from you
1. Run `tools/orca-ref/README.md` on a dev machine (Orca version + OS), commit `tests/golden/ref/*.gcode` + stats, or tell me where the Orca binary is reachable.
2. Colour parts (`two-colour`, `four-colour`) need a 3MF with filament assignment: build once in Orca GUI, or confirm `--load-filament-ids` works on your version.


> **Correction (Phase 3):** the P1S reference set above used `0.20mm Standard @BBL P1P`; Orca offers the `@BBL X1C` presets for the P1S. The set was regenerated; the P1S process diff in this file is stale.

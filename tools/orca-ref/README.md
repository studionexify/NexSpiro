# Producing OrcaSlicer reference G-code (dev machine only, no binaries committed)

Needs OrcaSlicer installed (note the exact version; tell me which). Orca is AGPL-3.0: use it as a black box here, do not copy its code.

1. Models: `GOLDEN=1 GOLDEN_SKIP_LARGE= npx vitest run tests/golden/baseline.test.ts` writes `tests/golden/models/*.stl` (multi-body models are one STL per body: `multi-body-0.stl`, ...).
2. Profiles are already flattened in `tests/golden/ref/profiles/<printer>.{machine,process,filament}.json` (regenerate: `node tools/orca-ref/resolve.mjs <OrcaSlicer>/resources/profiles tests/golden/ref/profiles`).
3. Slice (Linux/macOS shown; Windows: `OrcaSlicer.exe`). `--slice 0` = plate 1... check `orca-slicer --help` on your version; flags below are from Orca's CLI help:

```bash
P=tests/golden/ref/profiles; O=tests/golden/ref/orca
for pr in bbl-a1 bbl-p1s snapmaker-u1 elegoo-neptune4max; do
  for m in cube thin-walls overhang-bridge tall-tower vase emboss tree-support stress-1m; do
    mkdir -p $O/$pr/$m
    orca-slicer --slice 0 --arrange 1 --orient 0 \
      --load-settings "$P/$pr.machine.json;$P/$pr.process.json" \
      --load-filaments "$P/$pr.filament.json" \
      --outputdir $O/$pr/$m tests/golden/models/$m.stl
  done
done
```
   - `tree-support`: add `--enable-support 1` or put `enable_support`/`support_type=tree(auto)` into a copy of the process JSON.
   - `multi-body`: pass all three STLs: `tests/golden/models/multi-body-0.stl tests/golden/models/multi-body-1.stl tests/golden/models/multi-body-2.stl`.
   - `flat-plate`: Neptune 4 Max only.
   - `two-colour` / `four-colour`: build the 3MF once in the Orca GUI (assign filaments to bodies), save as `tests/golden/models/two-colour.3mf`, then slice with `--load-filaments "f.json;f.json"`.
4. Copy each result `plate_1.gcode` to `tests/golden/ref/<printer>/<model>.gcode` (gitignored by default: reference G-code is large; commit only `*.stats.json`).
5. Compare: `node --experimental-strip-types tools/compare/compare.ts tests/golden/out/<printer>/<model>.gcode tests/golden/ref/<printer>/<model>.gcode --svg out/svg/<printer>-<model>`

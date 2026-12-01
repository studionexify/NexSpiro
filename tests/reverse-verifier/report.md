# Batch reverse-verifier summary

Rows: 93, (target, profile) cells: 18, failing cells: 12, failing (target, assertion) pairs: 12

## Pass / fail grid

| Target | Default | Extreme Modulation | Boundary Edge-Cases |
|---|---|---|---|
| core/cube | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation |
| core/cylinder | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation |
| core/tee | FAIL [VOLUME] volumetric-extrusion-conservation | PASS | FAIL [VOLUME] volumetric-extrusion-conservation |
| core/vase | PASS | PASS | PASS |
| core/thick-bridge | FAIL [VOLUME] volumetric-extrusion-conservation | PASS | FAIL [VOLUME] volumetric-extrusion-conservation |
| core/width-mix | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation | PASS |

## Failing assertions

Type tags: VOLUME volumetric conservation, SAFETY finite/bed, RAMP non-planar angle, ENVELOPE, SIGNATURE spiro, CONTINUITY C0, WEAVE z-weave anti-phase, STATUS advanced tech not run, HARNESS declared-geometry / slice error.

| Target | Profile | Type | Assertion | Count | Worst | Feature breakdown (count, worst %) | Example (one message) |
|---|---|---|---|---|---|---|---|
| core/cube | Default | VOLUME | volumetric-extrusion-conservation | 46 | worst 21.46 % | internal bridge: 46 (21.46 %) | dE 0.92645 vs expected 1.17955 (21.46 %), dL3D=18.0940 [internal bridge] |
| core/cube | Extreme Modulation | VOLUME | volumetric-extrusion-conservation | 30 | worst 21.46 % | internal bridge: 30 (21.46 %) | dE 0.61458 vs expected 0.78254 (21.46 %), dL3D=12.0040 [internal bridge] |
| core/cube | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 13 | worst 21.47 % | internal bridge: 13 (21.47 %) | dE 0.28578 vs expected 0.36389 (21.47 %), dL3D=5.5820 [internal bridge] |
| core/cylinder | Default | VOLUME | volumetric-extrusion-conservation | 46 | worst 21.46 % | internal bridge: 46 (21.46 %) | dE 0.67326 vs expected 0.85725 (21.46 %), dL3D=13.1500 [internal bridge] |
| core/cylinder | Extreme Modulation | VOLUME | volumetric-extrusion-conservation | 30 | worst 21.47 % | internal bridge: 30 (21.47 %) | dE 0.43799 vs expected 0.55763 (21.46 %), dL3D=8.5540 [internal bridge] |
| core/cylinder | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 14 | worst 21.48 % | internal bridge: 14 (21.48 %) | dE 0.10307 vs expected 0.13123 (21.46 %), dL3D=2.0130 [internal bridge] |
| core/tee | Default | VOLUME | volumetric-extrusion-conservation | 96 | worst 21.45 % | internal bridge: 96 (21.45 %) | dE 0.41445 vs expected 0.52765 (21.45 %), dL3D=8.0940 [internal bridge] |
| core/tee | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 98 | worst 21.46 % | internal bridge: 98 (21.46 %) | dE 0.49058 vs expected 0.62465 (21.46 %), dL3D=9.5820 [internal bridge] |
| core/thick-bridge | Default | VOLUME | volumetric-extrusion-conservation | 96 | worst 21.45 % | internal bridge: 96 (21.45 %) | dE 0.41445 vs expected 0.52765 (21.45 %), dL3D=8.0940 [internal bridge] |
| core/thick-bridge | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 98 | worst 21.46 % | internal bridge: 98 (21.46 %) | dE 0.49058 vs expected 0.62465 (21.46 %), dL3D=9.5820 [internal bridge] |
| core/width-mix | Default | VOLUME | volumetric-extrusion-conservation | 46 | worst 21.47 % | internal bridge: 46 (21.47 %) | dE 0.66912 vs expected 0.85190 (21.46 %), dL3D=13.0680 [internal bridge] |
| core/width-mix | Extreme Modulation | VOLUME | volumetric-extrusion-conservation | 44 | worst 21.47 % | internal bridge: 44 (21.47 %) | dE 0.62456 vs expected 0.79519 (21.46 %), dL3D=12.1980 [internal bridge] |

`Worst` for volumetric is the locked maxRelErrPct (tolerance 2 %). Counts are exact (locked checker counts every failure; report keeps the first 5 in report.json).

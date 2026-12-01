# Batch reverse-verifier summary

Rows: 93, (target, profile) cells: 18, failing cells: 16, failing (target, assertion) pairs: 18

## Pass / fail grid

| Target | Default | Extreme Modulation | Boundary Edge-Cases |
|---|---|---|---|
| core/cube | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation |
| core/cylinder | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation |
| core/tee | FAIL [VOLUME] volumetric-extrusion-conservation | PASS | FAIL [VOLUME] volumetric-extrusion-conservation |
| core/vase | FAIL [VOLUME] volumetric-extrusion-conservation, [CONTINUITY] c0-continuity | FAIL [VOLUME] volumetric-extrusion-conservation, [CONTINUITY] c0-continuity | FAIL [CONTINUITY] c0-continuity |
| core/thick-bridge | FAIL [VOLUME] volumetric-extrusion-conservation | PASS | FAIL [VOLUME] volumetric-extrusion-conservation |
| core/width-mix | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation | FAIL [VOLUME] volumetric-extrusion-conservation |

## Failing assertions

Type tags: VOLUME volumetric conservation, SAFETY finite/bed, RAMP non-planar angle, ENVELOPE, SIGNATURE spiro, CONTINUITY C0, WEAVE z-weave anti-phase, STATUS advanced tech not run, HARNESS declared-geometry / slice error.

| Target | Profile | Type | Assertion | Count | Worst | Feature breakdown (count, worst %) | Example (one message) |
|---|---|---|---|---|---|---|---|
| core/cube | Default | VOLUME | volumetric-extrusion-conservation | 81 | worst 21.46 % | internal bridge: 81 (21.46 %) | dE 0.92206 vs expected 1.17394 (21.46 %), dL3D=18.0080 [internal bridge] |
| core/cube | Extreme Modulation | VOLUME | volumetric-extrusion-conservation | 49 | worst 21.46 % | internal bridge: 49 (21.46 %) | dE 0.59876 vs expected 0.76233 (21.46 %), dL3D=11.6940 [internal bridge] |
| core/cube | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 25 | worst 21.47 % | internal bridge: 25 (21.47 %) | dE 0.28402 vs expected 0.36167 (21.47 %), dL3D=5.5480 [internal bridge] |
| core/cylinder | Default | VOLUME | volumetric-extrusion-conservation | 75 | worst 21.52 % | internal bridge: 75 (21.52 %) | dE 0.40002 vs expected 0.50926 (21.45 %), dL3D=7.8120 [internal bridge] |
| core/cylinder | Extreme Modulation | VOLUME | volumetric-extrusion-conservation | 47 | worst 21.49 % | internal bridge: 47 (21.49 %) | dE 0.22827 vs expected 0.29062 (21.45 %), dL3D=4.4580 [internal bridge] |
| core/cylinder | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 23 | worst 21.50 % | internal bridge: 23 (21.50 %) | dE 0.16551 vs expected 0.21069 (21.45 %), dL3D=3.2320 [internal bridge] |
| core/tee | Default | VOLUME | volumetric-extrusion-conservation | 169 | worst 21.46 % | internal bridge: 169 (21.46 %) | dE 0.41006 vs expected 0.52204 (21.45 %), dL3D=8.0080 [internal bridge] |
| core/tee | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 173 | worst 21.47 % | internal bridge: 173 (21.47 %) | dE 0.48882 vs expected 0.62243 (21.47 %), dL3D=9.5480 [internal bridge] |
| core/vase | Default | VOLUME | volumetric-extrusion-conservation | 108 | worst 95.30 % | outer wall: 108 (95.30 %) | dE 0.00070 vs expected 0.01491 (95.30 %), dL3D=1.4520 [outer wall] |
| core/vase | Default | CONTINUITY | c0-continuity | 438 | max gap 1.452 mm | - | travel jump 1.452 mm inside continuous span |
| core/vase | Extreme Modulation | VOLUME | volumetric-extrusion-conservation | 105 | worst 95.24 % | outer wall: 105 (95.24 %) | dE 0.01045 vs expected 0.21925 (95.23 %), dL3D=1.3841 [outer wall] |
| core/vase | Extreme Modulation | CONTINUITY | c0-continuity | 114 | max gap 1.384 mm | - | travel jump 1.384 mm inside continuous span |
| core/vase | Boundary Edge-Cases | CONTINUITY | c0-continuity | 138 | max gap 1.059 mm | - | travel jump 1.059 mm inside continuous span |
| core/thick-bridge | Default | VOLUME | volumetric-extrusion-conservation | 169 | worst 21.46 % | internal bridge: 169 (21.46 %) | dE 0.41006 vs expected 0.52204 (21.45 %), dL3D=8.0080 [internal bridge] |
| core/thick-bridge | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 173 | worst 21.47 % | internal bridge: 173 (21.47 %) | dE 0.48882 vs expected 0.62243 (21.47 %), dL3D=9.5480 [internal bridge] |
| core/width-mix | Default | VOLUME | volumetric-extrusion-conservation | 73 | worst 21.50 % | internal bridge: 73 (21.50 %) | dE 0.47821 vs expected 0.60887 (21.46 %), dL3D=9.3400 [internal bridge] |
| core/width-mix | Extreme Modulation | VOLUME | volumetric-extrusion-conservation | 71 | worst 21.50 % | internal bridge: 71 (21.50 %) | dE 0.27621 vs expected 0.35163 (21.45 %), dL3D=5.3940 [internal bridge] |
| core/width-mix | Boundary Edge-Cases | VOLUME | volumetric-extrusion-conservation | 17 | worst 21.49 % | internal bridge: 17 (21.49 %) | dE 0.10481 vs expected 0.13338 (21.42 %), dL3D=2.0460 [internal bridge] |

`Worst` for volumetric is the locked maxRelErrPct (tolerance 2 %). Counts are exact (locked checker counts every failure; report keeps the first 5 in report.json).

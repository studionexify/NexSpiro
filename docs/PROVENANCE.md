# Provenance
- Orca reference profiles: SoftFever/OrcaSlicer `resources/profiles` @ `8ce5eb7b12c202400c16200154f881222c053c0f` (2026-11-30). BBL 02.08.00.16, Snapmaker 02.04.00.23, Elegoo 02.04.00.15. Only profile JSON *values* are used (flattened by `tools/orca-ref/resolve.mjs` into `tests/golden/ref/profiles/`). No Orca source code is copied. Orca is AGPL-3.0.
- Pinned Orca application version for parity: **not yet chosen** (Phase 2).
- `src/profiles/vendor/*.json` (4 printers): carried over from v0.2, each file records its own source repo and commit.
- `src/profiles/orcaProcessBase.json`, `src/profiles/orcaMachineBase.json`: generated from `tests/golden/ref/profiles/*.{process,machine}.json` (Orca vendor profiles at the commit above, `inherits` flattened by `tools/orca-ref/resolve.mjs`) by `tests/golden/gen-orca-base.test.ts` / `gen-orca-machine.test.ts`. Values only, no Orca source code.
- Vendor PLA presets in `src/profiles/filaments.ts` (`bbl-pla-basic-*`, `snapmaker-pla-u1`, `elegoo-pla-n4`): values from the same flattened filament profiles.
- Parity pin: Orca profiles commit `8ce5eb7b12c202400c16200154f881222c053c0f` (2026-11-30) is the pin until an Orca application version is chosen.

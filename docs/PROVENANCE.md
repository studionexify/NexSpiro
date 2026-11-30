# Provenance
- Orca reference profiles: SoftFever/OrcaSlicer `resources/profiles` @ `8ce5eb7b12c202400c16200154f881222c053c0f` (2026-11-30). BBL 02.08.00.16, Snapmaker 02.04.00.23, Elegoo 02.04.00.15. Only profile JSON *values* are used (flattened by `tools/orca-ref/resolve.mjs` into `tests/golden/ref/profiles/`). No Orca source code is copied. Orca is AGPL-3.0.
- Pinned Orca application version for parity: **not yet chosen** (Phase 2).
- `src/profiles/vendor/*.json` (4 printers): carried over from v0.2, each file records its own source repo and commit.

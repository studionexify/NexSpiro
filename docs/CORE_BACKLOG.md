# Core backlog (found outside the current phase)
- Delete `src/_removed/`, `tests/_removed/` after sign-off.
- Remove Edges-tool helpers from `state/meshTools.ts` and `engine/facesets.ts` if nothing else uses them.
- Restore the 32 skipped tests on the 4 Core printers.
- `README.md` and `NEXSPIRO_OVERVIEW.md` still describe plugins, Advanced mode and 44+ printers.
- `electron/` main process unchanged; check nothing there references removed modules at runtime (build is green).
- `scripts/e2e/collision.mjs` targets the removed Motionex collision check.
- `workflows/release.yml`, `pages.yml`: confirm they build the Core edition only.

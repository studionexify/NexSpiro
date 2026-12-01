# NexSpiro overview (for new sessions)

- A slicer for 4 printers: Bambu A1, Bambu P1S, Snapmaker U1, Elegoo Neptune 4 Max.
- React 18 + TypeScript + Vite UI, Three.js viewport, Electron shell, Zustand store.
- Slicing engine is pure TypeScript (no DOM): `src/engine/`, packaged for headless use in `packages/core-engine/`.

## Commands

- `npm run dev`: browser app.
- `npm test`: Vitest, whole suite (about 4 minutes).
- `npm run build`: `tsc --noEmit`, Electron compile, Vite build.
- `npm run slice -- <model> --printer a1|p1s|u1|n4max`: headless CLI (`tools/cli/nexspiro-slice.ts`).
- `tools/compare/compare.ts`: compares two G-code files (NexSpiro vs OrcaSlicer).

## Code map

- `src/engine/`: slicing (layers, walls, fill, support, seam, wipe tower, G-code).
- `src/profiles/`: the 4 printers (`printers.ts`, `vendor/*.json`), filaments, setting registries, resolve, changer rules.
- `src/state/`: store and actions (import, slicing, project, print job).
- `src/io/`: model import, 3MF / `.gcode.3mf`.
- `src/ui/`, `src/viewport/`: panels and 3D view.
- `src/connect/`: LAN / Klipper / Moonraker.
- `tests/`: unit, golden, parity, stability. `tests/core/core-snapshot*.json` pin the exact G-code for the 4 printers; do not regenerate them casually.

## How a slice runs

- Import mesh, build config with `resolveConfig` (printer + filament + process + overrides), call `slice()`.
- Changer type decides filament changes: AMS-style unit (Bambu), tool changer (U1), manual / single (Neptune).

## Rules

- G-code bytes for the 4 printers must not change by accident (core snapshot tests).
- `tests/reverse-verifier/mathAssertions.ts` is not edited.
- Settings status: `docs/SETTINGS_COVERAGE.md` (regenerate with `COVERAGE=1 npx vitest run tests/settings/coverage.test.ts`).

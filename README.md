# NexSpiro

A slicer for four printers. Runs as a desktop app (Electron) or in a browser.

## Printers

- Bambu Lab A1 (AMS-style changer)
- Bambu Lab P1S (AMS-style changer)
- Snapmaker U1 (4-head tool changer, Klipper)
- Elegoo Neptune 4 Max (single extruder, Klipper)

No other printers are supported.

## What it does

- Imports STL, OBJ, 3MF, AMF, STEP/IGES.
- Slices with its own engine (walls, infill, supports, seams, prime tower, tool changes).
- Writes G-code or a Bambu `.gcode.3mf`.
- Previews toolpaths, edits per-object settings, paints colours and supports.
- Sends jobs over LAN (Bambu, Klipper / Moonraker).

## Run it

```bash
npm install
npm run dev        # browser app on http://localhost:5173
npm test           # full test suite (about 4 minutes)
npm run build      # type check + production build
npm run slice -- model.stl --printer p1s --process 0.20 --out job.gcode
```

- `npm run slice -- --help` lists the CLI options (`--printer a1|p1s|u1|n4max`, `--filament`, `--set key=value`, `--threads`).
- `npm run electron:dev` starts the desktop app with hot reload.
- G-code comparison against OrcaSlicer: `tools/compare/compare.ts` (see `docs/parity/`).

## Docs

- `NEXSPIRO_OVERVIEW.md`: short map of the code.
- `docs/SETTINGS_COVERAGE.md`: which settings are implemented (generated).
- `docs/CORE_PHASE1_REPORT.md` to `CORE_PHASE5_REPORT.md`, `docs/CORE_CLEANUP.md`: what each phase changed.
- `docs/CORE_BACKLOG.md`: open work.
- `docs/PROVENANCE.md`: where the printer profiles come from.
- `docs/TOOLCHANGERS.md`: tool changer behaviour.
- `docs/FIRST_PRINT_CHECKLIST.md`: before the first real print.
- `docs/STABILITY_REPORT.md`, `docs/REVERSE_VERIFICATION_REPORT.md`: test evidence.

## Licence

See `LICENSE`.

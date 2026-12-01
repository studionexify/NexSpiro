# First-print checklist (Core v0.3)

Status: **prepared, not executed.** No physical printer is reachable from the build environment, so nothing below is verified on a machine.

## Job files
- Generate with the headless CLI (one file per printer):
  - `npm run slice -- part.stl --printer a1 --process 0.20 --out a1.gcode.3mf`
  - `npm run slice -- part.stl --printer p1s --process 0.20 --out p1s.gcode.3mf`
  - `npm run slice -- part.stl --printer u1 --process 0.20 --out u1.gcode`
  - `npm run slice -- part.stl --printer n4max --process 0.20 --out n4max.gcode`
- Reference parts: calibration cube 20 mm, bridge/overhang test, tall tower 8×140 mm, vase. Use the same STL on all four machines.

## Before every print (all printers)
- [ ] Open the G-code; check the header names the right printer, nozzle (0.4) and plate type.
- [ ] Confirm bed and nozzle temperature in the first 30 lines match the filament (PLA: ~55 °C / ~220 °C).
- [ ] Confirm first-layer Z, no move outside the bed, no `NaN` anywhere (`grep -c NaN job.gcode` = 0).
- [ ] Stay at the printer for the first layer. Hand on power/stop.
- [ ] Record: first-layer quality, dimensional error of the cube (X/Y/Z), bridge sag, tower wobble, seam position, time vs estimate, grams vs estimate.

## Per-printer
- **Bambu A1 / P1S**: send the `.gcode.3mf` from the SD card (or Bambu Studio/Handy). Verify the start G-code runs its own bed levelling and flow calibration and that the plate type matches. P1S: confirm the filament preset (the reference profile was the P1P variant, see CORE_PHASE3_REPORT.md).
- **Snapmaker U1**: single-colour part first, on tool 0; then the 2-colour part. Verify tool-change position, wipe/prime and the nozzle-offset calibration (NEEDS MACHINE CHECK).
- **Elegoo Neptune 4 Max**: Klipper. Confirm bed size (420 vs 426 mm, still open), `START_PRINT` macro arguments, and that exclude-object is accepted. Run a first-layer test before the cube.

## Stop conditions
- Under-extrusion, grinding, nozzle collision, layer shift, any move that leaves the bed, a wrong temperature: stop, keep the G-code, and note the line number.

## Sign-off
| Printer | Part | Result | Time est/actual | Grams est/actual | Notes |
|---|---|---|---|---|---|
| A1 | | | | | |
| P1S | | | | | |
| U1 | | | | | |
| N4 Max | | | | | |

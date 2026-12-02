# NEEDS MACHINE CHECK (Phase 3)

Values I could not verify from Orca's vendor profiles alone. Each needs a physical check or an Orca reference G-code. Source rows: docs/PRINTER_MATRIX.md.

| # | printer | item | NexSpiro | Orca profile | what to check |
|---|---|---|---|---|---|
| 1 | Snapmaker U1 | bed origin | (0, 0), 270×270 | printable_area (0.5,1)–(270.5,271) | whether X/Y 270.5 / 271 are reachable. If yes, our bounds clip 0.5/1 mm of travel; if no, Orca's area is the safe one. |
| 2 | Snapmaker U1 | printable_height | 270 | 270.05 | whether Z 270.05 is reachable (0.05 mm). Low impact. |
| 3 | Bambu P1S | extruder_offset | not modelled | 0x2 | Orca applies a 2 mm Y offset in G-code coordinates? Needs Orca CLI reference G-code (Phase 0 gate item). First-layer position on a printed square will show it. |
| 4 | Elegoo Neptune 4 Max | extruder_offset | not modelled | -1.5x2 | same as #3: print a 100 mm square on the bed and measure its position against the plate. |
| 5 | Bambu A1 / P1S | start / end / filament-change G-code | Bambu Studio @355d71e | empty in Orca's flattened profile (Orca uses its own BBL start template) | choose the source. Both print; they differ in purge/wipe sequences and AMS handling. Do one print on each with each. |
| 6 | Snapmaker U1 | start / end / change G-code | Snapmaker profiles @1e201f6 (6399 / 460 / 1603 chars) | Orca @8ce5eb7 (5406 / 903 / 1418 chars) | Orca's U1 profile is newer (2026-01-28 start-macro date). Compare in a dry run; the end macro differs (903 vs 460 chars). |
| 7 | Snapmaker U1 | tower-interface, pre-heat, side-scrape keys | not exposed | present in Orca's U1 profile | these change tool-change behaviour. Not applied by NexSpiro (Phase 4 multi-material). The U1 print will not match Orca's purge/wipe until they are. |
| 8 | all | Orca release to align to | pinned `8ce5eb7` (dev, after v2.5.3) | latest tag seen: v2.5.3 | the Orca you install gives defaults for keys the profiles omit. Tell me the version you run so I pin to it. |
| 9 | Elegoo Neptune 4 Max | bed 426×426 | 426 | 426 (spec said ~420) | consistent with Orca; confirm the usable travel on the machine. |

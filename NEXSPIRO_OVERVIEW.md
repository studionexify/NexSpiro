# NexSpiro — Overview (context file for new sessions)

**What it is:** a 3D-printing slicer + design suite (v0.2.x) for Bambu Lab, Creality, Elegoo, Prusa and more. Runs as an **Electron desktop app** (Win/macOS/Linux) or in **any browser** (same bundle, GitHub Pages). The slicing engine is **custom pure TypeScript** (no LibSlic3r/WASM) running in Web Workers. Output aims at OrcaSlicer/Bambu Studio parity (`docs/ORCA_BAMBU_PARITY.md`, `docs/parity/`).

## Tech stack
- React 18 + TypeScript 5.6 + Vite 5 · Three.js 0.170 (`three-mesh-bvh`, `three-bvh-csg`, `three-gpu-pathtracer`)
- State: Zustand single store `src/state/store.ts` (+ side stores `advanced.ts`, `devices.ts`, `measure.ts`)
- Geometry: `clipper-lib` (2D), `manifold-3d` (solids), `opentype.js` (text), `occt-import-js` (STEP/IGES), `bwip-js` (barcodes)
- Styling: plain global CSS with `--ns-*` tokens, light/dark themes. Tests: Vitest (~90 files). CI: `ci.yml` (test+build), `pages.yml` (web), `release.yml` (installers)

## Commands
```bash
npm run dev            # web app :5173
npm run electron:dev   # desktop, hot reload
npm test               # vitest (slices every printer profile)
npm run build          # tsc + vite → dist/
npm run electron:build # installers → release/
```

## Pipeline
Import → weld to `IndexedMesh` (`engine/mesh.ts`) → `SceneObject` in store → `sliceNow()` (`state/slicing.ts`) builds meshes + resolved config → worker (`engine/worker.ts`) → `slicer.ts`: `slice.ts` (mesh→layer loops) → `walls.ts`/`arachne.ts` → `fill.ts`/`patterns.ts`/`lightning.ts` → `support.ts` → `seam.ts` → `order.ts`/`travel.ts` → `wipeTower.ts` → `gcode.ts` (emit + stats) → preview (`viewport/toolpaths.ts`). Advanced mode uses `engine/advanced/classic/slicer.ts`.

## Code map
| Path | Role |
|---|---|
| `src/engine/` | Slicer core (slice, walls, Arachne, infill, support, seam, travel, wipe tower, arcs G2/G3, G-code, placeholder templating, mesh repair/boolean/edit, nesting) |
| `src/engine/advanced/` | Physics Core (SDF, FEA, stress, warp, streamlines, harmonic, Morse–Smale, etc.) + `modules/` |
| `src/io/` | STL, OBJ, 3MF, AMF, CAD (STEP/IGES), `.gcode.3mf` writer, MD5 |
| `src/profiles/` | Printers (`printers.ts` + 44+ `vendor/*.json`), filaments, process settings schema, resolve, user presets, flush, tool changers, AMS sync |
| `src/state/` | Store + actions (import, project save/load, slicing, calibration, devices, print job, tools, ops) |
| `src/viewport/` | Three.js scene, plate, toolpath renderer, thumbnails, thread view |
| `src/ui/` | React UI: `shell/` (menu, rail, outliner, command palette), `inspector/`, `studio/` (shared studio shell), `advanced/`, dialogs |
| `src/connect/` | Printer clients (HTTP Moonraker/OctoPrint/PrusaLink, Web Serial) |
| `src/plugins/` | Optional plugins, `registry.ts` lists them; core only guards via `s.plugins.includes(...)` |
| `src/renex/` | Renex photoreal render studio |
| `electron/src/` | Main process, LAN (MQTT/TLS, FTPS), discovery, devices, updates |
| `tests/` | Unit/parity/stress/perf tests; `reverse-verifier/` (G-code math assertions — **never weaken**) |
| `.claude/agents/` | `haiku-scout-runner` (scans, tests, build fixes), `sonnet-math-surgeon` (geometry/extrusion math) |

## Workspaces (tabs)
`home` · `prepare` (arrange/edit) · `preview` (sliced toolpaths) · `motion` (Motionex) · `device` (printers) · `project` (3MF metadata) · `calibration`

## Core features
- **Import:** STL, OBJ, 3MF (multi-object), AMF, STEP/IGES; drag-and-drop
- **Prepare:** printer-sized plate, move/rotate/scale gizmos + numeric panels, lay on face, auto-orient, auto-arrange, fill bed, duplicate, mirror, split, undo/redo, overhang highlight, out-of-bounds warning, context menus, multi-plate
- **Printers:** 44+ profiles (Bambu A1/A1 mini/P1P/P1S/X1C/X1E/H2D single, Creality K1/K2/Ender-3 V3/Hi, Elegoo Neptune/Centauri, Prusa MK3S+/MK4S/MINI+/CORE One/XL, Anycubic, Voron, Qidi, Sovol, Artillery, Snapmaker U1, generic). Editable G-code/retraction
- **Filaments:** PLA, PLA Matte, PETG, ABS, ASA, TPU; per-plate bed temps, cooling, max volumetric speed
- **Process:** 0.08–0.28 mm presets; Quality/Strength/Speed/Support/Others tabs; modified values amber + reset; search (Ctrl+F)
- **Engine:** perimeters, Arachne variable walls, region classification, infill (grid, gyroid, rectilinear, aligned, triangles, concentric, lightning), monotonic tops, ironing, bridges, skirt/brim/brim ears, spiral vase, fuzzy skin, seams, cooling, volumetric limit, retraction/Z-hop, arc fitting, object labels (`EXCLUDE_OBJECT`, `M486`)
- **Multi-material:** 16 slots, per-object filament, colour painting, AMS sequence (`M620/T/M621`) or `M600`, prime tower, flush matrix, tool changers (XL, U1, IDEX, Klipper) with standby/preheat
- **Painting:** support enforce/block, seam enforce/block, colour
- **Supports:** normal + tree, auto/manual, support filament
- **Parts/modifiers:** negative volumes, infill modifiers, support enforcer/blocker volumes
- **Per-object overrides**, **variable layer height** (adaptive + smoothing), **layer actions** (pause, filament change, custom G-code)
- **Preview:** GPU-instanced toolpaths; colour by feature/filament/speed/height/width/flow/layer time/fan/temp; layer + move sliders; time/filament/cost
- **Devices:** Bambu LAN (MQTT/TLS, FTPS upload, camera, AMS, HMS — desktop only), Klipper/Moonraker, OctoPrint/PrusaLink, USB serial (Marlin); live temps, job control, jog, console, files
- **Print:** slice → `.gcode.3mf` (thumbnail, MD5, AMS mapping) or G-code → upload → start
- **Project:** save/open `.3mf` (scene, settings, paint, parts, plates, metadata, BOM)
- **Calibration:** temp tower, pressure advance, flow, max volumetric speed, retraction — saved per filament slot
- **Mesh tools:** one-click *Fix model* repair (`engine/repair.ts`), *Make smooth* faceted→smooth surface (`exactify.ts`), fill-bed nesting (`nest.ts`)
- **Colour mixing:** virtual filaments by layer alternation for tool changers (Snapmaker U1; `profiles/mixing.ts`)
- **Interlocking:** beam interlock where two materials touch (`engine/interlock.ts`)
- **Filament sequence:** per-layer filament order, Auto/Custom (Bambu "Other layers filament sequence")
- **Filament holders:** what's loaded per machine (AMS trays, heads, spools) mirrored into project slots; prompts when it changes
- **Plugin steps:** plate objects remember the plugin that made them + plugins applied after; reopen in its Studio and send back in place (`state/steps.ts`, `plugins/stepEdit.ts`); prompts when printer/nozzle changes under designs (`state/machineSync.ts`)
- **UI extras:** Ctrl+K command palette, touch modifier switches (Add/Erase), Live 3D switch (unmounts WebGL previews), phone/tablet layouts, light/dark, crash-safe error screen
- **Updates:** offline Help → *Update from file…* (Windows zip/Setup.exe, version + signature check)

## Core tools (toolbar)
| Tool | Does |
|---|---|
| Select / Move / Rotate / Scale | Pick and transform objects/parts |
| Lay on face | Click a face to put it on the bed |
| Paint support / seam / colour | Brush enforce/block or filament per triangle |
| Variable layer height | Adaptive layer profile editor |
| Cut | Tilted plane cut, capped; dovetail/connectors |
| Text | Text as object, emboss or engrave |
| Measure | Distances/angles on the model |
| Boolean | Union / difference / intersection |
| Brim ears | Click-placed brim discs at corners |
| Edges (G) | Chamfer, fillet, smooth body on picked crease runs |
| Advanced paint | Paint zones for the Physics Core |

## Advanced mode (NexSpiro Physics Core)
- **BASIC | ADVANCED** switch (top centre). Basic output stays byte-identical.
- Pick an **Intent Card**: Structural Armor, Seamless Aesthetic, Optical/Caustic Lamp, Acoustic Damping, 4D Flat-Morph.
- Engine analyses each part (SDF, curvature, thickness, topology) → **Zone Inspector** (domes, necks, bosses, cores, stress, Morse–Smale branches).
- **15 tools → 35 technologies:** smooth curved surfaces, curved layers, hide seams, continuous spiral, even inner walls, gloss control, strength infill, layer bonding, stiffness targeting, warp compensation, multi-material interlock, vibration-damping infill, motion compensation, foaming filament control, special modes (wire truss, casting shell, heat-morph sheet, caustic lens).
- Each tech reports *applied / adapted (reason) / unavailable* per machine. Node graph for power users. Docs: `docs/advanced/ENGINE.md`.

## Plugins (`src/plugins/`, opened from the left rail)
| Plugin | What it does |
|---|---|
| **Motionex** | Wall patterns (waves, loops, dots, textures) placed by click/paint/lasso/box/height band/object/plate; Motion Studio editor; collision check; **Weave** (jacquard picture via AMS per-layer swaps or relief), **Velocity paint** (picture as speed/sheen), **Lace** (openwork holes, support-free). Thick-thread preview + drool check. Docs `docs/motionex/` |
| **Patternex** | SVG/built-in patterns projected onto the surface; filament per colour region (AMS or manual swap), purge control, relief/effects, pre-export report. Docs `docs/patternex/` |
| **Hanex** | Support-free flat/rising (≤~97°) overhangs using wave toolpaths (Fast Marching distance field → iso-contour arcs). Docs `docs/hanex/` |
| **Bulnex** | Bulk production: N print cycles in one G-code, cool → push parts off bed → reheat; camera monitor with ntfy phone alerts (tuned for A1) |
| **Plantex** | Vase/planter designer: profile, cross-sections, twist, texture layers (emboss/deboss/cut), drain holes, saucers |
| **Lumonex** | Parametric lamp designer (7 lamp types, 23 silhouettes, 26 patterns, 20 joints, bulb holders, cable/switch cut-outs); auto-splits to printer size; Lumonex Studio; transfer to plates |
| **Clickex** | Fidget clickers around an MX switch from image/SVG/icons/text/name keys/3D model; fit report, inlays, keychain. Docs `docs/clickex/` |
| **Flenex** | Print-in-place flexi creatures (46 presets or imported model) with ball/hinge/swivel/chain joints, painting, coloured 3MF. Docs `docs/flenex/` |
| **Renex** | Photoreal GPU path-traced render studio (opened from Plantex/Lumonex): scenes, plants, materials, print-surface realism, export with disclosure metadata |

## Key rules / conventions
- Add a printer: append to `PRINTERS` in `src/profiles/printers.ts` (or a `vendor/*.json`); everything else picks it up.
- Plugins stay optional: core must compile without them (`PluginTool` ids, `plugin:<name>`).
- Extrusion must conserve volume using true 3D segment length; never widen `tests/reverse-verifier/mathAssertions.ts`.
- Not covered yet: H2D dual-nozzle, Creality CFS / Anycubic ACE multi-colour, X1/H2 camera (RTSPS).

## Further docs
`README.md` (full feature list) · `NEXSPIRO_CORE_SPECS.md` (core architecture) · `AUDIT_*.md`, `PRODUCTION_AUDIT_REPORT.md` · `docs/UPDATES.md` (Windows install/update) · `docs/TOOLCHANGERS.md` · `docs/edges/EDGES.md`

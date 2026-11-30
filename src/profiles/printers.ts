// Printer (machine) profiles. Add printers by appending to PRINTERS — the rest of the app is data-driven.
import type { Config } from './settings';

export type GcodeFlavor = 'marlin' | 'klipper' | 'bbl';
import type { ConnectionKind } from '../connect/types';
export type { ConnectionKind };
import vendorA1 from './vendor/bbl-a1.json';
import vendorP1S from './vendor/bbl-p1s.json';
import vendorU1 from './vendor/snapmaker-u1.json';
import vendorN4Max from './vendor/elegoo-neptune4max.json';

export type PlateType = 'cool_plate' | 'engineering_plate' | 'high_temp_plate' | 'textured_pei_plate' | 'supertack_plate' | 'textured_cool_plate';

export interface PrinterProfile {
  id: string;
  vendor: string;
  model: string;
  nozzle: number;
  bed: { x: number; y: number; z: number };
  /** Bed areas the nozzle cannot print on (e.g. wiper/cutter zones), polygons in mm. */
  excludedAreas?: [number, number][][];
  plates: { type: PlateType; label: string }[];
  flavor: GcodeFlavor;
  connections: ConnectionKind[];
  /** printer_model_id written into .gcode.3mf slice info (A1/P1/X1/H2 printers). */
  printerModelId?: string;
  /** Camera of A1/P1/X1/H2 printers: TLS JPEG stream (A1/P1) or RTSPS (X1/H2). */
  cameraMode?: 'jpeg' | 'rtsp';
  /** Short note shown in the printer picker (firmware quirks, what to check). */
  note?: string;
  machine: Config; // printer-level settings (retraction, limits, g-code macros)
  processOverrides: Config; // speed/accel defaults tuned for this machine
}

const BBL_PLATES: PrinterProfile['plates'] = [
  { type: 'cool_plate', label: 'Cool Plate' },
  { type: 'supertack_plate', label: 'Cool Plate SuperTack' },
  { type: 'textured_cool_plate', label: 'Textured Cool Plate' },
  { type: 'engineering_plate', label: 'Engineering Plate' },
  { type: 'high_temp_plate', label: 'Smooth PEI / High Temp Plate' },
  { type: 'textured_pei_plate', label: 'Textured PEI Plate' },
];
const PEI_PLATES: PrinterProfile['plates'] = [
  { type: 'textured_pei_plate', label: 'Textured PEI Spring Steel' },
  { type: 'high_temp_plate', label: 'Smooth PEI Spring Steel' },
];

const bblStart = (name: string, purgeY: number, purgeX0: number) => `;===== NexSpiro start G-code: ${name} =====
M104 S0 ; keep hotend cold while homing
M140 S[bed_temperature_initial_layer] ; start heating bed
G90
M83 ; relative extrusion
G28 ; home all axes
M190 S[bed_temperature_initial_layer] ; wait for bed
G29 ; auto bed levelling
M104 S[nozzle_temperature_initial_layer]
G1 X${purgeX0} Y${purgeY} Z5 F18000
M109 S[nozzle_temperature_initial_layer] ; wait for hotend
G1 Z0.3 F1200
G1 X${purgeX0 + 80} E12 F1500 ; purge line
G1 X${purgeX0 + 110} E2 F3000
G1 Z1 F1200
;===== end of start G-code =====`;

const bblChange = (chuteX: number, chuteY: number) => `; ===== NexSpiro filament change [previous_extruder] -> [next_extruder] =====
M620 S[next_extruder]A
M204 S9000
G1 Z[toolchange_z] F1200
G1 X${chuteX} Y${chuteY - 20} F21000
G1 Y${chuteY} F3000 ; over the purge chute
M400
M106 P1 S0 ; part fan off while flushing
M104 S[new_filament_temp]
T[next_extruder] ; AMS: cut, unload, load
M400
G92 E0
M109 S[new_filament_temp]
G1 E[flush_length] F240 ; flush the previous colour
M400
G1 E-0.8 F1800
G1 X${chuteX + 20} F15000 ; wipe
G1 X${chuteX} F15000
G1 X${chuteX + 20} F15000
M621 S[next_extruder]A
; ===== end filament change =====`;

const bblEnd = `;===== NexSpiro end G-code =====
G1 E-0.8 F1800 ; retract
G91
G1 Z2 F900 ; lift
G90
G1 X128 Y250 F18000 ; present the print
M140 S0 ; bed off
M104 S0 ; hotend off
M106 S0 ; part fan off
M84 ; motors off`;

const baseMachine = (o: Config): Config => ({
  retraction_length: 0.8,
  retraction_speed: 30,
  deretraction_speed: 30,
  z_hop: 0.4,
  retraction_minimum_travel: 1,
  max_speed_xy: 500,
  max_speed_z: 20,
  max_acceleration: 20000,
  layer_change_gcode: '',
  change_filament_gcode: `; ===== filament change [previous_extruder] -> [next_extruder] =====
G1 Z[toolchange_z] F1200
M600 ; swap to filament [next_extruder], then resume
; ===== end filament change =====`,
  machine_pause_gcode: 'M601',
  filament_change_time: 0,
  has_ams: false,
  ...o,
});


/** Timelapse snapshot (A1/P1/X1/H2): the printer only records when the job enabled timelapse. */
const BBL_TIMELAPSE = `; SKIPPABLE_START
; SKIPTYPE: timelapse
M622.1 S1 ; for prev firmware, default turned on
M1002 judge_flag timelapse_record_flag
M622 J1
 M971 S11 C10 O0
M623
; SKIPPABLE_END`;

/** A1/P1/X1/H2 machine values on top of the base machine (Z hop, wipe, timelapse, extruder clearance). */
const bblMachine = (o: Config, gantry: 'corexy' | 'bedslinger' = 'corexy'): Config => baseMachine({
  z_hop_types: 'auto', retract_when_changing_layer: true, wipe: true, wipe_distance: 2, retract_length_toolchange: 2,
  time_lapse_gcode: BBL_TIMELAPSE, min_layer_height: 0.08, max_layer_height: 0.28,
  ...(gantry === 'corexy'
    ? { extruder_clearance_max_radius: 68, extruder_clearance_height_to_rod: 36, extruder_clearance_height_to_lid: 90, auxiliary_fan: true }
    : { extruder_clearance_max_radius: 76, extruder_clearance_height_to_rod: 25, extruder_clearance_height_to_lid: 250, auxiliary_fan: false }),
  ...o,
});

export const PRINTERS: PrinterProfile[] = [
  {
    id: 'bbl-a1', printerModelId: 'N2S', cameraMode: 'jpeg', vendor: 'Bambu Lab', model: 'A1', nozzle: 0.4, bed: { x: 256, y: 256, z: 256 },
    plates: BBL_PLATES, flavor: 'bbl', connections: ['bbl_lan'],
    machine: bblMachine({ machine_start_gcode: bblStart('Bambu Lab A1', -0.5, 20), machine_end_gcode: bblEnd, max_acceleration: 12000, change_filament_gcode: bblChange(-38, 245), machine_pause_gcode: 'M400 U1', filament_change_time: 60, has_ams: true, default_wipe_tower_pos: '0.0x1.0' }, 'bedslinger'),
    processOverrides: { travel_speed: 700, default_acceleration: 10000, outer_wall_acceleration: 5000 },
  },
  {
    id: 'bbl-p1s', printerModelId: 'C12', cameraMode: 'jpeg', vendor: 'Bambu Lab', model: 'P1S', nozzle: 0.4, bed: { x: 256, y: 256, z: 256 },
    excludedAreas: [[[0, 0], [18, 0], [18, 28], [0, 28]]],
    plates: BBL_PLATES, flavor: 'bbl', connections: ['bbl_lan'],
    machine: bblMachine({ machine_start_gcode: bblStart('Bambu Lab P1S', 0.5, 20), machine_end_gcode: bblEnd, change_filament_gcode: bblChange(70, 265), machine_pause_gcode: 'M400 U1', filament_change_time: 95, has_ams: true, default_wipe_tower_pos: '0.644x0.977' }),
    processOverrides: {},
  },
  {
    id: 'elegoo-neptune4max', vendor: 'Elegoo', model: 'Neptune 4 Max', nozzle: 0.4, bed: { x: 420, y: 420, z: 480 },
    plates: PEI_PLATES, flavor: 'klipper', connections: ['moonraker'],
    machine: baseMachine({
      machine_start_gcode: `;===== NexSpiro start G-code: Elegoo Neptune 4 Max =====
G90
M83
M140 S[bed_temperature_initial_layer]
M104 S140 ; preheat nozzle below ooze temperature
G28 ; home all axes
M190 S[bed_temperature_initial_layer]
M109 S[nozzle_temperature_initial_layer]
G1 X5 Y10 Z0.3 F6000
G1 Y200 E15 F1500 ; purge line
G1 X5.4 F6000
G1 Y10 E10 F1500
G1 Z1 F600`,
      machine_end_gcode: `G1 E-1 F2400
G91
G1 Z5 F600
G90
G1 X10 Y400 F6000
M104 S0
M140 S0
M106 S0
M84`,
      retraction_length: 0.8, retraction_speed: 40, deretraction_speed: 40, z_hop: 0.2,
      max_acceleration: 5000,
      machine_pause_gcode: 'PAUSE',
    }),
    processOverrides: {
      outer_wall_speed: 150, inner_wall_speed: 200, sparse_infill_speed: 250, internal_solid_infill_speed: 200, top_surface_speed: 150,
      travel_speed: 400, default_acceleration: 5000, outer_wall_acceleration: 3000, top_surface_acceleration: 3000, travel_acceleration: 5000,
    },
  },
];


// ---------------------------------------------------------------- full catalogue (Phase 4)
const marlinStart = (name: string, purgeX = 5, purgeY0 = 20, purgeLen = 180, mesh = 'G29 ; auto bed levelling') => `;===== NexSpiro start G-code: ${name} =====
G90
M83
M140 S[bed_temperature_initial_layer]
M104 S150 ; preheat below ooze temperature
G28 ; home all axes
M190 S[bed_temperature_initial_layer]
${mesh}
M109 S[nozzle_temperature_initial_layer]
G1 Z2 F1500
G1 X${purgeX} Y${purgeY0} Z0.3 F6000
G1 Y${purgeY0 + purgeLen} E15 F1500 ; purge line
G1 X${purgeX + 0.4} F6000
G1 Y${purgeY0} E12 F1500
G1 Z1 F600`;
const marlinEnd = (x: number, y: number) => `G1 E-1 F2400
G91
G1 Z5 F600
G90
G1 X${x} Y${y} F6000 ; present the print
M104 S0
M140 S0
M106 S0
M84`;
const klipperStart = (name: string, macro: string) => `;===== NexSpiro start G-code: ${name} =====
M140 S[bed_temperature_initial_layer]
M104 S[nozzle_temperature_initial_layer]
${macro}
M190 S[bed_temperature_initial_layer]
M109 S[nozzle_temperature_initial_layer]
G90
M83`;

interface Spec {
  id: string; vendor: string; model: string; bed: [number, number, number]; flavor: GcodeFlavor;
  connections: ConnectionKind[]; accel: number; speed: 'slow' | 'medium' | 'fast'; start: string; end: string;
  retract?: number; pause?: string; note?: string; plates?: PrinterProfile['plates'];
}
const SPEEDS = {
  slow: { outer_wall_speed: 60, inner_wall_speed: 90, sparse_infill_speed: 120, internal_solid_infill_speed: 100, top_surface_speed: 60, travel_speed: 180, default_acceleration: 1000, outer_wall_acceleration: 800, top_surface_acceleration: 800, travel_acceleration: 1500, initial_layer_speed: 25, initial_layer_infill_speed: 40, initial_layer_acceleration: 500 },
  medium: { outer_wall_speed: 120, inner_wall_speed: 180, sparse_infill_speed: 220, internal_solid_infill_speed: 180, top_surface_speed: 120, travel_speed: 300, default_acceleration: 4000, outer_wall_acceleration: 2500, top_surface_acceleration: 2500, travel_acceleration: 5000, initial_layer_speed: 40 },
  fast: { outer_wall_speed: 200, inner_wall_speed: 300, sparse_infill_speed: 270, internal_solid_infill_speed: 250, top_surface_speed: 200, travel_speed: 500, default_acceleration: 8000, outer_wall_acceleration: 5000, top_surface_acceleration: 5000, travel_acceleration: 12000, initial_layer_speed: 50 },
};
const make = (p: Spec): PrinterProfile => ({
  id: p.id, vendor: p.vendor, model: p.model, nozzle: 0.4, bed: { x: p.bed[0], y: p.bed[1], z: p.bed[2] },
  plates: p.plates ?? PEI_PLATES, flavor: p.flavor, connections: p.connections, note: p.note,
  machine: baseMachine({
    machine_start_gcode: p.start, machine_end_gcode: p.end, max_acceleration: p.accel,
    retraction_length: p.retract ?? (p.flavor === 'marlin' ? 1 : 0.8), retraction_speed: 40, deretraction_speed: 40, z_hop: 0.2,
    machine_pause_gcode: p.pause ?? (p.flavor === 'klipper' ? 'PAUSE' : 'M601'),
  }),
  processOverrides: { ...SPEEDS[p.speed], default_acceleration: Math.min(SPEEDS[p.speed].default_acceleration, p.accel) },
});
const K = (id: string, vendor: string, model: string, bed: [number, number, number], macro: string, speed: Spec['speed'], accel: number, extra: Partial<Spec> = {}) =>
  make({ id, vendor, model, bed, flavor: 'klipper', connections: ['moonraker'], accel, speed, start: klipperStart(`${vendor} ${model}`, macro), end: extra.end ?? 'END_PRINT', ...extra });
const M = (id: string, vendor: string, model: string, bed: [number, number, number], speed: Spec['speed'], accel: number, extra: Partial<Spec> = {}) =>
  make({ id, vendor, model, bed, flavor: 'marlin', connections: ['serial', 'octoprint'], accel, speed, start: marlinStart(`${vendor} ${model}`), end: marlinEnd(10, bed[1] - 10), ...extra });

/** G-code for a head swap: heat the next head if it isn't yet, pick it up (the firmware applies its offsets), wait for it. */
const TOOL_CHANGE = `; ===== NexSpiro tool change T[previous_extruder] -> T[next_extruder] =====
M104 T[next_extruder] S[new_filament_temp] ; next head to print temperature (preheated already when there was time)
T[next_extruder] ; park the head in use, pick up the next one
M109 T[next_extruder] S[new_filament_temp]
G92 E0
; ===== end tool change =====`;

/** A printer with one nozzle per filament: head swaps instead of filament swaps. */
const toolchanger = (p: PrinterProfile, heads: number, swapSeconds: number, extra: Record<string, unknown> = {}): PrinterProfile => ({
  ...p,
  machine: {
    ...p.machine, changer_type: 'toolchanger', toolhead_count: heads, has_ams: false, change_filament_gcode: TOOL_CHANGE, filament_change_time: swapSeconds,
    retract_restart_extra_toolchange: 0.1,
    tool_prime_volume: 3, ooze_prevention: true, standby_temperature_delta: -40, tool_preheat_time: 30, preheat_delta_temperature: 0,
    ...extra,
  },
});

/** Filament change on a unit without a purge chute (MMU3, ERCF / Happy Hare, BoxTurtle / AFC): the swap happens over the
 *  prime tower, which then takes the flush ([flush_length] is 0 while the tower is printed). */
const TOWER_UNIT_CHANGE = (unit: string) => `; ===== NexSpiro filament change [previous_extruder] -> [next_extruder] =====
G1 Z[toolchange_z] F1200
G1 X[wipe_tower_x] Y[wipe_tower_y] F9000 ; over the prime tower, so any ooze lands there
M104 S[new_filament_temp]
T[next_extruder] ; ${unit}: unload, select, load to the nozzle
M109 S[new_filament_temp]
G92 E0
G1 E[flush_length] F240 ; flush here only without a prime tower
; ===== end filament change =====`;

/** Filament change on a unit with a purge chute (Creality CFS, Anycubic ACE Pro): the firmware's T command cuts,
 *  unloads, loads and parks over the chute; the flush is pushed out there. */
const CHUTE_UNIT_CHANGE = (unit: string) => `; ===== NexSpiro filament change [previous_extruder] -> [next_extruder] =====
G1 Z[toolchange_z] F1200
M104 S[new_filament_temp]
T[next_extruder] ; ${unit}: cut, unload, load, park over the purge chute
M109 S[new_filament_temp]
G92 E0
G1 E[flush_length] F300 ; flush the previous colour into the chute
G1 E-0.8 F1800
; ===== end filament change =====`;

const VERIFY = (slicer: string) => ` Check the start and change G-code against ${slicer} before the first print.`;

/** A single-nozzle printer with a filament unit: a filament swap (and a flush) on every colour change. */
const filamentUnit = (p: PrinterProfile, u: { id: string; model: string; unit: string; slots: number; seconds: number; purge: 'chute' | 'tower'; note: string }): PrinterProfile => ({
  ...p, id: u.id, model: u.model, note: u.note,
  machine: {
    ...p.machine, changer_type: 'ams', has_ams: false, purge_target: u.purge, filament_slots: u.slots, filament_change_time: u.seconds,
    change_filament_gcode: u.purge === 'tower' ? TOWER_UNIT_CHANGE(u.unit) : CHUTE_UNIT_CHANGE(u.unit),
  },
});

PRINTERS.push(
  toolchanger(K('snapmaker-u1', 'Snapmaker', 'U1', [270, 270, 270], 'PRINT_START BED=[bed_temperature_initial_layer] HOTEND=[nozzle_temperature_initial_layer]', 'fast', 10000, { end: 'PRINT_END', connections: ['moonraker'],
    note: 'Four-head tool changer: each colour on its own head, swapped in seconds with no purge. Heads waiting for their turn sit at standby, are preheated before their pick-up and switch off after their last use. Send over LAN with a Klipper / Moonraker connection (the printer\'s IP, port 7125); in the Print dialog, map each filament to the head it is loaded on. Check the start macro against Snapmaker\'s own profile before the first print.' }), 4, 6, { standby_temperature_delta: -150, tool_preheat_time: 30, preheat_delta_temperature: 0 }),
);

// ---------------------------------------------------------------- the makers' own profiles, verbatim
// Start, end, filament change, layer change and time lapse G-code are the printer makers' own templates, unchanged
// (src/profiles/vendor/*.json, with the slicer repository and commit they come from), run by placeholder.ts with
// the variables those slicers give them. The machine values below are taken from the same profiles.
const VENDOR: Record<string, { tpl: VendorProfile; machine: Config; process?: Config; bed?: Partial<PrinterProfile['bed']> }> = {
  'bbl-a1': { tpl: vendorA1 as VendorProfile, machine: {
    retract_before_wipe: 0, retract_lift_below: 255, max_speed_z: 30, max_acceleration: 12000,
    extruder_clearance_max_radius: 73, extruder_clearance_height_to_rod: 25, extruder_clearance_height_to_lid: 256,
  } },
  'bbl-p1s': { tpl: vendorP1S as VendorProfile, bed: { z: 250 }, machine: {
    retract_before_wipe: 0, retract_lift_below: 249, max_speed_z: 20, max_acceleration: 20000,
    extruder_clearance_max_radius: 68, extruder_clearance_height_to_rod: 34, extruder_clearance_height_to_lid: 90,
  } },
  'snapmaker-u1': { tpl: vendorU1 as VendorProfile, machine: {
    retraction_length: 1.5, retraction_speed: 30, deretraction_speed: 30, z_hop: 0.4, z_hop_types: 'auto', wipe: true, wipe_distance: 2,
    retract_before_wipe: 0, retract_length_toolchange: 10, retract_restart_extra_toolchange: 0, retract_when_changing_layer: true,
    retract_lift_below: 269, retraction_minimum_travel: 1, max_layer_height: 0.32, max_speed_z: 20, max_acceleration: 20000,
    extruder_clearance_max_radius: 72.5, extruder_clearance_height_to_rod: 27.5, extruder_clearance_height_to_lid: 140,
    auxiliary_fan: true, filament_change_time: 5, chamber_cooling_mode: 1,
  }, process: { prime_tower_width: 30, prime_tower_brim_width: 5, prime_volume: 45 } },
  'elegoo-neptune4max': { tpl: vendorN4Max as VendorProfile, bed: { x: 426, y: 426, z: 480 }, machine: {
    retraction_length: 0.8, retraction_speed: 60, deretraction_speed: 30, z_hop: 0.4, z_hop_types: 'auto', wipe: true, wipe_distance: 1.2,
    retract_before_wipe: 0, retract_length_toolchange: 2, retract_restart_extra_toolchange: 0, retraction_minimum_travel: 0.8,
    retract_when_changing_layer: true, retract_lift_below: 479, max_speed_z: 20, max_acceleration: 5000,
    extruder_clearance_max_radius: 47, extruder_clearance_height_to_rod: 34, extruder_clearance_height_to_lid: 34, auxiliary_fan: false,
  }, process: {
    // Elegoo's "0.20mm Standard @Elegoo N4Max 0.4 nozzle" (OrcaSlicer): values that differ from NexSpiro's defaults
    outer_wall_speed: 160, inner_wall_speed: 200, sparse_infill_speed: 200, internal_solid_infill_speed: 250, top_surface_speed: 200, travel_speed: 500,
    default_acceleration: 3000, outer_wall_acceleration: 1500, top_surface_acceleration: 2000, travel_acceleration: 3000,
    bottom_shell_layers: 4, bottom_shell_thickness: 0.8, elefant_foot_compensation: 0.1, filter_out_gap_fill: 1, print_flow_ratio: 0.97,
    sparse_infill_pattern: 'cubic', support_interface_bottom_layers: 2, enable_prime_tower: false, wipe_speed: 100,
    tree_support_branch_angle: 45, tree_support_branch_diameter: 2, tree_support_tip_diameter: 2, tree_support_wall_count: 0,
  } },
};
interface VendorProfile { vendor: string; repo: string; commit: string; profile: string; templates: Record<string, string>; head_wrap_detect_zone?: string[] | null }
for (const p of PRINTERS) {
  const v = VENDOR[p.id];
  if (!v) continue;
  if (v.bed) p.bed = { ...p.bed, ...v.bed };
  p.machine = {
    ...p.machine, ...v.machine, ...v.tpl.templates, gcode_templates: 'vendor',
    gcode_template_source: `${v.tpl.vendor}: ${v.tpl.repo}@${v.tpl.commit.slice(0, 10)} ${v.tpl.profile}`,
    head_wrap_detect_zone: (v.tpl.head_wrap_detect_zone ?? []).join(','),
  };
  if (v.process) p.processOverrides = { ...p.processOverrides, ...v.process };
}

export const printerById = (id: string) => PRINTERS.find((p) => p.id === id) ?? PRINTERS[0];
/** Display name; pass the nozzle in use (see effectiveNozzle) to show a chosen nozzle instead of the printer's own. */
export const printerName = (p: PrinterProfile, nozzle: number = p.nozzle) => `${p.vendor} ${p.model} ${nozzle} nozzle`;

/** Note for the printer picker when exact arc output (G2/G3) needs something on the firmware side; null when arcs work as shipped. */
export function arcSupportNote(p: PrinterProfile): string | null {
  if (p.flavor === 'bbl') return null;
  if (p.flavor === 'klipper') return 'Exact arcs (G2/G3) need [gcode_arcs] in printer.cfg. Without it, turn off Arc fitting; NexSpiro then writes fine segments.';
  return 'Exact arcs (G2/G3) need ARC_SUPPORT in Marlin. It is on in most builds, but some vendor firmware leaves it out. If arcs are ignored, turn off Arc fitting.';
}

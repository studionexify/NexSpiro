// Workspace-shell UI state for the redesigned layout (pins, inspector context, command palette) and
// the read-only view models the shell and inspector render (process presets, summary, command palette).
import { create } from 'zustand';
import { useStore, type Tool } from './store';
import { PROCESS_PARAMS, type ProcessTab } from '../profiles/settings';

export type InspectorContext = 'plate' | 'object';
/** Interface zoom: 'auto' fits the window, or a fixed factor. */
export type UiScale = 'auto' | 0.8 | 0.9 | 1 | 1.1;

export interface UiState {
  /** Inspector shows the selection's object view, or the plate view. Derived default: 'object' when something is selected. */
  inspectorCtx: InspectorContext;
  /** Process setting keys pinned to the top of the inspector (PROCESS_PARAMS keys). */
  pinnedParams: string[];
  /** Print settings column folded away. */
  inspectorCollapsed: boolean;
  paletteOpen: boolean;
  uiScale: UiScale;
  set: (p: Partial<UiState>) => void;
  togglePinParam: (key: string) => void;
}

const LS = 'nexspiro.ui.v1';
const prefs: Partial<UiState> = (() => { try { return JSON.parse(localStorage.getItem(LS) ?? '{}'); } catch { return {}; } })();

export const useUi = create<UiState>((set, get) => ({
  inspectorCtx: 'plate',
  pinnedParams: Array.isArray(prefs.pinnedParams) ? prefs.pinnedParams : ['wall_loops', 'sparse_infill_density', 'outer_wall_speed'],
  inspectorCollapsed: !!prefs.inspectorCollapsed,
  paletteOpen: false,
  uiScale: prefs.uiScale ?? 'auto',
  set: (p) => set(p),
  togglePinParam: (key) => { const l = get().pinnedParams; set({ pinnedParams: l.includes(key) ? l.filter((k) => k !== key) : [...l, key] }); },
}));
useUi.subscribe((s) => { try { localStorage.setItem(LS, JSON.stringify({ pinnedParams: s.pinnedParams, inspectorCollapsed: s.inspectorCollapsed, uiScale: s.uiScale })); } catch { /* storage off */ } });

/* ---------- view models (bindings) ---------- */

export interface IntentPreset {
  id: string;
  label: string;
  engine: 'basic';
  description: string;
}

/** One-click process presets (PROCESS_PRESETS id each). */
const PRESET_TARGETS: Record<string, { processPreset: string }> = { standard: { processPreset: '0.20' }, draft: { processPreset: '0.28' } };
export const INTENT_PRESETS: IntentPreset[] = [
  { id: 'standard', label: 'Standard 0.20', engine: 'basic', description: 'The everyday profile: 0.20 mm layers.' },
  { id: 'draft', label: 'Draft 0.28', engine: 'basic', description: 'Fast draft: 0.28 mm layers, fewer top and bottom layers.' },
];
/** Id of the preset the current settings match, or null when edited away from all of them. */
export function activeIntentPreset(): string | null {
  const s = useStore.getState();
  return INTENT_PRESETS.find((p) => PRESET_TARGETS[p.id].processPreset === s.presetId)?.id ?? null;
}
export function useActiveIntentPreset(): string | null {
  useStore((s) => s.presetId);
  return activeIntentPreset();
}
export function applyIntentPreset(id: string): void {
  const t = PRESET_TARGETS[id], s = useStore.getState();
  if (!t) return;
  if (s.presetId !== t.processPreset) { s.set({ presetId: t.processPreset }); s.markDirty(); }
}

export interface SliceSummary {
  status: 'empty' | 'idle' | 'slicing' | 'done' | 'error';
  progress: number;
  time?: string;
  weight?: string;
  cost?: string;
  layers?: string;
  /** Filament / tool changes, only when the print uses more than one filament. */
  changes?: string;
  /** True when a valid slice for the active plate matches the scene (Export enabled). */
  ready: boolean;
}
/** Same format as fmtTime in ui/PreviewOverlays (kept here so state code does not import UI). */
export const fmtTime = (s: number) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.round(s % 60);
  return h ? `${h}h ${m}m` : m ? `${m}m ${sec}s` : `${sec}s`;
};
/** Plain (non-hook) summary, exported for tests. */
export function sliceSummary(): SliceSummary {
  const s = useStore.getState(), sl = s.slice;
  const hasProgram = !!s.plates[s.activePlate]?.program;
  if (!s.objects.length && !hasProgram && sl.status !== 'slicing') return { status: 'empty', progress: 0, ready: false };
  if (sl.status === 'slicing') return { status: 'slicing', progress: sl.progress, ready: false };
  if (sl.status === 'error') return { status: 'error', progress: 0, ready: false };
  const r = sl.result;
  if (sl.status === 'done' && r) {
    const st = r.stats;
    const fresh = !sl.dirty && sl.plate === s.activePlate;
    return {
      status: fresh ? 'done' : 'idle', progress: 1,
      time: fmtTime(st.timeSeconds),
      weight: `${st.filamentGrams.toFixed(1)} g`,
      layers: String(st.layerCount),
      changes: st.toolChanges > 0 || (st.perFilament ?? []).filter((f) => f.mm > 0.01).length > 1 ? String(st.toolChanges) : undefined,
      cost: st.filamentCost.toFixed(2),
      ready: fresh,
    };
  }
  return { status: 'idle', progress: 0, ready: false };
}
export function useSliceSummary(): SliceSummary {
  useStore((s) => s.slice); useStore((s) => s.objects.length); useStore((s) => s.activePlate);
  return sliceSummary();
}

export interface PaletteItem {
  id: string;
  section: 'Settings' | 'Tools' | 'Plugins & effects' | 'Physics Core' | 'Actions';
  label: string;
  hint?: string;
  value?: string;
  run: () => void;
}

/** The Prepare edit tools (Fill bed opens its dialog on the selected object). */
const TOOLS: [Tool, string, string?][] = [
  ['cut', 'Cut', 'C'], ['boolean', 'Boolean', 'B'], ['text', 'Text / SVG', 'T'], ['measure', 'Measure', 'U'], ['edges', 'Edges', 'G'],
  ['paint_support', 'Support paint', 'L'], ['paint_seam', 'Seam paint', 'P'], ['paint_color', 'Colour paint', 'N'],
  ['vlh', 'Variable layer height', 'H'], ['brim_ears', 'Brim ears', 'E'],
  ['move', 'Move', 'M'], ['rotate', 'Rotate', 'R'], ['scale', 'Scale', 'S'], ['face', 'Lay on face', 'F'],
];

const fmtVal = (v: unknown) => (v === undefined ? undefined : typeof v === 'boolean' ? (v ? 'on' : 'off') : String(v));

/** Everything Ctrl+K can find: process params (jump + pin), tools, global actions. */
export function paletteItems(): PaletteItem[] {
  const s = useStore.getState(), ui = useUi.getState();
  const close = () => useUi.getState().set({ paletteOpen: false });
  const items: PaletteItem[] = [];
  for (const p of PROCESS_PARAMS) {
    const pinned = ui.pinnedParams.includes(p.key);
    items.push({
      id: `param:${p.key}`, section: 'Settings', label: p.label === p.group ? p.label : `${p.group} · ${p.label}`, hint: p.tab,
      value: fmtVal(s.overrides[p.key] ?? p.def),
      run: () => {
        const st = useStore.getState();
        st.set({ workspace: st.workspace === 'prepare' ? st.workspace : 'prepare', processTab: p.tab as ProcessTab, search: p.label, ...(p.advanced ? { showAdvanced: true } : {}) });
        useUi.getState().set({ inspectorCtx: 'plate' });
        close();
      },
    });
    items.push({ id: `pin:${p.key}`, section: 'Settings', label: `${pinned ? 'Unpin' : 'Pin'} ${p.label}`, hint: p.tab, run: () => { useUi.getState().togglePinParam(p.key); close(); } });
  }
  for (const [tool, label, kbd] of TOOLS) items.push({ id: `tool:${tool}`, section: 'Tools', label, hint: kbd, run: () => { useStore.getState().set({ workspace: 'prepare', tool }); close(); } });
  items.push({ id: 'tool:fill_bed', section: 'Tools', label: 'Fill bed with copies', run: () => {
    const id = useStore.getState().selected[0];
    close();
    if (!id) { useStore.getState().set({ toast: { kind: 'info', text: 'Select an object first, then Fill bed.' } }); return; }
    void import('../ui/FillBedDialog').then((m) => m.openFillBed(id));
  } });
  const act = (id: string, label: string, hint: string | undefined, run: () => void) => items.push({ id: `action:${id}`, section: 'Actions', label, hint, run: () => { close(); run(); } });
  act('repair', 'Fix model (close holes, repair mesh errors)', 'selection or all', () => void import('./meshTools').then((m) => m.repairObjects()));
  act('slice', 'Slice plate', 'Ctrl+R', () => void import('./actions').then((m) => m.sliceAndPreview()));
  act('slice-all', 'Slice all plates', '', () => void import('./actions').then((m) => m.sliceAllPlates()));
  act('export', 'Export G-code', 'Ctrl+G', () => {
    if (!sliceSummary().ready) { useStore.getState().set({ toast: { kind: 'info', text: 'Slice the plate first (Ctrl+R), then export or print it.' } }); return; }
    void import('./actions').then((m) => m.exportGcode());
  });
  act('print', 'Print plate', 'Ctrl+P', () => {
    if (!sliceSummary().ready) { useStore.getState().set({ toast: { kind: 'info', text: 'Slice the plate first (Ctrl+R), then export or print it.' } }); return; }
    void import('../ui/PrintModal').then((m) => m.openPrintDialog());
  });
  act('import', 'Import model…', 'Ctrl+I', () => void import('./actions').then((m) => m.importDialog()));
  act('open', 'Open project…', 'Ctrl+O', () => void import('./project').then((m) => m.openProjectDialog()));
  act('save', 'Save project', 'Ctrl+S', () => void import('./project').then((m) => m.saveProject()));
  act('undo', 'Undo', 'Ctrl+Z', () => useStore.getState().undo());
  act('redo', 'Redo', 'Ctrl+Y', () => useStore.getState().redo());
  act('theme', `Switch to ${s.theme === 'dark' ? 'light' : 'dark'} theme`, undefined, () => { const st = useStore.getState(); st.set({ theme: st.theme === 'dark' ? 'light' : 'dark' }); });
  for (const p of INTENT_PRESETS) act(`preset:${p.id}`, `Preset: ${p.label}`, p.description, () => applyIntentPreset(p.id));
  return items;
}

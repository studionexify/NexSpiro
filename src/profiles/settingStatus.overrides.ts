// Manual status downgrades. Anything not listed is "implemented" if referenced by engine code, else "ignored".
const RAMMING = 'Exposed, but the Core build no longer emits MMU ramming / cooling-tube moves (removed in the Core clean-up). Changing it has no effect on the G-code.';
export const STATUS_OVERRIDES: Record<string, { status: 'partial' | 'ignored'; note: string }> = {
  enable_filament_ramming: { status: 'ignored', note: RAMMING },
  cooling_tube_retraction: { status: 'ignored', note: RAMMING },
  cooling_tube_length: { status: 'ignored', note: RAMMING },
  parking_pos_retraction: { status: 'ignored', note: RAMMING },
  extra_loading_move: { status: 'ignored', note: RAMMING },
  high_current_on_filament_swap: { status: 'ignored', note: RAMMING },
};

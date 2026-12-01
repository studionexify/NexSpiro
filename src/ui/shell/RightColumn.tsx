// Right column: the inspector (printer, filament, preset, process tabs and the tabs of the plugins turned on in the
// Plugins menu). Its left edge has a grip: drag it to widen or narrow the column; double-click resets it.
import { useEffect, useState } from 'react';
import { Inspector } from '../inspector/Inspector';
import { detectDevice } from '../DeviceGate';

const LS = 'nexspiro.rightWidth';
const TABLET = detectDevice() === 'tablet';
const MIN = TABLET ? 280 : 300, DEF = TABLET ? 300 : 340;
const read = () => { try { const v = Number(localStorage.getItem(LS)); return v >= MIN ? v : DEF; } catch { return DEF; } };
let width = read();
const subs = new Set<(w: number) => void>();
const setWidth = (w: number) => { width = w; subs.forEach((f) => f(w)); try { localStorage.setItem(LS, String(Math.round(w))); } catch { /* storage off */ } };

let open = true;
const openSubs = new Set<(o: boolean) => void>();
export const setDockOpen = (o: boolean) => { open = o; openSubs.forEach((f) => f(o)); };
export function useDockOpen() {
  const [o, set] = useState(open);
  useEffect(() => { openSubs.add(set); return () => { openSubs.delete(set); }; }, []);
  return o;
}
/** Current right-column width in px (the app grid uses it). */
export function useRightWidth() {
  const [w, set] = useState(width);
  useEffect(() => { subs.add(set); return () => { subs.delete(set); }; }, []);
  return w;
}

export function RightColumn() {
  const start = (e: React.PointerEvent) => {
    e.preventDefault();
    const zoom = Number(getComputedStyle(document.documentElement).getPropertyValue('--ui-zoom')) || 1;
    const x0 = e.clientX, w0 = width;
    const max = () => Math.max(MIN, window.innerWidth / zoom * 0.6);
    const move = (ev: PointerEvent) => setWidth(Math.min(max(), Math.max(MIN, w0 + (x0 - ev.clientX) / zoom)));
    const up = () => { document.body.classList.remove('sh-resizing'); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    document.body.classList.add('sh-resizing');
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const o = useDockOpen();
  const w = useRightWidth();
  return (
    <>
    <button style={{ ['--dock-w' as string]: `${w}px` }} className={`sh-dock-toggle${o ? ' on' : ''}`} onClick={() => setDockOpen(!o)}
      title={o ? 'Hide settings' : 'Show settings'} aria-label={o ? 'Hide settings' : 'Show settings'} aria-expanded={o}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d={o ? 'M6 3l5 5-5 5' : 'M10 3L5 8l5 5'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
    <aside className={`sh-right${o ? '' : ' sh-right-closed'}`} aria-label="Inspector">
      <div className="sh-grip" role="separator" aria-orientation="vertical" aria-label="Resize the settings column"
        title="Drag to resize · double-click to reset" onPointerDown={start} onDoubleClick={() => setWidth(DEF)}><span /></div>
      <div className="sh-inspector"><Inspector /></div>
    </aside>
    </>
  );
}

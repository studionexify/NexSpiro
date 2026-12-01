// Pinned to the bottom-left of the 3D stage (Prepare and Preview): workspace tabs on top, then the slice summary and the primary
// Slice / Export CTA, always in view whatever the right column shows or whether it is folded.
import { exportGcode, sliceAndPreview } from '../../state/actions';
import { cancelSlice } from '../../state/slicing';
import { useStore } from '../../state/store';
import { useSliceSummary } from '../../state/ui';
import { Icon } from '../icons';
import { openPrintDialog } from '../PrintModal';

export function ActionDock() {
  const sum = useSliceSummary();
  const slice = useStore((s) => s.slice);
  const hasWork = useStore((s) => s.objects.length > 0 || !!s.plates[s.activePlate]?.program);
  const busy = slice.status === 'slicing' || sum.status === 'slicing';
  const progress = Math.max(sum.progress, slice.progress);
  const ready = sum.ready && !busy;
  const metric = (k: string, v?: string) => (
    <div className="sh-metric"><div className="k">{k}</div><div className={`v ${v ? '' : 'dim'}`}>{v ?? '—'}</div></div>
  );
  let label = 'Slice plate';
  if (busy) label = `Slicing… ${Math.round(progress * 100)}%`;
  else if (ready) label = 'Export G-code';
  const run = () => { if (ready) void exportGcode(); else void sliceAndPreview(); };
  return (
    <div className="float sh-actiondock" role="region" aria-label="Slice">
      <div className={`sh-progress ${busy ? 'show' : ''}`}><i style={{ width: `${progress * 100}%` }} /></div>
      {/* the numbers only show for a slice that matches the plate (progressive disclosure: nothing to read before slicing) */}
      {sum.status === 'done' && !busy && (
        <div className="sh-metrics">{metric('Time', sum.time)}{metric('Filament', sum.weight)}{metric('Layers', sum.layers)}{sum.changes !== undefined && metric('Changes', sum.changes)}</div>
      )}
      <div className="sh-cta-row">
        <button className="sh-cta" disabled={busy || (!ready && !hasWork)} onClick={run}
          title={ready ? 'Export G-code (Ctrl+G)' : 'Slice plate (Ctrl+R)'}>
          <Icon name={ready ? 'download' : 'slice'} size={16} />{label}
        </button>
        {busy ? (
          <button className="sh-cta-2" onClick={() => cancelSlice()} title="Cancel slicing (Esc)"><Icon name="cancel" size={16} />Cancel</button>
        ) : <button className="sh-cta-2" disabled={!ready} onClick={() => void openPrintDialog()} title={ready ? 'Print plate (Ctrl+P)' : 'Slice the plate first'}>
          <Icon name="print" size={16} />Print
        </button>}
      </div>
    </div>
  );
}

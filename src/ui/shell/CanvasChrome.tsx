// Floating chrome over the 3D stage (the Hut-style layout): undo / redo / fit pill top-left, the Prepare | Preview switch
// top-centre, and the object pill under it only while something is selected.
import { useStore, type Workspace } from '../../state/store';
import { viewApi } from '../../viewport/Viewport';
import { Icon } from '../icons';

export function UndoPill() {
  const { undo, redo, undoStack, redoStack } = useStore();
  return (
    <div className="float sh-float sh-undo" role="toolbar" aria-label="History and view">
      <button className="sh-ib sh-round" title="Undo (Ctrl+Z)" aria-label="Undo" disabled={!undoStack.length} onClick={undo}><Icon name="undo" size={15} /></button>
      <button className="sh-ib sh-round" title="Redo (Ctrl+Y)" aria-label="Redo" disabled={!redoStack.length} onClick={redo}><Icon name="redo" size={15} /></button>
      <span className="sh-div" />
      <button className="sh-ib sh-round" title="Fit to scene (Z)" aria-label="Fit to scene" onClick={() => viewApi.current?.fit()}><Icon name="fit" size={15} /></button>
    </div>
  );
}

/** Prepare | Preview switch (the 2D / 3D switch of the reference). Device and the other pages stay in the tab strip / menus. */
export function ModeSwitch() {
  const workspace = useStore((s) => s.workspace);
  const set = useStore((s) => s.set);
  const tabs: [Workspace, string, string][] = [['prepare', 'cube', 'Prepare'], ['preview', 'layers', 'Preview']];
  return (
    <div className="float sh-float sh-modeswitch" role="tablist" aria-label="Workspace">
      {tabs.map(([w, icon, label]) => (
        <button key={w} role="tab" aria-selected={workspace === w} className={`sh-seg-b ${workspace === w ? 'on' : ''}`} onClick={() => set({ workspace: w })}>
          <Icon name={icon} size={14} />{label}
        </button>
      ))}
      <button role="tab" aria-selected={false} className="sh-seg-b sh-seg-dev" title="Device: monitor and control your printer" onClick={() => set({ workspace: 'device' })}>
        <Icon name="device" size={14} />Device
      </button>
    </div>
  );
}

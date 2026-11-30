// Workspace tabs (Prepare / Preview / Device) shown bottom-left above the slice bar.
import { useStore, type Workspace } from '../../state/store';
import { Icon } from '../icons';

export function ModeTabs() {
  const workspace = useStore((s) => s.workspace);
  const set = useStore((s) => s.set);
  const tabs: [Workspace, string, string][] = [['prepare', 'cube', 'Prepare'], ['preview', 'layers', 'Preview'], ['device', 'device', 'Device']];
  return (
    <div className="sh-modes" role="tablist" aria-label="Workspace">
      {tabs.map(([w, icon, label]) => (
        <button key={w} role="tab" aria-selected={workspace === w} className={workspace === w ? 'on' : ''} onClick={() => set({ workspace: w })}>
          <Icon name={icon} size={15} />{label}
        </button>
      ))}
    </div>
  );
}

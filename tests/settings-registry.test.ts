import { describe, it, expect } from 'vitest';
import { SETTINGS_REGISTRY } from '../src/profiles/registry';
import { SETTING_STATUS } from '../src/profiles/settingStatus.generated';

describe('settings registry', () => {
  it('has unique keys per scope and a status for every entry', () => {
    const seen = new Set<string>();
    for (const e of SETTINGS_REGISTRY) {
      const id = `${e.scope}:${e.key}`;
      expect(seen.has(id), `duplicate ${id}`).toBe(false); seen.add(id);
      expect(SETTING_STATUS[e.key], `no generated status for ${e.key}; run: npx vite-node tools/settings/coverage.ts`).toBeTruthy();
      expect(['implemented', 'partial', 'ignored']).toContain(e.status);
    }
  });
  it('every non-implemented setting has a note explaining it', () => {
    const bad = SETTINGS_REGISTRY.filter((e) => e.status !== 'implemented' && !e.note).map((e) => e.key);
    expect(bad).toEqual([]);
  });
});

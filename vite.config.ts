import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` lets the same build load from file:// inside Electron and from any web host.
export default defineConfig({
  base: './',
  plugins: [react()],
  // NEXSPIRO_EDITION=core is the only edition this repo builds; the flag is kept so a later edition cannot ship by accident
  define: { __NEXSPIRO_EDITION__: JSON.stringify(process.env.NEXSPIRO_EDITION ?? 'core') },
  worker: { format: 'es' },
  test: { environment: 'node', setupFiles: ['./tests/setup-legacy-defaults.ts'], exclude: ['**/node_modules/**', '.claude/**'] },
} as any);

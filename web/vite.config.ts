import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true, sourcemap: false, target: 'es2022',
    // eval.html: the real-model test page (tests/grounding/REAL-MODEL-TEST.md), on the real-model-eval branch only.
    rollupOptions: { input: { main: fileURLToPath(new URL('index.html', import.meta.url)), eval: fileURLToPath(new URL('eval.html', import.meta.url)) } } },
  server: { port: 5173 },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The dev server honours $PORT so a runner can place it, and falls back to the
// Vite default 5173. Vite's default host allow-list (localhost / *.localhost)
// is left untouched so the preview host is never blocked.
const devPort = Number(process.env.PORT) || 5173;

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: devPort,
    strictPort: false,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: false,
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.{js,jsx}'],
    setupFiles: ['./tests/setup.js'],
    css: false,
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In the Base44 sandbox the preview is served through a proxy whose hostname
// changes per sandbox, so the dev server has to accept that host. This is a
// preview-only override: with BASE44_PREVIEW_MODE unset the server keeps Vite's
// default host protection.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: previewMode && sandboxHostDomain ? [`.${sandboxHostDomain}`] : undefined,
    proxy: {
      '/api': {
        target: process.env.API_PROXY_TARGET || 'http://localhost:4000',
        changeOrigin: false,
      },
    },
  },
});

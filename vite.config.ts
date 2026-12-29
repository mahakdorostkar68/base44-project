import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * The sandbox preview proxies the dev server through a rotating host name.
 * Only when the platform flag is exactly "1" do we extend the host allowlist
 * with the sandbox wildcard; otherwise Vite keeps its default behaviour.
 */
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;

const allowedHosts =
  previewMode && sandboxHostDomain ? [`.${sandboxHostDomain}`] : [];

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: allowedHosts.length ? allowedHosts : undefined,
    watch: { usePolling: true, interval: 400 },
  },
});

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { createApiHandler } from './server/index.js';
import { getSmtpConfig, loadEnv } from './server/utils/env.js';
import { createMailer } from './server/utils/mailer.js';

/**
 * Serves `/api/*` directly inside Vite during `npm run dev` when no separate
 * backend proxy target (`VITE_API_PROXY_TARGET`) is explicitly specified, so
 * developers only need one command (`npm run dev`) locally while production
 * continues using `server/index.js`.
 */
function siteVisitApiDevPlugin() {
  return {
    name: 'isquare-site-visit-api-dev',
    apply: 'serve',
    configureServer(server) {
      if (process.env.VITE_API_PROXY_TARGET) return;

      loadEnv(process.cwd(), { override: true });
      const mailer = createMailer({
        getConfig: () => {
          loadEnv(process.cwd(), { override: true });
          return getSmtpConfig(process.env);
        },
      });
      const handleApi = createApiHandler({ mailer });

      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '/').split('?')[0];
        if (!pathname.startsWith('/api/')) {
          return next();
        }
        return void handleApi(req, res).catch(next);
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteVisitApiDevPlugin()],
  server: process.env.VITE_API_PROXY_TARGET
    ? {
        proxy: {
          '/api': {
            target: process.env.VITE_API_PROXY_TARGET,
            changeOrigin: true,
          },
        },
      }
    : undefined,
});

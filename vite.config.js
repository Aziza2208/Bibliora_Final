import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { api } from './server/api.js';
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'bibliora-rest-api',
      configureServer(server) {
        server.middlewares.use(api);
      },
      configurePreviewServer(server) {
        server.middlewares.use(api);
      },
    },
  ],
  test: { environment: 'jsdom', setupFiles: ['./src/tests/setup.js'], restoreMocks: true },
});

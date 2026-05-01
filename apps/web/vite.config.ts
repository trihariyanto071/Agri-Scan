import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      // Forward API calls to the Express dev server. Production deploy is
      // expected to terminate the same /api prefix at a reverse proxy or
      // serverless function rewrite, so the client URL stays identical.
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});

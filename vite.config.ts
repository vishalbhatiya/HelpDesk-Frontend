import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  server: { port: 5173 },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const moduleId = id.replace(/\\/g, '/');
          if (/node_modules\/(react|react-dom|react-router|react-router-dom)\//.test(moduleId)) return 'react';
          if (/node_modules\/(react-hook-form|@hookform\/resolvers|zod)\//.test(moduleId)) return 'forms';
          if (/node_modules\/(axios|@tanstack\/react-query|@tanstack\/query-core|zustand)\//.test(moduleId)) return 'data';
          return undefined;
        },
      },
    },
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@commerce/types': path.resolve(__dirname, '../../packages/types/src'),
      '@commerce/utils': path.resolve(__dirname, '../../packages/utils/src'),
      '@commerce/api-client': path.resolve(__dirname, '../../packages/api-client/src'),
    },
  },
  server: { port: 5173 },
});

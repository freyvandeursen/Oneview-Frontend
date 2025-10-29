import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  preview: {
    port: 4173, // your container port
    strictPort: true,
    host: true, // listen on all interfaces
    allowedHosts: ['www.vitanioneview.duckdns.org', 'localhost', '127.0.0.1'],
  },
});

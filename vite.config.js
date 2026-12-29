import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createEnquiryApiApp } from './server/app.js';

function enquiryApiPlugin() {
  return {
    name: 'enquiry-smtp-api',
    configureServer(server) {
      const apiApp = createEnquiryApiApp();
      server.middlewares.use((req, res, next) => {
        if (req.url?.startsWith('/api/')) {
          return apiApp(req, res, next);
        }
        return next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), enquiryApiPlugin()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['gsap', '@gsap/react'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});

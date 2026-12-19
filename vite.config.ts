import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['gsap', '@gsap/react', 'lenis'],
          'vendor-shaders': ['@paper-design/shaders-react', '@paper-design/shaders'],
        },
      },
    },
  },
});

import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1800,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor-motion', test: /node_modules[\\/]framer-motion/ },
            { name: 'vendor-react', test: /node_modules[\\/](react|react-dom|lucide-react|canvas-confetti)/ },
            { name: 'data-scenarios-1', test: /src[\\/]data[\\/]scenarios[\\/]chapter0[1-5]/ },
            { name: 'data-scenarios-2', test: /src[\\/]data[\\/]scenarios[\\/](chapter0[6-9]|chapter10)/ },
            { name: 'data-matrix', test: /src[\\/]data[\\/]wrongMatrix/ },
          ],
        },
      },
    },
  },
});

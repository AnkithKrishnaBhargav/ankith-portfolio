import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base: hosting and domain are not decided yet.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/.tmp-edge-profile/**'],
    },
  },
});

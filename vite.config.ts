
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Le nom de ton dépôt GitHub est "Nexus", donc le chemin de base doit être /Nexus/
  base: '/Nexus/',
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Em produção no GitHub Pages (https://<user>.github.io/NutriPires/), o base usa /NutriPires/.
// Em desenvolvimento local (npm run dev), usa /.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/NutriPires/' : '/',
}));

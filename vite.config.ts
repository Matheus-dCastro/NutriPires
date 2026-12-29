import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Em produção no GitHub Pages (https://matheus-dcastro.github.io/NutriPires/), o base padrão é /NutriPires/.
// Para domínio próprio (ex.: brunapires.com), basta definir VITE_BASE_PATH=/ nas Variables do GitHub Actions.
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || (command === 'build' ? '/NutriPires/' : '/'),
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            'vendor-supabase': ['@supabase/supabase-js'],
            'vendor-icons': ['lucide-react'],
          },
        },
      },
    },
  };
});

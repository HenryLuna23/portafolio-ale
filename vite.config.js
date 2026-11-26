import { defineConfig } from 'vite';

export default defineConfig({
  // Rutas relativas: el build funciona igual en Netlify, Vercel, GitHub Pages o una subcarpeta.
  base: './',
  server: {
    open: true,
    host: true, // permite probar desde el móvil en la misma red
  },
  css: {
    preprocessorOptions: {
      scss: { api: 'modern-compiler' },
    },
    devSourcemap: true,
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
  },
});

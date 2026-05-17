import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    cssMinify: true,
    minify: 'esbuild',
  },
  server: {
    port: 5173,
    open: true,
  },
});

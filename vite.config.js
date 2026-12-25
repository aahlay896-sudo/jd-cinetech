import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths make the build work on GitHub Pages project URLs.
  base: './',
  optimizeDeps: {
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util']
  },
  worker: {
    format: 'es'
  }
});

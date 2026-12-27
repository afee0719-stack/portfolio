import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  publicDir: 'static',
  build: { modulePreload: false, rolldownOptions: { output: { format: 'iife' } } },
  plugins: [
    react(),
    {
      // The single production bundle can also run from a local file:// preview.
      name: 'local-preview',
      apply: 'build',
      transformIndexHtml(html) {
        return html.replace('type="module" crossorigin', 'defer').replace('rel="stylesheet" crossorigin', 'rel="stylesheet"')
      },
    },
  ],
})

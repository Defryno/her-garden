import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build:single` -> one self-contained HTML file (font inlined)
export default defineConfig(({ mode }) => ({
  base: './',   // relative asset URLs: works at the domain root and under /<repo>/ (GitHub Pages)
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: { assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096 },
}))

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// `vite build --mode artifact` makes the single-file build published on claude.ai:
// every image inlined, one JS and one CSS file (inlined by scripts/make-artifact.mjs).
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  ...(mode === 'artifact' && {
    build: {
      outDir: 'dist-artifact',
      assetsInlineLimit: Number.MAX_SAFE_INTEGER,
      cssCodeSplit: false,
      modulePreload: false,
    },
  }),
}))

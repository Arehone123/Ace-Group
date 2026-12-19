import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  ssgOptions: {
    // 'defer' (not 'async') so the app bundle runs AFTER the inline scripts
    // that set the hydration data + loader-manifest hash at end of <body>.
    script: 'defer',
    formatting: 'minify',
    // Drop router-only placeholders (":slug", "*") that can't be prerendered.
    // The old /divisions pages are no longer routed; vercel.json redirects them.
    includedRoutes(paths) {
      return paths.filter((path) => !path.includes(':') && !path.includes('*'))
    },
  },
})
